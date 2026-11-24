import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  askNahwuAiMultimodal,
  analyzeArabicSentenceMultimodal,
} from '../services/api';
import {
  BedahTarkibConfirmationPayload,
  ChatAttachmentMeta,
  ChatMessageItem,
  MultimodalMediaInput,
  SentenceAnalysisResult,
} from '../types';
import { db } from '../firebase/config';
import { collection, query, orderBy, limit, getDocs, addDoc } from 'firebase/firestore';
import {
  getJakartaDateKey,
  getJakartaDateLabel,
  formatJakartaTime,
} from '../utils/chatDate';
import { PreparedImageMedia, validateAndPrepareImage } from '../utils/mediaUpload';
import { saveLocalMediaBlob } from '../utils/mediaStorage';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import {
  MultimodalComposerBar,
  MultimodalTriggerButtons,
} from './MultimodalComposerBar';
import { ChatMediaAttachmentView } from './ChatMediaAttachmentView';
import { ImageLightboxModal } from './ImageLightboxModal';
import { BilingualInlineText, BilingualParagraphs } from './BilingualText';
import {
  isPredominantlyArabicLine,
  stripChatMarkdown,
} from '../utils/bilingualText';
import {
  Send,
  User,
  Copy,
  Check,
  Layers,
  Info,
  Clock,
  Calendar,
  MessageSquare,
  MessageSquarePlus,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Mic,
  Image as ImageIcon,
} from 'lucide-react';

const WELCOME_CONTENT = `Assalamu'alaikum!🙏🏻

أهلاً وسهلاً!

Mau berbincang soal Nahwu, Sharaf, atau bahasa Arab? Tanyakan lewat tulisan, foto kitab/catatan, rekaman suara, atau gabungkan ketiganya—Musyrif siap menemani belajarmu! 📚`;

const STORAGE_KEY_MUSYRIF_DRAFT = 'smartkib_draft_musyrif_input';
const STORAGE_KEY_SENTENCE = 'smartkib_draft_tarkib_input';
const STORAGE_KEY_ANALYZED_SENTENCE = 'smartkib_tarkib_analyzed_sentence';
const STORAGE_KEY_RESULT = 'smartkib_tarkib_result';
const STORAGE_KEY_SUBMODE = 'smartkib_chat_submode';

const IMAGE_ACCEPT_ATTR =
  'image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif';

interface ChatSessionGroup {
  dateKey: string;
  label: string;
  messages: ChatMessageItem[];
  firstQuery: string;
  lastTime: string;
}

function buildCleanFirestoreAttachment(att: ChatAttachmentMeta): Record<string, unknown> {
  const clean: Record<string, unknown> = {
    id: att.id,
    kind: att.kind,
    mimeType: att.mimeType,
    fileName: att.fileName.slice(0, 256),
    sizeBytes: att.sizeBytes,
  };
  if (typeof att.durationSec === 'number') {
    clean.durationSec = att.durationSec;
  }
  if (att.transcription) {
    clean.transcription = att.transcription.slice(0, 4000);
  }
  if (att.visualSummary) {
    clean.visualSummary = att.visualSummary.slice(0, 1000);
  }
  return clean;
}

function buildCleanFirestoreChatDoc(msg: ChatMessageItem): Record<string, unknown> {
  const docData: Record<string, unknown> = {
    id: msg.id,
    userId: msg.userId,
    role: msg.role,
    content: (msg.content || '').slice(0, 10000),
    topic: msg.topic || 'umum',
    timestamp: msg.timestamp,
  };
  if (msg.transcription) {
    docData.transcription = msg.transcription.slice(0, 4000);
  }
  if (msg.attachments && msg.attachments.length > 0) {
    docData.attachments = msg.attachments.slice(0, 2).map(buildCleanFirestoreAttachment);
  }
  return docData;
}

function describeMessagePreview(msg: ChatMessageItem): string {
  const raw = (msg.content || (msg as any).text || '').trim();
  if (raw) return raw;
  if (msg.transcription) return `[Suara] ${msg.transcription}`;
  const hasImg = msg.attachments?.some((a) => a.kind === 'image');
  const hasAud = msg.attachments?.some((a) => a.kind === 'audio');
  if (hasImg && hasAud) return '[Foto Kitab + Pesan Suara]';
  if (hasImg) {
    const summary = msg.attachments?.find((a) => a.kind === 'image')?.visualSummary;
    return summary ? `[Foto Kitab] ${summary}` : '[Foto Kitab / Catatan]';
  }
  if (hasAud) return '[Pesan Suara]';
  return 'Percakapan Bahasa Arab';
}

export const ChatTab: React.FC = () => {
  const { userProfile, recordActivity } = useAuth();

  // Submode: 'chat' | 'breakdown'
  const [mode, setMode] = useState<'chat' | 'breakdown'>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY_SUBMODE);
      if (saved === 'chat' || saved === 'breakdown') return saved;
    } catch {}
    return 'chat';
  });

  // Persistent all messages for the current user
  const [allMessages, setAllMessages] = useState<ChatMessageItem[]>([]);
  // selectedDateKey: null means today's active conversation
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  // Unsent draft input for Tanya Musyrif
  const [inputMessage, setInputMessage] = useState<string>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY_MUSYRIF_DRAFT) || '';
    } catch {}
    return '';
  });
  const [selectedTopic, setSelectedTopic] = useState<'nahwu' | 'shorof' | 'irab' | 'umum'>('umum');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatusLabel, setLoadingStatusLabel] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Tanya Musyrif multimodal state
  const [chatImage, setChatImage] = useState<PreparedImageMedia | null>(null);
  const [isProcessingChatImage, setIsProcessingChatImage] = useState(false);
  const [chatMediaError, setChatMediaError] = useState<string | null>(null);
  const chatImageInputRef = useRef<HTMLInputElement>(null);
  const chatVoice = useVoiceRecorder((msg) => setChatMediaError(msg));

  // Sentence breakdown state with session persistence
  const [customSentence, setCustomSentence] = useState<string>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY_SENTENCE) || '';
    } catch {}
    return '';
  });
  const [analyzedSentence, setAnalyzedSentence] = useState<string>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY_ANALYZED_SENTENCE) || '';
    } catch {}
    return '';
  });
  const [analysisResult, setAnalysisResult] = useState<SentenceAnalysisResult | null>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY_RESULT);
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Bedah Tarkib multimodal state
  const [tarkibImage, setTarkibImage] = useState<PreparedImageMedia | null>(null);
  const [isProcessingTarkibImage, setIsProcessingTarkibImage] = useState(false);
  const [tarkibMediaError, setTarkibMediaError] = useState<string | null>(null);
  const tarkibImageInputRef = useRef<HTMLInputElement>(null);
  const tarkibVoice = useVoiceRecorder((msg) => setTarkibMediaError(msg));

  // Bedah Tarkib disambiguation / confirmation state
  const [pendingConfirmation, setPendingConfirmation] =
    useState<BedahTarkibConfirmationPayload | null>(null);
  const [confirmationDraftSentence, setConfirmationDraftSentence] = useState<string>('');

  // Shared Lightbox Modal state
  const [lightboxMedia, setLightboxMedia] = useState<{
    url: string;
    fileName?: string;
    caption?: string;
  } | null>(null);

  const todayKey = getJakartaDateKey();

  // Revoke staged image URLs cleanly on unmount
  useEffect(() => {
    return () => {
      if (chatImage?.objectUrl) {
        try {
          URL.revokeObjectURL(chatImage.objectUrl);
        } catch {}
      }
    };
  }, [chatImage]);

  useEffect(() => {
    return () => {
      if (tarkibImage?.objectUrl) {
        try {
          URL.revokeObjectURL(tarkibImage.objectUrl);
        } catch {}
      }
    };
  }, [tarkibImage]);

  // Load chat messages from localStorage cache, then sync from Firestore
  useEffect(() => {
    if (!userProfile?.uid) return;

    const cacheKey = `nahwulab_chats_${userProfile.uid}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) {
          setAllMessages(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to read local chat cache:', e);
    }

    const fetchFirestoreChats = async () => {
      try {
        const chatsCol = collection(db, 'users', userProfile.uid, 'chats');
        const q = query(chatsCol, orderBy('timestamp', 'asc'), limit(500));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const cloudMsgs: ChatMessageItem[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: data.id || d.id,
              userId: data.userId || userProfile.uid,
              role: data.role as 'user' | 'assistant',
              content: data.content || '',
              topic: data.topic || 'umum',
              attachments: Array.isArray(data.attachments) ? data.attachments : undefined,
              transcription: typeof data.transcription === 'string' ? data.transcription : undefined,
              timestamp: data.timestamp || new Date().toISOString(),
            };
          });

          setAllMessages((prev) => {
            const existingIds = new Set(cloudMsgs.map((m) => m.id));
            const localOnly = prev.filter((m) => !existingIds.has(m.id));
            const merged = [...cloudMsgs, ...localOnly].sort(
              (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
            );
            try {
              localStorage.setItem(cacheKey, JSON.stringify(merged));
            } catch {}
            return merged;
          });
        }
      } catch (err) {
        console.warn('Firestore fetch chats error (using local cache):', err);
      }
    };

    fetchFirestoreChats();
  }, [userProfile?.uid]);

  // Group messages into date sessions based on Asia/Jakarta calendar day
  const chatSessions = useMemo(() => {
    const groups = new Map<string, ChatMessageItem[]>();

    allMessages.forEach((msg) => {
      const dKey = getJakartaDateKey(msg.timestamp);
      if (!groups.has(dKey)) {
        groups.set(dKey, []);
      }
      groups.get(dKey)!.push(msg);
    });

    const sortedKeys = Array.from(groups.keys()).sort((a, b) => b.localeCompare(a));

    return sortedKeys.map((dKey) => {
      const msgs = groups.get(dKey)!;
      const firstUserMsg = msgs.find((m) => m.role === 'user' || (m as any).sender === 'user');
      const firstQuery = firstUserMsg
        ? describeMessagePreview(firstUserMsg)
        : msgs[0]
        ? describeMessagePreview(msgs[0])
        : 'Percakapan Bahasa Arab';
      const lastTime = msgs[msgs.length - 1]?.timestamp || '';

      return {
        dateKey: dKey,
        label: getJakartaDateLabel(dKey),
        messages: msgs,
        firstQuery,
        lastTime,
      } as ChatSessionGroup;
    });
  }, [allMessages]);

  const isViewingHistory = selectedDateKey !== null && selectedDateKey !== todayKey;

  // Messages to display in the main chat room
  const displayedMessages: ChatMessageItem[] = useMemo(() => {
    if (isViewingHistory && selectedDateKey) {
      return allMessages.filter((m) => getJakartaDateKey(m.timestamp) === selectedDateKey);
    }

    const todayMsgs = allMessages.filter((m) => getJakartaDateKey(m.timestamp) === todayKey);
    if (todayMsgs.length === 0) {
      return [
        {
          id: 'welcome_today',
          userId: 'assistant',
          role: 'assistant',
          content: WELCOME_CONTENT,
          timestamp: new Date().toISOString(),
        },
      ];
    }
    return todayMsgs;
  }, [allMessages, selectedDateKey, todayKey, isViewingHistory]);

  useEffect(() => {
    if (displayedMessages.length > 1 || isLoading) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [displayedMessages.length, isLoading]);

  const handleSelectImageFile = async (
    file: File | undefined,
    target: 'chat' | 'breakdown'
  ) => {
    if (!file) return;
    if (target === 'chat') {
      setChatMediaError(null);
      setIsProcessingChatImage(true);
      try {
        const prepared = await validateAndPrepareImage(file);
        setChatImage((prev) => {
          if (prev?.objectUrl) {
            try {
              URL.revokeObjectURL(prev.objectUrl);
            } catch {}
          }
          return prepared;
        });
      } catch (err: any) {
        setChatMediaError(err?.message || 'Gagal memproses file gambar.');
      } finally {
        setIsProcessingChatImage(false);
        if (chatImageInputRef.current) chatImageInputRef.current.value = '';
      }
    } else {
      setTarkibMediaError(null);
      setAnalysisError(null);
      setIsProcessingTarkibImage(true);
      try {
        const prepared = await validateAndPrepareImage(file);
        setTarkibImage((prev) => {
          if (prev?.objectUrl) {
            try {
              URL.revokeObjectURL(prev.objectUrl);
            } catch {}
          }
          return prepared;
        });
      } catch (err: any) {
        setTarkibMediaError(err?.message || 'Gagal memproses file gambar.');
      } finally {
        setIsProcessingTarkibImage(false);
        if (tarkibImageInputRef.current) tarkibImageInputRef.current.value = '';
      }
    }
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = (customPrompt ?? inputMessage).trim();
    const stagedImage = customPrompt ? null : chatImage;
    const stagedAudio = customPrompt ? null : chatVoice.recordedAudio;

    if (
      (!textToSend && !stagedImage && !stagedAudio) ||
      isLoading ||
      chatVoice.isRecording ||
      isProcessingChatImage ||
      chatVoice.isPreparingAudio
    ) {
      return;
    }

    if (isViewingHistory) {
      setSelectedDateKey(null);
    }

    setChatMediaError(null);

    const activeAttachmentsPayload: MultimodalMediaInput[] = [];
    const initialAttachmentMeta: ChatAttachmentMeta[] = [];

    if (stagedImage) {
      activeAttachmentsPayload.push({
        id: stagedImage.id,
        kind: 'image',
        mimeType: stagedImage.mimeType,
        base64Data: stagedImage.base64Data,
        fileName: stagedImage.fileName,
        sizeBytes: stagedImage.sizeBytes,
      });
      initialAttachmentMeta.push({
        id: stagedImage.id,
        kind: 'image',
        mimeType: stagedImage.mimeType,
        fileName: stagedImage.fileName,
        sizeBytes: stagedImage.sizeBytes,
      });
    }

    if (stagedAudio) {
      activeAttachmentsPayload.push({
        id: stagedAudio.id,
        kind: 'audio',
        mimeType: stagedAudio.mimeType,
        base64Data: stagedAudio.base64Data,
        fileName: stagedAudio.fileName,
        sizeBytes: stagedAudio.sizeBytes,
        durationSec: stagedAudio.durationSec,
      });
      initialAttachmentMeta.push({
        id: stagedAudio.id,
        kind: 'audio',
        mimeType: stagedAudio.mimeType,
        fileName: stagedAudio.fileName,
        sizeBytes: stagedAudio.sizeBytes,
        durationSec: stagedAudio.durationSec,
      });
    }

    const uid = userProfile?.uid || 'guest';

    // Save binary media locally in IndexedDB so history bubbles display real preview & playback
    if (stagedImage) {
      await saveLocalMediaBlob(uid, stagedImage.id, stagedImage.blob, stagedImage.mimeType);
    }
    if (stagedAudio) {
      await saveLocalMediaBlob(uid, stagedAudio.id, stagedAudio.blob, stagedAudio.mimeType);
    }

    const userMsg: ChatMessageItem = {
      id: 'usr_' + Date.now(),
      userId: uid,
      role: 'user',
      content: textToSend,
      topic: selectedTopic,
      ...(initialAttachmentMeta.length > 0 ? { attachments: initialAttachmentMeta } : {}),
      timestamp: new Date().toISOString(),
    };

    const previousMessagesSnapshot = allMessages;
    const updatedWithUser = [...allMessages, userMsg];
    setAllMessages(updatedWithUser);

    // Clear composer only after capturing staged items; restore if multimodal request fails
    if (!customPrompt) {
      setInputMessage('');
      try {
        sessionStorage.removeItem(STORAGE_KEY_MUSYRIF_DRAFT);
      } catch {}
      setChatImage(null);
      chatVoice.clearRecordedAudio();
    }

    setIsLoading(true);
    if (stagedImage && stagedAudio) {
      setLoadingStatusLabel('Musyrif sedang membaca gambar & mendengarkan suara...');
    } else if (stagedImage) {
      setLoadingStatusLabel('Musyrif sedang membaca gambar kitab...');
    } else if (stagedAudio) {
      setLoadingStatusLabel('Musyrif sedang mendengarkan & mentranskripsikan suara...');
    } else {
      setLoadingStatusLabel('');
    }

    try {
      recordActivity('chat');

      const todayContext = previousMessagesSnapshot
        .filter((m) => getJakartaDateKey(m.timestamp) === todayKey)
        .map((m) => ({
          role: m.role,
          content: m.content,
          transcription: m.transcription,
        }));

      const aiRes = await askNahwuAiMultimodal(
        textToSend,
        todayContext,
        selectedTopic,
        activeAttachmentsPayload
      );

      // Enrich userMsg with recognized audio transcription and image reading summary
      const enrichedAttachments: ChatAttachmentMeta[] | undefined = userMsg.attachments?.map(
        (att) => {
          if (att.kind === 'audio' && aiRes.audioTranscription) {
            return { ...att, transcription: aiRes.audioTranscription };
          }
          if (att.kind === 'image' && aiRes.imageSummary) {
            return { ...att, visualSummary: aiRes.imageSummary };
          }
          return att;
        }
      );

      const finalizedUserMsg: ChatMessageItem = {
        ...userMsg,
        ...(enrichedAttachments ? { attachments: enrichedAttachments } : {}),
        ...(aiRes.audioTranscription ? { transcription: aiRes.audioTranscription } : {}),
      };

      const aiMsg: ChatMessageItem = {
        id: 'ai_' + (Date.now() + 1),
        userId: uid,
        role: 'assistant',
        content: aiRes.reply,
        topic: selectedTopic,
        timestamp: new Date().toISOString(),
      };

      const finalUpdated = [...previousMessagesSnapshot, finalizedUserMsg, aiMsg];
      setAllMessages(finalUpdated);

      if (userProfile?.uid) {
        try {
          localStorage.setItem(`nahwulab_chats_${userProfile.uid}`, JSON.stringify(finalUpdated));
        } catch {}

        try {
          const chatsCol = collection(db, 'users', userProfile.uid, 'chats');
          await addDoc(chatsCol, buildCleanFirestoreChatDoc(finalizedUserMsg));
          await addDoc(chatsCol, buildCleanFirestoreChatDoc(aiMsg));
        } catch (e) {
          console.warn('Could not persist chat in firestore:', e);
        }
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      // Roll back uncommitted optimistic turn & restore staged input so user can retry cleanly
      setAllMessages(previousMessagesSnapshot);
      if (!customPrompt) {
        setInputMessage(textToSend);
        try {
          sessionStorage.setItem(STORAGE_KEY_MUSYRIF_DRAFT, textToSend);
        } catch {}
        if (stagedImage) {
          setChatImage({
            ...stagedImage,
            objectUrl: URL.createObjectURL(stagedImage.blob),
          });
        }
      }
      setChatMediaError(
        err?.message ||
          'Gagal memproses pesan ke Tanya Musyrif. Lampiran Anda tetap dipertahankan—silakan coba kirim ulang.'
      );
    } finally {
      setIsLoading(false);
      setLoadingStatusLabel('');
    }
  };

  const handleModeChange = (newMode: 'chat' | 'breakdown') => {
    setMode(newMode);
    try {
      sessionStorage.setItem(STORAGE_KEY_SUBMODE, newMode);
    } catch {}
  };

  const handleSentenceInputChange = (val: string) => {
    setCustomSentence(val);
    try {
      sessionStorage.setItem(STORAGE_KEY_SENTENCE, val);
    } catch {}
    if (analysisError) setAnalysisError(null);
  };

  const canRunTarkib =
    !analyzing &&
    !tarkibVoice.isRecording &&
    !isProcessingTarkibImage &&
    !tarkibVoice.isPreparingAudio &&
    (Boolean(customSentence.trim()) || Boolean(tarkibImage) || Boolean(tarkibVoice.recordedAudio));

  const handleRunAnalysis = async () => {
    const target = customSentence.trim();
    const activeAttachments: MultimodalMediaInput[] = [];
    if (tarkibImage) {
      activeAttachments.push({
        id: tarkibImage.id,
        kind: 'image',
        mimeType: tarkibImage.mimeType,
        base64Data: tarkibImage.base64Data,
        fileName: tarkibImage.fileName,
        sizeBytes: tarkibImage.sizeBytes,
      });
    }
    if (tarkibVoice.recordedAudio) {
      activeAttachments.push({
        id: tarkibVoice.recordedAudio.id,
        kind: 'audio',
        mimeType: tarkibVoice.recordedAudio.mimeType,
        base64Data: tarkibVoice.recordedAudio.base64Data,
        fileName: tarkibVoice.recordedAudio.fileName,
        sizeBytes: tarkibVoice.recordedAudio.sizeBytes,
        durationSec: tarkibVoice.recordedAudio.durationSec,
      });
    }

    if (!target && activeAttachments.length === 0) {
      setAnalysisError(
        'Silakan ketik kalimat bahasa Arab, unggah foto kitab/soal, atau rekam suara terlebih dahulu.'
      );
      return;
    }
    if (analyzing) return;

    setAnalyzing(true);
    setAnalysisError(null);
    setTarkibMediaError(null);
    setPendingConfirmation(null);
    recordActivity('chat');

    try {
      const response = await analyzeArabicSentenceMultimodal({
        sentence: target,
        attachments: activeAttachments,
        confirmed: activeAttachments.length === 0,
      });

      if (response.status === 'needs_confirmation') {
        setPendingConfirmation(response);
        setConfirmationDraftSentence(response.detectedSentences[0] || target || '');
        return;
      }

      const res = response.result;
      setAnalysisResult(res);
      const finalSentence = res.sentence || target;
      setAnalyzedSentence(finalSentence);
      if (!target && finalSentence) {
        setCustomSentence(finalSentence);
      }

      // Clear staged multimodal media on successful direct analysis
      setTarkibImage(null);
      tarkibVoice.clearRecordedAudio();

      try {
        sessionStorage.setItem(STORAGE_KEY_RESULT, JSON.stringify(res));
        sessionStorage.setItem(STORAGE_KEY_ANALYZED_SENTENCE, finalSentence);
        sessionStorage.setItem(STORAGE_KEY_SENTENCE, target || finalSentence);
      } catch {}
    } catch (err: any) {
      console.error('Analysis failed:', err);
      setAnalysisError(
        err?.message || 'Gagal membedah kalimat baru. Hasil analisis sebelumnya tetap dipertahankan.'
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleConfirmTarkibSentence = async () => {
    const selected = confirmationDraftSentence.trim();
    if (!selected || analyzing) {
      setAnalysisError('Tuliskan atau pilih kalimat bahasa Arab yang akan dibedah.');
      return;
    }

    setAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await analyzeArabicSentenceMultimodal({
        sentence: selected,
        confirmed: true,
      });

      if (response.status === 'analyzed') {
        const enrichedResult: SentenceAnalysisResult = {
          ...response.result,
          sourceTranscript: pendingConfirmation?.primaryTranscript || response.result.sourceTranscript,
          visualSummary: pendingConfirmation?.visualSummary || response.result.visualSummary,
        };
        setAnalysisResult(enrichedResult);
        setAnalyzedSentence(enrichedResult.sentence || selected);
        setCustomSentence(enrichedResult.sentence || selected);
        setPendingConfirmation(null);
        setTarkibImage(null);
        tarkibVoice.clearRecordedAudio();

        try {
          sessionStorage.setItem(STORAGE_KEY_RESULT, JSON.stringify(enrichedResult));
          sessionStorage.setItem(
            STORAGE_KEY_ANALYZED_SENTENCE,
            enrichedResult.sentence || selected
          );
          sessionStorage.setItem(STORAGE_KEY_SENTENCE, enrichedResult.sentence || selected);
        } catch {}
      }
    } catch (err: any) {
      setAnalysisError(err?.message || 'Gagal membedah kalimat terpilih.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleInputChange = (val: string) => {
    setInputMessage(val);
    try {
      sessionStorage.setItem(STORAGE_KEY_MUSYRIF_DRAFT, val);
    } catch {}
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const canSendChat =
    !isLoading &&
    !chatVoice.isRecording &&
    !isProcessingChatImage &&
    !chatVoice.isPreparingAudio &&
    (Boolean(inputMessage.trim()) || Boolean(chatImage) || Boolean(chatVoice.recordedAudio));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hidden File Inputs for Image Upload (Gallery & Mobile Camera Compatible) */}
      <input
        ref={chatImageInputRef}
        type="file"
        accept={IMAGE_ACCEPT_ATTR}
        className="hidden"
        onChange={(e) => handleSelectImageFile(e.target.files?.[0], 'chat')}
      />
      <input
        ref={tarkibImageInputRef}
        type="file"
        accept={IMAGE_ACCEPT_ATTR}
        className="hidden"
        onChange={(e) => handleSelectImageFile(e.target.files?.[0], 'breakdown')}
      />

      {/* Top Banner / Mode Switcher */}
      <div className="flex flex-col items-center text-center gap-5 bg-[#0C122C] border-2 border-[#FFD233]/40 p-6 sm:p-7 rounded-[2rem] text-white shadow-xl shadow-[#0C122C]/15 mb-6 relative overflow-hidden">
        <div className="absolute w-64 h-64 rounded-full bg-[#FFD233]/10 blur-3xl -top-10 -right-10 pointer-events-none" />
        <div className="absolute w-64 h-64 rounded-full bg-[#FF2D78]/15 blur-3xl -bottom-10 -left-10 pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[12pt] font-bold bg-[#FF2D78] text-white mb-2.5 shadow-xs">
            <span>Laboratorium Nahwu &amp; Sharaf Multimodal</span>
          </div>
          <h1 className="text-[16px] sm:text-[20px] font-bold tracking-tight text-white leading-[1.5]">
            Konsultasi &amp; Bedah I&apos;rab Digital
          </h1>
          <p className="text-[12pt] text-slate-300 mt-1.5 max-w-2xl mx-auto leading-[1.55]">
            Tanyakan persoalan gramatika atau bedah tarkib melalui tulisan, unggahan foto kitab, rekaman suara, maupun gabungan ketiganya.
          </p>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex flex-wrap items-center justify-center bg-[#161F46] p-1.5 rounded-full border border-white/20 shrink-0 relative z-10 shadow-inner">
          <button
            onClick={() => handleModeChange('chat')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[12pt] font-bold transition-all cursor-pointer ${
              mode === 'chat'
                ? 'bg-[#FF2D78] text-white shadow-md'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Tanya Musyrif SmartKib</span>
          </button>
          <button
            onClick={() => handleModeChange('breakdown')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[12pt] font-bold transition-all cursor-pointer ${
              mode === 'breakdown'
                ? 'bg-[#FFD233] text-[#0C122C] shadow-md'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Bedah Kalimat (Tarkib)</span>
          </button>
        </div>
      </div>

      {mode === 'chat' ? (
        /* CHAT VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Chat Box */}
          <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-[#0C122C]/10 shadow-sm flex flex-col h-[760px] overflow-hidden">
            {/* Chat Header */}
            <div className="px-6 py-4 bg-[#FFFDF5] border-b-2 border-[#0C122C]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1 justify-center sm:justify-start">
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0C122C] to-[#1E1B4B] border-2 border-[#FFD233] p-1.5 flex items-center justify-center shadow-xs">
                    <img
                      src="/assets/aistudio/logo-removebg-preview_62f4cdfa.png"
                      alt="Musyrif SmartKib"
                      className="w-full h-full object-contain filter drop-shadow-xs"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FF2D78] border-2 border-white"></span>
                </div>
                <div className="min-w-0 flex-1 text-center">
                  <h3 className="text-[16px] font-bold text-[#0C122C] text-center leading-[1.45]">
                    Tanya Musyrif SmartKib
                  </h3>
                  <p className="text-[12pt] text-slate-600 text-center leading-[1.45]">
                    Berpedoman pada Muthammimah al-Jurumiyah &amp; Amtsilah Tasrifiyah
                  </p>
                </div>
              </div>

              {/* Topic Filter */}
              <div className="flex items-center gap-1.5 text-xs shrink-0">
                <span className="text-slate-500 font-bold hidden sm:inline">Fokus:</span>
                <select
                  value={selectedTopic}
                  onChange={(e: any) => setSelectedTopic(e.target.value)}
                  className="bg-white border-2 border-[#0C122C]/15 text-[#0C122C] text-xs rounded-full px-3.5 py-1.5 font-bold focus:outline-hidden focus:ring-2 focus:ring-[#FF2D78]"
                >
                  <option value="umum">Umum (Nahwu &amp; Shorof)</option>
                  <option value="nahwu">Ilmu Nahwu (Tarkib)</option>
                  <option value="shorof">Ilmu Shorof (Wazan &amp; Tashrif)</option>
                  <option value="irab">Kajian I&apos;rab Khusus</option>
                </select>
              </div>
            </div>

            {/* Viewing History Top Alert Banner */}
            {isViewingHistory && selectedDateKey && (
              <div className="px-5 py-3 bg-[#FFE5EE] border-b-2 border-[#FF2D78]/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Clock className="w-4 h-4 text-[#FF2D78] shrink-0" />
                  <span className="text-xs text-[#0C122C] font-bold truncate">
                    Melihat Riwayat Percakapan:{' '}
                    <strong className="font-black text-[#FF2D78]">
                      {getJakartaDateLabel(selectedDateKey)}
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDateKey(null)}
                  className="text-xs font-black text-white bg-[#FF2D78] hover:bg-[#E02468] px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali ke Chat Hari Ini</span>
                </button>
              </div>
            )}

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#FFFDF5]">
              {displayedMessages.map((msg) => {
                const isAi =
                  msg.role === 'assistant' ||
                  (msg as any).sender === 'ai' ||
                  (msg as any).role === 'model';
                const messageText = msg.content || (msg as any).text || '';
                const isWelcomeCard = msg.id === 'welcome_today';

                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 sm:gap-4 ${isAi ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAi && (
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0C122C] to-[#1E1B4B] p-1.5 border-2 border-[#FFD233] shadow-xs shrink-0 self-start flex items-center justify-center">
                        <img
                          src="/assets/aistudio/logo-removebg-preview_62f4cdfa.png"
                          alt="Musyrif Avatar"
                          className="w-full h-full object-contain filter drop-shadow-sm"
                        />
                      </div>
                    )}

                    <div
                      className={`relative max-w-[88%] sm:max-w-[82%] rounded-3xl p-4 sm:p-5 shadow-xs ${
                        isAi
                          ? 'bg-white border-2 border-[#0C122C]/10 text-[#0C122C]'
                          : 'bg-[#0C122C] text-white border-2 border-[#FF2D78]'
                      }`}
                    >
                      {/* Copy Button for AI */}
                      {isAi && !isWelcomeCard && (
                        <button
                          onClick={() => copyToClipboard(messageText, msg.id)}
                          className="absolute top-3 right-3 p-1.5 rounded-xl text-slate-400 hover:text-[#FF2D78] hover:bg-[#FFE5EE] transition-colors cursor-pointer"
                          title="Salin jawaban"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-[#FF2D78]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}

                      {/* Multimodal Attachments & Transcription (User / History Bubbles) */}
                      {(msg.attachments?.length || msg.transcription) && (
                        <ChatMediaAttachmentView
                          userId={msg.userId || userProfile?.uid || 'guest'}
                          attachments={msg.attachments}
                          transcription={msg.transcription}
                          isUserBubble={!isAi}
                          onZoomImage={(url, fileName, caption) =>
                            setLightboxMedia({ url, fileName, caption })
                          }
                        />
                      )}

                      {/* Clean Uniform Regular-Weight Content (Zero Bold, Zero Italic, Uniform Size, Aligned Numbering) */}
                      {messageText && (
                        <div
                          className={`font-sans text-[12pt] leading-[1.6] font-normal not-italic ${
                            isAi ? 'text-[#0C122C] pr-6' : 'text-white'
                          }`}
                        >
                          {(() => {
                            const cleanedAll = stripChatMarkdown(messageText as string);
                            const rujukanRegex = /(?:^|\n)(?:Rujukan|Sumber Rujukan):\s*([\s\S]*)$/i;
                            const match = cleanedAll.match(rujukanRegex);
                            const mainContent = match
                              ? cleanedAll.replace(rujukanRegex, '').trim()
                              : cleanedAll;
                            const rujukanContent = match ? stripChatMarkdown(match[1].trim()) : null;

                            const renderLineText = (lineText: string) => {
                              if (isPredominantlyArabicLine(lineText)) {
                                return (
                                  <p
                                    dir="rtl"
                                    lang="ar"
                                    className={`arabic-text font-normal not-italic ${
                                      isAi ? 'text-[#0C122C]' : 'text-[#FFD233]'
                                    }`}
                                  >
                                    {lineText}
                                  </p>
                                );
                              }
                              return (
                                <p
                                  dir="ltr"
                                  className={`text-[12pt] leading-[1.6] font-normal not-italic ${
                                    isAi ? 'text-[#0C122C]' : 'text-white'
                                  }`}
                                >
                                  <BilingualInlineText
                                    text={lineText}
                                    className="font-normal not-italic"
                                    arabicClassName="arabic-inline font-normal not-italic"
                                  />
                                </p>
                              );
                            };

                            return (
                              <div className="space-y-2.5 font-normal not-italic">
                                {((mainContent as string) || '')
                                  .split('\n')
                                  .map((rawLine: string, idx: number) => {
                                    const line = stripChatMarkdown(rawLine).trim();
                                    if (!line) return <div key={idx} className="h-1" />;

                                    const numberedMatch = line.match(/^(\d+[.)])\s+(.+)$/);
                                    if (numberedMatch) {
                                      const [, marker, rest] = numberedMatch;
                                      return (
                                        <div key={idx} className="flex items-start gap-2.5 pl-0.5 font-normal not-italic">
                                          <span
                                            dir="ltr"
                                            className={`min-w-[1.75rem] text-right tabular-nums shrink-0 text-[12pt] leading-[1.6] font-normal not-italic ${
                                              isAi ? 'text-[#0C122C]' : 'text-[#FFD233]'
                                            }`}
                                          >
                                            {marker}
                                          </span>
                                          <div className="flex-1 min-w-0 font-normal not-italic">
                                            {renderLineText(rest)}
                                          </div>
                                        </div>
                                      );
                                    }

                                    const bulletMatch = line.match(/^[-•]\s+(.+)$/);
                                    if (bulletMatch) {
                                      return (
                                        <div key={idx} className="flex items-start gap-2 pl-7 font-normal not-italic">
                                          <span
                                            dir="ltr"
                                            className={`shrink-0 text-[12pt] leading-[1.6] font-normal not-italic ${
                                              isAi ? 'text-[#0C122C]' : 'text-[#FFD233]'
                                            }`}
                                          >
                                            -
                                          </span>
                                          <div className="flex-1 min-w-0 font-normal not-italic">
                                            {renderLineText(bulletMatch[1])}
                                          </div>
                                        </div>
                                      );
                                    }

                                    return <React.Fragment key={idx}>{renderLineText(line)}</React.Fragment>;
                                  })}

                                {rujukanContent && (
                                  <div className="mt-3 pt-2.5 flex items-start gap-2.5 bg-[#FFF9D2] p-3.5 rounded-2xl border-2 border-[#FDE047] shadow-2xs font-normal not-italic">
                                    <BookOpen className="w-4 h-4 text-[#854D0E] shrink-0 mt-1" />
                                    <div className="flex-1 min-w-0 text-[12pt] leading-[1.6] text-[#713F12] font-normal not-italic space-y-1">
                                      <p className="text-[12pt] leading-[1.6] font-normal not-italic text-[#854D0E]">
                                        Sumber Rujukan Kitab:
                                      </p>
                                      <BilingualParagraphs
                                        text={rujukanContent}
                                        latinClassName="text-[12pt] leading-[1.6] font-normal not-italic text-[#713F12]"
                                        arabicClassName="arabic-text font-normal not-italic text-[#713F12]"
                                        spaceClassName="space-y-1"
                                      />
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      <div
                        className={`text-[11px] mt-2.5 text-right font-normal not-italic ${
                          isAi ? 'text-slate-400' : 'text-slate-300'
                        }`}
                      >
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>

                    {!isAi && (
                      <div className="w-10 h-10 rounded-2xl bg-[#FF2D78] text-white flex items-center justify-center shrink-0 font-bold text-sm shadow-xs border-2 border-[#0C122C]">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bubbly loading indicator */}
              {isLoading && (
                <div className="flex gap-3 justify-start items-center">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0C122C] to-[#1E1B4B] p-1.5 border-2 border-[#FFD233] shadow-xs shrink-0 flex items-center justify-center">
                    <img
                      src="/assets/aistudio/logo-removebg-preview_62f4cdfa.png"
                      alt="Musyrif Loading"
                      className="w-full h-full object-contain animate-pulse"
                    />
                  </div>
                  <div className="bg-white border-2 border-[#0C122C]/10 rounded-2xl px-5 py-3.5 shadow-xs flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF2D78] animate-bounce"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFD233] animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00D2FF] animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                    {loadingStatusLabel && (
                      <span className="text-xs font-bold text-slate-600">{loadingStatusLabel}</span>
                    )}
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Box Form / History Footer */}
            <div className="p-4 bg-white border-t-2 border-[#0C122C]/10">
              {isViewingHistory ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 bg-[#FFF9D2] rounded-2xl border-2 border-[#FDE047]">
                  <span className="text-xs text-[#854D0E] font-bold text-center sm:text-left">
                    Anda sedang melihat riwayat percakapan lampau (
                    <strong className="text-[#0C122C]">{getJakartaDateLabel(selectedDateKey)}</strong>).
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDateKey(null)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#FF2D78] hover:bg-[#E02468] text-white font-black text-xs rounded-full shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <MessageSquarePlus className="w-4 h-4" />
                    <span>Kembali ke Chat Hari Ini untuk Bertanya</span>
                  </button>
                </div>
              ) : (
                <div>
                  <MultimodalComposerBar
                    selectedImage={chatImage}
                    isProcessingImage={isProcessingChatImage}
                    onRemoveImage={() => setChatImage(null)}
                    onZoomImage={(url, fileName) => setLightboxMedia({ url, fileName })}
                    isRecording={chatVoice.isRecording}
                    isPreparingAudio={chatVoice.isPreparingAudio}
                    elapsedSec={chatVoice.elapsedSec}
                    recordedAudio={chatVoice.recordedAudio}
                    onStopRecording={chatVoice.stopRecording}
                    onCancelRecording={chatVoice.cancelRecording}
                    onDeleteAudio={chatVoice.clearRecordedAudio}
                    onReRecordAudio={() => {
                      chatVoice.clearRecordedAudio();
                      chatVoice.startRecording();
                    }}
                    error={chatMediaError}
                    onDismissError={() => setChatMediaError(null)}
                    disabled={isLoading}
                  />

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="flex items-center gap-2"
                  >
                    <MultimodalTriggerButtons
                      onSelectImageClick={() => chatImageInputRef.current?.click()}
                      onStartRecording={chatVoice.startRecording}
                      onStopRecording={chatVoice.stopRecording}
                      isRecording={chatVoice.isRecording}
                      isProcessingImage={isProcessingChatImage}
                      isPreparingAudio={chatVoice.isPreparingAudio}
                      disabled={isLoading}
                      micSupported={chatVoice.isSupported}
                    />

                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => handleInputChange(e.target.value)}
                      placeholder={
                        chatImage || chatVoice.recordedAudio
                          ? 'Tambahkan keterangan atau langsung tekan Kirim...'
                          : 'Ketik pertanyaan, unggah foto kitab, atau rekam suara...'
                      }
                      className="flex-1 min-w-0 px-4 sm:px-5 py-3 rounded-full bg-[#FFFDF5] border-2 border-[#0C122C]/15 text-[#0C122C] placeholder-slate-400 text-[12pt] focus:bg-white focus:outline-hidden focus:border-[#FF2D78] focus:ring-2 focus:ring-[#FF2D78]/20 transition-all"
                      disabled={isLoading}
                    />

                    <button
                      type="submit"
                      disabled={!canSendChat}
                      className="px-5 sm:px-6 py-3 rounded-full bg-[#FF2D78] hover:bg-[#E02468] text-white font-bold text-[12pt] shadow-md shadow-[#FF2D78]/30 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-0.5 cursor-pointer shrink-0"
                    >
                      <span className="hidden sm:inline">Kirim</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Riwayat Chat Panel & Info Guide */}
          <div className="lg:col-span-4 space-y-5">
            {/* Riwayat Chat Panel */}
            <div className="bg-white rounded-3xl p-5 border-2 border-[#0C122C]/10 shadow-sm">
              <div className="flex flex-col items-center text-center gap-2 mb-3">
                <div className="flex items-center justify-center gap-2 text-[#0C122C]">
                  <div className="w-8 h-8 rounded-2xl bg-[#FFE5EE] text-[#FF2D78] flex items-center justify-center border border-[#FF2D78]/30 shadow-2xs shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0C122C] text-center">Riwayat Chat</h3>
                </div>
                {selectedDateKey ? (
                  <button
                    type="button"
                    onClick={() => setSelectedDateKey(null)}
                    className="text-xs font-bold text-[#FF2D78] hover:text-[#E02468] flex items-center gap-1 cursor-pointer bg-[#FFE5EE] hover:bg-[#FFD1E0] px-3 py-1 rounded-full border border-[#FF2D78]/30 transition-colors shadow-2xs"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    <span>Chat Hari Ini</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold bg-[#FFF9D2] text-[#854D0E] px-2.5 py-0.5 rounded-full border border-[#FDE047] shadow-2xs">
                    Arsip Harian
                  </span>
                )}
              </div>

              <p className="text-[12pt] text-slate-600 mb-4 text-center leading-[1.55]">
                Daftar arsip percakapan harian Anda bersama Musyrif SmartKib:
              </p>

              {chatSessions.length === 0 ? (
                <div className="text-center py-8 px-4 rounded-2xl bg-[#FFFDF5] border-2 border-dashed border-[#0C122C]/15">
                  <MessageSquare className="w-8 h-8 text-[#FF2D78]/50 mx-auto mb-2" />
                  <p className="text-[16px] font-bold text-[#0C122C] text-center">Belum Ada Riwayat Chat</p>
                  <p className="text-[12pt] text-slate-600 mt-1.5 leading-[1.55] text-center">
                    Pertanyaan teks, foto kitab, atau suara yang Anda ajukan akan otomatis diarsipkan di sini per hari.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                  {chatSessions.map((session) => {
                    const isCurrentToday = session.dateKey === todayKey;
                    const isSelected = selectedDateKey
                      ? selectedDateKey === session.dateKey
                      : isCurrentToday;

                    return (
                      <button
                        key={session.dateKey}
                        type="button"
                        onClick={() => setSelectedDateKey(session.dateKey)}
                        className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer group ${
                          isSelected
                            ? 'bg-[#FFE5EE] border-[#FF2D78] shadow-xs'
                            : 'bg-white hover:bg-[#FFE5EE]/30 border-[#0C122C]/10 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#FF2D78] shrink-0" />
                            <span className="text-xs font-black text-[#0C122C]">{session.label}</span>
                            {isCurrentToday ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#FF2D78] text-white shadow-2xs">
                                Aktif
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                Tersimpan
                              </span>
                            )}
                          </div>
                          {session.lastTime && (
                            <span className="text-[10px] text-[#FF2D78] font-bold">
                              {formatJakartaTime(session.lastTime)}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                          {session.firstQuery}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-[#0C122C]/10 font-bold">
                          <span className="bg-[#E0F9FF] text-[#0369A1] px-2.5 py-0.5 rounded-full font-black text-[10px] border border-[#BAE6FD]">
                            {session.messages.length} pesan
                          </span>
                          <span className="text-[#FF2D78] font-black group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                            <span>{isSelected ? 'Sedang Dibuka' : 'Buka'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Guide Card */}
            <div className="bg-white rounded-3xl p-5 border-2 border-[#0C122C]/10 shadow-sm">
              <div className="flex flex-col items-center text-center gap-2 mb-3">
                <div className="flex items-center justify-center gap-2 text-[#0C122C]">
                  <div className="w-8 h-8 rounded-2xl bg-[#FFF9D2] text-[#854D0E] flex items-center justify-center font-bold border border-[#FDE047] shadow-2xs shrink-0">
                    <Info className="w-4 h-4" />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0C122C] text-center">
                    Panduan Konsultasi Multimodal
                  </h3>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E0F9FF] text-[#0369A1] border border-[#BAE6FD]">
                  WIB Realtime
                </span>
              </div>
              <ul className="text-[12pt] text-slate-600 space-y-2.5 leading-[1.6]">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF2D78] mt-2.5 shrink-0"></span>
                  <span>
                    Unggah foto halaman kitab, tabel tashrif, atau catatan tangan (JPG, PNG, WEBP, HEIC) untuk ditelaah langsung oleh Musyrif.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B00] mt-2.5 shrink-0"></span>
                  <span>
                    Rekam pertanyaan suara berbahasa Indonesia, Arab fusha, atau campuran keduanya lalu dengarkan pratinjau sebelum dikirim.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00D2FF] mt-2.5 shrink-0"></span>
                  <span>
                    Anda dapat menggabungkan teks + gambar + suara sekaligus dalam satu kiriman, dan seluruh transkripsi tersimpan rapi di{' '}
                    <strong className="text-[#FF2D78]">Riwayat Chat</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* SENTENCE BREAKDOWN VIEW - Tarkib Lab */
        <div className="space-y-6">
          {/* Sentence Input Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#0C122C]/10 shadow-sm">
            <div className="text-center mb-5 max-w-3xl mx-auto">
              <div className="inline-flex items-center justify-center gap-2.5 mb-1.5">
                <div className="w-9 h-9 rounded-2xl bg-[#FFE5EE] text-[#FF2D78] flex items-center justify-center font-bold border border-[#FF2D78]/20 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-[16px] sm:text-[18px] font-bold text-[#0C122C] text-center">
                  Masukkan Kalimat Bahasa Arab untuk Dibedah
                </h3>
              </div>
              <p className="text-[12pt] text-slate-600 leading-[1.55] text-center">
                Ketik kalimat Arab, unggah foto halaman kitab/catatan, rekam suara bacaan atau instruksi, maupun gabungkan ketiganya untuk membedah tarkib, kedudukan kata, tanda i&apos;rab, dan shorofnya.
              </p>
            </div>

            {/* Staged Image / Voice Preview & Errors for Bedah Tarkib */}
            <MultimodalComposerBar
              selectedImage={tarkibImage}
              isProcessingImage={isProcessingTarkibImage}
              onRemoveImage={() => setTarkibImage(null)}
              onZoomImage={(url, fileName) => setLightboxMedia({ url, fileName })}
              isRecording={tarkibVoice.isRecording}
              isPreparingAudio={tarkibVoice.isPreparingAudio}
              elapsedSec={tarkibVoice.elapsedSec}
              recordedAudio={tarkibVoice.recordedAudio}
              onStopRecording={tarkibVoice.stopRecording}
              onCancelRecording={tarkibVoice.cancelRecording}
              onDeleteAudio={tarkibVoice.clearRecordedAudio}
              onReRecordAudio={() => {
                tarkibVoice.clearRecordedAudio();
                tarkibVoice.startRecording();
              }}
              error={tarkibMediaError}
              onDismissError={() => setTarkibMediaError(null)}
              disabled={analyzing}
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-2 flex-1">
                <MultimodalTriggerButtons
                  onSelectImageClick={() => tarkibImageInputRef.current?.click()}
                  onStartRecording={tarkibVoice.startRecording}
                  onStopRecording={tarkibVoice.stopRecording}
                  isRecording={tarkibVoice.isRecording}
                  isProcessingImage={isProcessingTarkibImage}
                  isPreparingAudio={tarkibVoice.isPreparingAudio}
                  disabled={analyzing}
                  micSupported={tarkibVoice.isSupported}
                />

                <input
                  type="text"
                  dir="rtl"
                  lang="ar"
                  value={customSentence}
                  onChange={(e) => handleSentenceInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && canRunTarkib) {
                      e.preventDefault();
                      handleRunAnalysis();
                    }
                  }}
                  placeholder={
                    tarkibImage || tarkibVoice.recordedAudio
                      ? 'Tambahkan instruksi/catatan atau langsung klik Bedah...'
                      : 'Ketik kalimat Arab (misal: كَتَبَ زَيْدٌ الدَّرْسَ) atau gunakan foto/suara...'
                  }
                  className="flex-1 min-w-0 font-arabic text-[15.5pt] leading-[1.8] px-5 py-3 rounded-2xl bg-[#FFFDF5] border-2 border-[#0C122C]/15 text-[#0C122C] focus:bg-white focus:outline-hidden focus:border-[#FF2D78] focus:ring-2 focus:ring-[#FF2D78]/20 text-right placeholder:text-slate-400 placeholder:text-[12pt] placeholder:font-sans transition-all"
                  disabled={analyzing}
                />
              </div>

              <button
                type="button"
                onClick={() => handleRunAnalysis()}
                disabled={!canRunTarkib}
                className="px-7 py-3.5 rounded-2xl bg-[#FF2D78] hover:bg-[#E02468] text-white font-bold text-[12pt] shadow-md shadow-[#FF2D78]/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
              >
                <Layers className={`w-4 h-4 ${analyzing ? 'animate-spin' : ''}`} />
                <span>{analyzing ? 'Menganalisis...' : "Bedah I'rab Sekarang"}</span>
              </button>
            </div>

            {/* Quick Example Chips */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
              <span className="text-[12pt] font-bold text-slate-600">Contoh Kalimat Populer:</span>
              {[
                'كَتَبَ زَيْدٌ الدَّرْسَ',
                'جَاءَ زَيْدٌ عَالِمًا',
                'إِنَّ الْعِلْمَ نُورٌ',
                'ضَرَبَ زَيْدٌ عَمْرًا',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  dir="rtl"
                  lang="ar"
                  onClick={() => handleSentenceInputChange(sample)}
                  className="px-3.5 py-1 rounded-full bg-[#FFF9D2] hover:bg-[#FEF08A] text-[#854D0E] border-2 border-[#FDE047] font-arabic text-[15.5pt] leading-[1.6] transition-all cursor-pointer shadow-2xs hover:scale-105"
                  title="Gunakan contoh kalimat ini"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Disambiguation / Confirmation Panel when multiple sentences or uncertain reading */}
          {pendingConfirmation && (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#00D2FF] shadow-md space-y-4">
              <div className="text-center max-w-2xl mx-auto space-y-1.5">
                <div className="inline-flex items-center justify-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-[#E0F9FF] text-[#0369A1] flex items-center justify-center shrink-0 border border-[#BAE6FD]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFF9D2] text-[#854D0E] border border-[#FDE047]">
                    Konfirmasi Kalimat Hasil Baca
                  </span>
                </div>
                <h4 className="text-[16px] sm:text-[18px] font-bold text-[#0C122C] text-center">
                  Pilih atau Sempurnakan Kalimat Sebelum Dibedah
                </h4>
                <p className="text-[12pt] text-slate-600 leading-[1.55] text-center">
                  {pendingConfirmation.ambiguityReason}
                </p>
              </div>

              {(pendingConfirmation.primaryTranscript || pendingConfirmation.visualSummary) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pendingConfirmation.primaryTranscript && (
                    <div className="p-3.5 rounded-2xl bg-[#E0F9FF] border border-[#BAE6FD] text-[#0369A1]">
                      <div className="flex items-center justify-center gap-1.5 font-bold uppercase text-xs mb-1 text-center">
                        <Mic className="w-3.5 h-3.5" />
                        <span>Transkripsi Suara Terdengar</span>
                      </div>
                      <BilingualParagraphs
                        text={pendingConfirmation.primaryTranscript}
                        latinClassName="text-[12pt] leading-[1.55] text-[#0C122C]"
                        arabicClassName="arabic-text text-[#0C122C]"
                      />
                    </div>
                  )}
                  {pendingConfirmation.visualSummary && (
                    <div className="p-3.5 rounded-2xl bg-[#FFF9D2] border border-[#FDE047] text-[#854D0E]">
                      <div className="flex items-center justify-center gap-1.5 font-bold uppercase text-xs mb-1 text-center">
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Ringkasan Bacaan Gambar</span>
                      </div>
                      <p className="text-[12pt] leading-[1.55] text-[#713F12]">
                        <BilingualInlineText text={pendingConfirmation.visualSummary} />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {pendingConfirmation.detectedSentences.length > 0 && (
                <div>
                  <span className="text-[12pt] font-bold text-[#0C122C] block mb-2 text-center">
                    Kalimat Arab yang Terdeteksi ({pendingConfirmation.detectedSentences.length}):
                  </span>
                  <div className="flex flex-wrap justify-center gap-2">
                    {pendingConfirmation.detectedSentences.map((sent, idx) => {
                      const isPicked = confirmationDraftSentence.trim() === sent.trim();
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setConfirmationDraftSentence(sent)}
                          dir="rtl"
                          lang="ar"
                          className={`px-4 py-2 rounded-2xl border-2 font-arabic text-[15.5pt] leading-[1.7] transition-all cursor-pointer ${
                            isPicked
                              ? 'bg-[#0C122C] text-[#FFD233] border-[#FF2D78] shadow-sm'
                              : 'bg-[#FFFDF5] hover:bg-[#FFE5EE] text-[#0C122C] border-[#0C122C]/15'
                          }`}
                        >
                          {sent}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label className="text-[12pt] font-bold text-[#0C122C] block mb-1.5">
                  Periksa atau Sunting Kalimat Arab (beserta harakat bila perlu):
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    dir="rtl"
                    lang="ar"
                    value={confirmationDraftSentence}
                    onChange={(e) => setConfirmationDraftSentence(e.target.value)}
                    className="flex-1 font-arabic text-[15.5pt] leading-[1.8] px-5 py-3 rounded-2xl bg-[#FFFDF5] border-2 border-[#0C122C]/20 text-[#0C122C] text-right focus:bg-white focus:outline-hidden focus:border-[#FF2D78]"
                    placeholder="تأكد من صحة الجملة هنا..."
                    disabled={analyzing}
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPendingConfirmation(null)}
                      disabled={analyzing}
                      className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[12pt] cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmTarkibSentence}
                      disabled={analyzing || !confirmationDraftSentence.trim()}
                      className="px-6 py-3 rounded-2xl bg-[#FF2D78] hover:bg-[#E02468] text-white font-bold text-[12pt] shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Bedah I&apos;rab Kalimat Terpilih</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Alert (Retains Previous Result) */}
          {analysisError && (
            <div className="p-4 sm:p-5 rounded-3xl bg-rose-50 border-2 border-rose-200 text-rose-800 flex items-start gap-3 shadow-2xs">
              <Info className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div className="text-[12pt] leading-[1.55]">
                <p className="font-bold">Kendala Pemrosesan</p>
                <p className="mt-0.5">{analysisError}</p>
                {analysisResult && (
                  <p className="mt-1.5 text-rose-700 text-[12pt]">
                    Hasil analisis sebelumnya untuk kalimat &quot;
                    <span dir="rtl" lang="ar" className="arabic-inline font-bold">
                      {analysisResult.sentence}
                    </span>
                    &quot; tetap dipertahankan dan ditampilkan di bawah.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Loading Indicator */}
          {analyzing && (
            <div className="p-4 rounded-3xl bg-[#FFF9D2] border-2 border-[#FDE047] text-[#854D0E] flex items-center gap-3 animate-pulse shadow-2xs">
              <div className="w-5 h-5 border-2 border-[#FF2D78] border-t-transparent rounded-full animate-spin shrink-0"></div>
              <p className="text-[12pt] font-bold">
                Sedang membaca input multimodal dan membedah tarkib kata demi kata... Mohon tunggu sejenak.
              </p>
            </div>
          )}

          {/* Initial State when no analysis yet */}
          {!analysisResult && !analyzing && !analysisError && !pendingConfirmation && (
            <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-[#0C122C]/15 text-center text-slate-600">
              <div className="w-12 h-12 rounded-2xl bg-[#FFE5EE] text-[#FF2D78] mx-auto flex items-center justify-center mb-3 border border-[#FF2D78]/20">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-[16px] font-bold text-[#0C122C] text-center">
                Belum Ada Kalimat yang Dianalisis
              </h4>
              <p className="text-[12pt] text-slate-600 mt-1.5 max-w-lg mx-auto leading-[1.55] text-center">
                Ketik kalimat bahasa Arab, unggah foto kitab/soal, atau rekam suara di atas, lalu tekan{' '}
                <strong className="text-[#FF2D78]">&quot;Bedah I&apos;rab Sekarang&quot;</strong> untuk memulai telaah gramatikal.
              </p>
            </div>
          )}

          {/* Analysis Output Section */}
          {analysisResult && (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-[#0C122C]/10 shadow-sm space-y-6">
              {/* Source transcript / visual summary notice if analyzed from multimodal input */}
              {(analysisResult.sourceTranscript || analysisResult.visualSummary) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysisResult.sourceTranscript && (
                    <div className="px-4 py-3 rounded-2xl bg-[#E0F9FF] border border-[#BAE6FD] text-[#0369A1]">
                      <span className="font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-1.5 mb-1 text-center">
                        <Mic className="w-3.5 h-3.5" />
                        <span>Transkripsi Suara Sumber</span>
                      </span>
                      <BilingualParagraphs
                        text={analysisResult.sourceTranscript}
                        latinClassName="text-[12pt] leading-[1.55] text-[#0C122C]"
                        arabicClassName="arabic-text text-[#0C122C]"
                      />
                    </div>
                  )}
                  {analysisResult.visualSummary && (
                    <div className="px-4 py-3 rounded-2xl bg-[#FFF9D2] border border-[#FDE047] text-[#854D0E]">
                      <span className="font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-1.5 mb-1 text-center">
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Konteks Gambar Sumber</span>
                      </span>
                      <p className="text-[12pt] leading-[1.55] text-[#713F12]">
                        <BilingualInlineText text={analysisResult.visualSummary} />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Notice if user changed input but hasn't clicked analyze */}
              {customSentence.trim() &&
                analyzedSentence &&
                customSentence.trim() !== analyzedSentence && (
                  <div className="px-4 py-2.5 rounded-2xl bg-[#FFF9D2] text-[#854D0E] text-[12pt] flex flex-col sm:flex-row sm:items-center justify-between gap-1 border border-[#FDE047]">
                    <span>
                      Menampilkan hasil analisis untuk:{' '}
                      <strong dir="rtl" lang="ar" className="arabic-inline text-[#0C122C] font-bold">
                        {analysisResult.sentence}
                      </strong>
                    </span>
                    <span className="text-[#BE123C] text-xs font-bold">
                      Tekan tombol &quot;Bedah I&apos;rab Sekarang&quot; untuk memproses kalimat baru
                    </span>
                  </div>
                )}

              {/* Top Summary Banner */}
              <div className="flex flex-col items-center text-center gap-3 p-6 rounded-3xl bg-gradient-to-r from-[#0C122C] via-[#161F46] to-[#0A0F24] border-2 border-[#FFD233] text-white shadow-md">
                <span className="text-[12pt] font-bold uppercase tracking-wider text-[#FFD233] block text-center">
                  Struktur Sintaksis Umum
                </span>
                <h4 className="text-[16px] sm:text-[18px] font-bold text-white text-center">
                  <BilingualInlineText text={analysisResult.overallGrammar || 'Jumlah Kalimat Mufidah'} />
                </h4>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-[22pt] sm:text-[26pt] leading-[1.75] font-bold text-[#FFD233] text-center w-full [unicode-bidi:plaintext]"
                >
                  {analysisResult.sentence}
                </p>
                <p className="text-[12pt] text-slate-200 leading-[1.55] text-center max-w-2xl">
                  &quot;{analysisResult.translation}&quot;
                </p>
              </div>

              {/* Word by Word Cards */}
              <div>
                <h4 className="text-[16px] font-bold text-[#0C122C] mb-4 flex items-center justify-center gap-2 text-center">
                  <span>Rincian Gramatikal Kata Demi Kata (Tarkib &amp; Shorof)</span>
                  <span className="px-3 py-0.5 rounded-full text-xs bg-[#FFE5EE] text-[#BE123C] font-bold border border-[#FECDD3]">
                    {analysisResult.words?.length || 0} Kata
                  </span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {analysisResult.words?.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-3xl border-2 border-[#0C122C]/10 bg-white hover:border-[#FF2D78] hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Word Heading - Separated Latin Header & RTL Arabic Word */}
                        <div className="border-b-2 border-slate-100 pb-3 mb-3 space-y-1">
                          <div className="text-[12pt] font-bold text-slate-500 text-center">
                            Kata #{idx + 1}
                          </div>
                          <div
                            dir="rtl"
                            lang="ar"
                            className="arabic-text text-[18pt] leading-[1.7] font-bold text-[#0C122C]"
                          >
                            {item.word}
                          </div>
                        </div>

                        {/* Badges for Type & Case */}
                        <div className="flex flex-wrap justify-center gap-1.5 mb-3">
                          <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#E0F9FF] text-[#0369A1] border border-[#BAE6FD]">
                            {item.type}
                          </span>
                          {(() => {
                            const c = (item.irabCase || '').toLowerCase();
                            let badgeCls = 'bg-[#E0F9FF] text-[#0284C7] border-[#38BDF8]';
                            if (c.includes('manshub') || c.includes('nashab') || c.includes('fathah')) {
                              badgeCls = 'bg-[#FFF9D2] text-[#A16207] border-[#FACC15]';
                            } else if (
                              c.includes('majrur') ||
                              c.includes('jar') ||
                              c.includes('kasrah') ||
                              c.includes('khafadh')
                            ) {
                              badgeCls = 'bg-[#F3E8FF] text-[#7E22CE] border-[#D8B4FE]';
                            } else if (
                              c.includes('majzum') ||
                              c.includes('jazm') ||
                              c.includes('sukun')
                            ) {
                              badgeCls = 'bg-[#FFE5EE] text-[#BE123C] border-[#FDA4AF]';
                            } else if (c.includes('mabni')) {
                              badgeCls = 'bg-slate-100 text-slate-800 border-slate-200';
                            }
                            return (
                              <span
                                className={`px-3 py-0.5 rounded-full text-xs font-bold border ${badgeCls}`}
                              >
                                {item.irabCase}
                              </span>
                            );
                          })()}
                        </div>

                        {/* Details */}
                        <div className="space-y-2.5 text-[12pt] leading-[1.6]">
                          <div>
                            <span className="text-slate-500 block font-bold">Kedudukan (Tarkib):</span>
                            <span className="font-bold text-[#0C122C]">
                              <BilingualInlineText text={item.position} />
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block font-bold">Tanda I&apos;rab:</span>
                            <span className="text-slate-800">
                              <BilingualInlineText text={item.marker} />
                            </span>
                          </div>
                          {item.morphology && (
                            <div>
                              <span className="text-slate-500 block font-bold">Tinjauan Shorof:</span>
                              <span className="text-[#854D0E] bg-[#FFF9D2] px-2.5 py-1 rounded-xl border border-[#FDE047] inline-block mt-0.5">
                                <BilingualInlineText text={item.morphology} />
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Explanation */}
                      <div className="mt-4 pt-3 border-t border-slate-100 text-[12pt] text-slate-700 leading-[1.6]">
                        <span className="font-bold text-[#0C122C]">Kaidah: </span>
                        <BilingualInlineText text={item.explanation} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kitab Turats Reference Card */}
              {analysisResult.kitabReference && (
                <div className="p-4 sm:p-5 rounded-3xl bg-[#FFF9D2] border-2 border-[#FDE047] text-[#854D0E] text-center space-y-1.5 shadow-2xs">
                  <div className="inline-flex items-center justify-center gap-2">
                    <div className="w-8 h-8 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <h5 className="text-[16px] font-bold text-[#854D0E] text-center">
                      Rujukan Kitab Turats Mu&apos;tamad
                    </h5>
                  </div>
                  <p className="text-[12pt] text-[#713F12] leading-[1.6] text-center">
                    <BilingualInlineText text={analysisResult.kitabReference} />
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Lightbox Modal for Enlarged Image Previews */}
      <ImageLightboxModal
        imageUrl={lightboxMedia?.url || null}
        fileName={lightboxMedia?.fileName}
        caption={lightboxMedia?.caption}
        onClose={() => setLightboxMedia(null)}
      />
    </div>
  );
};

import {
  AskNahwuResponse,
  BedahTarkibResponse,
  MultimodalMediaInput,
  SentenceAnalysisResult,
} from '../types';

export interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
  transcription?: string;
}

export async function askNahwuAiMultimodal(
  message: string,
  history: ChatHistoryTurn[] = [],
  topic: string = 'umum',
  attachments: MultimodalMediaInput[] = []
): Promise<AskNahwuResponse> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history,
      topic,
      attachments: attachments.map((att) => ({
        id: att.id,
        kind: att.kind,
        mimeType: att.mimeType,
        base64Data: att.base64Data,
        fileName: att.fileName,
        sizeBytes: att.sizeBytes,
        durationSec: att.durationSec,
      })),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data?.error || `Gagal menghubungi layanan Tanya Musyrif (Status ${res.status}).`
    );
  }

  return {
    reply: data.reply || 'Maaf, tidak ada respon yang diterima.',
    audioTranscription: data.audioTranscription || undefined,
    imageSummary: data.imageSummary || undefined,
  };
}

export async function askNahwuAi(
  message: string,
  history: ChatHistoryTurn[] = [],
  topic: string = 'umum'
): Promise<string> {
  const res = await askNahwuAiMultimodal(message, history, topic, []);
  return res.reply;
}

export async function analyzeArabicSentenceMultimodal(params: {
  sentence?: string;
  attachments?: MultimodalMediaInput[];
  confirmed?: boolean;
}): Promise<BedahTarkibResponse> {
  const cleanSentence = (params.sentence || '').trim();
  const attachments = params.attachments || [];

  if (!cleanSentence && attachments.length === 0) {
    throw new Error(
      'Masukkan kalimat bahasa Arab, unggah foto kitab/catatan, atau rekam suara terlebih dahulu.'
    );
  }

  const res = await fetch('/api/analyze-sentence', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sentence: cleanSentence,
      confirmed: Boolean(params.confirmed),
      attachments: attachments.map((att) => ({
        id: att.id,
        kind: att.kind,
        mimeType: att.mimeType,
        base64Data: att.base64Data,
        fileName: att.fileName,
        sizeBytes: att.sizeBytes,
        durationSec: att.durationSec,
      })),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Gagal menganalisis kalimat (Status: ${res.status})`);
  }

  if (data?.status === 'needs_confirmation') {
    return data as BedahTarkibResponse;
  }

  if (data?.status === 'analyzed' && data.result && Array.isArray(data.result.words)) {
    return data as BedahTarkibResponse;
  }

  if (data && Array.isArray(data.words) && data.words.length > 0) {
    return {
      status: 'analyzed',
      result: data as SentenceAnalysisResult,
    };
  }

  throw new Error('Format hasil analisis yang diterima dari server tidak valid.');
}

export async function analyzeArabicSentence(sentence: string): Promise<SentenceAnalysisResult> {
  const response = await analyzeArabicSentenceMultimodal({ sentence, confirmed: true });
  if (response.status === 'analyzed') {
    return response.result;
  }
  throw new Error('Kalimat memerlukan konfirmasi terlebih dahulu.');
}

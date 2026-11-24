import React, { useEffect, useRef, useState } from 'react';
import { ChatAttachmentMeta } from '../types';
import { getLocalMediaBlob } from '../utils/mediaStorage';
import { formatReadableBytes } from '../utils/mediaUpload';
import { formatAudioDuration } from '../hooks/useVoiceRecorder';
import { BilingualInlineText, BilingualParagraphs } from './BilingualText';
import { Image as ImageIcon, Mic, Play, Pause, ZoomIn, FileAudio, AlertCircle } from 'lucide-react';

interface ChatMediaAttachmentViewProps {
  userId: string;
  attachments?: ChatAttachmentMeta[];
  transcription?: string;
  isUserBubble?: boolean;
  onZoomImage?: (url: string, fileName?: string, caption?: string) => void;
}

interface HydratedPlayerProps {
  audioUrl: string;
  durationHint?: number;
  isUserBubble?: boolean;
}

const HistoryAudioPlayer: React.FC<HydratedPlayerProps> = ({
  audioUrl,
  durationHint = 0,
  isUserBubble,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [duration, setDuration] = useState(durationHint);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    const nextTime = Number(e.target.value);
    setCurrentSec(nextTime);
    if (el && Number.isFinite(nextTime)) {
      el.currentTime = nextTime;
    }
  };

  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : Math.max(durationHint, 1);

  return (
    <div
      className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl border ${
        isUserBubble
          ? 'bg-[#161F46] border-white/20 text-white'
          : 'bg-[#FFFDF5] border-[#0C122C]/15 text-[#0C122C]'
      }`}
    >
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentSec(0);
        }}
      />
      <button
        type="button"
        onClick={togglePlay}
        className="w-8 h-8 rounded-full bg-[#FF2D78] hover:bg-[#E02468] text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
        aria-label={isPlaying ? 'Jeda rekaman suara' : 'Putar rekaman suara'}
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
      </button>
      <div className="flex-1 min-w-[110px]">
        <input
          type="range"
          min={0}
          max={safeDuration}
          step={0.1}
          value={Math.min(currentSec, safeDuration)}
          onChange={handleSeek}
          className="w-full accent-[#FF2D78] h-1.5 cursor-pointer"
          aria-label="Progres pemutaran audio"
        />
        <div
          className={`flex justify-between text-[10px] font-bold mt-0.5 ${
            isUserBubble ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          <span>{formatAudioDuration(currentSec)}</span>
          <span>{formatAudioDuration(safeDuration)}</span>
        </div>
      </div>
    </div>
  );
};

export const ChatMediaAttachmentView: React.FC<ChatMediaAttachmentViewProps> = ({
  userId,
  attachments,
  transcription,
  isUserBubble = false,
  onZoomImage,
}) => {
  const [hydratedUrls, setHydratedUrls] = useState<Record<string, string | null>>({});

  useEffect(() => {
    if (!attachments || attachments.length === 0) return;
    let active = true;
    const createdUrls: string[] = [];

    const loadAll = async () => {
      const nextMap: Record<string, string | null> = {};
      for (const att of attachments) {
        const blob = await getLocalMediaBlob(userId, att.id);
        if (blob) {
          const objUrl = URL.createObjectURL(blob);
          createdUrls.push(objUrl);
          nextMap[att.id] = objUrl;
        } else {
          nextMap[att.id] = null;
        }
      }
      if (active) {
        setHydratedUrls(nextMap);
      }
    };

    loadAll();

    return () => {
      active = false;
      createdUrls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
    };
  }, [userId, attachments]);

  const effectiveTranscription =
    transcription ||
    attachments?.find((a) => a.kind === 'audio' && a.transcription)?.transcription ||
    '';

  if ((!attachments || attachments.length === 0) && !effectiveTranscription) {
    return null;
  }

  return (
    <div className="space-y-2.5 mb-3">
      {attachments?.map((att) => {
        const mediaUrl = hydratedUrls[att.id];
        const isLoadingMedia = !(att.id in hydratedUrls);

        if (att.kind === 'image') {
          return (
            <div
              key={att.id}
              className={`rounded-2xl overflow-hidden border ${
                isUserBubble
                  ? 'bg-[#161F46] border-white/20'
                  : 'bg-[#FFFDF5] border-[#0C122C]/15'
              }`}
            >
              {isLoadingMedia ? (
                <div className="p-3 text-[11px] font-bold opacity-75">Memuat pratinjau gambar...</div>
              ) : mediaUrl ? (
                <button
                  type="button"
                  onClick={() => onZoomImage?.(mediaUrl, att.fileName, att.visualSummary)}
                  className="relative group block w-full text-left cursor-pointer"
                  title="Klik untuk memperbesar gambar"
                >
                  <img
                    src={mediaUrl}
                    alt={att.fileName}
                    className="w-full max-h-56 object-cover bg-white"
                  />
                  <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-[#0C122C]/80 text-white text-[10px] font-black flex items-center gap-1 opacity-90 group-hover:bg-[#FF2D78] transition-colors">
                    <ZoomIn className="w-3 h-3" />
                    <span>Perbesar</span>
                  </span>
                </button>
              ) : (
                <div
                  className={`p-3 flex items-start gap-2.5 text-xs ${
                    isUserBubble ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <ImageIcon className="w-4 h-4 text-[#00D2FF] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="font-black truncate">{att.fileName}</p>
                    <p className="text-[11px] opacity-80 mt-0.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>
                        Foto ({formatReadableBytes(att.sizeBytes)}) tersimpan di penyimpanan lokal perangkat asal.
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {att.visualSummary && (
                <div
                  className={`px-3 py-2 text-[12pt] leading-[1.55] border-t ${
                    isUserBubble
                      ? 'border-white/10 text-slate-200 bg-[#0C122C]/60'
                      : 'border-[#0C122C]/10 text-slate-700 bg-white'
                  }`}
                >
                  <span className="font-bold text-[#FFD233]">Terbaca pada gambar: </span>
                  <BilingualInlineText text={att.visualSummary} />
                </div>
              )}
            </div>
          );
        }

        // Audio attachment
        return (
          <div key={att.id} className="space-y-1.5">
            {isLoadingMedia ? (
              <div className="px-3 py-2 rounded-2xl bg-white/10 text-[11px] font-bold">
                Memuat pemutar rekaman suara...
              </div>
            ) : mediaUrl ? (
              <HistoryAudioPlayer
                audioUrl={mediaUrl}
                durationHint={att.durationSec || 0}
                isUserBubble={isUserBubble}
              />
            ) : (
              <div
                className={`px-3 py-2.5 rounded-2xl border flex items-center gap-2 text-xs ${
                  isUserBubble
                    ? 'bg-[#161F46] border-white/20 text-slate-200'
                    : 'bg-[#FFFDF5] border-[#0C122C]/15 text-slate-600'
                }`}
              >
                <FileAudio className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <div className="min-w-0">
                  <p className="font-black text-[11px]">
                    Pesan Suara ({att.durationSec ? formatAudioDuration(att.durationSec) : 'Audio'})
                  </p>
                  <p className="text-[10px] opacity-80">
                    File audio tersimpan di peramban perangkat asal; transkripsi tetap tersedia di bawah.
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {effectiveTranscription && (
        <div
          className={`px-3.5 py-2.5 rounded-2xl border text-[12pt] leading-[1.55] ${
            isUserBubble
              ? 'bg-[#161F46]/90 border-[#FFD233]/40 text-white'
              : 'bg-[#E0F9FF] border-[#BAE6FD] text-[#0369A1]'
          }`}
        >
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-90 mb-1 text-center">
            <Mic className="w-3.5 h-3.5 text-[#FFD233]" />
            <span>Transkripsi Suara Dikenali</span>
          </div>
          <BilingualParagraphs
            text={effectiveTranscription}
            latinClassName={`text-[12pt] leading-[1.55] ${
              isUserBubble ? 'text-white' : 'text-[#0C122C]'
            }`}
            arabicClassName={`arabic-text ${
              isUserBubble ? 'text-[#FFD233]' : 'text-[#0C122C]'
            }`}
            spaceClassName="space-y-1"
          />
        </div>
      )}
    </div>
  );
};

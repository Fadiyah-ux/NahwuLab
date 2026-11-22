import React, { useRef, useState } from 'react';
import {
  Camera,
  Mic,
  Square,
  Play,
  Pause,
  Trash2,
  RotateCcw,
  X,
  ZoomIn,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PreparedImageMedia, formatReadableBytes } from '../utils/mediaUpload';
import {
  PreparedAudioMedia,
  MAX_RECORDING_SEC,
  formatAudioDuration,
} from '../hooks/useVoiceRecorder';

interface MultimodalTriggerButtonsProps {
  onSelectImageClick: () => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  isRecording: boolean;
  isProcessingImage: boolean;
  isPreparingAudio: boolean;
  disabled?: boolean;
  micSupported?: boolean;
}

export const MultimodalTriggerButtons: React.FC<MultimodalTriggerButtonsProps> = ({
  onSelectImageClick,
  onStartRecording,
  onStopRecording,
  isRecording,
  isProcessingImage,
  isPreparingAudio,
  disabled = false,
  micSupported = true,
}) => {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={onSelectImageClick}
        disabled={disabled || isProcessingImage || isRecording}
        title="Unggah foto kitab, catatan, atau gambar kalimat Arab"
        aria-label="Unggah gambar"
        className="w-11 h-11 rounded-full bg-[#E0F9FF] hover:bg-[#BAE6FD] text-[#0369A1] border-2 border-[#38BDF8]/60 flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0 active:scale-95"
      >
        {isProcessingImage ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Camera className="w-4 h-4" />
        )}
      </button>

      <button
        type="button"
        onClick={isRecording ? onStopRecording : onStartRecording}
        disabled={disabled || isPreparingAudio || !micSupported}
        title={
          !micSupported
            ? 'Peramban belum mendukung rekam suara'
            : isRecording
            ? 'Selesai merekam suara'
            : 'Rekam pertanyaan atau kalimat suara'
        }
        aria-label={isRecording ? 'Berhenti merekam suara' : 'Rekam suara'}
        className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0 active:scale-95 ${
          isRecording
            ? 'bg-[#FF2D78] text-white border-[#0C122C] animate-pulse shadow-md'
            : 'bg-[#FFF9D2] hover:bg-[#FEF08A] text-[#854D0E] border-[#FACC15]'
        }`}
      >
        {isPreparingAudio ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : isRecording ? (
          <Square className="w-4 h-4 fill-current" />
        ) : (
          <Mic className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};

interface MultimodalComposerBarProps {
  selectedImage: PreparedImageMedia | null;
  isProcessingImage: boolean;
  onRemoveImage: () => void;
  onZoomImage: (url: string, fileName?: string) => void;
  isRecording: boolean;
  isPreparingAudio: boolean;
  elapsedSec: number;
  recordedAudio: PreparedAudioMedia | null;
  onStopRecording: () => void;
  onCancelRecording: () => void;
  onDeleteAudio: () => void;
  onReRecordAudio: () => void;
  error: string | null;
  onDismissError: () => void;
  disabled?: boolean;
}

export const MultimodalComposerBar: React.FC<MultimodalComposerBarProps> = ({
  selectedImage,
  isProcessingImage,
  onRemoveImage,
  onZoomImage,
  isRecording,
  isPreparingAudio,
  elapsedSec,
  recordedAudio,
  onStopRecording,
  onCancelRecording,
  onDeleteAudio,
  onReRecordAudio,
  error,
  onDismissError,
  disabled = false,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [actualDuration, setActualDuration] = useState(0);

  const hasContent =
    Boolean(selectedImage) ||
    isProcessingImage ||
    isRecording ||
    isPreparingAudio ||
    Boolean(recordedAudio) ||
    Boolean(error);

  if (!hasContent) return null;

  const togglePlayPreview = () => {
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
    const val = Number(e.target.value);
    setCurrentSec(val);
    if (el && Number.isFinite(val)) {
      el.currentTime = val;
    }
  };

  const previewDuration =
    Number.isFinite(actualDuration) && actualDuration > 0
      ? actualDuration
      : recordedAudio?.durationSec || 1;

  return (
    <div className="mb-3 space-y-2.5">
      {/* Validation / Permission Error Alert */}
      {error && (
        <div className="px-3.5 py-2.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 flex items-start justify-between gap-2 text-xs">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span className="font-bold leading-relaxed">{error}</span>
          </div>
          <button
            type="button"
            onClick={onDismissError}
            className="p-1 rounded-full hover:bg-rose-100 text-rose-500 cursor-pointer shrink-0"
            aria-label="Tutup peringatan"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Optimizing Image Spinner */}
      {isProcessingImage && (
        <div className="px-3.5 py-2.5 rounded-2xl bg-[#E0F9FF] border-2 border-[#BAE6FD] text-[#0369A1] flex items-center gap-2 text-xs font-bold">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Memvalidasi &amp; mengoptimasi gambar agar tulisan Arab dan harakat tetap tajam...</span>
        </div>
      )}

      {/* Live Recording Bar */}
      {isRecording && (
        <div className="px-4 py-3 rounded-2xl bg-[#FFE5EE] border-2 border-[#FF2D78] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-[#FF2D78] animate-ping shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#0C122C]">Merekam Suara...</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0C122C] text-[#FFD233] text-[11px] font-black tabular-nums">
                  {formatAudioDuration(elapsedSec)} / {formatAudioDuration(MAX_RECORDING_SEC)}
                </span>
              </div>
              <p className="text-[11px] font-semibold text-[#881337]">
                Silakan ucapkan pertanyaan Indonesia, kalimat Arab, atau campuran keduanya.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancelRecording}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 text-[#0C122C] border border-[#0C122C]/20 text-xs font-black cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onStopRecording}
              className="px-4 py-1.5 rounded-full bg-[#FF2D78] hover:bg-[#E02468] text-white text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Selesai Rekam</span>
            </button>
          </div>
        </div>
      )}

      {isPreparingAudio && (
        <div className="px-3.5 py-2.5 rounded-2xl bg-[#FFF9D2] border-2 border-[#FDE047] text-[#854D0E] flex items-center gap-2 text-xs font-bold">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Menyiapkan pratinjau rekaman suara...</span>
        </div>
      )}

      {/* Staged Attachments Row (Image Preview + Audio Preview Player) */}
      {(selectedImage || recordedAudio) && (
        <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
          {selectedImage && (
            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#FFFDF5] border-2 border-[#00D2FF] shadow-2xs max-w-full sm:max-w-xs">
              <button
                type="button"
                onClick={() => onZoomImage(selectedImage.objectUrl, selectedImage.fileName)}
                className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#0C122C]/15 shrink-0 group cursor-pointer"
                title="Klik untuk memperbesar pratinjau"
              >
                <img
                  src={selectedImage.objectUrl}
                  alt={selectedImage.fileName}
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-[#0C122C]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-black text-[#0C122C] truncate">{selectedImage.fileName}</p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {formatReadableBytes(selectedImage.sizeBytes)} • {selectedImage.width}×{selectedImage.height}px
                </p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E0F9FF] text-[#0369A1] text-[10px] font-black">
                  Siap dikirim
                </span>
              </div>

              <button
                type="button"
                onClick={onRemoveImage}
                disabled={disabled}
                className="p-1.5 rounded-full hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer disabled:opacity-50"
                title="Hapus gambar"
                aria-label="Hapus gambar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {recordedAudio && !isRecording && (
            <div className="flex-1 min-w-[240px] flex items-center gap-2.5 p-2.5 rounded-2xl bg-[#FFF9D2] border-2 border-[#FACC15] shadow-2xs">
              <audio
                ref={audioRef}
                src={recordedAudio.objectUrl}
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const d = e.currentTarget.duration;
                  if (Number.isFinite(d) && d > 0) setActualDuration(d);
                }}
                onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
                onEnded={() => {
                  setIsPlaying(false);
                  setCurrentSec(0);
                }}
              />

              <button
                type="button"
                onClick={togglePlayPreview}
                disabled={disabled}
                className="w-9 h-9 rounded-full bg-[#FF2D78] hover:bg-[#E02468] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs disabled:opacity-50"
                aria-label={isPlaying ? 'Jeda pratinjau suara' : 'Putar pratinjau suara'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-[11px] font-black text-[#854D0E] mb-0.5">
                  <span>Pratinjau Suara</span>
                  <span className="tabular-nums">
                    {formatAudioDuration(currentSec)} / {formatAudioDuration(previewDuration)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={previewDuration}
                  step={0.1}
                  value={Math.min(currentSec, previewDuration)}
                  onChange={handleSeek}
                  className="w-full accent-[#FF2D78] h-1.5 cursor-pointer"
                  aria-label="Progres pratinjau suara"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentSec(0);
                  onReRecordAudio();
                }}
                disabled={disabled}
                className="p-1.5 rounded-full bg-white hover:bg-[#FFE5EE] text-[#0C122C] border border-[#0C122C]/15 cursor-pointer disabled:opacity-50"
                title="Rekam ulang suara"
                aria-label="Rekam ulang"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentSec(0);
                  onDeleteAudio();
                }}
                disabled={disabled}
                className="p-1.5 rounded-full bg-white hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer disabled:opacity-50"
                title="Hapus rekaman suara"
                aria-label="Hapus rekaman"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

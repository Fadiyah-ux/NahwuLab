import { useState, useRef, useEffect, useCallback } from 'react';
import { MultimodalMediaInput } from '../types';
import { blobToBase64 } from '../utils/mediaUpload';

export const MIN_RECORDING_SEC = 0.8;
export const MAX_RECORDING_SEC = 120;
export const MAX_AUDIO_BYTES = 10 * 1024 * 1024; // 10 MB

export interface PreparedAudioMedia extends MultimodalMediaInput {
  kind: 'audio';
  blob: Blob;
  objectUrl: string;
  durationSec: number;
}

const MIME_CANDIDATES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
  'audio/ogg;codecs=opus',
  'audio/wav',
];

function detectSupportedAudioMime(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  return MIME_CANDIDATES.find((mime) => {
    try {
      return MediaRecorder.isTypeSupported(mime);
    } catch {
      return false;
    }
  });
}

function getExtensionFromAudioMime(mime: string): string {
  const lower = mime.toLowerCase();
  if (lower.includes('mp4') || lower.includes('m4a')) return 'm4a';
  if (lower.includes('ogg')) return 'ogg';
  if (lower.includes('wav')) return 'wav';
  if (lower.includes('mp3') || lower.includes('mpeg')) return 'mp3';
  return 'webm';
}

export function formatAudioDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useVoiceRecorder(onError?: (message: string) => void) {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [recordedAudio, setRecordedAudio] = useState<PreparedAudioMedia | null>(null);
  const [isPreparingAudio, setIsPreparingAudio] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const cancelledRef = useRef<boolean>(false);

  const isSupported =
    typeof window !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const stopTracks = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {}
      });
      mediaStreamRef.current = null;
    }
  }, []);

  const clearRecordedAudio = useCallback(() => {
    setRecordedAudio((prev) => {
      if (prev?.objectUrl) {
        try {
          URL.revokeObjectURL(prev.objectUrl);
        } catch {}
      }
      return null;
    });
  }, []);

  useEffect(() => {
    return () => {
      stopTracks();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          cancelledRef.current = true;
          mediaRecorderRef.current.stop();
        } catch {}
      }
    };
  }, [stopTracks]);

  const stopRecording = useCallback(() => {
    cancelledRef.current = false;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (err) {
        console.warn('Error stopping MediaRecorder:', err);
        stopTracks();
        setIsRecording(false);
      }
    } else {
      stopTracks();
      setIsRecording(false);
    }
  }, [stopTracks]);

  const cancelRecording = useCallback(() => {
    cancelledRef.current = true;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }
    stopTracks();
    setIsRecording(false);
    setElapsedSec(0);
  }, [stopTracks]);

  const startRecording = useCallback(async () => {
    if (!isSupported) {
      onError?.(
        'Peramban Anda belum mendukung perekaman suara langsung. Gunakan Chrome, Edge, Safari, atau Firefox versi terbaru.'
      );
      return;
    }

    if (isRecording || isPreparingAudio) return;

    clearRecordedAudio();
    chunksRef.current = [];
    cancelledRef.current = false;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const selectedMime = detectSupportedAudioMime();
      const recorder = selectedMime
        ? new MediaRecorder(stream, { mimeType: selectedMime })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      startTimeRef.current = Date.now();
      setElapsedSec(0);
      setIsRecording(true);

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onerror = () => {
        stopTracks();
        setIsRecording(false);
        onError?.('Terjadi kesalahan perangkat mikrofon saat merekam suara. Silakan coba ulang.');
      };

      recorder.onstop = async () => {
        const durationSec = Math.max(0, (Date.now() - startTimeRef.current) / 1000);
        stopTracks();
        setIsRecording(false);

        if (cancelledRef.current) {
          chunksRef.current = [];
          return;
        }

        const rawMime = recorder.mimeType || selectedMime || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: rawMime });
        chunksRef.current = [];

        if (durationSec < MIN_RECORDING_SEC || blob.size < 400) {
          onError?.(
            'Rekaman suara terlalu singkat atau suara tidak tertangkap. Tahan minimal 1 detik dan bicara jelas.'
          );
          return;
        }

        if (blob.size > MAX_AUDIO_BYTES) {
          onError?.('Ukuran rekaman audio melebihi batas maksimal 10 MB.');
          return;
        }

        setIsPreparingAudio(true);
        try {
          const base64Data = await blobToBase64(blob);
          const cleanMime = rawMime.split(';')[0].trim() || 'audio/webm';
          const ext = getExtensionFromAudioMime(cleanMime);
          const id = `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          const objectUrl = URL.createObjectURL(blob);

          setRecordedAudio({
            id,
            kind: 'audio',
            mimeType: cleanMime,
            base64Data,
            fileName: `suara-${new Date().toISOString().slice(11, 19).replace(/:/g, '-')}.${ext}`,
            sizeBytes: blob.size,
            durationSec: Number(durationSec.toFixed(1)),
            blob,
            objectUrl,
          });
        } catch (err: any) {
          onError?.(err?.message || 'Gagal menyiapkan rekaman audio untuk pratinjau.');
        } finally {
          setIsPreparingAudio(false);
        }
      };

      recorder.start(250);

      timerRef.current = window.setInterval(() => {
        const currentSec = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setElapsedSec(currentSec);
        if (currentSec >= MAX_RECORDING_SEC) {
          stopRecording();
          onError?.('Batas durasi maksimal 2 menit tercapai. Rekaman dihentikan otomatis untuk pratinjau.');
        }
      }, 250);
    } catch (err: any) {
      stopTracks();
      setIsRecording(false);
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        onError?.(
          'Izin mikrofon ditolak. Aktifkan akses mikrofon pada ikon gembok di bilah alamat peramban Anda lalu coba lagi.'
        );
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        onError?.('Mikrofon tidak ditemukan pada perangkat ini.');
      } else if (name === 'NotReadableError') {
        onError?.('Mikrofon sedang digunakan oleh aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.');
      } else {
        onError?.(err?.message || 'Tidak dapat memulai perekaman suara.');
      }
    }
  }, [clearRecordedAudio, isPreparingAudio, isRecording, isSupported, onError, stopRecording, stopTracks]);

  return {
    isSupported,
    isRecording,
    elapsedSec,
    recordedAudio,
    isPreparingAudio,
    startRecording,
    stopRecording,
    cancelRecording,
    clearRecordedAudio,
  };
}

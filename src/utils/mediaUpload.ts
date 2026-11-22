import { MultimodalMediaInput } from '../types';

export const MAX_IMAGE_RAW_BYTES = 15 * 1024 * 1024; // 15 MB raw input limit
export const MAX_IMAGE_DIMENSION = 1800; // Keeps Arabic harakat/tasykil legible without huge payloads
export const TARGET_COMPRESSED_BYTES = 1.6 * 1024 * 1024; // ~1.6 MB max after compression

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif'];

export interface PreparedImageMedia extends MultimodalMediaInput {
  kind: 'image';
  blob: Blob;
  objectUrl: string;
  width: number;
  height: number;
}

export function formatReadableBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Gagal membaca data media.'));
        return;
      }
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Gagal mengonversi media untuk dikirim.'));
    reader.readAsDataURL(blob);
  });
}

function getFileExtension(fileName: string): string {
  const dotIdx = fileName.lastIndexOf('.');
  return dotIdx >= 0 ? fileName.slice(dotIdx).toLowerCase() : '';
}

function isHeicFile(file: File): boolean {
  const mime = (file.type || '').toLowerCase();
  const ext = getFileExtension(file.name);
  return mime === 'image/heic' || mime === 'image/heif' || ext === '.heic' || ext === '.heif';
}

function loadImageElement(srcUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('File gambar tidak dapat dibaca atau rusak.'));
    img.src = srcUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Gagal memproses gambar pada canvas peramban.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export async function validateAndPrepareImage(file: File): Promise<PreparedImageMedia> {
  const mime = (file.type || '').toLowerCase();
  const ext = getFileExtension(file.name);
  const hasValidMime = mime ? ALLOWED_IMAGE_MIMES.has(mime) : false;
  const hasValidExt = ALLOWED_IMAGE_EXTENSIONS.includes(ext);

  if (!hasValidMime && !hasValidExt) {
    throw new Error(
      `Format file "${file.name}" tidak didukung. Gunakan gambar JPG, JPEG, PNG, WEBP, atau HEIC.`
    );
  }

  if (file.size <= 0) {
    throw new Error('File gambar kosong atau tidak terbaca.');
  }

  if (file.size > MAX_IMAGE_RAW_BYTES) {
    throw new Error(
      `Ukuran gambar (${formatReadableBytes(file.size)}) melebihi batas maksimal ${formatReadableBytes(
        MAX_IMAGE_RAW_BYTES
      )}.`
    );
  }

  let workingBlob: Blob = file;
  let outputFileName = file.name;
  let originalWasPng = mime === 'image/png' || ext === '.png';

  // Convert HEIC/HEIF cleanly to JPEG in browser
  if (isHeicFile(file)) {
    try {
      const heicModule = await import('heic2any');
      const heic2any = heicModule.default as (opts: {
        blob: Blob;
        toType?: string;
        quality?: number;
      }) => Promise<Blob | Blob[]>;
      const converted = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.92,
      });
      workingBlob = Array.isArray(converted) ? converted[0] : converted;
      outputFileName = outputFileName.replace(/\.(heic|heif)$/i, '.jpg');
      originalWasPng = false;
    } catch {
      throw new Error(
        'Gagal mengonversi gambar HEIC di peramban ini. Silakan ubah ke format JPG atau PNG terlebih dahulu.'
      );
    }
  }

  const tempUrl = URL.createObjectURL(workingBlob);
  try {
    const img = await loadImageElement(tempUrl);
    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;

    if (!naturalW || !naturalH) {
      throw new Error('Dimensi gambar tidak valid.');
    }

    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(naturalW, naturalH));
    const targetW = Math.max(1, Math.round(naturalW * scale));
    const targetH = Math.max(1, Math.round(naturalH * scale));

    const needsResize = scale < 1;
    const isAlreadyCompact =
      !needsResize &&
      workingBlob.size <= TARGET_COMPRESSED_BYTES &&
      (workingBlob.type === 'image/jpeg' ||
        workingBlob.type === 'image/png' ||
        workingBlob.type === 'image/webp');

    let finalBlob: Blob = workingBlob;
    let finalMime =
      workingBlob.type === 'image/png' || workingBlob.type === 'image/webp'
        ? workingBlob.type
        : 'image/jpeg';

    if (!isAlreadyCompact) {
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Peramban tidak mendukung konteks pemrosesan gambar.');
      }

      // Fill cream/white backdrop when flattening transparent PNG -> JPEG if needed
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetW, targetH);

      if (originalWasPng && workingBlob.size <= 1.2 * 1024 * 1024 && !needsResize) {
        finalMime = 'image/png';
        finalBlob = await canvasToBlob(canvas, 'image/png');
      } else {
        // High-quality JPEG preserves Arabic harakat crisply at reasonable file weight
        finalMime = 'image/jpeg';
        finalBlob = await canvasToBlob(canvas, 'image/jpeg', 0.9);
        if (finalBlob.size > TARGET_COMPRESSED_BYTES) {
          finalBlob = await canvasToBlob(canvas, 'image/jpeg', 0.8);
        }
        outputFileName = outputFileName.replace(/\.(png|webp)$/i, '.jpg');
      }
    }

    const base64Data = await blobToBase64(finalBlob);
    const objectUrl = URL.createObjectURL(finalBlob);
    const id = `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    return {
      id,
      kind: 'image',
      mimeType: finalMime,
      base64Data,
      fileName: outputFileName,
      sizeBytes: finalBlob.size,
      blob: finalBlob,
      objectUrl,
      width: targetW,
      height: targetH,
    };
  } finally {
    URL.revokeObjectURL(tempUrl);
  }
}

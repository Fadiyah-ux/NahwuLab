import React, { useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface ImageLightboxModalProps {
  imageUrl: string | null;
  caption?: string;
  fileName?: string;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  imageUrl,
  caption,
  fileName,
  onClose,
}) => {
  useEffect(() => {
    if (!imageUrl) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0C122C]/85 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau gambar diperbesar"
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden border-2 border-[#FFD233] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#0C122C] text-white">
          <div className="flex items-center gap-2 min-w-0">
            <ZoomIn className="w-4 h-4 text-[#FFD233] shrink-0" />
            <span className="text-xs sm:text-sm font-black truncate">
              {fileName || 'Pratinjau Gambar Lampiran'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-[#FF2D78] text-white transition-colors cursor-pointer"
            aria-label="Tutup pratinjau"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#FFFDF5] p-3 sm:p-5 flex items-center justify-center max-h-[75vh] overflow-auto">
          <img
            src={imageUrl}
            alt={fileName || 'Gambar kitab atau catatan Arab'}
            className="max-w-full max-h-[68vh] object-contain rounded-2xl shadow-sm border border-[#0C122C]/10"
          />
        </div>

        {caption && (
          <div className="px-5 py-3 bg-[#FFF9D2] border-t border-[#FDE047] text-xs font-bold text-[#854D0E]">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};

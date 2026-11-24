import React from 'react';
import {
  isPredominantlyArabicLine,
  splitBilingualRuns,
  splitBilingualTitle,
} from '../utils/bilingualText';

interface MixedTextProps {
  text: string;
  className?: string;
  arabicClassName?: string;
}

/**
 * Renders text safely with Sakkal Majalla RTL spans on every Arabic phrase
 * so Latin stays Times New Roman 12pt and Arabic stays balanced (~1.3x) with proper punctuation.
 */
export const BilingualInlineText: React.FC<MixedTextProps> = ({
  text,
  className = '',
  arabicClassName = 'arabic-inline',
}) => {
  const segments = splitBilingualRuns(text);
  if (segments.length === 0) return null;

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.kind === 'arabic' ? (
          <span key={idx} dir="rtl" lang="ar" className={arabicClassName}>
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
};

interface BilingualParagraphsProps {
  text: string;
  latinClassName?: string;
  arabicClassName?: string;
  spaceClassName?: string;
}

/**
 * Renders multi-line text while separating pure-Arabic lines (RTL right-aligned)
 * from Latin/mixed lines (LTR with isolated RTL spans for inline Arabic).
 */
export const BilingualParagraphs: React.FC<BilingualParagraphsProps> = ({
  text,
  latinClassName = 'text-[12pt] leading-[1.6] text-[#0C122C]',
  arabicClassName = 'arabic-text text-[#0C122C]',
  spaceClassName = 'space-y-2',
}) => {
  const lines = (text || '').split('\n');
  return (
    <div className={spaceClassName}>
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1.5" />;
        if (isPredominantlyArabicLine(line)) {
          return (
            <p key={idx} dir="rtl" lang="ar" className={arabicClassName}>
              {line}
            </p>
          );
        }
        return (
          <p key={idx} dir="ltr" className={latinClassName}>
            <BilingualInlineText text={line} />
          </p>
        );
      })}
    </div>
  );
};

interface StackedBilingualTitleProps {
  titleIndo: string;
  titleArabic?: string;
  latinClassName?: string;
  arabicClassName?: string;
  containerClassName?: string;
}

/**
 * Renders chapter or card titles with Latin and Arabic strictly separated onto distinct lines
 * so Latin and Arabic text never crowd or collide on the same line.
 */
export const StackedBilingualTitle: React.FC<StackedBilingualTitleProps> = ({
  titleIndo,
  titleArabic,
  latinClassName = 'text-[16px] font-bold text-[#0C122C] text-center leading-[1.55]',
  arabicClassName = 'arabic-text text-[#0C122C]/90 font-bold w-full',
  containerClassName = 'space-y-1.5 w-full',
}) => {
  const { latinLine, arabicLines } = splitBilingualTitle(titleIndo);
  const allArabicLines = [...arabicLines];
  if (titleArabic && titleArabic.trim()) {
    const trimmedMainAr = titleArabic.trim();
    if (!allArabicLines.some((a) => a === trimmedMainAr)) {
      allArabicLines.push(trimmedMainAr);
    }
  }

  return (
    <div className={containerClassName}>
      {latinLine && (
        <div dir="ltr" className={latinClassName}>
          {latinLine}
        </div>
      )}
      {allArabicLines.map((arLine, idx) => (
        <p key={idx} dir="rtl" lang="ar" className={arabicClassName}>
          {arLine}
        </p>
      ))}
    </div>
  );
};

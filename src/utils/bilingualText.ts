const ARABIC_CHAR_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function hasArabicText(text: string): boolean {
  return ARABIC_CHAR_REGEX.test(text || '');
}

/**
 * Checks whether a line should be rendered as a full RTL Arabic paragraph/line.
 * True when Arabic characters exist and there are no multi-letter Latin words.
 */
export function isPredominantlyArabicLine(text: string): boolean {
  const trimmed = (text || '').trim();
  if (!trimmed || !hasArabicText(trimmed)) return false;
  return !/[A-Za-z]{2,}/.test(trimmed);
}

/**
 * Separates mixed Latin + Arabic chapter/card titles into distinct Latin and Arabic lines
 * without modifying underlying seed/quiz strings used for search and lookup.
 */
export function splitBilingualTitle(rawTitle: string): {
  latinLine: string;
  arabicLines: string[];
} {
  const input = (rawTitle || '').trim();
  if (!input) return { latinLine: '', arabicLines: [] };
  if (!hasArabicText(input)) return { latinLine: input, arabicLines: [] };

  const arabicLines: string[] = [];

  // 1. Extract parenthetical groups containing Arabic characters
  let working = input.replace(/\(([^()]*[\u0600-\u06FF][^()]*)\)/g, (_full, inner: string) => {
    const hasLatinWords = /[A-Za-z]{2,}/.test(inner);
    if (!hasLatinWords) {
      const cleanedArabic = inner.trim();
      if (cleanedArabic) arabicLines.push(cleanedArabic);
      return '';
    }

    // Mixed parenthetical, e.g. "(Fi'il Madhi — فَعَلَ)"
    const arabicExtractMatch = inner.match(
      /([\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\s،؛؟\.\-\/]*)/g
    );
    if (arabicExtractMatch) {
      for (const seg of arabicExtractMatch) {
        const s = seg.trim().replace(/^[\s\-\/—:]+|[\s\-\/—:]+$/g, '');
        if (s && hasArabicText(s)) arabicLines.push(s);
      }
    }
    const remainingLatin = inner
      .replace(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\s،؛؟\.\-\/]*/g, ' ')
      .replace(/^[\s\-\/—:,]+|[\s\-\/—:,]+$/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();

    return remainingLatin ? `(${remainingLatin})` : '';
  });

  // 2. If any Arabic remains outside parentheses (e.g. "Bab 1: الْفَاعِلُ" or inline Arabic)
  if (hasArabicText(working)) {
    const trailingMatch = working.match(
      /([\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\s،؛؟\.\-\/«»]*)/g
    );
    if (trailingMatch) {
      for (const seg of trailingMatch) {
        const cleaned = seg.trim().replace(/^[\s\-\/—:]+|[\s\-\/—:]+$/g, '');
        if (cleaned && hasArabicText(cleaned)) arabicLines.push(cleaned);
      }
      working = working.replace(
        /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF\s،؛؟\.\-\/«»]*/g,
        ' '
      );
    }
  }

  const latinLine = working
    .replace(/\(\s*\)/g, '')
    .replace(/\s*[:—–-]\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return {
    latinLine,
    arabicLines: Array.from(new Set(arabicLines.filter(Boolean))),
  };
}

export interface TextRunSegment {
  kind: 'latin' | 'arabic';
  text: string;
}

/**
 * Splits prose containing inline Arabic phrases into ordered Latin and Arabic runs
 * so Arabic runs receive dir="rtl", Sakkal Majalla, and unicode-bidi isolation,
 * keeping Arabic punctuation (., ،, ؟) anchored properly without jumping.
 */
export function splitBilingualRuns(input: string): TextRunSegment[] {
  const text = input || '';
  if (!text) return [];
  if (!hasArabicText(text)) return [{ kind: 'latin', text }];

  // Match contiguous Arabic runs including internal spaces, harakat, and Arabic punctuation/period attached to Arabic clauses
  const runRegex =
    /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF](?:[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u060C\u061B\u061F\u0640\s\-،؛؟]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u060C\u061B\u061F\.])?)/g;

  const segments: TextRunSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = runRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: 'latin',
        text: text.slice(lastIndex, match.index),
      });
    }
    segments.push({
      kind: 'arabic',
      text: match[0],
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({
      kind: 'latin',
      text: text.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Removes raw Markdown formatting (headings, bold, italic, code ticks) cleanly
 * so chatbot output renders purely in uniform regular weight without bold/italic.
 */
export function stripChatMarkdown(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/```[a-zA-Z]*\n?/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/__([\s\S]*?)__/g, '$1')
    .replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s.,;:!?)]|$)/gm, '$1$2')
    .replace(/(^|[\s(])_([^_\n]+?)_(?=[\s.,;:!?)]|$)/gm, '$1$2')
    .replace(/\*{2,}/g, '')
    .trim();
}

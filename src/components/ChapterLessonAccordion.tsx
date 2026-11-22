import React, { useEffect, useRef, useState } from 'react';
import { ChapterLearningModule } from '../types';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Columns3,
  Compass,
  Info,
  Layers,
  Lightbulb,
  ListChecks,
  Loader2,
  AlertCircle,
} from 'lucide-react';

type SectionKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

interface SectionMeta {
  key: SectionKey;
  shortLabel: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SECTIONS_META: SectionMeta[] = [
  { key: 'A', shortLabel: 'A. Pengantar', title: 'Pengantar & Peta Materi', icon: Compass },
  { key: 'B', shortLabel: 'B. Konsep', title: 'Konsep Dasar & Istilah', icon: BookOpen },
  { key: 'C', shortLabel: 'C. Kaidah', title: 'Kaidah Mendalam', icon: Layers },
  { key: 'D', shortLabel: 'D. Contoh', title: 'Contoh & Analisis Terarah', icon: BookMarked },
  { key: 'E', shortLabel: 'E. Langkah', title: 'Langkah Penerapan', icon: ListChecks },
  { key: 'F', shortLabel: 'F. Perbandingan', title: 'Perbandingan Konsep & Tabel', icon: Columns3 },
  { key: 'G', shortLabel: 'G. Kesalahan', title: 'Kesalahan Umum & Koreksi', icon: AlertTriangle },
  { key: 'H', shortLabel: 'H. Ringkasan', title: 'Ringkasan & Kesiapan Kuis', icon: CheckSquare },
];

const INITIAL_OPEN: Record<SectionKey, boolean> = {
  A: true,
  B: false,
  C: false,
  D: false,
  E: false,
  F: false,
  G: false,
  H: false,
};

function hasArabicText(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

interface ChapterLessonAccordionProps {
  lesson: ChapterLearningModule | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
}

export const ChapterLessonAccordion: React.FC<ChapterLessonAccordionProps> = ({
  lesson,
  loading,
  error,
  onRetry,
}) => {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(INITIAL_OPEN);
  const [activeJumpKey, setActiveJumpKey] = useState<SectionKey>('A');
  const sectionRefs = useRef<Partial<Record<SectionKey, HTMLDivElement | null>>>({});

  useEffect(() => {
    setOpenSections(INITIAL_OPEN);
    setActiveJumpKey('A');
  }, [lesson?.chapterId]);

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
    setActiveJumpKey(key);
  };

  const handleJumpToSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: true }));
    setActiveJumpKey(key);
    requestAnimationFrame(() => {
      sectionRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const setAllOpen = (open: boolean) => {
    setOpenSections({
      A: open,
      B: open,
      C: open,
      D: open,
      E: open,
      F: open,
      G: open,
      H: open,
    });
  };

  if (loading) {
    return (
      <div className="rounded-[1.75rem] bg-[#FFFDF5] border border-slate-200/80 p-8 text-center flex flex-col items-center gap-3">
        <Loader2 className="w-7 h-7 text-[#0284C7] animate-spin" />
        <p className="text-xs sm:text-sm font-bold text-[#0C122C]">
          Memuat modul pembelajaran terstruktur (A–H)...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[1.75rem] bg-[#FFE5EE]/50 border border-[#FF2D78]/30 p-6 text-center space-y-3">
        <AlertCircle className="w-7 h-7 text-[#BE123C] mx-auto" />
        <p className="text-xs sm:text-sm font-bold text-[#0C122C]">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-[#0C122C] text-[#FFD233] text-xs font-black cursor-pointer"
          >
            Muat Ulang Modul
          </button>
        )}
      </div>
    );
  }

  if (!lesson) return null;

  const isShorof = lesson.bookId === 'al-amtsilah-at-tashrifiyyah';

  return (
    <section className="space-y-4 pt-2" dir="ltr">
      {/* Module Header & Quick-Jump Strip */}
      <div className="rounded-[1.75rem] bg-[#FFFDF5] border border-slate-200/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
              <span className={isShorof ? 'text-[#D81B60] font-black' : 'text-[#0284C7] font-black'}>
                Modul Pembelajaran Terstruktur A–H
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{lesson.kitabPageRef}</span>
              {lesson.isNonKaidah && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-800 font-bold">Bab Orientasi / Indeks Kitab</span>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              {lesson.isNonKaidah
                ? 'Bab ini merupakan bagian pengantar, biografi, atau daftar isi kitab asli sehingga disusun sebagai panduan orientasi tanpa kuis kaidah.'
                : 'Pelajari kedelapan bagian berikut secara berurutan atau lompat langsung ke subbagian yang ingin diperdalam sebelum mengerjakan kuis.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAllOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#0C122C] text-[#FFD233] hover:bg-[#161F46] text-xs font-black transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Buka Semua
            </button>
            <button
              type="button"
              onClick={() => setAllOpen(false)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#0C122C] hover:bg-slate-100 text-xs font-black transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tutup Semua
            </button>
          </div>
        </div>

        {/* Interactive Jump-Nav Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90">
          {SECTIONS_META.map((sec) => {
            const isSelected = activeJumpKey === sec.key && openSections[sec.key];
            return (
              <button
                key={sec.key}
                type="button"
                onClick={() => handleJumpToSection(sec.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#0C122C] text-[#FFD233] shadow-2xs'
                    : 'text-slate-600 hover:text-[#0C122C] hover:bg-white/80'
                }`}
              >
                {sec.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Submateri Index (Unboxed Metadata with Typographic Separators) */}
        {lesson.subTopics.length > 0 && (
          <div className="text-xs text-slate-500 font-medium leading-relaxed pt-1 border-t border-slate-200/70">
            <span className="font-bold text-[#0C122C] mr-1.5">Cakupan Submateri Bab:</span>
            {lesson.subTopics.map((sub, idx) => (
              <React.Fragment key={sub.id}>
                {idx > 0 && (
                  <span aria-hidden="true" className="mx-1.5 text-slate-400">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleJumpToSection(sub.sectionKey)}
                  className="text-slate-700 hover:text-[#0284C7] underline decoration-slate-300 underline-offset-2 cursor-pointer font-semibold text-left"
                >
                  {sub.title}
                </button>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      {/* Accordion Panels A–H */}
      <div className="space-y-3">
        {SECTIONS_META.map((sec) => {
          const isOpen = openSections[sec.key];
          const Icon = sec.icon;

          return (
            <div
              key={sec.key}
              ref={(el) => {
                sectionRefs.current[sec.key] = el;
              }}
              className="rounded-[1.5rem] bg-white border border-slate-200/90 overflow-hidden scroll-mt-24"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleSection(sec.key)}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FFFDF5] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isOpen
                        ? 'bg-[#0C122C] text-[#FFD233]'
                        : 'bg-slate-100 text-[#0C122C]'
                    }`}
                  >
                    {sec.key}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#0284C7] shrink-0" />
                      <h3 className="text-sm sm:text-[15px] font-black text-[#0C122C] truncate">
                        {sec.key}. {sec.title}
                      </h3>
                    </div>
                  </div>
                </div>
                <span className="p-1.5 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-3 border-t border-slate-100 space-y-5 text-sm text-[#0C122C]">
                  {/* A. PENGANTAR */}
                  {sec.key === 'A' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                          Gambaran Materi Bab
                        </h4>
                        <p className="leading-[1.85] text-slate-700 font-medium">
                          {lesson.pengantar.topicOverview}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-1.5">
                          <h4 className="text-xs font-black uppercase tracking-wider text-[#0284C7]">
                            Mengapa Penting Dipelajari
                          </h4>
                          <p className="text-xs sm:text-sm leading-[1.8] text-slate-700">
                            {lesson.pengantar.importance}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-1.5">
                          <h4 className="text-xs font-black uppercase tracking-wider text-[#D81B60]">
                            Keterkaitan Nahwu / Sharaf
                          </h4>
                          <p className="text-xs sm:text-sm leading-[1.8] text-slate-700">
                            {lesson.pengantar.disciplineRelation}
                          </p>
                        </div>
                      </div>

                      {lesson.pengantar.prerequisites.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                            Prasyarat Pemahaman Awal
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                            {lesson.pengantar.prerequisites.map((pre, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="font-mono text-xs font-black text-[#0284C7] tabular-nums mt-0.5">
                                  {String(i + 1).padStart(2, '0')}.
                                </span>
                                <span className="leading-relaxed">{pre}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* B. KONSEP DASAR */}
                  {sec.key === 'B' && (
                    <div className="space-y-4">
                      <p className="leading-[1.85] text-slate-700 font-medium">
                        {lesson.konsepDasar.summary}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {lesson.konsepDasar.terms.map((term, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2"
                          >
                            <div className="flex items-baseline justify-between gap-3 border-b border-slate-200/60 pb-2">
                              <span className="text-sm font-black text-[#0C122C]">
                                {term.termIndo}
                              </span>
                              <span
                                dir="rtl"
                                className="font-serif text-lg font-bold text-[#0C122C] shrink-0 leading-[1.9]"
                              >
                                {term.termArabic}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {term.definition}
                            </p>
                            {term.distinction && (
                              <p className="text-xs text-[#0369A1] bg-[#E0F9FF]/50 rounded-xl px-3 py-2 leading-relaxed font-medium">
                                <strong className="font-black">Pembeda:</strong> {term.distinction}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* C. KAIDAH MENDALAM */}
                  {sec.key === 'C' && (
                    <div className="space-y-4">
                      {lesson.kaidahMendalam.map((rule, rIdx) => {
                        const isPokok = rule.sourceType === 'pokok-kitab';
                        return (
                          <div
                            key={rule.id}
                            className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="text-sm sm:text-[15px] font-black text-[#0C122C]">
                                {rIdx + 1}. {rule.title}
                              </h4>
                              <span
                                className={`inline-flex items-center gap-1.5 text-[11px] font-black px-2.5 py-1 rounded-lg ${
                                  isPokok
                                    ? 'bg-[#E0F9FF] text-[#0369A1]'
                                    : 'bg-[#FFF9D2] text-[#92400E]'
                                }`}
                              >
                                {isPokok ? (
                                  <BookMarked className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span>
                                  {isPokok ? 'Pokok Matan Kitab' : 'Penjelasan Pedagogis Pendamping'}
                                </span>
                              </span>
                            </div>

                            <div
                              dir={hasArabicText(rule.statement) ? 'auto' : 'ltr'}
                              className="p-3.5 rounded-xl bg-white border border-slate-200/80 text-sm font-bold text-[#0C122C] leading-[2.1]"
                            >
                              {rule.statement}
                            </div>

                            <p className="text-xs sm:text-sm text-slate-700 leading-[1.8]">
                              {rule.simpleExplanation}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                              {rule.formingElements.length > 0 && (
                                <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                                  <span className="font-black text-slate-500 uppercase tracking-wider block text-[10px]">
                                    Unsur Pembentuk
                                  </span>
                                  <p className="text-slate-700 font-medium leading-relaxed">
                                    {rule.formingElements.join(' · ')}
                                  </p>
                                </div>
                              )}
                              <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                                <span className="font-black text-slate-500 uppercase tracking-wider block text-[10px]">
                                  Proses &amp; Alasan Kaidah
                                </span>
                                <p className="text-slate-700 font-medium leading-relaxed">
                                  {rule.processOrReason}
                                </p>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                                <span className="font-black text-slate-500 uppercase tracking-wider block text-[10px]">
                                  Kondisi Penerapan
                                </span>
                                <p className="text-slate-700 font-medium leading-relaxed">
                                  {rule.applicationConditions}
                                </p>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                                <span className="font-black text-slate-500 uppercase tracking-wider block text-[10px]">
                                  Relasi Kaidah Terkait
                                </span>
                                <p className="text-slate-700 font-medium leading-relaxed">
                                  {rule.relationToOtherTopics}
                                </p>
                              </div>
                            </div>

                            {rule.exceptions && (
                              <div className="p-3 rounded-xl bg-[#FFE5EE]/45 border border-[#FF2D78]/25 text-xs text-[#9F1239] leading-relaxed font-medium">
                                <strong className="font-black">Catatan Pengecualian:</strong>{' '}
                                {rule.exceptions}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* D. CONTOH & ANALISIS */}
                  {sec.key === 'D' && (
                    <div className="space-y-3.5">
                      {lesson.contohAnalisis.map((ex, eIdx) => (
                        <div
                          key={eIdx}
                          className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                            <span className="text-xs font-black text-[#0284C7] uppercase tracking-wider">
                              Contoh {eIdx + 1} · Fokus: {ex.focusPart}
                            </span>
                            <span
                              dir="rtl"
                              className="font-serif text-xl sm:text-2xl font-bold text-[#0C122C] leading-[2.2]"
                            >
                              {ex.arabic}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-[#0C122C]">
                            Arti: <span className="font-medium text-slate-700">{ex.translation}</span>
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 leading-[1.8]">
                            {ex.analysis}
                          </p>
                          {ex.comparisonNote && (
                            <p className="text-xs text-slate-600 bg-white border border-slate-200/70 rounded-xl px-3 py-2 leading-relaxed">
                              <strong className="text-[#0C122C]">Pembanding:</strong> {ex.comparisonNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* E. LANGKAH PENERAPAN */}
                  {sec.key === 'E' && (
                    <div className="space-y-3.5">
                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        {lesson.langkahPenerapan.intro}
                      </p>
                      <ol className="space-y-2.5">
                        {lesson.langkahPenerapan.steps.map((st, sIdx) => (
                          <li
                            key={sIdx}
                            className="p-3.5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 flex items-start gap-3"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#0C122C] text-[#FFD233] text-xs font-black flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span className="text-xs sm:text-sm text-[#0C122C] font-medium leading-relaxed">
                              {st}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* F. PERBANDINGAN KONSEP & TABEL */}
                  {sec.key === 'F' && (
                    <div className="space-y-4">
                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        {lesson.perbandinganKonsep.summary}
                      </p>
                      {lesson.perbandinganKonsep.tables.map((tbl, tIdx) => (
                        <div key={tIdx} className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-black text-[#0C122C]">
                            {tbl.title}
                          </h4>
                          <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-[#0C122C] text-white">
                                  {tbl.headers.map((h, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-4 py-3 font-black whitespace-nowrap"
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200 bg-white">
                                {tbl.rows.map((row, rowIdx) => (
                                  <tr key={rowIdx} className="hover:bg-[#FFFDF5]">
                                    {row.map((cell, cIdx) => {
                                      const rtlCell = hasArabicText(cell) && !/[a-zA-Z]{4,}/.test(cell);
                                      return (
                                        <td
                                          key={cIdx}
                                          dir={rtlCell ? 'rtl' : 'auto'}
                                          className={`px-4 py-3 align-top tabular-nums ${
                                            rtlCell
                                              ? 'font-serif text-base sm:text-lg font-bold text-[#0C122C] leading-[2.1]'
                                              : 'text-slate-700 font-medium leading-relaxed'
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {tbl.takeaway && (
                            <p className="text-xs text-[#0369A1] bg-[#E0F9FF]/50 rounded-xl px-3.5 py-2.5 font-medium leading-relaxed">
                              <strong className="font-black">Inti Pembeda:</strong> {tbl.takeaway}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* G. KESALAHAN UMUM */}
                  {sec.key === 'G' && (
                    <div className="space-y-3">
                      {lesson.kesalahanUmum.map((mistake, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2.5"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="p-3 rounded-xl bg-[#FFE5EE]/65 border border-[#FF2D78]/30 space-y-1">
                              <span className="text-[11px] font-black text-[#BE123C] uppercase tracking-wider block">
                                Bentuk / Anggapan Keliru
                              </span>
                              <p
                                dir="auto"
                                className="text-xs sm:text-sm font-bold text-[#9F1239] leading-relaxed"
                              >
                                {mistake.wrongForm}
                              </p>
                            </div>
                            <div className="p-3 rounded-xl bg-[#E0F9FF]/65 border border-[#00D2FF]/40 space-y-1">
                              <span className="text-[11px] font-black text-[#0369A1] uppercase tracking-wider block">
                                Bentuk / Pemahaman Benar
                              </span>
                              <p
                                dir="auto"
                                className="text-xs sm:text-sm font-bold text-[#0C122C] leading-relaxed"
                              >
                                {mistake.correctForm}
                              </p>
                            </div>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            <strong className="text-[#0C122C]">Penyebab Keliru:</strong>{' '}
                            {mistake.whyItHappens}
                          </p>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            <strong className="text-[#0C122C]">Cara Menghindari:</strong>{' '}
                            {mistake.howToAvoid}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* H. RINGKASAN */}
                  {sec.key === 'H' && (
                    <div className="space-y-4">
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#0C122C] text-white space-y-1.5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[#FFD233] block">
                          Inti Kaidah Bab
                        </span>
                        <p
                          dir={hasArabicText(lesson.ringkasan.coreRule) ? 'auto' : 'ltr'}
                          className="text-sm sm:text-base font-bold leading-[2]"
                        >
                          {lesson.ringkasan.coreRule}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2">
                          <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                            Ketentuan yang Wajib Diingat
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                            {lesson.ringkasan.mustRemember.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono text-xs font-black text-[#D81B60] tabular-nums mt-0.5">
                                  {idx + 1}.
                                </span>
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2">
                          <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                            {lesson.isNonKaidah
                              ? 'Checklist Kesiapan Belajar'
                              : 'Checklist Kesiapan Sebelum Kuis'}
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                            {lesson.ringkasan.preQuizChecklist.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {lesson.ringkasan.keyTerms.length > 0 && (
                        <div className="text-xs text-slate-600 pt-1">
                          <span className="font-black text-[#0C122C] mr-1.5">Istilah Kunci:</span>
                          {lesson.ringkasan.keyTerms.join(' · ')}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

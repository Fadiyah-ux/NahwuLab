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
import {
  BilingualInlineText,
  BilingualParagraphs,
  StackedBilingualTitle,
} from './BilingualText';
import { hasArabicText, isPredominantlyArabicLine } from '../utils/bilingualText';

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
        <div className="flex flex-col items-center text-center gap-3">
          <div className="space-y-1.5 text-center w-full">
            <h3 className="text-[16px] font-bold text-[#0C122C] text-center">
              <span className={isShorof ? 'text-[#D81B60]' : 'text-[#0284C7]'}>
                Modul Pembelajaran Terstruktur A–H
              </span>
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2 text-[12pt] font-normal text-slate-600">
              <span className="tabular-nums">{lesson.kitabPageRef}</span>
              {lesson.isNonKaidah && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-800 font-bold">Bab Orientasi / Indeks Kitab</span>
                </>
              )}
            </div>
            <p className="text-[12pt] text-slate-700 font-normal leading-[1.6] text-center max-w-3xl mx-auto">
              {lesson.isNonKaidah
                ? 'Bab ini merupakan bagian pengantar, biografi, atau daftar isi kitab asli sehingga disusun sebagai panduan orientasi tanpa kuis kaidah.'
                : 'Pelajari kedelapan bagian berikut secara berurutan atau lompat langsung ke subbagian yang ingin diperdalam sebelum mengerjakan kuis.'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAllOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#0C122C] text-[#FFD233] hover:bg-[#161F46] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Buka Semua
            </button>
            <button
              type="button"
              onClick={() => setAllOpen(false)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#0C122C] hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-center hover:bg-[#FFFDF5] transition-colors cursor-pointer"
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                    isOpen
                      ? 'bg-[#0C122C] text-[#FFD233]'
                      : 'bg-slate-100 text-[#0C122C]'
                  }`}
                >
                  {sec.key}
                </span>
                <div className="flex-1 min-w-0 flex items-center justify-center gap-2">
                  <Icon className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <h3 className="text-[16px] font-bold text-[#0C122C] text-center">
                    {sec.key}. {sec.title}
                  </h3>
                </div>
                <span className="p-1.5 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-3 border-t border-slate-100 space-y-5 text-[12pt] leading-[1.6] text-[#0C122C]">
                  {/* A. PENGANTAR */}
                  {sec.key === 'A' && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <h4 className="text-[12pt] font-bold text-[#0C122C] text-center">
                          Gambaran Materi Bab
                        </h4>
                        <BilingualParagraphs text={lesson.pengantar.topicOverview} />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2">
                          <h4 className="text-[12pt] font-bold text-[#0284C7] text-center">
                            Mengapa Penting Dipelajari
                          </h4>
                          <BilingualParagraphs text={lesson.pengantar.importance} />
                        </div>
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2">
                          <h4 className="text-[12pt] font-bold text-[#D81B60] text-center">
                            Keterkaitan Nahwu / Sharaf
                          </h4>
                          <BilingualParagraphs text={lesson.pengantar.disciplineRelation} />
                        </div>
                      </div>

                      {lesson.pengantar.prerequisites.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-[12pt] font-bold text-[#0C122C] text-center">
                            Prasyarat Pemahaman Awal
                          </h4>
                          <ul className="space-y-2 text-[12pt] text-slate-800">
                            {lesson.pengantar.prerequisites.map((pre, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="text-[12pt] font-bold text-[#0284C7] tabular-nums mt-0.5 shrink-0">
                                  {String(i + 1).padStart(2, '0')}.
                                </span>
                                <span className="leading-[1.6] flex-1 min-w-0">
                                  <BilingualInlineText text={pre} />
                                </span>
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
                      <BilingualParagraphs text={lesson.konsepDasar.summary} />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {lesson.konsepDasar.terms.map((term, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2.5"
                          >
                            {/* Separated Latin and Arabic onto distinct stacked lines */}
                            <div className="border-b border-slate-200/60 pb-2.5">
                              <StackedBilingualTitle
                                titleIndo={term.termIndo}
                                titleArabic={term.termArabic}
                                latinClassName="text-[12pt] font-bold text-[#0C122C] text-center leading-[1.5]"
                                arabicClassName="arabic-text font-bold text-[#0C122C] w-full"
                                containerClassName="space-y-1.5 w-full"
                              />
                            </div>
                            <p className="text-[12pt] text-slate-800 leading-[1.6]">
                              <BilingualInlineText text={term.definition} />
                            </p>
                            {term.distinction && (
                              <p className="text-[12pt] text-[#0369A1] bg-[#E0F9FF]/50 rounded-xl px-3.5 py-2.5 leading-[1.6]">
                                <strong className="font-bold">Pembeda:</strong>{' '}
                                <BilingualInlineText text={term.distinction} />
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
                            <div className="flex flex-col items-center gap-2 text-center">
                              <StackedBilingualTitle
                                titleIndo={`${rIdx + 1}. ${rule.title}`}
                                latinClassName="text-[16px] font-bold text-[#0C122C] text-center leading-[1.55]"
                                arabicClassName="arabic-text font-bold text-[#0C122C] w-full"
                              />
                              <span
                                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg ${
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

                            {isPredominantlyArabicLine(rule.statement) ? (
                              <div
                                dir="rtl"
                                lang="ar"
                                className="p-4 rounded-xl bg-white border border-slate-200/80 arabic-text text-[#0C122C]"
                              >
                                {rule.statement}
                              </div>
                            ) : (
                              <div
                                dir="ltr"
                                className="p-4 rounded-xl bg-white border border-slate-200/80 text-[12pt] text-[#0C122C] leading-[1.6]"
                              >
                                <BilingualParagraphs text={rule.statement} />
                              </div>
                            )}

                            <BilingualParagraphs text={rule.simpleExplanation} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12pt]">
                              {rule.formingElements.length > 0 && (
                                <div className="p-3.5 rounded-xl bg-white border border-slate-200/70 space-y-1.5">
                                  <span className="font-bold text-[#0C122C] block text-center">
                                    Unsur Pembentuk
                                  </span>
                                  <p className="text-slate-800 leading-[1.6]">
                                    <BilingualInlineText text={rule.formingElements.join(' · ')} />
                                  </p>
                                </div>
                              )}
                              <div className="p-3.5 rounded-xl bg-white border border-slate-200/70 space-y-1.5">
                                <span className="font-bold text-[#0C122C] block text-center">
                                  Proses &amp; Alasan Kaidah
                                </span>
                                <p className="text-slate-800 leading-[1.6]">
                                  <BilingualInlineText text={rule.processOrReason} />
                                </p>
                              </div>
                              <div className="p-3.5 rounded-xl bg-white border border-slate-200/70 space-y-1.5">
                                <span className="font-bold text-[#0C122C] block text-center">
                                  Kondisi Penerapan
                                </span>
                                <p className="text-slate-800 leading-[1.6]">
                                  <BilingualInlineText text={rule.applicationConditions} />
                                </p>
                              </div>
                              <div className="p-3.5 rounded-xl bg-white border border-slate-200/70 space-y-1.5">
                                <span className="font-bold text-[#0C122C] block text-center">
                                  Relasi Kaidah Terkait
                                </span>
                                <p className="text-slate-800 leading-[1.6]">
                                  <BilingualInlineText text={rule.relationToOtherTopics} />
                                </p>
                              </div>
                            </div>

                            {rule.exceptions && (
                              <div className="p-3.5 rounded-xl bg-[#FFE5EE]/45 border border-[#FF2D78]/25 text-[12pt] text-[#9F1239] leading-[1.6]">
                                <strong className="font-bold">Catatan Pengecualian:</strong>{' '}
                                <BilingualInlineText text={rule.exceptions} />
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
                          className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-3"
                        >
                          {/* Separated Latin label and RTL Arabic line */}
                          <div className="space-y-2 border-b border-slate-200/70 pb-3">
                            <span className="text-[12pt] font-bold text-[#0284C7] block text-center leading-[1.5]">
                              Contoh {eIdx + 1} · Fokus: <BilingualInlineText text={ex.focusPart} />
                            </span>
                            <p
                              dir="rtl"
                              lang="ar"
                              className="arabic-text font-bold text-[#0C122C] w-full"
                            >
                              {ex.arabic}
                            </p>
                          </div>
                          <p className="text-[12pt] text-[#0C122C] leading-[1.6]">
                            <strong className="font-bold">Arti:</strong>{' '}
                            <BilingualInlineText text={ex.translation} />
                          </p>
                          <BilingualParagraphs text={ex.analysis} />
                          {ex.comparisonNote && (
                            <p className="text-[12pt] text-slate-700 bg-white border border-slate-200/70 rounded-xl px-3.5 py-2.5 leading-[1.6]">
                              <strong className="text-[#0C122C]">Pembanding:</strong>{' '}
                              <BilingualInlineText text={ex.comparisonNote} />
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* E. LANGKAH PENERAPAN */}
                  {sec.key === 'E' && (
                    <div className="space-y-3.5">
                      <BilingualParagraphs text={lesson.langkahPenerapan.intro} />
                      <ol className="space-y-2.5">
                        {lesson.langkahPenerapan.steps.map((st, sIdx) => (
                          <li
                            key={sIdx}
                            className="p-3.5 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 flex items-start gap-3"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#0C122C] text-[#FFD233] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span className="text-[12pt] text-[#0C122C] leading-[1.6] flex-1 min-w-0">
                              <BilingualInlineText text={st} />
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* F. PERBANDINGAN KONSEP & TABEL */}
                  {sec.key === 'F' && (
                    <div className="space-y-4">
                      <BilingualParagraphs text={lesson.perbandinganKonsep.summary} />
                      {lesson.perbandinganKonsep.tables.map((tbl, tIdx) => (
                        <div key={tIdx} className="space-y-2.5">
                          <h4 className="text-[16px] font-bold text-[#0C122C] text-center">
                            <BilingualInlineText text={tbl.title} />
                          </h4>
                          <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left border-collapse text-[12pt]">
                              <thead>
                                <tr className="bg-[#0C122C] text-white">
                                  {tbl.headers.map((h, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-4 py-3 font-bold text-center whitespace-nowrap"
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
                                          dir={rtlCell ? 'rtl' : 'ltr'}
                                          className={`px-4 py-3 align-top tabular-nums ${
                                            rtlCell
                                              ? 'arabic-text font-bold text-[#0C122C]'
                                              : 'text-[12pt] text-slate-800 leading-[1.6]'
                                          }`}
                                        >
                                          {rtlCell ? cell : <BilingualInlineText text={cell} />}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          {tbl.takeaway && (
                            <p className="text-[12pt] text-[#0369A1] bg-[#E0F9FF]/50 rounded-xl px-3.5 py-2.5 leading-[1.6]">
                              <strong className="font-bold">Inti Pembeda:</strong>{' '}
                              <BilingualInlineText text={tbl.takeaway} />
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
                            <div className="p-3.5 rounded-xl bg-[#FFE5EE]/65 border border-[#FF2D78]/30 space-y-1.5">
                              <span className="text-[12pt] font-bold text-[#BE123C] text-center block">
                                Bentuk / Anggapan Keliru
                              </span>
                              <p
                                dir={isPredominantlyArabicLine(mistake.wrongForm) ? 'rtl' : 'ltr'}
                                className={
                                  isPredominantlyArabicLine(mistake.wrongForm)
                                    ? 'arabic-text font-bold text-[#9F1239]'
                                    : 'text-[12pt] text-[#9F1239] leading-[1.6]'
                                }
                              >
                                <BilingualInlineText text={mistake.wrongForm} />
                              </p>
                            </div>
                            <div className="p-3.5 rounded-xl bg-[#E0F9FF]/65 border border-[#00D2FF]/40 space-y-1.5">
                              <span className="text-[12pt] font-bold text-[#0369A1] text-center block">
                                Bentuk / Pemahaman Benar
                              </span>
                              <p
                                dir={isPredominantlyArabicLine(mistake.correctForm) ? 'rtl' : 'ltr'}
                                className={
                                  isPredominantlyArabicLine(mistake.correctForm)
                                    ? 'arabic-text font-bold text-[#0C122C]'
                                    : 'text-[12pt] text-[#0C122C] leading-[1.6]'
                                }
                              >
                                <BilingualInlineText text={mistake.correctForm} />
                              </p>
                            </div>
                          </div>
                          <p className="text-[12pt] text-slate-800 leading-[1.6]">
                            <strong className="text-[#0C122C]">Penyebab Keliru:</strong>{' '}
                            <BilingualInlineText text={mistake.whyItHappens} />
                          </p>
                          <p className="text-[12pt] text-slate-800 leading-[1.6]">
                            <strong className="text-[#0C122C]">Cara Menghindari:</strong>{' '}
                            <BilingualInlineText text={mistake.howToAvoid} />
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* H. RINGKASAN */}
                  {sec.key === 'H' && (
                    <div className="space-y-4">
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#0C122C] text-white space-y-2">
                        <span className="text-[12pt] font-bold text-[#FFD233] block text-center">
                          Inti Kaidah Bab
                        </span>
                        <div
                          dir={isPredominantlyArabicLine(lesson.ringkasan.coreRule) ? 'rtl' : 'ltr'}
                          className={
                            isPredominantlyArabicLine(lesson.ringkasan.coreRule)
                              ? 'arabic-text text-white'
                              : 'text-[12pt] leading-[1.6] text-white text-center'
                          }
                        >
                          <BilingualInlineText text={lesson.ringkasan.coreRule} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2.5">
                          <h4 className="text-[12pt] font-bold text-[#0C122C] text-center">
                            Ketentuan yang Wajib Diingat
                          </h4>
                          <ul className="space-y-2 text-[12pt] text-slate-800">
                            {lesson.ringkasan.mustRemember.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[12pt] font-bold text-[#D81B60] tabular-nums mt-0.5 shrink-0">
                                  {idx + 1}.
                                </span>
                                <span className="leading-[1.6] flex-1 min-w-0">
                                  <BilingualInlineText text={item} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FFFDF5] border border-slate-200/80 space-y-2.5">
                          <h4 className="text-[12pt] font-bold text-[#0C122C] text-center">
                            {lesson.isNonKaidah
                              ? 'Checklist Kesiapan Belajar'
                              : 'Checklist Kesiapan Sebelum Kuis'}
                          </h4>
                          <ul className="space-y-2 text-[12pt] text-slate-800">
                            {lesson.ringkasan.preQuizChecklist.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-1" />
                                <span className="leading-[1.6] flex-1 min-w-0">
                                  <BilingualInlineText text={item} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {lesson.ringkasan.keyTerms.length > 0 && (
                        <div className="text-[12pt] text-slate-700 pt-1 leading-[1.6]">
                          <span className="font-bold text-[#0C122C] mr-1.5">Istilah Kunci:</span>
                          <BilingualInlineText text={lesson.ringkasan.keyTerms.join(' · ')} />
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

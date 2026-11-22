import { BabQuestion, BabQuestionType, QuizDifficultyTier } from '../../types';

export type CompactQuestionType =
  | BabQuestionType
  | 'konsep'
  | 'kaidah'
  | 'contoh'
  | 'analisis'
  | 'koreksi';

const QUESTION_TYPE_MAP: Record<CompactQuestionType, BabQuestionType> = {
  concept: 'concept',
  rule_identification: 'rule_identification',
  example_analysis: 'example_analysis',
  rule_application: 'rule_application',
  error_analysis: 'error_analysis',
  konsep: 'concept',
  kaidah: 'rule_identification',
  contoh: 'rule_application',
  analisis: 'example_analysis',
  koreksi: 'error_analysis',
};

export interface CompactQuestionInput {
  t: CompactQuestionType;
  q: string;
  ar?: string;
  opts: [string, string, string, string];
  ans: 0 | 1 | 2 | 3;
  exp: string;
  ref?: string;
  tier?: QuizDifficultyTier;
  skill?: string;
  subId?: string;
  subTitle?: string;
  rule?: string;
  step?: string;
}

export interface ChapterQuizDefaults {
  coreRule?: string;
  defaultSubId?: string;
  defaultSubTitle?: string;
  defaultStep?: string;
}

export function getDifficultyTierForIndex(index: number): QuizDifficultyTier {
  if (index <= 2) return 'mudah';
  if (index <= 5) return 'dasar-menengah';
  if (index <= 8) return 'menengah';
  if (index <= 11) return 'menengah-lanjut';
  return 'lanjut';
}

function getDefaultCognitiveSkill(
  tier: QuizDifficultyTier,
  qType: BabQuestionType
): string {
  if (tier === 'mudah') {
    if (qType === 'concept') return 'Mengingat definisi, istilah, dan ruang lingkup pokok bab';
    if (qType === 'rule_identification') return 'Mengenali wazan atau rumus dasar bab secara langsung';
    return 'Mengidentifikasi bentuk dasar yang sesuai dengan kaidah bab';
  }
  if (tier === 'dasar-menengah') {
    if (qType === 'rule_identification') return 'Mengenali pola kaidah, tanda pengenal, dan ciri khas bab';
    if (qType === 'concept') return 'Memahami fungsi istilah dan pembedaan konsep dasar bab';
    return 'Menentukan padanan bentuk sederhana berdasarkan kaidah inti';
  }
  if (tier === 'menengah') {
    if (qType === 'rule_application') return 'Menerapkan kaidah bab pada kata atau susunan kalimat contoh';
    if (qType === 'example_analysis') return 'Menguraikan unsur kata atau kedudukan kalimat dalam contoh';
    return 'Menentukan kaidah yang berlaku pada variasi contoh standar';
  }
  if (tier === 'menengah-lanjut') {
    if (qType === 'example_analysis') return 'Menganalisis syarat berlaku, perubahan huruf, atau struktur kalimat';
    if (qType === 'rule_application') return 'Menerapkan kaidah pada variasi bina’, dhamir, atau kondisi khusus';
    return 'Membandingkan dua kaidah atau pola mirip dalam satu konteks';
  }
  if (qType === 'error_analysis') {
    return 'Mengevaluasi dan mengoreksi bentuk keliru atau pengecualian kaidah';
  }
  if (qType === 'example_analysis') {
    return 'Menganalisis kasus lanjutan, pengecualian, dan penalaran kaidah berlapis';
  }
  return 'Menalar penerapan kaidah pada kasus kompleks dan pembeda halus';
}

function getDefaultStep(qType: BabQuestionType, defaultStep?: string): string {
  if (defaultStep) return defaultStep;
  switch (qType) {
    case 'concept':
      return 'Cocokkan istilah atau batasan konsep pada soal dengan definisi pokok dalam matan dan Modul Bagian B (Konsep Dasar).';
    case 'rule_identification':
      return 'Periksa unsur pembentuk, harakat, atau huruf pengenal pada soal lalu sejajarkan dengan ketentuan pada Modul Bagian C (Kaidah Mendalam).';
    case 'rule_application':
      return 'Tetapkan terlebih dahulu wazan atau kedudukan kata yang diminta, kemudian terapkan perubahan atau tanda i’rab sesuai langkah di Modul Bagian E.';
    case 'example_analysis':
      return 'Pilah bagian kata atau struktur kalimat pada contoh, periksa syarat yang terpenuhi, lalu simpulkan hukumnya berdasar Modul Bagian D–E.';
    case 'error_analysis':
      return 'Identifikasi letak penyimpangan kaidah atau pengecualian pada opsi, bandingkan dengan bentuk baku di Modul Bagian G, lalu pilih koreksi yang tepat.';
  }
}

function buildStructuredExplanation(params: {
  item: CompactQuestionInput;
  qType: BabQuestionType;
  subTopicTitle: string;
  kitabReference: string;
  defaults?: ChapterQuizDefaults;
}): string {
  const { item, qType, subTopicTitle, kitabReference, defaults } = params;
  const correctOpt = item.opts[item.ans] ?? '';
  const wrongOpts = item.opts.filter((_, idx) => idx !== item.ans);
  const wrongLabel = wrongOpts.map((opt) => `"${opt}"`).join('; ');
  const ruleText =
    item.rule?.trim() ||
    defaults?.coreRule?.trim() ||
    `Kaidah pokok bab sebagaimana dirinci pada ${kitabReference}.`;
  const stepText =
    item.step?.trim() || getDefaultStep(qType, defaults?.defaultStep?.trim());

  return [
    `1. Jawaban Benar: ${correctOpt}`,
    `2. Alasan Benar: ${item.exp}`,
    `3. Kaidah Dasar: ${ruleText}`,
    `4. Langkah Penentuan: ${stepText}`,
    `5. Mengapa Opsi Lain Tidak Tepat: Opsi lain (${wrongLabel}) tidak tepat karena tidak memenuhi syarat, pola bentuk, atau kedudukan kaidah yang ditetapkan pada pertanyaan ini.`,
    `6. Keterkaitan Materi Bab: Menguji submateri "${subTopicTitle}" pada Modul Pustaka Kitab bab yang sama.`,
    `7. Rujukan Kitab: ${kitabReference}`,
  ].join('\n');
}

export function buildChapterQuestions(
  chapterId: string,
  bookId: 'al-amtsilah-at-tashrifiyyah' | 'mutammimah-al-jurumiyyah',
  defaultRef: string,
  items: CompactQuestionInput[],
  defaults?: ChapterQuizDefaults
): BabQuestion[] {
  return items.map((item, idx) => {
    const qType = QUESTION_TYPE_MAP[item.t] ?? 'concept';
    const difficultyTier = getDifficultyTierForIndex(idx);
    const subTopicId =
      item.subId?.trim() || defaults?.defaultSubId?.trim() || `${chapterId}-sub-1`;
    const subTopicTitle =
      item.subTitle?.trim() ||
      defaults?.defaultSubTitle?.trim() ||
      'Kaidah Pokok Bab';
    const kitabReference = item.ref || defaultRef;

    return {
      id: `${chapterId}_q${idx + 1}`,
      chapterId,
      bookId,
      quizVersion: 2,
      difficultyTier,
      cognitiveSkill:
        item.skill?.trim() || getDefaultCognitiveSkill(difficultyTier, qType),
      subTopicId,
      subTopicTitle,
      type: qType,
      question: item.q,
      ...(item.ar ? { arabicSnippet: item.ar } : {}),
      options: item.opts,
      correctAnswerIndex: item.ans,
      explanation: buildStructuredExplanation({
        item,
        qType,
        subTopicTitle,
        kitabReference,
        defaults,
      }),
      kitabReference,
    };
  });
}

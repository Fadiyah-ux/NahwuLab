import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

function buildMulhaqRubaiModule(cfg: {
  chapterId: string;
  babNum: number;
  pageRef: string;
  wazan: string;
  mauzunMadhi: string;
  mauzunMudhari: string;
  masdar1: string;
  masdar2: string;
  masdarMim: string;
  isimFail: string;
  isimMaful: string;
  amr: string;
  nahyi: string;
  rootLetters: string;
  addedLetterDesc: string;
  meaning: string;
  extraNote: string;
  wrongDistortion: string;
}): ChapterLearningModule {
  return {
    chapterId: cfg.chapterId,
    bookId: BOOK_ID,
    kitabPageRef: cfg.pageRef,
    subTopics: [
      { id: `${cfg.chapterId}-konsep-ilhaq`, title: `Konsep Ilhaq Bab ${cfg.babNum} (${cfg.wazan})`, sectionKey: 'B' },
      { id: `${cfg.chapterId}-huruf-ziyadah`, title: `Huruf Tambahan & Akar Kata (${cfg.rootLetters})`, sectionKey: 'C' },
      { id: `${cfg.chapterId}-tashrif-mauzun`, title: `Tashrif Lengkap Mauzun ${cfg.mauzunMadhi}`, sectionKey: 'D' },
      { id: `${cfg.chapterId}-kontras-rubai`, title: 'Perbandingan dengan Ruba’i Mujarrad & Mazid', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview: `Bab ke-${cfg.babNum} dari tujuh bab Mulhaq Ruba'i Mujarrad membahas wazan ${cfg.wazan} dengan mauzun resmi kitab ${cfg.mauzunMadhi} ${cfg.mauzunMudhari} (${cfg.meaning}).`,
      importance:
        'Pembahasan Mulhaq Ruba’i melatih ketelitian membedakan huruf tambahan yang sekadar menyamakan struktur irama/harakat dengan دَحْرَجَ (Ilhaq) versus huruf tambahan pengubah makna utama (Mazid).',
      disciplineRelation:
        'Seluruh 7 bab Mulhaq bi Dahraja ini nantinya memiliki bentuk muthawa’ah/refleksif masing-masing pada halaman 18 kitab (Tujuh Bab Mulhaq bi Tadahraja).',
      prerequisites: ['Menguasai wazan Ruba’i Mujarrad (فَعْلَلَ يُفَعْلِلُ / دَحْرَجَ) pada bab sebelumnya.'],
    },
    konsepDasar: {
      summary: `Kata asal ${cfg.rootLetters} (3 huruf) ditambahkan satu huruf bukan untuk pola mazid umum, melainkan untuk disamakan persis harakat dan sukunnya dengan دَحْرَجَ.`,
      terms: [
        {
          termArabic: 'الْإِلْحَاقُ بِالرُّبَاعِيِّ',
          termIndo: 'Ilhaq ke Ruba’i Mujarrad',
          definition: 'Menambahkan satu huruf pada akar tiga huruf agar pola tashrifnya—termasuk kedua masdarnya—berjalan persis mengikuti pola فَعْلَلَ يُفَعْلِلُ.',
          distinction: 'Pada Ruba’i Mujarrad (دَحْرَجَ) keempat huruf adalah asli, sedangkan pada Mulhaq hanya tiga huruf yang asli ditambah satu huruf ilhaq.',
        },
        {
          termArabic: cfg.wazan,
          termIndo: `Wazan Mulhaq Bab ${cfg.babNum}`,
          definition: `Pola timbangan khusus Bab ${cfg.babNum} dengan penambahan ${cfg.addedLetterDesc}.`,
        },
      ],
    },
    kaidahMendalam: [
      {
        id: `${cfg.chapterId}-rule-1`,
        title: `Struktur Wazan & Penambahan Ilhaq (${cfg.wazan})`,
        statement: `${cfg.mauzunMadhi} ${cfg.mauzunMudhari} ${cfg.masdar1} وَ${cfg.masdar2} وَ${cfg.masdarMim} فَهُوَ ${cfg.isimFail} وَذَاكَ ${cfg.isimMaful}، ${cfg.amr} لَا ${cfg.nahyi} ${cfg.isimMaful} ${cfg.isimMaful}.`,
        simpleExplanation: `Dari akar tiga huruf (${cfg.rootLetters}) ditambahkan ${cfg.addedLetterDesc}, sehingga jumlah hurufnya menjadi empat dan seluruh tashrifnya identik dengan دَحْرَجَ.`,
        formingElements: [
          `Akar kata Tsulatsi: ${cfg.rootLetters}`,
          `Huruf Ilhaq: ${cfg.addedLetterDesc}`,
          `Dua Masdar baku: ${cfg.masdar1} dan ${cfg.masdar2}`,
          `Mudhara’ah dhommah: ${cfg.mauzunMudhari}`,
        ],
        processOrReason: cfg.extraNote,
        applicationConditions: 'Mengikuti seluruh pola harakat dan sukun دَحْرَجَ mulai Madhi, Mudhari’, dua Masdar, hingga Isim Zaman/Makan (tanpa Isim Alat).',
        exceptions: 'Bila tidak memahami konsep ilhaq, pelajar sering keliru menganggap semua kata empat huruf di sini memiliki empat huruf asal.',
        relationToOtherTopics: `Memiliki pasangan bentuk muthawa’ah pada halaman 18 kitab (Bab Mulhaq bi Tadahraja).`,
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: `${cfg.mauzunMadhi} ${cfg.mauzunMudhari} ${cfg.masdar1} وَ${cfg.masdar2} وَ${cfg.masdarMim} فَهُوَ ${cfg.isimFail} وَذَاكَ ${cfg.isimMaful}، ${cfg.amr} لَا ${cfg.nahyi}`,
        translation: `${cfg.meaning} — bentuk lengkap dari Fi'il Madhi hingga Fi'il Nahyi sebagaimana tertera dalam tabel resmi kitab.`,
        focusPart: `${cfg.mauzunMadhi} — ${cfg.masdar2} — ${cfg.isimFail}`,
        analysis: `Akar hurufnya adalah ${cfg.rootLetters} yang diberi imbuhan ${cfg.addedLetterDesc}. Perhatikan kesamaan pola masdar kedua (${cfg.masdar2}) dengan دِحْرَاجًا.`,
      },
    ],
    langkahPenerapan: {
      intro: `Langkah menganalisis kata pada Mulhaq Bab ${cfg.babNum} (${cfg.wazan}):`,
      steps: [
        `Pisahkan tiga huruf akar aslinya (${cfg.rootLetters}) dari huruf ilhaq (${cfg.addedLetterDesc}).`,
        'Dhommahkan huruf mudhara’ah dan kasrahkan huruf sebelum akhir pada Mudhari’ dan Isim Fa’il.',
        `Turunkan kedua masdarnya sesuai irama فَعْلَلَةً (${cfg.masdar1}) dan فِعْلَالًا (${cfg.masdar2}).`,
        `Gunakan ${cfg.isimMaful} secara bersama untuk Masdar Mim, Isim Maf’ul, Isim Zaman, dan Isim Makan.`,
      ],
    },
    perbandinganKonsep: {
      summary: `Posisi Bab ${cfg.babNum} di antara tujuh bab Mulhaq Ruba’i Mujarrad:`,
      tables: [
        {
          title: 'Matriks 7 Bab Mulhaq Ruba’i Mujarrad di Kitab Amtsilah',
          headers: ['Bab', 'Wazan', 'Mauzun Kitab', 'Letak & Jenis Huruf Ilhaq'],
          rows: [
            ['Bab 1', 'فَعْلَلَ', 'جَلْبَبَ', 'Penggandaan Lam (ب) di akhir'],
            ['Bab 2', 'فَوْعَلَ', 'حَوْقَلَ', 'Sisipan Wawu setelah Fa’'],
            ['Bab 3', 'فَيْعَلَ', 'بَيْطَرَ', 'Sisipan Ya’ setelah Fa’'],
            ['Bab 4', 'فَعْوَلَ', 'جَهْوَرَ', 'Sisipan Wawu setelah ‘Ain'],
            ['Bab 5', 'فَعْيَلَ', 'شَرْيَفَ', 'Sisipan Ya’ setelah ‘Ain'],
            ['Bab 6', 'فَعْلَى', 'سَلْقَى', 'Tambahan Ya’ (Alif Maqshurah) di akhir'],
            ['Bab 7', 'فَعْنَلَ', 'قَلْنَسَ', 'Sisipan Nun sukun setelah ‘Ain'],
          ],
          takeaway: `Bab ${cfg.babNum} diwakili oleh wazan ${cfg.wazan} (${cfg.mauzunMadhi}).`,
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: cfg.wrongDistortion,
        whyItHappens: 'Tertukar posisi huruf tambahan ilhaq atau lupa melakukan penyesuaian bunyi pada masdar/isim fa’il.',
        correctForm: `${cfg.mauzunMadhi} ${cfg.mauzunMudhari} (${cfg.masdar2})`,
        howToAvoid: `Pastikan posisi huruf tambahan tepat (${cfg.addedLetterDesc}) dan cek kesesuaian iramanya dengan دَحْرَجَ يُدَحْرِجُ دِحْرَاجًا.`,
      },
    ],
    ringkasan: {
      coreRule: `Mulhaq Ruba'i Bab ${cfg.babNum} berwazan ${cfg.wazan} (${cfg.mauzunMadhi} ${cfg.mauzunMudhari}) dengan akar kata ${cfg.rootLetters} dan tambahan ${cfg.addedLetterDesc} untuk menyamai timbangan دَحْرَجَ.`,
      keyTerms: [cfg.wazan, cfg.mauzunMadhi, cfg.masdar2, cfg.isimFail, 'Ilhaq Ruba’i'],
      mustRemember: [
        `Masdar kedua resmi dari ${cfg.mauzunMadhi} dalam kitab adalah ${cfg.masdar2}.`,
        `Sifat ilhaqnya tetap memperlakukan ${cfg.rootLetters} sebagai tiga huruf akar asli.`,
      ],
      preQuizChecklist: [
        `Dapat memisahkan 3 huruf asal (${cfg.rootLetters}) dan 1 huruf tambahan pada ${cfg.mauzunMadhi}.`,
        'Dapat menurunkan 9 sighah kitab tanpa tertukar harakat Isim Fa’il dan Isim Maf’ul.',
      ],
    },
  };
}

export const AMTSILAH_LESSONS_1B: Record<string, ChapterLearningModule> = {
  'amtsilah-mulhaq-dahraja': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja',
    babNum: 1,
    pageRef: 'Lembar Suplemen Hal. Arab 10–11 + PDF Hal. 8',
    wazan: 'فَعْلَلَ يُفَعْلِلُ',
    mauzunMadhi: 'جَلْبَبَ',
    mauzunMudhari: 'يُجَلْبِبُ',
    masdar1: 'جَلْبَبَةً',
    masdar2: 'جِلْبَابًا',
    masdarMim: 'مُجَلْبَبًا',
    isimFail: 'مُجَلْبِبٌ',
    isimMaful: 'مُجَلْبَبٌ',
    amr: 'جَلْبِبْ',
    nahyi: 'تُجَلْبِبْ',
    rootLetters: 'ج - ل - ب',
    addedLetterDesc: 'penggandaan huruf Ba’ (Lam kedua) di akhir kata untuk ilhaq',
    meaning: 'mengenakan baju kurung / jilbab',
    extraNote:
      'Meskipun dua huruf terakhir sama (ب-ب), keduanya TIDAK boleh diidghamkan (bukan *جَلَبَّ) karena bila diidghamkan maka polanya rusak dan tidak lagi menyamai irama دَحْرَجَ. Catatan: Bab 1 ini terdapat pada lembar pindaian suplemen Hal. Arab 10–11 di atas viewer PDF.',
    wrongDistortion: 'جَلَبَّ atau mengidghamkan kedua Ba’',
  }),

  'amtsilah-mulhaq-dahraja-2': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-2',
    babNum: 2,
    pageRef: 'Lembar Suplemen Hal. Arab 10–11 + PDF Hal. 8',
    wazan: 'فَوْعَلَ يُفَوْعِلُ',
    mauzunMadhi: 'حَوْقَلَ',
    mauzunMudhari: 'يُحَوْقِلُ',
    masdar1: 'حَوْقَلَةً',
    masdar2: 'حِيقَالًا',
    masdarMim: 'مُحَوْقَلًا',
    isimFail: 'مُحَوْقِلٌ',
    isimMaful: 'مُحَوْقَلٌ',
    amr: 'حَوْقِلْ',
    nahyi: 'تُحَوْقِلْ',
    rootLetters: 'ح - ق - ل',
    addedLetterDesc: 'sisipan huruf Wawu sukun setelah Fa’ fi’il',
    meaning: 'berjalan lemah / menua (berbeda dari حَوْقَلَ Naht)',
    extraNote:
      'Perhatikan perubahan bunyi pada masdar kedua: asalnya حِوْقَالًا mengikuti فِعْلَالًا, lalu karena Wawu mati didahului kasrah Ha’ (حِـ), Wawu wajib diganti menjadi Ya’ sehingga dibaca حِيقَالًا!',
    wrongDistortion: 'حِوْقَالًا (membiarkan Wawu sukun setelah kasrah)',
  }),

  'amtsilah-mulhaq-dahraja-3': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-3',
    babNum: 3,
    pageRef: 'Lembar Suplemen Hal. Arab 10–11 + PDF Hal. 8',
    wazan: 'فَيْعَلَ يُفَيْعِلُ',
    mauzunMadhi: 'بَيْطَرَ',
    mauzunMudhari: 'يُبَيْطِرُ',
    masdar1: 'بَيْطَرَةً',
    masdar2: 'بِيطَارًا',
    masdarMim: 'مُبَيْطَرًا',
    isimFail: 'مُبَيْطِرٌ',
    isimMaful: 'مُبَيْطَرٌ',
    amr: 'بَيْطِرْ',
    nahyi: 'تُبَيْطِرْ',
    rootLetters: 'ب - ط - ر',
    addedLetterDesc: 'sisipan huruf Ya’ sukun setelah Fa’ fi’il',
    meaning: 'mengobati / membedah kuku hewan ternak (dokter hewan)',
    extraNote:
      'Pada masdar kedua بِيطَارًا, huruf Ya’ sukun setelah kasrah Ba’ langsung menyatu menjadi mad Ya’ yang ringan diucapkan; dari kata inilah muncul kata benda terkenal البَيْطَارُ (dokter hewan).',
    wrongDistortion: 'بَيْطَارًا pada masdar qiyasi kedua',
  }),

  'amtsilah-mulhaq-dahraja-4': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-4',
    babNum: 4,
    pageRef: 'Lembar Suplemen Hal. Arab 10–11 + PDF Hal. 8',
    wazan: 'فَعْوَلَ يُفَعْوِلُ',
    mauzunMadhi: 'جَهْوَرَ',
    mauzunMudhari: 'يُجَهْوِرُ',
    masdar1: 'جَهْوَرَةً',
    masdar2: 'جِهْوَارًا',
    masdarMim: 'مُجَهْوَرًا',
    isimFail: 'مُجَهْوِرٌ',
    isimMaful: 'مُجَهْوَرٌ',
    amr: 'جَهْوِرْ',
    nahyi: 'تُجَهْوِرْ',
    rootLetters: 'ج - ه - ر',
    addedLetterDesc: 'sisipan huruf Wawu sesudah ‘Ain fi’il',
    meaning: 'mengeraskan dan memperjelas suara',
    extraNote:
      'Berbeda dengan حَوْقَلَ (فَوْعَلَ) yang menaruh Wawu setelah huruf pertama, جَهْوَرَ (فَعْوَلَ) menaruh Wawu setelah huruf kedua (‘Ain fi’il) sehingga pada masdar kedua جِهْوَارًا huruf Wawu tidak berubah menjadi Ya’ karena sebelumnya sukun (هْ), bukan kasrah langsung.',
    wrongDistortion: 'جِهْيَارًا (mengubah Wawu jadi Ya’ di masdar kedua)',
  }),

  'amtsilah-mulhaq-dahraja-5': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-5',
    babNum: 5,
    pageRef: 'PDF Hal. 8 (Halaman Cetak Arab 12–13)',
    wazan: 'فَعْيَلَ يُفَعْيِلُ',
    mauzunMadhi: 'شَرْيَفَ',
    mauzunMudhari: 'يُشَرْيِفُ',
    masdar1: 'شَرْيَفَةً',
    masdar2: 'شِرْيَافًا',
    masdarMim: 'مُشَرْيَفًا',
    isimFail: 'مُشَرْيِفٌ',
    isimMaful: 'مُشَرْيَفٌ',
    amr: 'شَرْيِفْ',
    nahyi: 'تُشَرْيِفْ',
    rootLetters: 'ش - ر - ف',
    addedLetterDesc: 'sisipan huruf Ya’ sesudah ‘Ain fi’il',
    meaning: 'memangkas daun tanaman yang terlalu rimbun / tumbuh tinggi',
    extraNote:
      'Bab 5 ini merupakan bab pertama dari kelompok Mulhaq Ruba’i yang langsung terlihat utuh di halaman PDF 8 (sebelum Bab 6 dan 7). Perhatikan konsistensi suara Ya’ pada setiap sighah karena berada sesudah sukun.',
    wrongDistortion: 'شَرَافًا atau شُرْيِفًا sebagai masdar kedua',
  }),

  'amtsilah-mulhaq-dahraja-6': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-6',
    babNum: 6,
    pageRef: 'PDF Hal. 8 (Halaman Cetak Arab 12–13)',
    wazan: 'فَعْلَى يُفَعْلِي',
    mauzunMadhi: 'سَلْقَى',
    mauzunMudhari: 'يُسَلْقِي',
    masdar1: 'سَلْقَاةً',
    masdar2: 'سِلْقَاءً',
    masdarMim: 'مُسَلْقًى',
    isimFail: 'مُسَلْقٍ',
    isimMaful: 'مُسَلْقًى',
    amr: 'سَلْقِ',
    nahyi: 'تُسَلْقِ',
    rootLetters: 'س - ل - ق',
    addedLetterDesc: 'penambahan huruf Ya’ di akhir kata (yang berubah menjadi Alif Maqshurah di madhi)',
    meaning: 'menelentangkan di atas punggung',
    extraNote:
      'Banyak kaidah i’lal bertemu pada bab ini: (1) Ya’ akhir pada madhi سَلْقَيَ diganti Alif Maqshurah (سَلْقَى), (2) pada masdar kedua سِلْقَايٌ berubah Hamzah menjadi سِلْقَاءً, (3) Isim Fa’il berlaku hukum Manqush menjadi مُسَلْقٍ, dan (4) Amr & Nahyi membuang Ya’ akhir menjadi سَلْقِ / لَا تُسَلْقِ.',
    wrongDistortion: 'سَلْقِيْ atau مُسَلْقِيٌ (membiarkan Ya’ tetap utuh di amr & isim fa’il nakirah)',
  }),

  'amtsilah-mulhaq-dahraja-7': buildMulhaqRubaiModule({
    chapterId: 'amtsilah-mulhaq-dahraja-7',
    babNum: 7,
    pageRef: 'PDF Hal. 8 (Halaman Cetak Arab 12–13)',
    wazan: 'فَعْنَلَ يُفَعْنِلُ',
    mauzunMadhi: 'قَلْنَسَ',
    mauzunMudhari: 'يُقَلْنِسُ',
    masdar1: 'قَلْنَسَةً',
    masdar2: 'قِلْنَاسًا',
    masdarMim: 'مُقَلْنَسًا',
    isimFail: 'مُقَلْنِسٌ',
    isimMaful: 'مُقَلْنَسٌ',
    amr: 'قَلْنِسْ',
    nahyi: 'تُقَلْنِسْ',
    rootLetters: 'ق - ل - س',
    addedLetterDesc: 'sisipan huruf Nun sukun sesudah ‘Ain fi’il',
    meaning: 'memakaikan peci / penutup kepala (qalansuwah)',
    extraNote:
      'Bab ketujuh ini menutup kelompok Mulhaq Ruba’i Mujarrad di halaman 8. Di dalamnya Nun berperan sebagai huruf ilhaq tambahan pada akar ق-ل-س agar seimbang dengan دَحْرَجَ sebelum kitab beralih ke Tsulatsi Mazid 1 Huruf.',
    wrongDistortion: 'اِقْلَنْسَسَ (mencampurkannya dengan wazan Ruba’i Mazid 2 huruf)',
  }),
};

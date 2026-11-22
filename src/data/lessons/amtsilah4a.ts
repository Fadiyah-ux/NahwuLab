import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_4A: Record<string, ChapterLearningModule> = {
  'amtsilah-fail-maful': {
    chapterId: 'amtsilah-fail-maful',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 27–28 (Tashrif Isim Fa’il Marfu’ — 10 Baris & 8 Mauzun)',
    subTopics: [
      { id: 'ls-fail-sepuluh-baris', title: 'Sepuluh Baris Tashrif Isim Fa’il (Mufrad hingga فَوَاعِلُ)', sectionKey: 'B' },
      { id: 'ls-fail-jamak-taksir', title: 'Tiga Wazan Jamak Taksir Mudzakkar (فُعَّالٌ، فُعَّلٌ، فَعَلَةٌ) & فَوَاعِلُ', sectionKey: 'C' },
      { id: 'ls-fail-delapan-mauzun', title: 'Penerapan Manqush & Mazid (غَازٍ، وَاقٍ، مُعْلَوِّطٌ، مُعْطٍ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Dimulai dari sisi kiri halaman 27 hingga kanan halaman 28, kitab mengalihkan Tashrif Lughawi dari kata kerja ke kata benda turunan (Isim Musytaq), diawali dengan Isim Fa’il dalam kondisi Marfu’ (subjek) dalam 10 variasi bentuk dan 8 mauzun lintas bina’.',
      importance:
        'Menguasai 10 bentuk Isim Fa’il (termasuk tiga pola Jamak Taksirnya yang sangat sering dipakai dalam hadits & kitab fikih seperti عُلَمَاءُ/قُضَاةٌ/كَفَرَةٌ/شُهَّدٌ/طُلَّابٌ) membuat pelajar mampu menebak tunggalnya hanya dari pola jamaknya.',
      disciplineRelation:
        'Dalam Mutammimah Bab I’rab & Ghair Munsharif, baris ke-10 (فَوَاعِلُ seperti غَوَازٍ / أَوَاعِدُ) menjadi contoh nyata Shighah Muntahal Jumu’ yang tidak menerima tanwin.',
      prerequisites: ['Mengenal bentuk dasar Isim Fa’il Tsulatsi (فَاعِلٌ) dan Mazid (مُفْعِلٌ).'],
    },
    konsepDasar: {
      summary: 'Isim Fa’il Marfu’ mempunyai 10 baris perubahan yang mencakup 6 bentuk Mudzakkar (1 mufrad, 1 tatsniyah, 1 jamak salim, 3 jamak taksir) dan 4 bentuk Muannats (1 mufrad, 1 tatsniyah, 1 jamak salim, 1 shighah muntahal jumu’).',
      terms: [
        {
          termArabic: 'جُمُوعُ التَّكْسِيرِ لِاسْمِ الْفَاعِلِ',
          termIndo: 'Empat Pola Jamak Taksir Isim Fa’il',
          definition: 'Tiga pola untuk mudzakkar: فُعَّالٌ (كُتَّابٌ), فُعَّلٌ (رُكَّعٌ سُجَّدٌ), dan فَعَلَةٌ (كَتَبَةٌ / كَفَرَةٌ); serta satu pola Shighah Muntahal Jumu’ pada baris terakhir: فَوَاعِلُ (كَتَائِبُ / فَوَارِسُ / غَوَازٍ).',
        },
        {
          termArabic: 'اِسْمُ الْفَاعِلِ الْمَنْقُوصُ (غَازٍ / وَاقٍ / مُعْطٍ)',
          termIndo: 'Isim Fa’il Manqush',
          definition: 'Isim Fa’il dari akar Naqish/Lafif yang Ya’ akhirnya dibuang saat rafa’ nakirah dan diganti tanwin kasrah (غَازٍ), namun muncul lagi saat berdua (غَازِيَانِ) dan muannats (غَازِيَةٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-fail-rule-1',
        title: 'Struktur 10 Baris Isim Fa’il Marfu’ & Perubahan Manqush-Ajwaf-Mudha’af',
        statement: 'فَاعِلٌ، فَاعِلَانِ، فَاعِلُونَ، فُعَّالٌ، فُعَّلٌ، فَعَلَةٌ؛ فَاعِلَةٌ، فَاعِلَتَانِ، فَاعِلَاتٌ، فَوَاعِلُ.',
        simpleExplanation: 'Keenam baris mudzakkar meliputi tunggal (فَاعِلٌ — cocok dengan dhamir هُوَ/أَنْتَ/أَنَا), berdua (فَاعِلَانِ), jamak salim (فَاعِلُونَ), serta tiga jamak taksir (فُعَّالٌ، فُعَّلٌ، فَعَلَةٌ). Keempat baris muannats meliputi tunggal (فَاعِلَةٌ), berdua (فَاعِلَتَانِ), jamak salim (فَاعِلَاتٌ), dan baris ke-10 Shighah Muntahal Jumu’ (فَوَاعِلُ — tanpa tanwin karena Ghair Munsharif!).',
        formingElements: ['Tunggal & Berdua l: فَاعِلٌ، فَاعِلَانِ', 'Jamak l: فَاعِلُونَ (salim) + فُعَّالٌ، فُعَّلٌ، فَعَلَةٌ (taksir)', 'Tunggal & Berdua p: فَاعِلَةٌ، فَاعِلَتَانِ', 'Jamak p/umum: فَاعِلَاتٌ (salim) + فَوَاعِلُ (muntahal jumu’)', 'Pada Manqush (غَازٍ): jamak salim membuang Ya’ -> غَازُونَ; shighah muntahal jumu’ rafa’ nakirah membuang Ya’ -> غَوَازٍ (asalnya غَوَازِيُ)'],
        processOrReason: 'Pada غَوَازٍ (baris 10 untuk Naqish غَزَا) dan أَوَاقٍ (baris 10 untuk وَقَى), bentuk asalnya berpola فَوَاعِلُ (غَوَازِيُ / أَوَاقِيُ), namun karena berat mengucap dhommah di atas Ya’, Ya’ dibuang dan diganti tanwin ‘iwadh (tanwin pengganti) saat marfu’ nakirah: غَوَازٍ dan أَوَاقٍ!',
        applicationConditions: 'Untuk wazan Mazid seperti مُعْلَوِّطٌ dan مُعْطٍ (hal. 28), kitab memadukan Jamak Mudzakkar/Muannats Salim dan Muntahal Jumu’ (مُعْطٍ، مُعْطِيَانِ، مُعْطُونَ، مُعْطَاةٌ/مُعْطِيَةٌ).',
        exceptions: 'Pada صَائِنٌ dan بَائِعٌ (Ajwaf), Hamzah muncul di mufrad/salim (صَائِنٌ، بَائِعٌ) tetapi pada jamak taksir ia kembali ke huruf asalnya: صُوَّنٌ / بُيَّعٌ (bukan صُؤَّنٌ!).',
        relationToOtherTopics: 'Bandingkan baris ke-10 dalam keadaan Marfu’ (غَوَازٍ / أَوَاعِدُ tanpa tanwin) dengan keadaan Manshub (غَوَازِيَ / أَوَاقِيَ bertampil Ya’ fathah) di halaman 28 tepat sesudahnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'بَائِعٌ — بَائِعَانِ — بَائِعُونَ — بُيَّاعٌ — بُيَّعٌ — بَاعَةٌ (أَصْلُهُ بَيَعَةٌ)؛ بَائِعَةٌ ... بَوَائِعُ',
        translation: 'Seorang penjual – dua penjual – para penjual – penjual perempuan.',
        focusPart: 'بُيَّاعٌ / بُيَّعٌ / بَاعَةٌ',
        analysis: 'Pada jamak taksir dari Ajwaf Ya’i بَائِعٌ, Hamzah tidak dipakai lagi melainkan Ya’ asli muncul kembali (بُيَّاعٌ dan بُيَّعٌ), sedangkan pada بَيَعَةٌ Ya’ berubah menjadi Alif menjadi بَاعَةٌ (seperti قَاضِي -> قُضَاةٌ).',
      },
      {
        arabic: 'غَازٍ — غَازِيَانِ — غَازُونَ — غُزَّاءٌ — غُزًّى — غُزَاةٌ؛ غَازِيَةٌ — غَازِيَتَانِ — غَازِيَاتٌ — غَوَازٍ',
        translation: 'Penyerang/pejuang – dua pejuang – para pejuang (berbagai pola jamak).',
        focusPart: 'غَازٍ / غَازُونَ / غُزَاةٌ / غَوَازٍ',
        analysis: 'Huruf Ya’ hilang pada غَازٍ (mufrad), غَازُونَ (jamak mudzakkar salim: dhommah sebelum Wawu!), dan غَوَازٍ (baris 10 rafa’ nakirah), namun muncul kembali pada غَازِيَانِ dan غَازِيَةٌ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menyusun 10 baris Isim Fa’il Marfu’:',
      steps: [
        'Tulis 3 bentuk salim mudzakkar: فَاعِلٌ، فَاعِلَانِ، فَاعِلُونَ.',
        'Tambahkan 3 jamak taksir mudzakkar: فُعَّالٌ، فُعَّلٌ، فَعَلَةٌ (untuk Manqush: غُزَّاءٌ، غُزًّى، غُزَاةٌ).',
        'Tulis 3 bentuk salim muannats: فَاعِلَةٌ، فَاعِلَتَانِ، فَاعِلَاتٌ.',
        'Tutup baris ke-10 dengan Shighah Muntahal Jumu’ فَوَاعِلُ (tanpa tanwin untuk shahih/ajwaf seperti بَوَائِعُ، dan bertanwin ‘iwadh untuk manqush seperti غَوَازٍ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 6 mauzun Tsulatsi di halaman 27–28 pada baris kunci (1, 3, 6, dan 10):',
      tables: [
        {
          title: 'Matriks Isim Fa’il Marfu’ Lintas Bina’ (Hal. 27–28)',
          headers: ['Mauzun', 'Mufrad (1)', 'Jamak Salim (3)', 'Jamak فَعَلَةٌ (6)', 'Muntahal Jumu’ (10)'],
          rows: [
            ['Shahih (Wazan)', 'فَاعِلٌ', 'فَاعِلُونَ', 'فَعَلَةٌ', 'فَوَاعِلُ'],
            ['Mudha’af', 'مَادٌّ', 'مَادُّونَ', 'مَدَدَةٌ', 'مَوَادُّ'],
            ['Ajwaf Wawi', 'صَائِنٌ', 'صَائِنُونَ', 'صَانَةٌ (صَوَنَةٌ)', 'صَوَائِنُ'],
            ['Ajwaf Ya’i', 'بَائِعٌ', 'بَائِعُونَ', 'بَاعَةٌ (بَيَعَةٌ)', 'بَوَائِعُ'],
            ['Mitsal Wawi', 'وَاعِدٌ', 'وَاعِدُونَ', 'وَعَدَةٌ', 'أَوَاعِدُ (وَوَاعِدُ->أَوَاعِدُ)'],
            ['Naqish Wawi', 'غَازٍ', 'غَازُونَ', 'غُزَاةٌ', 'غَوَازٍ'],
          ],
          takeaway: 'Pada Mitsal Wawi baris ke-10, dua Wawu berdekatan di awal kata (وَوَاعِدُ) wajib mengubah Wawu pertama menjadi Hamzah (أَوَاعِدُ)!',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'غَازِيُونَ atau وَوَاعِدُ atau فَوَاعِلٌ (bertanwin)',
        whyItHappens: 'Tidak membuang Ya’ sebelum Wawu jamak salim, lupa mengubah dua Wawu awal menjadi Hamzah, atau memberi tanwin pada Ghair Munsharif فَوَاعِلُ.',
        correctForm: 'غَازُونَ / أَوَاعِدُ / فَوَاعِلُ (tanpa tanwin)',
        howToAvoid: 'Ingat kaidah: dua Wawu di awal kata (وَوَاعِدُ) pasti menjadi Hamzah (أَوَاعِدُ), dan Shighah Muntahal Jumu’ haram bertanwin (kecuali berakhiran Ya’ terbuang seperti غَوَازٍ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Isim Fa’il Marfu’ mencakup 10 baris (6 mudzakkar + 4 muannats) dan menerapkan perubahan Manqush (غَازٍ), Ajwaf (صَائِنٌ/بَائِعٌ), serta qalb dua Wawu pada أَوَاعِدُ.',
      keyTerms: ['10 Baris Isim Fa’il', 'فُعَّالٌ / فُعَّلٌ / فَعَلَةٌ', 'فَوَاعِلُ', 'غَازٍ', 'أَوَاعِدُ', 'مُعْطٍ'],
      mustRemember: [
        'Mitsal Wawi pada baris ke-10 menjadi أَوَاعِدُ dan أَوَاقٍ (Wawu pertama berubah jadi Hamzah).',
        'Shighah Muntahal Jumu’ فَوَاعِلُ tidak bertanwin (kecuali jika Ya’ akhir dibuang: غَوَازٍ).',
      ],
      preQuizChecklist: ['Hafal 10 baris Isim Fa’il Marfu’ beserta ciri jamak taksirnya di setiap bina’.'],
    },
  },

  'amtsilah-isim-fail-manshub-majrur': {
    chapterId: 'amtsilah-isim-fail-manshub-majrur',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 28 (Tashrif Isim Fa’il Manshub & Majrur)',
    subTopics: [
      { id: 'ls-failmj-manshub-manqush', title: 'Munculnya Ya’ Fathah Isim Manqush Saat Manshub (وَاقِيًا / غَازِيًا)', sectionKey: 'B' },
      { id: 'ls-failmj-majrur', title: 'Perbandingan Isim Fa’il Majrur (وَاعِدٍ / وَاعِدَيْنِ / وَاعِدِينَ)', sectionKey: 'C' },
      { id: 'ls-failmj-ghair-munsharif', title: 'Tanda Jar Fathah pada Baris 10 Ghair Munsharif (أَوَاعِدَ / غَوَازِيَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom tengah halaman 28 menyajikan perubahan I’rab Isim Fa’il pada dua kondisi selain rafa’: kondisi Manshub (وَاقِيًا dan غَازِيًا) serta kondisi Majrur (وَاعِدٍ).',
      importance:
        'Tabel ini merupakan laboratorium nyata kaidah I’rab Taqdiri dan Ghair Munsharif dari ilmu Nahwu: memperlihatkan bagaimana Isim Manqush menampakkan fathah secara terang-terangan (وَاقِيًا, غَوَازِيَ) dan bagaimana baris ke-10 menerima tanda fathah ketika dijarkan (بِأَوَاعِدَ).',
      disciplineRelation:
        'Berhubungan langsung dengan Mutammimah Bab Tanda Nashab, Bab Tanda Khafadh, dan Fashl I’rab Taqdiri (ringannya fathah di atas huruf Ya’ Isim Manqush).',
      prerequisites: ['Menguasai 10 baris Isim Fa’il Marfu’ pada bab sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Pada kondisi Manshub dan Majrur, akhiran Tatsniyah sama-sama memakai ـَيْنِ dan Jamak Mudzakkar Salim sama-sama memakai ـِينَ; perbedaan tajam terlihat pada bentuk Mufrad dan Shighah Muntahal Jumu’.',
      terms: [
        {
          termArabic: 'خِفَّةُ الْفَتْحَةِ عَلَى الْمَنْقُوصِ',
          termIndo: 'Munculnya Ya’ & Fathah pada Manqush Manshub',
          definition: 'Jika saat Marfu’ (وَاقٍ / غَازٍ) dan Majrur huruf Ya’ dibuang karena berat, maka saat Manshub huruf Ya’ wajib dimunculkan dengan fathah yang ringan diucapkan: وَاقِيًا dan غَازِيًا.',
        },
        {
          termArabic: 'جَرُّ الْمَمْنُوعِ مِنَ الصَّرْفِ بِالْفَتْحَةِ',
          termIndo: 'Jar Fathah pada Baris ke-10 (أَوَاعِدَ)',
          definition: 'Pada kolom Majrur وَاعِدٍ, seluruh bentuk berakhiran kasrah (-ٍ / -َيْنِ / -ِينَ) kecuali baris terakhir أَوَاعِدَ yang berharakat fathah tanpa tanwin karena termasuk Shighah Muntahal Jumu’.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-failmj-rule-1',
        title: 'Perubahan Baris 1–10 antara Manshub (وَاقِيًا / غَازِيًا) dan Majrur (وَاعِدٍ)',
        statement: 'وَاقِيًا، وَاقِيَيْنِ، وَاقِينَ .. أَوَاقِيَ؛ غَازِيًا، غَازِيَيْنِ، غَازِينَ .. غَوَازِيَ؛ وَاعِدٍ، وَاعِدَيْنِ، وَاعِدِينَ .. أَوَاعِدَ.',
        simpleExplanation: 'Pada dua kolom Manshub (وَاقِيًا dan غَازِيًا), baris ke-10 tidak lagi membuang Ya’ seperti أَوَاقٍ/غَوَازٍ saat marfu’, melainkan memunculkan kembali Ya’ berharakat fathah tanpa tanwin: أَوَاقِيَ dan غَوَازِيَ! Sementara pada kolom Majrur (وَاعِدٍ), baris ke-10 bertanda jar Fathah tanpa tanwin: أَوَاعِدَ.',
        formingElements: ['Mufrad Manshub Manqush: وَاقِيًا / غَازِيًا (tanwin fathah)', 'Mufrad Majrur Shahih/Mitsal: وَاعِدٍ (tanwin kasrah)', 'Tatsniyah Manshub & Majrur: ـَيْنِ (فَتْحُ مَا قَبْلَ الْيَاءِ)', 'Jamak Salim Manshub & Majrur: ـِينَ (كَسْرُ مَا قَبْلَ الْيَاءِ)', 'Baris 10 Manshub Manqush: أَوَاقِيَ / غَوَازِيَ (fathah tanpa tanwin)', 'Baris 10 Majrur: أَوَاعِدَ (jar dengan fathah!)'],
        processOrReason: 'Karena alasan hilangnya Ya’ pada Isim Manqush hanyalah beratnya harakat dhommah dan kasrah di atas Ya’, begitu masuk harakat fathah (yang sangat ringan di lisan Arab) pada kondisi Manshub, Ya’ otomatis kembali pada Mufrad (وَاقِيًا) maupun Muntahal Jumu’ (أَوَاقِيَ / غَوَازِيَ).',
        applicationConditions: 'Jamak Muannats Salim pada kolom Manshub tetap bertanda KASRAH (وَاقِيَاتٍ / غَازِيَاتٍ), bukan fathah!',
        exceptions: 'Jika pada bentuk غَوَازِيَ itu keadaannya Majrur (bukan Manshub), ia kembali membuang Ya’ menjadi غَوَازٍ (sama seperti marfu’).',
        relationToOtherTopics: 'Membuktikan secara konkret dua kaidah Nahwu sekaligus: (1) Jamak Muannats Salim dinashabkan dengan kasrah (وَاقِيَاتٍ), dan (2) Ghair Munsharif dijarkan dengan fathah (أَوَاعِدَ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'غَازِيًا — غَازِيَيْنِ — غَازِينَ — غُزَّاءً — غُزًّى — غُزَاةً؛ غَازِيَةً — غَازِيَتَيْنِ — غَازِيَاتٍ — غَوَازِيَ',
        translation: 'Dalam kondisi Manshub (objek) untuk seluruh 10 variasi pejuang.',
        focusPart: 'غَازِيًا / غَازِيَاتٍ / غَوَازِيَ',
        analysis: 'Tampak tiga variasi tanda nashab dalam satu tabel: fathah bertanwin (غَازِيًا), Ya’ pada tatsniyah/jamak mudzakkar (غَازِيَيْنِ / غَازِينَ), kasrah pada jamak muannats (غَازِيَاتٍ), dan fathah tanpa tanwin pada Ghair Munsharif (غَوَازِيَ).',
      },
      {
        arabic: 'وَاعِدٍ — وَاعِدَيْنِ — وَاعِدِينَ — وُعَّادٍ — وُعَّدٍ — وَعَدَةٍ؛ وَاعِدَةٍ — وَاعِدَتَيْنِ — وَاعِدَاتٍ — أَوَاعِدَ',
        translation: 'Dalam kondisi Majrur untuk seluruh 10 variasi yang berjanji.',
        focusPart: 'وَعَدَةٍ / وَاعِدَاتٍ vs أَوَاعِدَ',
        analysis: 'Sembilan baris pertama semuanya bertanda jar kasrah (atau Ya’ pada tatsniyah/jamak), hanya baris ke-10 أَوَاعِدَ yang bertanda fathah tanpa tanwin karena Ghair Munsharif.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif Isim Fa’il pada kondisi Manshub dan Majrur:',
      steps: [
        'Ubah akhiran ـَانِ menjadi ـَيْنِ (tatsniyah) dan ـُونَ menjadi ـِينَ (jamak mudzakkar salim).',
        'Untuk Manqush Manshub, kembalikan Ya’ berfathah pada mufrad (وَاقِيًا) dan muntahal jumu’ tanpa tanwin (أَوَاقِيَ).',
        'Pada Jamak Muannats Salim, tetap gunakan akhiran kasrah bertanwin (ـَاتٍ) baik saat Manshub maupun Majrur.',
        'Pada baris ke-10 Majrur Shahih/Mitsal/Ajwaf, gunakan tanda fathah tanpa tanwin (أَوَاعِدَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras 3 keadaan I’rab Isim Fa’il (Marfu’, Manshub, Majrur) pada poin-poin krusial:',
      tables: [
        {
          title: 'Perbandingan Marfu’ vs Manshub vs Majrur Isim Fa’il (Hal. 27–28)',
          headers: ['Baris', 'Marfu’ (Hal. 27–28)', 'Manshub (Hal. 28)', 'Majrur (Hal. 28)'],
          rows: [
            ['1. Mufrad Manqush', 'غَازٍ / وَاقٍ', 'غَازِيًا / وَاقِيًا', 'غَازٍ / وَاقٍ'],
            ['2. Tatsniyah', 'غَازِيَانِ / وَاعِدَانِ', 'غَازِيَيْنِ / وَاعِدَيْنِ', 'غَازِيَيْنِ / وَاعِدَيْنِ'],
            ['3. Jamak Salim l', 'غَازُونَ / وَاعِدُونَ', 'غَازِينَ / وَاعِدِينَ', 'غَازِينَ / وَاعِدِينَ'],
            ['9. Jamak Salim p', 'غَازِيَاتٌ / وَاعِدَاتٌ', 'غَازِيَاتٍ / وَاعِدَاتٍ', 'غَازِيَاتٍ / وَاعِدَاتٍ'],
            ['10. Muntahal Jumu’', 'غَوَازٍ / أَوَاعِدُ', 'غَوَازِيَ / أَوَاعِدَ', 'غَوَازٍ / أَوَاعِدَ'],
          ],
          takeaway: 'Harakati fathah hanya tampak jelas menempel di Ya’ pada kondisi Manshub (وَاقِيًا / غَوَازِيَ) serta sebagai tanda Jar pada Ghair Munsharif (أَوَاعِدَ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'غَازًا (manshub membuang Ya’) atau وَاقِيَاتً (fathah pada jamak muannats) atau أَوَاعِدٍ (jar dengan kasrah)',
        whyItHappens: 'Menyamakan keadaan nashab manqush dengan rafa’, menduga jamak muannats bertanda fathah, atau memberi tanwin kasrah pada Ghair Munsharif.',
        correctForm: 'غَازِيًا / وَاقِيَاتٍ / أَوَاعِدَ',
        howToAvoid: 'Cek selalu tiga pos: Manqush nashab muncul Ya’ (غَازِيًا), Jamak Muannats selalu kasrah (وَاقِيَاتٍ), dan Muntahal Jumu’ nakirah tanpa Al/Mudhaf wajib jar dengan fathah (أَوَاعِدَ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Isim Fa’il Manshub & Majrur memperlihatkan munculnya Ya’ fathah pada Manqush Manshub (وَاقِيًا، غَوَازِيَ), tanda nashab kasrah pada Jamak Muannats (وَاقِيَاتٍ), dan tanda jar fathah pada baris ke-10 (أَوَاعِدَ).',
      keyTerms: ['وَاقِيًا', 'غَازِيًا', 'غَوَازِيَ', 'وَاعِدٍ', 'أَوَاعِدَ'],
      mustRemember: [
        'Tiga contoh di kolom tengah halaman 28: وَاقِيًا، غَازِيًا (Manshub) dan وَاعِدٍ (Majrur).',
        'Baris ke-10 Majrur أَوَاعِدَ bertanda fathah tanpa tanwin.',
      ],
      preQuizChecklist: ['Mampu membedakan cara nashab & jar pada Isim Manqush, Jamak Muannats Salim, dan Muntahal Jumu’.'],
    },
  },

  'amtsilah-isim-maful-marfu': {
    chapterId: 'amtsilah-isim-maful-marfu',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 28 (Tashrif Isim Maf’ul Marfu’ — 7 Baris & 3 Mauzun)',
    subTopics: [
      { id: 'ls-maf-tujuh-baris', title: 'Tujuh Variasi Isim Maf’ul Marfu’ (مَفْعُولٌ .. مَفَاعِيلُ)', sectionKey: 'B' },
      { id: 'ls-maf-maghzuwwun', title: 'Idgham Naqish Wawi (مَغْزُوٌّ) & Muntahal Jumu’ مَغَازٍ / مَغَازِيُ', sectionKey: 'C' },
      { id: 'ls-maf-muthan-maqshur', title: 'Mazid Naqish Maqshur مُعْطًى (مُعْطَيَانِ، مُعْطَوْنَ، مُعْطَيَاتٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom paling kiri halaman 28 memuat Tashrif Isim Maf’ul dalam keadaan Marfu’ pada 7 baris bentuk baku (jauh lebih ringkas dari 10 baris Isim Fa’il) dengan tiga contoh utama: مَفْعُولٌ (wazan dasar), مَغْزُوٌّ (Naqish Wawi), dan مُعْطًى (Mazid Naqish berakhiran Isim Maqshur).',
      importance:
        'Kolom مُعْطًى di akhir halaman 28 merupakan satu-satunya tabel tasrif Isim Maqshur di bagian Isim Maf’ul—mengajarkan hukum baku ketika Isim Maqshur dijamak-salimkan ke mudzakkar (مُعْطَوْنَ, tetap fathah sebelum Wawu!) vs muannats (مُعْطَيَاتٌ).',
      disciplineRelation:
        'Berkaitan langsung dengan bab Tatsniyah & Jamak Isim Maqshur serta pembatasan satu bentuk Jamak Taksir (مَفَاعِيلُ) pada Isim Maf’ul dalam kitab.',
      prerequisites: ['Menguasai 10 baris Isim Fa’il Marfu’ dan perbedaan Isim Manqush vs Isim Maqshur.'],
    },
    konsepDasar: {
      summary: 'Isim Maf’ul Marfu’ memiliki tepat 7 baris variasi: Mufrad l, Tatsniyah l, Jamak Salim l, Muntahal Jumu’ (مَفَاعِيلُ), Mufrad p, Tatsniyah p, dan Jamak Salim p.',
      terms: [
        {
          termArabic: 'مُعْطًى -> مُعْطَوْنَ / مُعْطَيَاتٌ',
          termIndo: 'Jamak Isim Maqshur',
          definition: 'Ketika kata berakhiran Alif Maqshurah (مُعْطًى) dijadikan Jamak Mudzakkar Salim, Alif dibuang namun fathah huruf sebelumnya (طَـ) dipertahankan sebelum Wawu jamak (مُعْطَوْنَ); sedangkan pada Tatsniyah & Jamak Muannats Alif dikembalikan menjadi Ya’ (مُعْطَيَانِ / مُعْطَيَاتٌ).',
        },
        {
          termArabic: 'مَفَاعِيلُ',
          termIndo: 'Jamak Taksir Tunggal Isim Maf’ul',
          definition: 'Satu-satunya wazan jamak taksir Isim Maf’ul Tsulatsi di kitab Amtsilah (jauh lebih ringkas daripada Isim Fa’il yang punya 4 pola jamak taksir).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-maf-rule-1',
        title: 'Mengapa Isim Maf’ul Hanya 7 Baris & Kaidah I’lal مَغْزُوٌّ serta مُعْطًى',
        statement: 'مَفْعُولٌ، مَفْعُولَانِ، مَفْعُولُونَ، مَفَاعِيلُ؛ مَفْعُولَةٌ، مَفْعُولَتَانِ، مَفْعُولَاتٌ. | مَغْزُوٌّ (مَغَازٍ) | مُعْطًى، مُعْطَيَانِ، مُعْطَوْنَ، مُعْطَاةٌ، مُعْطَاتَانِ، مُعْطَيَاتٌ.',
        simpleExplanation: 'Pada Tsulatsi مَغْزُوٌّ, dua Wawu (Wawu maf’ul + Wawu lam fi’il) bertemu dan diidghamkan (وّ), sehingga di tatsniyah dan jamaknya cukup menambah akhiran di belakang tasydid (مَغْزُوَّانِ، مَغْزُوُّونَ). Pada jamak taksirnya berpola مَفَاعِيلُ atau مَفَاعِلُ (مَغَازِيُ / مَغَازٍ). Sedangkan pada مُعْطًى (dari أَعْطَى), karena ia Isim Maf’ul Mazid (berawalan مَـ/مُـ dhommah, fathah sebelum akhir), huruf akhirnya menjadi Alif Maqshurah (مُعْطًى).',
        formingElements: ['3 bentuk Mudzakkar Salim: مَفْعُولٌ، مَفْعُولَانِ، مَفْعُولُونَ', '1 Jamak Taksir (Ghair Munsharif): مَفَاعِيلُ', '3 bentuk Muannats Salim: مَفْعُولَةٌ، مَفْعُولَتَانِ، مَفْعُولَاتٌ', 'مُعْطًى (Maqshur) -> berdua: مُعْطَيَانِ (Alif jadi Ya’); jamak l: مُعْطَوْنَ (fathah Tha’ + Wawu); muannats: مُعْطَاةٌ -> berdua p: مُعْطَاتَانِ -> jamak p: مُعْطَيَاتٌ'],
        processOrReason: 'Pada مُعْطَوْنَ (seperti الْمُصْطَفَوْنَ dan الْأَعْلَوْنَ di Al-Qur’an), huruf Alif dibuang agar tidak bertemu sukun Wawu jamak, namun harakat fathah pada huruf Tha’ tetap dipelihara sebagai pertanda ada Alif yang terbuang.',
        applicationConditions: 'Untuk Mufrad Muannats مُعْطَاةٌ (yang diberi, perempuan), Alif dan Ta’ marbuthah tetap tertulis (مُعْطَاةٌ، مُعْطَاتَانِ), namun saat masuk Jamak Muannats Salim (ـَاتٌ), Alif dikembalikan ke Ya’ menjadi مُعْطَيَاتٌ.',
        exceptions: 'Pada bentuk Mazid (seperti مُعْطًى), wazan jamak taksir مَفَاعِيلُ tidak dipakai (dikosongkan di tabel kitab).',
        relationToOtherTopics: 'Bandingkan dengan perubahan Isim Fa’il مُعْطٍ (Manqush, hal. 28 atas -> مُعْطِيَانِ، مُعْطُونَ dengan dhommah Tha’!) dengan Isim Maf’ul مُعْطًى (Maqshur -> مُعْطَيَانِ، مُعْطَوْنَ dengan fathah Tha’!).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَغْزُوٌّ — مَغْزُوَّانِ — مَغْزُوُّونَ — مَغَازٍ؛ مَغْزُوَّةٌ — مَغْزُوَّتَانِ — مَغْزُوَّاتٌ',
        translation: 'Yang diperangi (l) – berdua – mereka – muannatsnya.',
        focusPart: 'مَغْزُوٌّ (tasydid Wawu)',
        analysis: 'Asal مَغْزُوْوٌ: Wawu maf’ul sukun bertemu Wawu akhir berharakat lalu diidghamkan menjadi satu Wawu bertasydid sepanjang bentuk salimnya.',
      },
      {
        arabic: 'مُعْطًى — مُعْطَيَانِ — مُعْطَوْنَ | مُعْطَاةٌ — مُعْطَاتَانِ — مُعْطَيَاتٌ',
        translation: 'Yang diberi (l/p) – dua yang diberi – para penerima pemberian.',
        focusPart: 'مُعْطَوْنَ (fathah Tha’) vs مُعْطُونَ (Isim Fa’il dhommah Tha’)',
        analysis: 'Perbedaan satu harakat di huruf Tha’ langsung mengubah makna total: مُعْطُونَ = para pemberi (Isim Fa’il), sedangkan مُعْطَوْنَ = para penerima pemberian (Isim Maf’ul)!',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif 7 baris Isim Maf’ul Marfu’:',
      steps: [
        'Tulis 3 bentuk Mudzakkar Salim (مَفْعُولٌ، مَفْعُولَانِ، مَفْعُولُونَ) + 1 Jamak Taksir (مَفَاعِيلُ untuk Tsulatsi).',
        'Tulis 3 bentuk Muannats Salim (مَفْعُولَةٌ، مَفْعُولَتَانِ، مَفْعُولَاتٌ).',
        'Khusus Isim Maf’ul Mazid Naqish (مُعْطًى): pertahankan fathah sebelum Wawu jamak (مُعْطَوْنَ) dan ubah Alif jadi Ya’ pada tatsniyah & jamak muannats (مُعْطَيَانِ / مُعْطَيَاتٌ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras tajam Isim Fa’il vs Isim Maf’ul pada kata turunan Mazid Naqish (أَعْطَى) di halaman 28:',
      tables: [
        {
          title: 'Kontras مُعْطٍ (Isim Fa’il) vs مُعْطًى (Isim Maf’ul) di Hal. 28',
          headers: ['Bentuk', 'Isim Fa’il (Pemberi — Manqush)', 'Isim Maf’ul (Yang Diberi — Maqshur)'],
          rows: [
            ['Mufrad l', 'مُعْطٍ (kasrah Tha’)', 'مُعْطًى (fathah Tha’)'],
            ['Tatsniyah l', 'مُعْطِيَانِ', 'مُعْطَيَانِ'],
            ['Jamak Salim l', 'مُعْطُونَ (dhommah Tha’)', 'مُعْطَوْنَ (fathah Tha’)'],
            ['Mufrad p', 'مُعْطِيَةٌ', 'مُعْطَاةٌ'],
            ['Jamak Salim p', 'مُعْطِيَاتٌ', 'مُعْطَيَاتٌ'],
          ],
          takeaway: 'Fathah di huruf sebelum akhir pada Isim Maf’ul مُعْطًى tetap dipertahankan menjadi مُعْطَوْنَ, sedangkan kasrah pada Isim Fa’il berubah menjadi dhommah مُعْطُونَ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مُعْطُونَ (sebagai Isim Maf’ul) atau مَفَاعِيلٌ (bertanwin)',
        whyItHappens: 'Tertukar dengan jamak Isim Fa’il atau memberi tanwin pada Shighah Muntahal Jumu’ مَفَاعِيلُ.',
        correctForm: 'مُعْطَوْنَ / مَفَاعِيلُ (tanpa tanwin)',
        howToAvoid: 'Cek bentuk mufradnya: Isim Fa’il مُعْطٍ (kasrah -> مُعْطُونَ), Isim Maf’ul مُعْطًى (fathah -> مُعْطَوْنَ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Isim Maf’ul Marfu’ terdiri atas 7 variasi baku (termasuk jamak taksir tunggal مَفَاعِيلُ), dengan tiga kolom resmi kitab di halaman 28: مَفْعُولٌ، مَغْزُوٌّ، dan مُعْطًى.',
      keyTerms: ['7 Baris Isim Maf’ul', 'مَفَاعِيلُ', 'مَغْزُوٌّ', 'مُعْطًى', 'مُعْطَوْنَ'],
      mustRemember: [
        'Isim Maf’ul hanya punya 7 baris (1 pola jamak taksir: مَفَاعِيلُ).',
        'Jamak mudzakkar dari مُعْطًى adalah مُعْطَوْنَ (fathah huruf Tha’).',
      ],
      preQuizChecklist: ['Dapat membedakan tasrif seluruh baris مُعْطٍ (Fa’il) dan مُعْطًى (Maf’ul).'],
    },
  },

  'amtsilah-isim-maful-manshub-majrur': {
    chapterId: 'amtsilah-isim-maful-manshub-majrur',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 29 (Tashrif Isim Maf’ul Manshub & Majrur)',
    subTopics: [
      { id: 'ls-mafmj-manshub', title: 'Kolom Manshub: مَمْدُودًا .. مَمَادِيدَ & مَمْدُودَاتٍ', sectionKey: 'B' },
      { id: 'ls-mafmj-majrur', title: 'Kolom Majrur: مَصُونٍ .. مَصَانِينَ (Tanpa Tanwin)', sectionKey: 'C' },
      { id: 'ls-mafmj-tujuh-posisi', title: 'Kontras I’rab Ketujuh Baris Isim Maf’ul', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Kolom paling kanan halaman 29 (halaman Arab 54) melengkapi tashrif Isim Maf’ul dalam dua keadaan selain rafa’: Manshub (dicontohkan dengan مَمْدُودًا = yang dipanjangkan) dan Majrur (dicontohkan dengan مَصُونٍ = yang dijaga).',
      importance:
        'Selain menguji konsistensi perubahan akhiran tatsniyah (ـَيْنِ), jamak mudzakkar (ـِينَ), dan jamak muannats (ـَاتٍ), dua contoh ini menampilkan pembentukan Shighah Muntahal Jumu’ مَفَاعِيلُ pada bina’ Mudha’af (مَمَادِيدَ) dan Ajwaf Wawi (مَصَانِينَ / مَصَاوِينَ).',
      disciplineRelation:
        'Mempertegas langsung hukum dua kelompok Ghair Munsharif (مَمَادِيدَ dan مَصَانِينَ) saat nashab maupun saat jar.',
      prerequisites: ['Menguasai 7 baris Isim Maf’ul Marfu’ pada halaman 28.'],
    },
    konsepDasar: {
      summary: 'Kedua kolom Isim Maf’ul Manshub (مَمْدُودًا) dan Majrur (مَصُونٍ) mempertahankan 7 baris bentuk yang sama, dengan perubahan akhiran pada posisi tunggal, berdua, dan jamak.',
      terms: [
        {
          termArabic: 'مَمَادِيدَ / مَصَانِينَ',
          termIndo: 'Jamak Taksir Muntahal Jumu’ Isim Maf’ul',
          definition: 'Bentuk jamak taksir berpola مَفَاعِيلُ pada keadaan Manshub dan Majrur yang selalu diakhiri fathah tunggal tanpa tanwin.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-mafmj-rule-1',
        title: 'Struktur I’rab 7 Baris Manshub (مَمْدُودًا) vs Majrur (مَصُونٍ)',
        statement: 'مَمْدُودًا، مَمْدُودَيْنِ، مَمْدُودِينَ، مَمَادِيدَ؛ مَمْدُودَةً، مَمْدُودَتَيْنِ، مَمْدُودَاتٍ. | مَصُونٍ، مَصُونَيْنِ، مَصُونِينَ، مَصَانِينَ؛ مَصُونَةٍ، مَصُونَتَيْنِ، مَصُونَاتٍ.',
        simpleExplanation: 'Pada مَمْدُودًا (Mudha’af), kedua huruf Dal yang pada madhi مَدَّ diidghamkan, di sini sudah terpisah oleh huruf mad Wawu maf’ul (مَمْدُودًا) dan Ya’ pada jamak taksirnya (مَمَادِيدَ). Pada مَصُونٍ (Ajwaf Wawi), baris mufrad memakai satu Wawu saja karena pembuangan satu Wawu, lalu pada jamak taksirnya berpola مَصَانِينَ (di kitab Hal. 29 tertulis مَصَانِينَ mengikuti penyesuaian bunyi dari مَصَاوِينَ / مَصُونٌ).',
        formingElements: ['Mufrad l: مَمْدُودًا (Manshub) vs مَصُونٍ (Majrur)', 'Tatsniyah l/p: مَمْدُودَيْنِ / مَصُونَتَيْنِ', 'Jamak Mudzakkar Salim: مَمْدُودِينَ / مَصُونِينَ', 'Jamak Taksir (Baris 4): مَمَادِيدَ / مَصَانِينَ (sama-sama fathah tanpa tanwin!)', 'Jamak Muannats Salim: مَمْدُودَاتٍ / مَصُونَاتٍ (sama-sama kasrah bertanwin!)'],
        processOrReason: 'Mengapa pada jamak muannats salim مَمْدُودَاتٍ tetap dibaca kasrah padahal ia kolom Manshub? Karena tanda nashab bagi seluruh Jamak Muannats Salim dalam bahasa Arab adalah kasrah sebagai pengganti fathah. Sebaliknya pada مَصَانِينَ, meski ia kolom Majrur, tanda jarnya adalah fathah karena Shighah Muntahal Jumu’ adalah Isim Ghair Munsharif!',
        applicationConditions: 'Aturan ini berlaku umum untuk seluruh Isim Maf’ul Tsulatsi yang memiliki Jamak Taksir مَفَاعِيلُ.',
        exceptions: 'Jika pada مَمَادِيدَ dan مَصَانِينَ masuk Alif-Lam atau Idhafah (الْمَمَادِيدِ / بِمَصَانِينِهِمْ), maka tanda jarnya kembali menggunakan kasrah.',
        relationToOtherTopics: 'Melengkapi simetri empat kelompok tashrif I’rab Isim (Fa’il Marfu’, Fa’il Manshub/Majrur, Maf’ul Marfu’, Maf’ul Manshub/Majrur) di halaman 27–29.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَمْدُودًا — مَمْدُودَيْنِ — مَمْدُودِينَ — مَمَادِيدَ — مَمْدُودَةً — مَمْدُودَتَيْنِ — مَمْدُودَاتٍ',
        translation: 'Tujuh bentuk Isim Maf’ul Manshub dari مَدَّ (yang dipanjangkan).',
        focusPart: 'مَمَادِيدَ & مَمْدُودَاتٍ',
        analysis: 'Pertukaran tanda I’rab yang mencolok: jamak taksir مَمَادِيدَ menolak tanwin fathah (Ghair Munsharif), sedangkan jamak muannats مَمْدُودَاتٍ dinashabkan dengan kasrah.',
      },
      {
        arabic: 'مَصُونٍ — مَصُونَيْنِ — مَصُونِينَ — مَصَانِينَ — مَصُونَةٍ — مَصُونَتَيْنِ — مَصُونَاتٍ',
        translation: 'Tujuh bentuk Isim Maf’ul Majrur dari صَانَ (yang dijaga).',
        focusPart: 'مَصَانِينَ (Jar dengan fathah)',
        analysis: 'Seluruh baris berakhir dengan tanda kasrah atau Ya’ kecuali baris ke-4 (مَصَانِينَ) yang ditandai fathah tanpa tanwin sebagai ciri Isim Ghair Munsharif.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat memeriksa ketepatan 7 baris Isim Maf’ul Manshub & Majrur:',
      steps: [
        'Bentuk mufrad Manshub akhiri Alif tanwin (مَمْدُودًا), mufrad Majrur akhiri tanwin kasrah (مَصُونٍ).',
        'Samakan tatsniyah (ـَيْنِ) dan jamak mudzakkar salim (ـِينَ) di kedua kolom.',
        'Pada baris ke-4 (Shighah Muntahal Jumu’), selalu beri fathah tanpa tanwin (مَمَادِيدَ / مَصَانِينَ) baik di Manshub maupun di Majrur.',
        'Pada baris ke-7 (Jamak Muannats Salim), selalu beri kasrah bertanwin (مَمْدُودَاتٍ / مَصُونَاتٍ) baik di Manshub maupun di Majrur.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan tanda akhir I’rab pada 7 posisi Isim Maf’ul:',
      tables: [
        {
          title: 'Matriks 3 Kondisi I’rab Isim Maf’ul (Hal. 28–29)',
          headers: ['Baris', 'Marfu’ (مَفْعُولٌ)', 'Manshub (مَمْدُودًا)', 'Majrur (مَصُونٍ)'],
          rows: [
            ['1. Mufrad l', 'ـٌ (مَفْعُولٌ)', 'ـًا (مَمْدُودًا)', 'ـٍ (مَصُونٍ)'],
            ['2. Tatsniyah l', 'ـَانِ', 'ـَيْنِ', 'ـَيْنِ'],
            ['3. Jamak l', 'ـُونَ', 'ـِينَ', 'ـِينَ'],
            ['4. Muntahal Jumu’', 'ـُ (مَفَاعِيلُ)', 'ـَ (مَمَادِيدَ)', 'ـَ (مَصَانِينَ)'],
            ['7. Jamak p', 'ـَاتٌ', 'ـَاتٍ (kasrah!)', 'ـَاتٍ'],
          ],
          takeaway: 'Jamak Muannats Salim dan Muntahal Jumu’ terlihat identik lafadznya antara kolom Manshub dan Majrur, tetapi fungsi I’rabnya berbeda.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مَمْدُودَاتًا atau مَمَادِيدًا atau مَصَانِينٍ',
        whyItHappens: 'Memberi fathah ke Jamak Muannats Salim, memberi tanwin ke Muntahal Jumu’ nashab, atau memberi kasrah ke Muntahal Jumu’ jar.',
        correctForm: 'مَمْدُودَاتٍ / مَمَادِيدَ / مَصَانِينَ',
        howToAvoid: 'Ingat pasangan terbalik: Muntahal Jumu’ memakai fathah saat Manshub & Majrur (tanpa tanwin), sedangkan Jamak Muannats memakai kasrah saat Manshub & Majrur.',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Isim Maf’ul Manshub (مَمْدُودًا) & Majrur (مَصُونٍ) mempertahankan 7 baris dengan ketentuan khas Muntahal Jumu’ berakhiran fathah tanpa tanwin (مَمَادِيدَ / مَصَانِينَ) serta Jamak Muannats berkasrah (مَمْدُودَاتٍ).',
      keyTerms: ['مَمْدُودًا', 'مَمَادِيدَ', 'مَمْدُودَاتٍ', 'مَصُونٍ', 'مَصَانِينَ'],
      mustRemember: [
        'Kedua contoh resmi di kolom kanan halaman 29 adalah مَمْدُودًا (Manshub) dan مَصُونٍ (Majrur).',
        'Jamak Muannats Salim tidak pernah menerima fathah.',
      ],
      preQuizChecklist: ['Dapat menjelaskan alasan harakat fathah pada مَصَانِينَ (Majrur) dan kasrah pada مَمْدُودَاتٍ (Manshub).'],
    },
  },

  'amtsilah-sifat-tafdhil': {
    chapterId: 'amtsilah-sifat-tafdhil',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 29 (Shifah Musyabbahah Marfu’ah — Tanpa Tabel Isim Tafdhil Terpisah)',
    subTopics: [
      { id: 'ls-sifat-edisi-kitab', title: 'Cakupan Asli Hal. 29: Tabel Shifah Musyabbahah (Bukan Isim Tafdhil)', sectionKey: 'A' },
      { id: 'ls-sifat-hasan-sari', title: 'Pola حَسَنٌ (فَعَلٌ -> حِسَانٌ) & سَرِيٌّ (فَعِيلٌ -> سَرَاةٌ)', sectionKey: 'C' },
      { id: 'ls-sifat-warna-afalu', title: 'Pola Warna/Cacat أَفْعَلُ – فَعْلَاءُ (أَصْفَرُ/صَفْرَاءُ & أَبْيَضُ/بَيْضَاءُ -> بِيضٌ)', sectionKey: 'D' },
      { id: 'ls-sifat-falan', title: 'Pola فَعْلَانُ – فَعْلَى (عَطْشَانُ / عَطْشَى -> عِطَاشٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom tengah halaman 29 (halaman Arab 54–55) memaparkan tabel tashrif Shifah Musyabbahah Marfu’ah dengan 5 wazan sifat paling penting dalam bahasa Arab: حَسَنٌ، سَرِيٌّ، أَصْفَرُ، أَبْيَضُ، dan عَطْشَانُ.',
      importance:
        'Catatan penting keutuhan naskah: di dalam kitab Amtsilah Tasrifiyah edisi asli ini TIDAK terdapat tabel terpisah untuk Isim Tafdhil—isi halaman 29 seluruhnya adalah tabel Shifah Musyabbahah Marfu’ah beserta pasangan muannats dan jamak taksirnya (yang lalu dilanjutkan lagi di halaman 30–31 bagian Muhimmah).',
      disciplineRelation:
        'Keterkaitan kuat dengan Mutammimah Bab Ghair Munsharif: pola warna أَصْفَرُ / صَفْرَاءُ dan sifat عَطْشَانُ / عَطْشَى termasuk contoh utama isim tanpa tanwin karena dua ‘illat atau Alif Ta’nits Mamdudah/Maqshurah.',
      prerequisites: ['Mengenal Bab 5 Tsulatsi Mujarrad (فَعُلَ يَفْعُلُ) tempat lahirnya Shifah Musyabbahah.'],
    },
    konsepDasar: {
      summary: 'Shifah Musyabbahah menunjukkan sifat tetap/melekat pada seseorang (bukan pekerjaan sementara seperti Isim Fa’il), dengan pasangan muannats dan jamak taksir khusus per wazan.',
      terms: [
        {
          termArabic: 'الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ',
          termIndo: 'Shifah Musyabbahah',
          definition: 'Kata sifat yang dibentuk dari fi’il lazim (terutama Bab 4 & 5) untuk menggambarkan sifat permanen atau warna, seperti حَسَنٌ (baik), أَصْفَرُ (kuning), dan عَطْشَانُ (haus).',
        },
        {
          termArabic: 'أَفْعَلُ — فَعْلَاءُ — فُعْلٌ',
          termIndo: 'Pola Warna & Cacat Fisik',
          definition: 'Pola baku sifat warna dan fisik: أَفْعَلُ untuk mudzakkar (أَصْفَرُ), فَعْلَاءُ untuk muannats (صَفْرَاءُ), dan jamak taksir bersama فُعْلٌ (صُفْرٌ), tanpa bentuk jamak salim (-ُونَ / -َاتٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-sifat-rule-1',
        title: 'Lima Pola Resmi Shifah Musyabbahah di Halaman 29 & Aturan Jamaknya',
        statement: 'حَسَنٌ (حِسَانٌ)؛ سَرِيٌّ (سَرَاةٌ / سَرَاءٌ)؛ أَصْفَرُ / صَفْرَاءُ (صُفْرٌ)؛ أَبْيَضُ / بَيْضَاءُ (بِيضٌ)؛ عَطْشَانُ / عَطْشَى (عِطَاشٌ).',
        simpleExplanation: 'Masing-masing dari lima wazan memiliki perilaku tasrif khas: (1) حَسَنٌ memakai jamak salim sekaligus taksir (حَسَنُونَ & حِسَانٌ); (2) سَرِيٌّ mengosongkan jamak mudzakkar salim namun memiliki jamak taksir سَرَاةٌ dan muannats سَرِيَّاتٌ/سَرَايَا; (3) أَصْفَرُ dan أَبْيَضُ mengosongkan kedua jamak salim (diberi tanda —) dan memakai jamak taksir bersama فُعْلٌ (صُفْرٌ dan بِيضٌ) serta menukar Hamzah muannats menjadi Wawu di tatsniyah (صَفْرَاوَانِ، بَيْضَاوَانِ); (4) عَطْشَانُ berpasangan muannats فَعْلَى (عَطْشَى -> عَطْشَيَانِ) dengan jamak bersama عِطَاشٌ.',
        formingElements: ['1. حَسَنٌ: حَسَنَانِ، حَسَنُونَ، حِسَانٌ | حَسَنَةٌ، حَسَنَتَانِ، حَسَنَاتٌ، حِسَانٌ', '2. سَرِيٌّ: سَرِيَّانِ، (—)، سَرَاةٌ | سَرِيَّةٌ.. سَرَايَا', '3. أَصْفَرُ: أَصْفَرَانِ، (—)، صُفْرٌ | صَفْرَاءُ، صَفْرَاوَانِ، (—)، صُفْرٌ', '4. أَبْيَضُ: أَبْيَضَانِ، (—)، بِيضٌ | بَيْضَاءُ، بَيْضَاوَانِ، (—)، بِيضٌ', '5. عَطْشَانُ: عَطْشَانَانِ، (—)، عِطَاشٌ | عَطْشَى، عَطْشَيَانِ، (—)، عِطَاشٌ وَعِطَاشَى'],
        processOrReason: 'Dua perubahan bunyi halus wajib diperhatikan: (a) Pada jamak أَبْيَضُ seharusnya berwazan فُعْلٌ yaitu بُيْضٌ (dhommah Ba’), namun dhommah Ba’ diganti kasrah menjadi بِيضٌ agar cocok dengan huruf Ya’ sukun di belakangnya! (b) Pada tatsniyah صَفْرَاءُ dan بَيْضَاءُ, Hamzah Alif Ta’nits Mamdudah wajib diubah menjadi Wawu sehingga dibaca صَفْرَاوَانِ dan بَيْضَاوَانِ.',
        applicationConditions: 'Kata-kata أَصْفَرُ، صَفْرَاءُ، أَبْيَضُ، بَيْضَاءُ، عَطْشَانُ، dan عَطْشَى seluruhnya tidak bertanwin (Ghair Munsharif), sedangkan jamak taksirnya (صُفْرٌ، بِيضٌ، عِطَاشٌ) tetap bertanwin!',
        exceptions: 'Pada tabel mufrad mudzakkar hanya حَسَنٌ yang menerima jamak salim حَسَنُونَ; keempat wazan lainnya di kitab ditandai garis kosong (—) pada kolom jamak mudzakkar salim.',
        relationToOtherTopics: 'Tabel ini dilanjutkan langsung pada bab berikutnya ("Muhimmah", hal. 30–31) yang menasrif 17 contoh Shifah Musyabbahah mu’tal dan mahmuz lainnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَبْيَضُ — أَبْيَضَانِ — (—) — بِيضٌ | بَيْضَاءُ — بَيْضَاوَانِ — (—) — بِيضٌ',
        translation: 'Putih (l) – dua yang putih – para/banyak yang putih | putih (p) – dua putih (p).',
        focusPart: 'بَيْضَاءُ -> بَيْضَاوَانِ | بُيْضٌ -> بِيضٌ',
        analysis: 'Hamzah Alif Ta’nits Mamdudah pada بَيْضَاءُ berubah menjadi Wawu ketika ditatsniyahkan (بَيْضَاوَانِ), sedangkan dhommah Ba’ pada pola فُعْلٌ (بُيْضٌ) dikasrahkan agar Ya’ tidak berubah menjadi Wawu, menghasilkan بِيضٌ.',
      },
      {
        arabic: 'عَطْشَانُ — عَطْشَانَانِ — (—) — عِطَاشٌ | عَطْشَى — عَطْشَيَانِ — (—) — عِطَاشٌ وَعِطَاشَى',
        translation: 'Haus (l/p) – dua orang yang haus – banyak orang yang haus.',
        focusPart: 'عَطْشَانُ (Ghair Munsharif) vs عِطَاشٌ (bertanwin)',
        analysis: 'Tunggalnya tidak bertanwin karena sifat + tambahan Alif-Nun (عَطْشَانُ) dan Alif Ta’nits Maqshurah (عَطْشَى), namun jamak taksirnya (عِطَاشٌ) tetap bertanwin.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif Shifah Musyabbahah sesuai halaman 29:',
      steps: [
        'Identifikasi pola mufrad mudzakkarnya: apakah فَعَلٌ (حَسَنٌ), فَعِيلٌ (سَرِيٌّ), أَفْعَلُ (أَصْفَرُ/أَبْيَضُ), atau فَعْلَانُ (عَطْشَانُ).',
        'Pasangkan bentuk muannatsnya dengan tepat: حَسَنَةٌ، سَرِيَّةٌ، صَفْرَاءُ، بَيْضَاءُ، عَطْشَى.',
        'Pada tatsniyah فَعْلَاءُ ubah Hamzah menjadi Wawu (صَفْرَاوَانِ), dan pada tatsniyah فَعْلَى ubah Alif menjadi Ya’ (عَطْشَيَانِ).',
        'Gunakan jamak taksir bersama sesuai pola kitab (حِسَانٌ، سَرَاةٌ، صُفْرٌ، بِيضٌ، عِطَاشٌ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 5 pola Shifah Musyabbahah Marfu’ah pada halaman 29:',
      tables: [
        {
          title: 'Matriks 5 Pola Shifah Musyabbahah (Hal. 29)',
          headers: ['Mudzakkar', 'Muannats', 'Tatsniyah Muannats', 'Jamak Taksir'],
          rows: [
            ['حَسَنٌ', 'حَسَنَةٌ', 'حَسَنَتَانِ', 'حِسَانٌ'],
            ['سَرِيٌّ', 'سَرِيَّةٌ', 'سَرِيَّتَانِ', 'سَرَاةٌ (l) / سَرَايَا (p)'],
            ['أَصْفَرُ', 'صَفْرَاءُ', 'صَفْرَاوَانِ', 'صُفْرٌ'],
            ['أَبْيَضُ', 'بَيْضَاءُ', 'بَيْضَاوَانِ', 'بِيضٌ'],
            ['عَطْشَانُ', 'عَطْشَى', 'عَطْشَيَانِ', 'عِطَاشٌ / عِطَاشَى'],
          ],
          takeaway: 'Perhatikan perubahan Alif Ta’nits saat ditatsniyahkan: Mamdudah (ـَاءُ) menjadi Wawu (صَفْرَاوَانِ), Maqshurah (ـَى) menjadi Ya’ (عَطْشَيَانِ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'صَفْرَاءَانِ atau بُيْضٌ atau عَطْشَانٌ (bertanwin) atau صُفْرَةٌ sebagai bentuk warna jamak',
        whyItHappens: 'Membiarkan Hamzah Ta’nits saat tatsniyah, membiarkan dhommah sebelum Ya’ sukun pada بِيضٌ, atau memberi tanwin pada Ghair Munsharif.',
        correctForm: 'صَفْرَاوَانِ / بِيضٌ / عَطْشَانُ (tanpa tanwin) / صُفْرٌ',
        howToAvoid: 'Hafalkan kaidah pasangan di halaman 29: أَصْفَرُ/صَفْرَاءُ -> صَفْرَاوَانِ -> صُفْرٌ; أَبْيَضُ -> بِيضٌ.',
      },
    ],
    ringkasan: {
      coreRule: 'Halaman 29 memuat tabel Shifah Musyabbahah Marfu’ah (حَسَنٌ، سَرِيٌّ، أَصْفَرُ، أَبْيَضُ، عَطْشَانُ) dengan aturan tatsniyah Mamdudah/Maqshurah dan jamak بِيضٌ (tanpa tabel Isim Tafdhil terpisah dalam kitab ini).',
      keyTerms: ['Shifah Musyabbahah', 'حَسَنٌ / حِسَانٌ', 'أَصْفَرُ / صَفْرَاوَانِ / صُفْرٌ', 'أَبْيَضُ / بِيضٌ', 'عَطْشَانُ / عَطْشَى'],
      mustRemember: [
        'Jamak أَبْيَضُ dan بَيْضَاءُ adalah بِيضٌ (kasrah Ba’ mengganti dhommah asal بُيْضٌ).',
        'Tatsniyah dari صَفْرَاءُ adalah صَفْرَاوَانِ (Hamzah berubah jadi Wawu).',
      ],
      preQuizChecklist: ['Memahami ke-5 kolom Shifah Musyabbahah hal. 29 berikut sifat Ghair Munsharif-nya.'],
    },
  },

  'amtsilah-zaman-makan-alah': {
    chapterId: 'amtsilah-zaman-makan-alah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 29 (Isim Zaman, Makan, Alat, & Ism Makan ad-Dall ‘alal Katsrah)',
    subTopics: [
      { id: 'ls-zma-zaman-makan', title: 'Tashrif Isim Zaman & Makan (مَضْرِبٌ، مَمَدٌّ، مَغْزًى -> مَفَاعِلُ)', sectionKey: 'B' },
      { id: 'ls-zma-tiga-alat', title: 'Tiga Wazan Baku Isim Alat (مِفْعَلٌ، مِفْعَالٌ، مِفْعَلَةٌ)', sectionKey: 'C' },
      { id: 'ls-zma-katsrah', title: 'Isim Makan Bermakna Banyak / Katsrah: مَفْعَلَةٌ (مَأْسَدَةٌ / مَدْرَسَةٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom kiri halaman 29 (halaman cetak Arab 55) menghimpun empat sub-tabel penting dalam bentuk Mufrad, Tatsniyah, dan Jamak Taksir (Muntahal Jumu’): Isim Zaman & Makan, Isim Alat (مِفْعَلٌ dan مِفْعَالٌ), Isim Makan ad-Dall ‘alal Katsrah (مَفْعَلَةٌ), dan Isim Alat ketiga (مِفْعَلَةٌ).',
      importance:
        'Memberi pemahaman tuntas perbedaan tipis dua kata ber-Mim mirip: مَفْعَلَةٌ (fathah Mim: tempat yang di dalamnya banyak sesuatu, seperti مَدْرَسَةٌ dan مَأْسَدَةٌ) vs مِفْعَلَةٌ (kasrah Mim: nama alat fisik, seperti مِكْنَسَةٌ sapu dan مِصْفَاةٌ saringan).',
      disciplineRelation:
        'Seluruh bentuk jamak taksir keempat kelompok pada kolom ini masuk kategori Shighah Muntahal Jumu’ (مَضَارِبُ، مَصَابِيحُ، مَدَارِسُ، مَكَانِسُ) yang merupakan Isim Ghair Munsharif dalam ilmu Nahwu.',
      prerequisites: ['Menguasai perbedaan pola مَفْعَلٌ/مَفْعِلٌ (Zaman/Makan) vs مِفْعَلٌ/مِفْعَالٌ (Alat) di Tashrif Istilahi.'],
    },
    konsepDasar: {
      summary: 'Isim Zaman/Makan berawalan Mim fathah (مَـ), sedangkan Isim Alat selalu berawalan Mim kasrah (مِـ) dengan tiga wazan baku: مِفْعَلٌ, مِفْعَالٌ, dan مِفْعَلَةٌ.',
      terms: [
        {
          termArabic: 'اِسْمُ الْمَكَانِ الدَّالُّ عَلَى الْكَثْرَةِ (مَفْعَلَةٌ)',
          termIndo: 'Isim Makan Bermakna Banyak',
          definition: 'Kata benda berpola مَفْعَلَةٌ (Mim fathah + ‘Ain fathah + Ta’ marbuthah) yang dibentuk dari kata benda (isim) untuk menunjukkan tempat yang dipenuhi benda tersebut, seperti مَأْسَدَةٌ (tempat banyak singa) dan مَدْرَسَةٌ (tempat banyak belajar).',
          distinction: 'Mim-nya berharakat FATHAH (مَـ), berbeda dengan alat yang Mim-nya berharakat KASRAH (مِـ).',
        },
        {
          termArabic: 'أَوْزَانُ اسْمِ الْآلَةِ الثَّلَاثَةُ',
          termIndo: 'Tiga Wazan Isim Alat',
          definition: 'Tiga timbangan baku kata benda alat dari Tsulatsi Muta’addi: مِفْعَلٌ (مِمَدٌّ/مِبْرَدٌ), مِفْعَالٌ (مِصْبَاحٌ/مِفْتَاحٌ), dan مِفْعَلَةٌ (مِدَقَّةٌ/مِكْنَسَةٌ/مِصْفَاةٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-zma-rule-1',
        title: 'Struktur 4 Sub-Tabel Hal. 29 & Jamak Taksirnya',
        statement: '١. مَضْرِبٌ (مَضَارِبُ)؛ ٢. مِمَدٌّ (مَمَادُّ) / مِصْبَاحٌ (مَصَابِيحُ) / مِرْمًى (مَرَامٍ)؛ ٣. مَأْسَدَةٌ (مَآسِدُ) / مَدْرَسَةٌ (مَدَارِسُ)؛ ٤. مِدَقَّةٌ (مَدَاقُّ) / مِكْنَسَةٌ (مَكَانِسُ) / مِصْفَاةٌ (مَصَافٍ).',
        simpleExplanation: 'Seluruh kata dalam keempat sub-tabel ditasrif dengan urutan tetap: Mufrad -> Tatsniyah (tambah ـَانِ) -> Jamak Taksir berpola مَفَاعِلُ (bila 4 huruf) atau مَفَاعِيلُ (bila 5 huruf ber-Alif seperti مِصْبَاحٌ -> مَصَابِيحُ). Pada Mudha’af (مَمَدٌّ / مِمَدٌّ / مِدَقَّةٌ) huruf kembar tetap bertasydid bahkan di jamak taksir (مَمَادُّ، مَدَاقُّ)!',
        formingElements: ['Zaman/Makan: مَضْرِبٌ -> مَضَارِبُ | مَمَدٌّ -> مَمَادُّ | مَغْزًى -> مَغَازٍ', 'Alat (مِفْعَلٌ/مِفْعَالٌ): مِمَدٌّ -> مَمَادُّ | مِصْبَاحٌ -> مَصَابِيحُ | مِرْمًى -> مَرَامٍ', 'Makan Katsrah (مَفْعَلَةٌ): مَأْسَدَةٌ -> مَآسِدُ | مَدْرَسَةٌ -> مَدَارِسُ', 'Alat 3 (مِفْعَلَةٌ): مِدَقَّةٌ -> مَدَاقُّ | مِكْنَسَةٌ -> مَكَانِسُ | مِصْفَاةٌ -> مَصَافٍ'],
        processOrReason: 'Pada Naqish (مَغْزًى، مِرْمًى، مِصْفَاةٌ) jamak taksirnya (مَغَازٍ، مَرَامٍ، مَصَافٍ) mengalami penghapusan Ya’ akhir dan diberi tanwin kasrah pengganti saat rafa’ dan jar karena pola مَفَاعِلُ jatuh berakhiran Ya’ setelah kasrah (asal مَغَازِيُ / مَرَامِيُ / مَصَافِيُ).',
        applicationConditions: 'Pada مِصْفَاةٌ (alat menyaring, asal مِصْفَيَةٌ), huruf Ya’ sesudah fathah diubah menjadi Alif sehingga dibaca مِصْفَاةٌ (dua alat: مِصْفَاتَانِ).',
        exceptions: 'Perhatikan kemiripan penulisan Jamak Taksir antara Isim Zaman/Makan مَمَدٌّ dan Isim Alat مِمَدٌّ: keduanya sama-sama menjadi مَمَادُّ (karena pada Muntahal Jumu’ Mim awal difathahkan)!',
        relationToOtherTopics: 'Membandingkan مَدْرَسَةٌ (مَفْعَلَةٌ) vs مِكْنَسَةٌ (مِفْعَلَةٌ) membantu pelajar mengartikan ratusan kosakata Arab modern maupun klasik secara akurat.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَأْسَدَةٌ — مَأْسَدَتَانِ — مَآسِدُ | مَدْرَسَةٌ — مَدْرَسَتَانِ — مَدَارِسُ',
        translation: 'Tempat yang banyak singanya / sekolah (tempat banyak belajar).',
        focusPart: 'مَـ (fathah Mim) + ـَةٌ -> مَآسِدُ / مَدَارِسُ',
        analysis: 'Pada مَآسِدُ, pertemuan Hamzah Alif mad jamak dengan Hamzah asal أَسَدٌ ditulis sebagai Mad (آ). Semua jamaknya mengikuti pola Muntahal Jumu’ tanpa tanwin.',
      },
      {
        arabic: 'مِكْنَسَةٌ — مِكْنَسَتَانِ — مَكَانِسُ | مِصْفَاةٌ — مِصْفَاتَانِ — مَصَافٍ',
        translation: 'Sapu (alat menyapu) | saringan (alat menyaring).',
        focusPart: 'مِـ (kasrah Mim) -> مَـ (fathah Mim pada jamak)',
        analysis: 'Saat tunggal memakai Mim kasrah (مِكْنَسَةٌ), namun saat dijamak-taksirkan menjadi مَفَاعِلُ Mim awalnya wajib berubah menjadi fathah (مَكَانِسُ، مَصَافٍ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedakan dan menasrif Zaman/Makan, Katsrah, dan Alat:',
      steps: [
        'Cek harakat Mim di awal kata tunggal: Fathah (مَـ) menunjukkan Tempat/Waktu atau Katsrah (مَفْعَلَةٌ); Kasrah (مِـ) menunjukkan Alat.',
        'Bentuk Tatsniyah dengan menambah ـَانِ sebelum atau sesudah Ta’ (مِصْفَاتَانِ / مَضْرِبَانِ).',
        'Bentuk Jamak Taksir dengan pola مَفَاعِلُ (fathah Mim awal!) atau مَفَاعِيلُ (jika ada huruf mad Alif seperti مِصْبَاحٌ -> مَصَابِيحُ).',
        'Jika huruf akhirnya ‘illat (مَغْزًى، مِرْمًى، مِصْفَاةٌ), jadikan Manqush pada jamaknya saat rafa’/jar (مَغَازٍ، مَرَامٍ، مَصَافٍ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras 4 jenis kata berawalan Mim pada kolom kiri halaman 29:',
      tables: [
        {
          title: 'Kontras Zaman/Makan, Katsrah, dan 3 Pola Isim Alat (Hal. 29)',
          headers: ['Kategori', 'Wazan Mufrad', 'Contoh Kitab', 'Jamak Taksir'],
          rows: [
            ['Zaman & Makan', 'مَفْعَلٌ / مَفْعِلٌ', 'مَضْرِبٌ، مَمَدٌّ، مَغْزًى', 'مَضَارِبُ، مَمَادُّ، مَغَازٍ'],
            ['Makan Katsrah', 'مَفْعَلَةٌ (Mim Fathah)', 'مَأْسَدَةٌ، مَدْرَسَةٌ', 'مَآسِدُ، مَدَارِسُ'],
            ['Alat 1', 'مِفْعَلٌ (Mim Kasrah)', 'مِمَدٌّ، مِرْمًى', 'مَمَادُّ، مَرَامٍ'],
            ['Alat 2', 'مِفْعَالٌ (Mim Kasrah)', 'مِصْبَاحٌ', 'مَصَابِيحُ'],
            ['Alat 3', 'مِفْعَلَةٌ (Mim Kasrah)', 'مِدَقَّةٌ، مِكْنَسَةٌ، مِصْفَاةٌ', 'مَدَاقُّ، مَكَانِسُ، مَصَافٍ'],
          ],
          takeaway: 'Perbedaan harakat awal tunggal (مَـ vs مِـ) melebur saat menjadi Jamak Taksir yang seluruhnya diawali Mim fathah (مَفَاعِلُ / مَفَاعِيلُ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مِكْنَاسُ / مِكَانِسُ (mempertahankan kasrah Mim pada jamak alat) atau مِأْسَدَةٌ',
        whyItHappens: 'Membawa harakat kasrah Mim alat ke bentuk jamak taksirnya atau tertukar Mim katsrah dengan Mim alat.',
        correctForm: 'مَكَانِسُ / مَأْسَدَةٌ',
        howToAvoid: 'Wazan Muntahal Jumu’ seluruhnya dimulai dengan Mim fathah (مَفَاعِلُ); sedangkan مَأْسَدَةٌ bukan alat melainkan tempat banyaknya singa sehingga tunggalnya Mim fathah.',
      },
    ],
    ringkasan: {
      coreRule: 'Halaman 29 kiri menyandingkan Isim Zaman/Makan (مَـ), Isim Makan Katsrah (مَفْعَلَةٌ: مَأْسَدَةٌ/مَدْرَسَةٌ), dan tiga wazan Isim Alat (مِفْعَلٌ، مِفْعَالٌ، مِفْعَلَةٌ) bersama jamak Muntahal Jumu’nya.',
      keyTerms: ['مَفْعَلَةٌ (Katsrah)', 'مِفْعَلَةٌ (Alat)', 'مَأْسَدَةٌ', 'مِكْنَسَةٌ', 'مِصْبَاحٌ -> مَصَابِيحُ', 'مِصْفَاةٌ -> مَصَافٍ'],
      mustRemember: [
        'Tiga pola Isim Alat: مِفْعَلٌ، مِفْعَالٌ، مِفْعَلَةٌ (semuanya diawali Mim kasrah).',
        'Isim Makan Katsrah diawali Mim fathah (مَفْعَلَةٌ): مَأْسَدَةٌ & مَدْرَسَةٌ.',
      ],
      preQuizChecklist: ['Dapat membedakan fungsi مَفْعَلَةٌ vs مِفْعَلَةٌ dan menuliskan jamak taksir keempat kelompoknya.'],
    },
  },
};

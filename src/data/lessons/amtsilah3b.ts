import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_3B: Record<string, ChapterLearningModule> = {
  'amtsilah-amr-majhul': {
    chapterId: 'amtsilah-amr-majhul',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 25 (Fi’il Amr Mabni lil-Maf’ul — 14 Dhamir)',
    subTopics: [
      { id: 'lm-amrmaj-14-posisi', title: 'Cakupan Penuh 14 Dhamir (Termasuk Mukhatab & Mutakallim)', sectionKey: 'B' },
      { id: 'lm-amrmaj-jazm', title: 'Pola Lam Amr + Mudhari’ Majhul Majzum', sectionKey: 'C' },
      { id: 'lm-amrmaj-tiga-contoh', title: 'Tiga Contoh Kitab (لِيُرْمَ، لِيُبَعْ، لِيُولَدْ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom kanan halaman 25 menyajikan Fi’il Amr Mabni lil-Maf’ul (Perintah Pasif: "hendaknya dia / engkau / aku dikenai perbuatan") secara lengkap untuk 14 dhamir pada tiga contoh kitab: لِيُرْمَ (hendaknya dilempar), لِيُبَعْ (hendaknya dijual), dan لِيُولَدْ (hendaknya dilahirkan).',
      importance:
        'Berbeda dengan Amr Ma’lum yang hanya memiliki 12 posisi (karena seseorang jarang menyuruh diri sendiri secara aktif), Amr Majhul mencakup seluruh 14 dhamir termasuk Mutakallim (لِأُرْمَ dan لِنُرْمَ) karena perintah pasif bisa diarahkan kepada diri sendiri ("hendaknya aku/kami dibantu").',
      disciplineRelation:
        'Dalam ilmu Nahwu, seluruh 14 bentuk ini berstatus Fi’il Mudhari’ Majhul yang dijazmkan oleh Lam Amr (مَجْزُومٌ بِلاَمِ الْأَمْرِ).',
      prerequisites: ['Menguasai Tashrif Lughawi Mudhari’ Majhul (Hal. 23) dan Amr Ma’lum (Hal. 24).'],
    },
    konsepDasar: {
      summary: 'Semua 14 posisi pada Amr Majhul dibentuk seragam dengan meletakkan Lam Amr kasrah (لِـ) di depan Fi’il Mudhari’ Majhul lalu menjazmkannya.',
      terms: [
        {
          termArabic: 'أَمْرُ الْمَجْهُولِ لِلْمُخَاطَبِ وَالْمُتَكَلِّمِ',
          termIndo: 'Amr Majhul 14 Dhamir',
          definition: 'Bentuk perintah pasif yang tetap memakai huruf mudhara’ah berharakat dhommah dan Lam Amr di seluruh 14 baris, termasuk لِتُرْمَ (untuk أَنْتَ) dan لِأُرْمَ / لِنُرْمَ (untuk أَنَا / نَحْنُ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-amrmaj-rule-1',
        title: 'Cara Kerja Lam Amr pada 3 Contoh Kitab (لِيُرْمَ، لِيُبَعْ، لِيُولَدْ)',
        statement: 'لِيُرْمَ، لِيُرْمَيَا، لِيُرْمَوْا، لِتُرْمَ، لِتُرْمَيَا، لِيُرْمَيْنَ ... لِأُرْمَ، لِنُرْمَ؛ لِيُبَعْ، لِيُبَاعَا، لِيُبَاعُوا ... لِيُولَدْ.',
        simpleExplanation: 'Pada Naqish لِيُرْمَ (asalnya يُرْمَى), masuknya Lam Amr membuang huruf ‘illat Alif Maqshurah di posisi mufrad/mutakallim (1,4,7,13,14) sehingga tinggal fathah (لِيُرْمَ / لِتُرْمَ / لِأُرْمَ). Pada Ajwaf لِيُبَعْ (asalnya يُبَاعُ), tanda jazm adalah sukun yang memaksa Alif dibuang (لِيُبَعْ), lalu Alif kembali muncul bila Nun dibuang pada tatsniyah & jamak (لِيُبَاعَا / لِيُبَاعُوا).',
        formingElements: ['Awali semua 14 posisi dengan لِـ (Lam kasrah)', 'Tanda jazm 1,4,7,13,14: buang Alif pada لِيُرْمَ; sukun + buang tengah pada لِيُبَعْ; sukun murni pada لِيُولَدْ', 'Tanda jazm 2,3,5,8,9,10,11: buang Nun (لِيُرْمَوْا / لِيُبَاعُوا / لِيُولَدُوا)', 'Posisi 6 & 12: tetap Mabni Sukun bersama Nun Niswah (لِيُرْمَيْنَ / لِيُبَعْنَ / لِيُولَدْنَ)'],
        processOrReason: 'Karena huruf mudhara’ah tidak dibuang pada Amr Majhul (supaya ciri dhommah pasif tetap tampak jelas), ia memakai Lam Amr di semua 14 dhamir termasuk untuk orang kedua (لِتُنْصَرْ).',
        applicationConditions: 'Pada Mitsal Wawi لِيُولَدْ (dari وَلَدَ - يَلِدُ), huruf Wawu yang hilang pada mudhari’ aktif (يَلِدُ) MUNCUL KEMBALI pada mudhari’ dan amr majhul (يُولَدُ -> لِيُولَدْ) karena huruf mudhara’ah didhommah dan Wawu tidak lagi terjepit kasrah.',
        exceptions: 'Jika didahului Wawu/Fa’/Tsumma (seperti وَلْيُولَدْ / فَلْيُرْمَ), Lam Amr lebih fasih dibaca sukun.',
        relationToOtherTopics: 'Perhatikan mengapa pada وَلَدَ aktif menjadi لِيَلِدْ (tanpa Wawu) tetapi pasifnya menjadi لِيُولَدْ (Wawu kembali!).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'لِيُبَعْ — لِيُبَاعَا — لِيُبَاعُوا — لِتُبَعْ — لِتُبَاعَا — لِيُبَعْنَ ... لِأُبَعْ — لِنُبَعْ',
        translation: 'Hendaknya dia (l) dijual – mereka berdua dijual – mereka (l) dijual ... hendaknya aku/kami dijual.',
        focusPart: 'لِيُبَعْ -> لِيُبَاعَا -> لِيُبَعْنَ -> لِأُبَعْ',
        analysis: 'Alif pada يُبَاعُ hilang ketika Ba’ terakhir disukunkan (لِيُبَعْ, لِيُبَعْنَ), dan hidup lagi ketika Ba’ terakhir mendapat harakat sambung (لِيُبَاعَا، لِيُبَاعُوا، لِتُبَاعِي).',
      },
      {
        arabic: 'لِيُولَدْ — لِيُولَدَا — لِيُولَدُوا ... لِأُولَدْ — لِنُولَدْ',
        translation: 'Hendaknya ia dilahirkan ... hendaknya aku dilahirkan.',
        focusPart: 'لِيُولَدْ (kembalinya Wawu Mitsal)',
        analysis: 'Dari akar و-ل-د: di aktif menjadi يَلِدُ (tanpa Wawu), tetapi di pasif dhommah mudhara’ah mengembalikan Wawu mati (يُولَدُ -> لِيُولَدْ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk 14 posisi Amr Majhul:',
      steps: [
        'Ambil 14 bentuk Fi’il Mudhari’ Majhul (dimulai dhommah يُـ/تُـ/أُـ/نُـ dan fathah sebelum akhir).',
        'Tambahkan Lam Amr (لِـ) di depan seluruh 14 posisi tanpa membuang huruf mudhara’ah.',
        'Terapkan tanda Jazm: sukun untuk posisi 1,4,7,13,14 (serta buang Alif pada لِيُرْمَ & لِيُبَعْ), buang Nun pada 5 posisi Af’alul Khamsah, dan biarkan mabni sukun pada posisi 6 & 12.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbedaan pokok antara Amr Ma’lum (Hal. 24) dan Amr Majhul (Hal. 25):',
      tables: [
        {
          title: 'Kontras Amr Ma’lum vs Amr Majhul',
          headers: ['Aspek', 'Amr Ma’lum (Hal. 24)', 'Amr Majhul (Hal. 25)'],
          rows: [
            ['Jumlah Posisi', '12 posisi (Gha’ib & Hadhir saja)', '14 posisi lengkap (termasuk Mutakallim)'],
            ['Pemakaian Lam Amr', 'Hanya 6 posisi Gha’ib (لِيَفْعُلْ)', 'Seluruh 14 posisi (لِيُرْمَ، لِتُرْمَ، لِأُرْمَ)'],
            ['Bentuk Mukhatab (أَنْتَ)', 'Tanpa huruf mudhara’ah (اُفْعُلْ)', 'Tetap pakai تَ mudhara’ah + لِـ (لِتُرْمَ)'],
          ],
          takeaway: 'Pada Amr Majhul, Anda selalu menjumpai kombinasi Lam Amr + Dhommah mudhara’ah di ke-14 barisnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai 12 posisi saja atau menghapus تُـ pada Mukhatab (اُرْمَ) untuk pasif',
        whyItHappens: 'Menerapkan pola pembentukan Amr Ma’lum ke dalam Amr Majhul.',
        correctForm: 'لِتُرْمَ (untuk engkau pasif), لِأُرْمَ / لِنُرْمَ (untuk aku/kami pasif)',
        howToAvoid: 'Setiap Fi’il Amr yang berbentuk pasif wajib memakai awalan Lam Amr + Mudhari’ Majhul di seluruh 14 dhamir.',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Amr Majhul berjumlah 14 dhamir penuh menggunakan Lam Amr + Mudhari’ Majhul Majzum, dicontohkan oleh لِيُرْمَ، لِيُبَعْ، dan لِيُولَدْ.',
      keyTerms: ['Amr Majhul', '14 Posisi', 'لِيُرْمَ', 'لِيُبَعْ', 'لِيُولَدْ', 'لِأُرْمَ'],
      mustRemember: [
        'Mutakallim pada Amr Majhul sah ada: لِأُرْمَ (أَنَا) dan لِنُرْمَ (نَحْنُ).',
        'Wawu pada Mitsal muncul kembali dalam bentuk pasif: لِيُولَدْ.',
      ],
      preQuizChecklist: ['Memahami alasan mengapa Amr Majhul punya 14 posisi sedangkan Amr Ma’lum 12 posisi.'],
    },
  },

  'amtsilah-amr-taukid-tsaqilah': {
    chapterId: 'amtsilah-amr-taukid-tsaqilah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 25 (Fi’il Amr Ma’lum + Nun Taukid Tsaqilah — 12 Posisi)',
    subTopics: [
      { id: 'lm-amrt1-12-posisi', title: 'Pola 12 Posisi (لِيَقَعَنَّ / قَعَنَّ .. قَعْنَانِّ)', sectionKey: 'B' },
      { id: 'lm-amrt1-kembali-illat', title: 'Kembalinya Huruf Illat yang Terbuang (صُونَنَّ، بِيعَنَّ، خَافَنَّ، اُغْزُوَنَّ)', sectionKey: 'C' },
      { id: 'lm-amrt1-delapan-mauzun', title: 'Delapan Mauzun Kitab & Kontras dengan Amr Mutlak', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Sisi kiri halaman 25 menampilkan Fi’il Amr Ma’lum (12 posisi: 6 Gha’ib + 6 Hadhir) yang diperkuat oleh Nun Taukid Tsaqilah (نّ) pada 8 mauzun kitab: لِيَقَعَنَّ، لِيَعِدَنَّ، لِيَصُونَنَّ، لِيَبِيعَنَّ، لِيَخَافَنَّ، لِيَغْزُوَنَّ، لِيَرْمِيَنَّ، dan لِيَرْضَيَنَّ.',
      importance:
        'Di sinilah pelajar menyaksikan fenomena indah kaidah I’lal: huruf-huruf ‘illat yang tadinya terpaksa dibuang pada Amr biasa (صُنْ، بِعْ، خَفْ، اُغْزُ، اِرْمِ، اِرْضَ) langsung MUNCUL KEMBALI secara utuh saat disambung Nun Taukid!',
      disciplineRelation:
        'Berlaku pula pada bacaan hadits maupun khutbah yang menyisipkan penegasan perintah seperti قُولَنَّ (dari قُلْ) dan اِمْضِيَنَّ (dari اِمْضِ).',
      prerequisites: ['Menguasai Mudhari’ + Nun Taukid Tsaqilah (Hal. 23) dan Amr Ma’lum (Hal. 24).'],
    },
    konsepDasar: {
      summary: 'Ketika Nun Taukid Tsaqilah menempel pada Fi’il Amr tunggal (1, 4, 7), huruf akhir fi’il mabni di atas fathah, sehingga hilangnya sukun langsung menghidupkan lagi huruf ‘illat sebelumnya.',
      terms: [
        {
          termArabic: 'رَدُّ الْمَحْذُوفِ عِنْدَ التَّوْكِيدِ',
          termIndo: 'Kembalinya Huruf Terbuang',
          definition: 'Karena masuknya Nun Taukid membuat huruf sebelum Nun berharakat fathah (bukan sukun lagi), maka sebab pembuangan huruf ‘illat (pertemuan dua sukun atau tanda jazm) gugur, sehingga muncul kembali menjadi صُونَنَّ، بِيعَنَّ، خَافَنَّ، اُغْزُوَنَّ، اِرْمِيَنَّ، اِرْضَيَنَّ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-amrt1-rule-1',
        title: 'Mekanisme Pengembalian Huruf Illat & Pola Jamak Muannats (ـنَانِّ)',
        statement: 'صُنْ + نَّ -> صُونَنَّ؛ بِعْ + نَّ -> بِيعَنَّ؛ خَفْ + نَّ -> خَافَنَّ؛ اُغْزُ + نَّ -> اُغْزُوَنَّ؛ اِرْمِ + نَّ -> اِرْمِيَنَّ؛ اِرْضَ + نَّ -> اِرْضَيَنَّ.',
        simpleExplanation: 'Pada صُنْ (asal صُوْنْ), Nun disukunkan karena mabni sukun. Ketika masuk نَّ, Nun berubah menjadi mabni fathah—tidak ada lagi sukun di akhir, maka Wawu yang terbuang dikembalikan lagi (صُونَنَّ). Hal yang sama berlaku untuk Ya’ pada بِعْ -> بِيعَنَّ, Alif pada خَفْ -> خَافَنَّ, serta Wawu/Ya’ akhir pada Naqish (اُغْزُوَنَّ، اِرْمِيَنَّ، اِرْضَيَنَّ).',
        formingElements: ['Posisi Mufrad (1,4,7): لِيَصُونَنَّ / لِتَصُونَنَّ / صُونَنَّ', 'Tatsniyah (2,5,8,11): لِيَصُونَانِّ / صُونَانِّ', 'Jamak Mudzakkar (3,9): لِيَصُونُنَّ / صُونُنَّ (Naqish: اُغْزُنَّ / اِرْمُنَّ / اِرْضَوُنَّ)', 'Mukhatabah (10): صُونِنَّ / اُغْزِنَّ / اِرْمِنَّ / اِرْضَيِنَّ', 'Jamak Muannats (6,12): لِيَصُنَّانِّ / صُنَّانِّ (buang lagi mad Ajwaf sebelum Alif Fashilah!)'],
        processOrReason: 'Khusus posisi ke-6 dan ke-12 (Jamak Muannats) Ajwaf, huruf terakhir kembali bertemu sukun Nun Niswah sebelum Alif Fashilah—maka huruf mad yang muncul di posisi 7 kembali hilang di posisi 12 (صُنَّانِّ، بِعْنَانِّ، خَفْنَانِّ)!',
        applicationConditions: 'Pada Mitsal وَعَدَ (لِيَعِدَنَّ / عِدَنَّ) dan وَقَعَ (لِيَقَعَنَّ / قَعَنَّ), huruf Wawu awal TIDAK pernah kembali karena hilangnya akibat faktor harakat mudhara’ah, bukan sukun.',
        exceptions: 'Pada posisi ke-12 (أَنْتُنَّ) dari رَضِيَ: اِرْضَيْنَانِّ (Alifnya berupa Ya’ sukun sesuai asal sebelum Alif Fashilah).',
        relationToOtherTopics: 'Kaidah pengembalian huruf ini persis menyambung materi halaman 23 (Mudhari’ + Taukid) dan halaman 24 (Amr Ma’lum).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'صُونَنَّ — صُونَانِّ — صُونُنَّ — صُونِنَّ — صُونَانِّ — صُنَّانِّ',
        translation: 'Sungguh jagalah (kamu 1 l – kalian berdua – kalian l – kamu 1 p – kalian berdua – kalian p)!',
        focusPart: 'صُونَنَّ (Wawu kembali) vs صُنَّانِّ (Wawu hilang kembali)',
        analysis: 'Pada posisi 7–11, Wawu mad hadir penuh. Tepat di posisi 12 (Jamak Muannats), sukun Nun kedua membuang Wawu dan menghasilkan صُنَّانِّ.',
      },
      {
        arabic: 'اُغْزُوَنَّ — اُغْزُوَانِّ — اُغْزُنَّ — اُغْزِنَّ — اُغْزُوَانِّ — اُغْزُونَانِّ',
        translation: 'Sungguh perangilah (kamu 1 l ... kalian p)!',
        focusPart: 'اُغْزُوَنَّ vs اُغْزُنَّ / اُغْزِنَّ',
        analysis: 'Wawu akhir kembali pada mufrad (اُغْزُوَنَّ) dan tatsniyah (اُغْزُوَانِّ), dibuang bersama Wawu/Ya’ pada posisi 9 & 10 (اُغْزُنَّ / اُغْزِنَّ), dan hadir sebagai Lam fi’il sebelum Nun Niswah (اُغْزُونَانِّ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk Amr Ma’lum + Nun Taukid Tsaqilah:',
      steps: [
        'Untuk 6 posisi Gha’ib (1–6): Ambil Mudhari’ + Taukid Tsaqilah (Hal. 23), lalu letakkan Lam Amr (لِـ) di awal.',
        'Untuk Hadhir Mufrad (7): Kembalikan huruf ‘illat yang terbuang di Amr mutlak, fathahkan akhir, dan sambung نَّ (صُونَنَّ، خَافَنَّ، اُغْزُوَنَّ).',
        'Untuk Jamak & Mukhatabah (9, 10): Samakan ujungnya dengan Gha’ib setelah membuang huruf mudhara’ah (صُونُنَّ / اِرْضَوُنَّ).',
        'Untuk Jamak Muannats (12): Sisipkan Alif Fashilah dan buang mad Ajwaf (صُنَّانِّ / بِعْنَانِّ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks perubahan 8 contoh halaman 25 pada Amr Biasa vs Amr + Nun Taukid (posisi 7 & 12):',
      tables: [
        {
          title: 'Kontras Amr Biasa (Hal. 24) vs Amr + Nun Taukid (Hal. 25)',
          headers: ['Contoh', 'Amr Biasa (أَنْتَ)', 'Amr + Taukid (أَنْتَ 7)', 'Amr + Taukid (أَنْتُنَّ 12)'],
          rows: [
            ['وَقَعَ', 'قَعْ', 'قَعَنَّ', 'قَعْنَانِّ'],
            ['وَعَدَ', 'عِدْ', 'عِدَنَّ', 'عِدْنَانِّ'],
            ['صَانَ', 'صُنْ', 'صُونَنَّ', 'صُنَّانِّ'],
            ['بَاعَ', 'بِعْ', 'بِيعَنَّ', 'بِعْنَانِّ'],
            ['خَافَ', 'خَفْ', 'خَافَنَّ', 'خَفْنَانِّ'],
            ['غَزَا', 'اُغْزُ', 'اُغْزُوَنَّ', 'اُغْزُونَانِّ'],
            ['رَمَى', 'اِرْمِ', 'اِرْمِيَنَّ', 'اِرْمِينَانِّ'],
            ['رَضِيَ', 'اِرْضَ', 'اِرْضَيَنَّ', 'اِرْضَيْنَانِّ'],
          ],
          takeaway: 'Semua huruf illat tengah & akhir muncul lagi pada posisi 7, namun pada posisi 12 Ajwaf huruf mad tetap terbuang sebelum Alif Fashilah.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'صُنَنَّ / بِعَنَّ / اُغْزُنَّ (untuk mufrad أَنْتَ)',
        whyItHappens: 'Menempelkan نَّ langsung ke bentuk akhir yang masih kehilangan huruf illat.',
        correctForm: 'صُونَنَّ / بِيعَنَّ / اُغْزُوَنَّ',
        howToAvoid: 'Begitu huruf terakhir tidak lagi sukun karena mabni fathah sebelum نَّ, wajib kembalikan huruf ‘illat yang tadinya hilang akibat sukun.',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Amr + Nun Taukid Tsaqilah mencakup 12 posisi dan mengembalikan huruf ‘illat tengah maupun akhir yang terbuang pada Amr mufrad (صُونَنَّ، بِيعَنَّ، خَافَنَّ، اُغْزُوَنَّ، اِرْمِيَنَّ، اِرْضَيَنَّ).',
      keyTerms: ['صُونَنَّ', 'بِيعَنَّ', 'خَافَنَّ', 'اُغْزُوَنَّ', 'صُنَّانِّ', '8 Mauzun Hal. 25'],
      mustRemember: [
        'Pada posisi ke-12 Ajwaf, huruf mad hilang lagi sebelum Nun Niswah + Alif Fashilah (صُنَّانِّ).',
        'Wawu pada Mitsal (وَعَدَ -> عِدَنَّ) tetap tidak kembali.',
      ],
      preQuizChecklist: ['Dapat menasrif penuh posisi 7–12 dari صُونَنَّ dan اُغْزُوَنَّ serta menjelaskan kembalinya huruf ‘illat.'],
    },
  },

  'amtsilah-amr-taukid-khafifah': {
    chapterId: 'amtsilah-amr-taukid-khafifah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 26 (Fi’il Amr + Nun Taukid Khafifah — 6 Posisi)',
    subTopics: [
      { id: 'lm-amrt2-6-posisi', title: 'Enam Posisi Sah dari 12 (Gugurnya Tatsniyah & Jamak Muannats)', sectionKey: 'B' },
      { id: 'lm-amrt2-waliya-raa', title: 'Contoh Unik Kitab: وَلِيَ (لِيَلِيَنْ / لِنْ) & رَأَى (لِيَرَيَنْ / رَيَنْ)', sectionKey: 'D' },
      { id: 'lm-amrt2-ringkas', title: 'Proses Bentuk Ringkas لِنْ / لُنْ dan رَيَنْ / رَوُنْ', sectionKey: 'C' },
    ],
    pengantar: {
      topicOverview:
        'Kolom paling kanan halaman 26 menampilkan Fi’il Amr Ma’lum bersama Nun Taukid Khafifah (نْ sukun). Karena Amr berjumlah 12 posisi dan 6 di antaranya (tatsniyah & jamak muannats) dilarang dimasuki Nun Khafifah, maka hanya tersisa 6 posisi sah dengan dua contoh istimewa kitab: وَلِيَ (لِيَلِيَنْ / لِنْ) dan رَأَى (لِيَرَيَنْ / رَيَنْ).',
      importance:
        'Ini adalah bagian paling ringkas sekaligus menguji kecermatan tertinggi dalam memahami gabungan aturan Lafif Mafruq (لِ -> لِنْ), Takhfif Hamzah (رَ -> رَيَنْ), dan Nun Khafifah.',
      disciplineRelation:
        'Melengkapi simetri dengan tabel Nun Khafifah Mudhari’ di halaman 24 (8 posisi) dan mempersiapkan pemahaman bentuk singkat perintah pada bab Nahyi.',
      prerequisites: ['Menguasai Mudhari’ Khafifah (Hal. 24), Amr Ma’lum (رَ dan فِ), dan Amr Tsaqilah (Hal. 25).'],
    },
    konsepDasar: {
      summary: 'Dari 12 posisi Amr, Nun Taukid Khafifah hanya berlaku pada 6 posisi: Mufrad Gha’ib (1), Jamak Gha’ib (3), Mufradah Gha’ibah (4), Mufrad Hadhir (7), Jamak Hadhir (9), dan Mukhatabah (10).',
      terms: [
        {
          termArabic: 'لِنْ / لُنْ / لِنْ (مِنْ وَلِيَ)',
          termIndo: 'Amr Khafifah Lafif Mafruq 1 Huruf',
          definition: 'Bentuk Amr dari وَلِيَ (asal mutlaknya satu huruf: لِ) — saat bertemu Nun Khafifah, Ya’ kembali atau luruh sesuai posisi: لِيَنْ (atau لِنْ pada cetakan kitab), لُنْ (jamak), لِنْ (mukhatabah).',
        },
        {
          termArabic: 'رَيَنْ / رَوُنْ / رَيِنْ (مِنْ رَأَى)',
          termIndo: 'Amr Khafifah dari رَأَى',
          definition: 'Bentuk Amr Hadhir رَأَى (asal mutlak: رَ) yang memunculkan kembali Ya’ saat ditegaskan oleh Nun Khafifah (رَيَنْ = sungguh lihatlah!).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-amrt2-rule-1',
        title: 'Pembatasan 6 Posisi & Bedah Kata لِيَلِيَنْ / لِنْ serta لِيَرَيَنْ / رَيَنْ',
        statement: 'مِنْ (وَلِيَ): لِيَلِيَنْ، لِيَلُنْ، لِتَلِيَنْ، لِنْ (لِيَنْ)، لُنْ، لِنْ. وَمِنْ (رَأَى): لِيَرَيَنْ، لِيَرَوُنْ، لِتَرَيَنْ، رَيَنْ، رَوُنْ، رَيِنْ.',
        simpleExplanation: 'Pada dua kata contoh kitab ini: (1) Dalam 3 posisi Gha’ib dipakai لِيَلِيَنْ / لِيَلُنْ / لِتَلِيَنْ dan لِيَرَيَنْ / لِيَرَوُنْ / لِتَرَيَنْ (Hamzah dibuang di mudhari’/amr رَأَى). (2) Dalam 3 posisi Hadhir untuk وَلِيَ di kitab tertera langsung bentuk ringkas tanpa awalannya yaitu لِنْ (mufrad), لُنْ (jamak mudzakkar), dan لِنْ (mukhatabah), sedangkan untuk رَأَى tertera رَيَنْ (mufrad), رَوُنْ (jamak mudzakkar), dan رَيِنْ (mukhatabah).',
        formingElements: ['Posisi 1 (هُوَ): لِيَلِيَنْ / لِيَرَيَنْ', 'Posisi 3 (هُمْ): لِيَلُنْ / لِيَرَوُنْ', 'Posisi 4 (هِيَ): لِتَلِيَنْ / لِتَرَيَنْ', 'Posisi 7 (أَنْتَ): لِنْ / رَيَنْ', 'Posisi 9 (أَنْتُمْ): لُنْ / رَوُنْ', 'Posisi 10 (أَنْتِ): لِنْ / رَيِنْ'],
        processOrReason: 'Pada رَيَنْ, Ya’ akhir pada رَ (asalnya اِرْأَيْ) kembali muncul dan difathahkan (رَيَنْ), dan karena Ra’ berharakat fathah, pada jamak dan mukhatabah Wawu dan Ya’ dipertahankan berharakat persis pola يَرْضَوُنْ (رَوُنْ / رَيِنْ). Sementara pada وَلِيَ (لِ), huruf Lam dikasrahkan sebelum Ya’ (لِيَن -> لِنْ apabila diringkas atau لِيَنْ pada qiyas utuh, di cetak Amtsilah tertulis لِنْ، لُنْ، لِنْ!).',
        applicationConditions: '6 posisi lainnya (2, 5, 6, 8, 11, 12) dikosongkan karena alasan yang sama dengan Mudhari’ Khafifah: larangan bertemunya Alif sukun dan Nun sukun.',
        exceptions: 'Pada cetakan Amr Khafifah posisi 7 dari وَلِيَ, kitab Amtsilah menuliskan bentuk terpendeknya (لِنْ، لُنْ، لِنْ) untuk menunjukkan perbandingan tajam dengan لِيَلِيَنْ — sebagian syarah mencatat bentuk penuhnya adalah لِيَنْ.',
        relationToOtherTopics: 'Bandingkan antara رَ (Hal. 24), رَيَنَّ (Tsaqilah), dan رَيَنْ (Khafifah di Hal. 26).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'رَيَنْ — رَوُنْ — رَيِنْ (مِنْ رَأَى — اِرْأَيْ -> رَ)',
        translation: 'Sungguh lihatlah (kamu 1 l – kalian l – kamu 1 p)!',
        focusPart: 'رَيَنْ / رَوُنْ / رَيِنْ',
        analysis: 'Karena huruf Ra’ berharakat fathah, saat jama’ mudzakkar menjadi رَوُنْ (Wawu dhommah + Nun sukun) dan saat mukhatabah menjadi رَيِنْ (Ya’ kasrah + Nun sukun).',
      },
      {
        arabic: 'لِيَلِيَنْ — لِيَلُنْ — لِتَلِيَنْ — لِنْ — لُنْ — لِنْ',
        translation: 'Hendaknya dia dekat/mengurus – hendaknya mereka – sungguh uruslah (kamu 1 l / kalian l / kamu 1 p)!',
        focusPart: 'لِيَلِيَنْ -> لِنْ / لُنْ / لِنْ',
        analysis: 'Dari akar و-ل-ي (sepola dengan وَقَى يَقِي قِ). Wawu di awal terbuang, dan pada bentuk perintah Hadhir yang tersisa hanya huruf Lam saja bersama tanda jamak/mukhatabah dan Nun Khafifah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menguasai tabel ringkas Amr Khafifah halaman 26:',
      steps: [
        'Ingat bahwa hanya 6 posisi yang diisi: 3 Gha’ib (1, 3, 4) + 3 Hadhir (7, 9, 10).',
        'Pada رَأَى: gunakan رَيَنْ (mufrad), رَوُنْ (jamak), رَيِنْ (mukhatabah) karena Ra’ berharakat fathah.',
        'Pada وَلِيَ: gunakan لِيَلِيَنْ / لِيَلُنْ / لِتَلِيَنْ (gha’ib) dan لِنْ / لُنْ / لِنْ sesuai naskah kitab.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 6 posisi aktif pada dua mauzun Amr Khafifah halaman 26:',
      tables: [
        {
          title: 'Tabel 6 Posisi Amr Khafifah (Hal. 26)',
          headers: ['Posisi', 'وَلِيَ', 'رَأَى'],
          rows: [
            ['1. هُوَ (Gha’ib)', 'لِيَلِيَنْ', 'لِيَرَيَنْ'],
            ['3. هُمْ (Jamak Gha’ib)', 'لِيَلُنْ', 'لِيَرَوُنْ'],
            ['4. هِيَ (Gha’ibah)', 'لِتَلِيَنْ', 'لِتَرَيَنْ'],
            ['7. أَنْتَ (Hadhir)', 'لِنْ (dari لِيَنْ)', 'رَيَنْ'],
            ['9. أَنْتُمْ (Jamak Hadhir)', 'لُنْ', 'رَوُنْ'],
            ['10. أَنْتِ (Mukhatabah)', 'لِنْ', 'رَيِنْ'],
          ],
          takeaway: 'Enam posisi (2, 5, 6, 8, 11, 12) ditiadakan karena pertemuan Alif sukun dengan Nun sukun.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memaksa 12 posisi pada Amr Khafifah atau menulis رَأَيَنْ (memunculkan Hamzah)',
        whyItHappens: 'Lupa bahwa Hamzah رَأَى sudah hilang di mudhari’ & amr serta lupa bahwa Khafifah tidak masuk tatsniyah dan jamak muannats.',
        correctForm: '6 posisi saja: لِيَرَيَنْ.. رَيَنْ، رَوُنْ، رَيِنْ',
        howToAvoid: 'Hamzah رَأَى hanya muncul kembali pada Madhi (رَأَى) dan Isim (رَاءٍ / مَرْأًى / مِرْآةٌ), tidak pada Mudhari’/Amr/Nahyi.',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Amr + Nun Taukid Khafifah hanya mencakup 6 posisi dari 12, dicontohkan dalam kitab oleh وَلِيَ (لِيَلِيَنْ / لِنْ) dan رَأَى (لِيَرَيَنْ / رَيَنْ).',
      keyTerms: ['6 Posisi Amr Khafifah', 'وَلِيَ (لِنْ)', 'رَأَى (رَيَنْ)', 'رَوُنْ', 'رَيِنْ'],
      mustRemember: [
        'Hanya berlaku pada posisi 1, 3, 4 (Gha’ib) dan 7, 9, 10 (Hadhir).',
        'Dua mauzun resmi di kolom kanan hal. 26: وَلِيَ dan رَأَى.',
      ],
      preQuizChecklist: ['Memahami alasan hanya 6 posisi dan dapat menuliskan 6 bentuk رَأَى & وَلِيَ.'],
    },
  },

  'amtsilah-fiil-nahyi': {
    chapterId: 'amtsilah-fiil-nahyi',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 26 (Fi’il Nahyi Muttashil bi Dhamir Rafa’ — 12 Posisi)',
    subTopics: [
      { id: 'lm-nahyi-12-posisi', title: 'Struktur 12 Posisi (6 Gha’ib + 6 Hadhir dengan لَا Nahiyah)', sectionKey: 'B' },
      { id: 'lm-nahyi-fakkul-idgham', title: 'Contoh Khusus لَا يَفْعَلَلْ & Penguraian Idgham Saat Jazm', sectionKey: 'C' },
      { id: 'lm-nahyi-empat-mauzun', title: 'Penerapan لَا يَضْرِبْ، لَا يَنْقَدْ (Ajwaf), dan لَا يَخْشَ (Naqish)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Di bagian tengah halaman 26, kitab memaparkan Fi’il Nahyi (kata kerja larangan menggunakan لَا Nahiyah al-Jazimah) untuk 12 posisi Gha’ib dan Hadhir, lengkap dalam lima kolom: لَا يَفْعَلْ، لَا يَفْعَلَلْ، لَا يَضْرِبْ، لَا يَنْقَدْ، dan لَا يَخْشَ.',
      importance:
        'Kolom kedua pada tabel ini (لَا يَفْعَلَلْ — bentuk urai saat jazm!) merupakan contoh bernilai tinggi yang menunjukkan pilihan hukum Jaizul Idgham dan Fakkul Idgham ketika kata kerja berhuruf kembar (seperti اِحْمَرَّ atau اِقْشَعَرَّ) dijazmkan.',
      disciplineRelation:
        'Dalam Mutammimah Bab Jawazimul Mudhari’, لَا an-Nahiyah menuntut 3 tanda jazm: Sukun, Hadzful ‘Illah, dan Hadzfun Nun—yang semuanya tampil utuh pada halaman 26 ini.',
      prerequisites: ['Menguasai Tashrif Lughawi Mudhari’ (Hal. 22) dan perbedaan antara لَا Nafiyah dan لَا Nahiyah.'],
    },
    konsepDasar: {
      summary: 'Fi’il Nahyi adalah gabungan huruf larangan لَا an-Nahiyah yang menjazmkan Fi’il Mudhari’ pada 6 posisi orang ketiga (Gha’ib) dan 6 posisi orang kedua (Hadhir).',
      terms: [
        {
          termArabic: 'لَا النَّاهِيَةُ الْجَازِمَةُ',
          termIndo: 'Laa an-Nahiyah al-Jazimah',
          definition: 'Huruf larangan ("janganlah...") yang memaksa Fi’il Mudhari’ berstatus Jazm: membuang dhommah (لَا تَضْرِبْ), membuang huruf ‘illat (لَا تَخْشَ), atau membuang Nun pada Af’alul Khamsah (لَا تَضْرِبُوا).',
          distinction: 'Berbeda dengan لَا Nafiyah ("tidak...") yang tidak menjazmkan Mudhari’ (لَا يَضْرِبُ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-nahyi-rule-1',
        title: 'Lima Kolom Kitab & Hukum Fakkul Idgham (لَا يَفْعَلَلْ) serta Ajwaf (لَا يَنْقَدْ)',
        statement: 'لَا يَفْعَلْ .. لَا يَفْعَلَلْ (فَكُّ الْإِدْغَامِ فِي الْجَزْمِ)؛ لَا يَنْقَدْ، لَا يَنْقَادَا، لَا يَنْقَادُوا؛ لَا يَخْشَ، لَا تَخْشَ، لَا تَخْشَوْا.',
        simpleExplanation: 'Pada wazan berhuruf akhir ganda bertasydid (seperti يَفْعَلُّ / يَمُدُّ), saat masuk لَا Nahiyah huruf terakhir wajib sukun sehingga boleh diurai tasydidnya menjadi لَا يَفْعَلَلْ (dan saat bersambung Alif/Wawu tetap bertasydid لَا يَفْعَلَّا / لَا يَفْعَلُّوا). Pada Ajwaf Bab Infa’ala (يَنْقَادُ), sukun di Dal memaksa Alif dibuang menjadi لَا يَنْقَدْ (tetapi muncul lagi pada لَا يَنْقَادَا dan لَا يَنْقَادُوا!). Pada Naqish لَا يَخْشَ, Alif Maqshurah terbuang di posisi 1, 4, 7 dan kembali ber-Ya’ pada tatsniyah (لَا يَخْشَيَا).',
        formingElements: ['Kolom 1 (Wazan): لَا يَفْعَلْ .. لَا تَفْعَلْنَ', 'Kolom 2 (Urai Idgham): لَا يَفْعَلَلْ، لَا يَفْعَلَّا، لَا يَفْعَلُّوا', 'Kolom 3 (Shahih): لَا يَضْرِبْ .. لَا تَضْرِبْنَ', 'Kolom 4 (Mazid Ajwaf): لَا يَنْقَدْ، لَا يَنْقَادَا، لَا يَنْقَادُوا، ... لَا تَنْقَدْنَ', 'Kolom 5 (Naqish Alif): لَا يَخْشَ، لَا يَخْشَيَا، لَا يَخْشَوْا ... لَا تَخْشَيِنَّ/لَا تَخْشَيْنَ (تَخْشَيْ posisi 10!)'],
        processOrReason: 'Karena tanda jazm pada jamak dan tatsniyah adalah membuang Nun, posisi akhir fi’il tidak lagi bersukun sehingga Alif pada لَا يَنْقَادَا tidak bertemu dua sukun dan wajib dimunculkan kembali—berbeda dengan mufrad لَا يَنْقَدْ dan jamak muannats لَا يَنْقَدْنَ.',
        applicationConditions: 'Pada posisi ke-10 (أَنْتِ) untuk لَا يَخْشَ: asalnya تَخْشَيْنَ, saat Nun dibuang menjadi لَا تَخْشَيْ (janganlah kamu perempuan takut — bukan لَا تَخْشِي!), dengan fathah Syin dan Ya’ sukun.',
        exceptions: 'Pada لَا يَفْعَلَلْ ketika tidak bersambung Alif/Wawu, di kitab dipilih penulisan bentuk urainya (فَكُّ الْإِدْغَامِ); pada bahasa Arab boleh pula idgham dengan fathah/kasrah ringan (لَا يَفْعَلَّ).',
        relationToOtherTopics: 'Bandingkan langsung antara posisi ke-9 (لَا تَخْشَوْا) dan posisi ke-10 (لَا تَخْشَيْ) dengan ayat terkenal Qur’an: وَلَا تَخْشَوْا النَّاسَ dan وَلَا تَنْسَيَا / لَا تَخْشَيَا.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'لَا يَنْقَدْ — لَا يَنْقَادَا — لَا يَنْقَادُوا — لَا تَنْقَدْ — لَا تَنْقَادَا — لَا يَنْقَدْنَ',
        translation: 'Janganlah ia tertuntun/tunduk – jangan mereka berdua – jangan mereka (l) – jangan mereka (p).',
        focusPart: 'لَا يَنْقَدْ vs لَا يَنْقَادَا vs لَا يَنْقَدْنَ',
        analysis: 'Dari اِنْقَادَ يَنْقَادُ (Tsulatsi Mazid 2 huruf Ajwaf). Ketika Dal sukun karena jazm atau Nun Niswah, Alif dibuang menjadi يَنْقَدْ/يَنْقَدْنَ; saat Dal hidup bersama Alif/Wawu, Alif muncul lagi.',
      },
      {
        arabic: 'لَا يَخْشَ — لَا يَخْشَيَا — لَا يَخْشَوْا ... لَا تَخْشَيْ (١٠) — لَا تَخْشَيْنَ (١٢)',
        translation: 'Janganlah ia takut – jangan mereka berdua – jangan mereka (l) ... jangan engkau (p) takut.',
        focusPart: 'لَا يَخْشَ (buang Alif) vs لَا تَخْشَيْ (buang Nun)',
        analysis: 'Pada posisi 1/4/7 yang dibuang adalah huruf ‘illat Alif (tersisa Syin fathah لَا تَخْشَ). Pada posisi 10 (أَنْتِ) yang dibuang adalah huruf Nun (tersisa Ya’ sukun لَا تَخْشَيْ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat membentuk 12 posisi Fi’il Nahyi:',
      steps: [
        'Ambil 12 posisi Mudhari’ Gha’ib (1–6) dan Mukhatab (7–12), lalu letakkan لَا an-Nahiyah di depan.',
        'Pada posisi 1, 4, 7: sukunkan Shahih (لَا تَضْرِبْ), buang ‘illat akhir Naqish (لَا تَخْشَ), buang mad Ajwaf (لَا تَنْقَدْ), dan urai atau idghamkan Mudha’af (لَا يَفْعَلَلْ).',
        'Pada posisi 2, 3, 5, 8, 9, 10, 11: buang Nun Af’alul Khamsah (لَا تَضْرِبُوا، لَا تَخْشَوْا، لَا تَخْشَيْ).',
        'Pada posisi 6 & 12: pertahankan Nun Niswah mabni sukun (لَا يَضْرِبْنَ، لَا تَنْقَدْنَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks perubahan 5 kolom Fi’il Nahyi di halaman 26:',
      tables: [
        {
          title: 'Lima Kolom Resmi Fi’il Nahyi (Hal. 26)',
          headers: ['Kolom', 'Posisi 1 (هُوَ)', 'Posisi 2 (هُمَا)', 'Posisi 10 (أَنْتِ)', 'Posisi 12 (أَنْتُنَّ)'],
          rows: [
            ['Wazan Dasar', 'لَا يَفْعَلْ', 'لَا يَفْعَلَا', 'لَا تَفْعَلِي', 'لَا تَفْعَلْنَ'],
            ['Fakkul Idgham', 'لَا يَفْعَلَلْ', 'لَا يَفْعَلَّا', 'لَا تَفْعَلِّي', 'لَا تَفْعَلِلْنَ'],
            ['Shahih', 'لَا يَضْرِبْ', 'لَا يَضْرِبَا', 'لَا تَضْرِبِي', 'لَا تَضْرِبْنَ'],
            ['Mazid Ajwaf', 'لَا يَنْقَدْ', 'لَا يَنْقَادَا', 'لَا تَنْقَادِي', 'لَا تَنْقَدْنَ'],
            ['Naqish Alif', 'لَا يَخْشَ', 'لَا يَخْشَيَا', 'لَا تَخْشَيْ', 'لَا تَخْشَيْنَ'],
          ],
          takeaway: 'Perhatikan tanda jazm berbeda antara posisi 7 (لَا تَخْشَ = buang huruf ‘illat) dan posisi 10 (لَا تَخْشَيْ = buang huruf Nun).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'لَا تَنْقَادْ atau لَا تَخْشَى atau لَا تَخْشِي (di posisi 10)',
        whyItHappens: 'Lupa membuang Alif pada Ajwaf saat Dal sukun, lupa membuang Alif Maqshurah saat jazm, atau mengubah fathah Syin menjadi kasrah di posisi 10.',
        correctForm: 'لَا تَنْقَدْ / لَا تَخْشَ / لَا تَخْشَيْ',
        howToAvoid: 'Pertahankan fathah sebelum akhir pada يَخْشَى menjadi لَا تَخْشَيْ (persis ayat وَلَا تَنْسَيَا/لَا تَخَافِي berbeda dengan لَا تَخْشَيْ).',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Nahyi menjazmkan 12 posisi Mudhari’ Gha’ib dan Hadhir dengan لَا an-Nahiyah, mencakup pemecahan idgham (لَا يَفْعَلَلْ), pembuangan Alif Ajwaf (لَا يَنْقَدْ), dan pembuangan ‘illat/Nun pada Naqish (لَا يَخْشَ / لَا تَخْشَيْ).',
      keyTerms: ['لَا النَّاهِيَةُ', 'لَا يَفْعَلَلْ', 'لَا يَنْقَدْ', 'لَا يَخْشَ', 'لَا تَخْشَيْ'],
      mustRemember: [
        'Fi’il Nahyi terdiri atas 12 posisi (Gha’ib & Hadhir, tanpa Mutakallim).',
        'Pada لَا يَنْقَدْ, Alif kembali hadir pada bentuk berdua dan jamak (لَا يَنْقَادَا، لَا يَنْقَادُوا).',
      ],
      preQuizChecklist: ['Dapat membedakan posisi 7 (لَا تَخْشَ) dan posisi 10 (لَا تَخْشَيْ) serta sebab hadir-hilangnya Alif pada لَا يَنْقَدْ.'],
    },
  },

  'amtsilah-dhamir-manshub': {
    chapterId: 'amtsilah-dhamir-manshub',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 26 (Dhamir Manshub Muttashil pada Fi’il — 14 Posisi)',
    subTopics: [
      { id: 'lm-dmanshub-14-objek', title: 'Rangkaian 14 Dhamir Objek (ـهُ .. ـنِي / ـنَا) pada Madhi & Mudhari’', sectionKey: 'B' },
      { id: 'lm-dmanshub-isyba', title: 'Wawu Isyba’ Pada Gabungan تُمْ + Dhamir Objek (ضَرَبْتُمُوهُ)', sectionKey: 'C' },
      { id: 'lm-dmanshub-wiqayah', title: 'Wajibnya Nun Wiqayah Sebelum Ya’ Mutakallim (ضَرَبَنِي / يَضْرِبُنِي)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Sisi kiri halaman 26 menggeser fokus dari dhamir pelaku (Rafa’) menuju 14 Dhamir Objek (Nashab/Manshub) yang bersambung langsung di akhir Fi’il Madhi maupun Mudhari’, dengan tiga kolom utama: ضَرَبَهُ، ضَرَبْتُمُوهُ، dan يَضْرِبُهُ.',
      importance:
        'Dua kaidah kunci penyambungan kata kerja + objek dalam Al-Qur’an dijelaskan secara langsung oleh tabel ini: sisipan Wawu Isyba’ pada ضَرَبْتُمُوهُ (seperti أَنُلْزِمُكُمُوهَا dan فَأَسْقَيْنَاكُمُوهُ) serta sisipan Nun Wiqayah pada ضَرَبَنِي.',
      disciplineRelation:
        'Dalam ilmu Nahwu (Mutammimah Bab Dhamir & Maf’ul Bih), dhamir هُ/هُمَا/هُمْ/هَا/كَ/نِي/نَا di akhir fi’il ini berkedudukan Mahal Nashab sebagai Maf’ul Bih.',
      prerequisites: ['Mengenal 14 kategori persona Arab (Gha’ib, Mukhatab, Mutakallim).'],
    },
    konsepDasar: {
      summary: 'Dhamir Manshub Muttashil adalah kata ganti penderita/objek yang menempel pada kata kerja, berubah bentuk untuk ke-14 penerima tindakan mulai dari ـهُ hingga ـنَا.',
      terms: [
        {
          termArabic: 'وَاوُ الْإِشْبَاعِ',
          termIndo: 'Wawu Isyba’ (Penghubung Mim Jamak)',
          definition: 'Huruf Wawu mad yang disisipkan setelah Mim jamak (ـتُمْ) yang didhommahkan apabila bertemu dhamir objek muttashil di belakangnya, seperti ضَرَبْتُمُوهُ ("kalian telah memukulnya").',
        },
        {
          termArabic: 'نُونُ الْوِقَايَةِ',
          termIndo: 'Nun Wiqayah (Pelindung Kasrah)',
          definition: 'Huruf Nun berkasrah (نِـ) yang wajib disisipkan di antara kata kerja dan Ya’ Mutakallim (ضَرَبَنِي، يَضْرِبُنِي) guna menjaga agar huruf akhir kata kerja tidak berubah menjadi kasrah.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-dmanshub-rule-1',
        title: 'Kaidah Penyambungan Dhamir Objek: Wawu Isyba’ & Nun Wiqayah',
        statement: 'ضَرَبَهُ .. ضَرَبَنِي، ضَرَبَنَا؛ ضَرَبْتُمُوهُ .. ضَرَبْتُمُونِي، ضَرَبْتُمُونَا؛ يَضْرِبُهُ .. يَضْرِبُنِي، يَضْرِبُنَا.',
        simpleExplanation: 'Pada fi’il berpelaku jamak laki-laki (ـتُمْ, misal ضَرَبْتُمْ = kalian telah memukul), bila ingin menyambung objek langsung (misal "dia" هُ), huruf Mim yang tadinya sukun didhommahkan dan dipanjangkan dengan Wawu sehingga menjadi ضَرَبْتُمُوهُ! Adapun sebelum "aku" (ي), diwajibkan Nun Wiqayah pada seluruh kata kerja (ضَرَبَنِي، ضَرَبْتُمُونِي، يَضْرِبُنِي).',
        formingElements: ['Objek Gha’ib: ـهُ، ـهُمَا، ـهُمْ، ـهَا، ـهُمَا، ـهُنَّ', 'Objek Mukhatab: ـكَ، ـكُمَا، ـكُمْ، ـكِ، ـكُمَا، ـكُنَّ', 'Objek Mutakallim: ـنِي (dengan Nun Wiqayah) dan ـنَا', 'Gabungan Pelaku تُمْ + Objek: ضَرَبْتُمُوهُ (Wawu Isyba’)'],
        processOrReason: 'Karena kata kerja tidak boleh menerima I’rab Kasrah/Jar, masuknya Ya’ Mutakallim yang menuntut huruf sebelumnya kasrah dicegah oleh Nun Wiqayah agar kasrah jatuh ke huruf Nun (ـنِي) sementara fi’il tetap fathah atau dhommah (ضَرَبَنِي / يَضْرِبُنِي).',
        applicationConditions: 'Pada bentuk ضَرَبْتُمُونِي, Wawu isyba’ tetap dipakai di depan Nun Wiqayah, menghasilkan rangkaian lengkap: ضَرَبَ (kata kerja) + تُمْ (pelaku jamak) + و (isyba’) + نِ (wiqayah) + ي (objek saya).',
        exceptions: 'Jika pelaku dan objek sama-sama orang pertama atau kedua sekaligus (seperti "aku memukulku"), bahasa Arab memakai bentuk refleksif (نَفْسِي), namun pada tabel kitab tetap ditampilkan 14 kolom lengkap untuk latihan variasi bentuk.',
        relationToOtherTopics: 'Bandingkan dengan tabel dhamir di halaman 27: saat bersambung huruf jar (بِـ) tidak memerlukan Nun Wiqayah (بِي, bukan بِنِي), dan pada objek munfashil memakai إِيَّاهُ.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'ضَرَبْتُمُوهُ — ضَرَبْتُمُوهُمَا — ضَرَبْتُمُوهُمْ ... ضَرَبْتُمُونِي — ضَرَبْتُمُونَا',
        translation: 'Kalian (l) telah memukul dia – mereka berdua – mereka ... kalian telah memukul aku – kami.',
        focusPart: 'ضَرَبْتُمُوهُ (بِوَاوِ الْإِشْبَاعِ)',
        analysis: 'Komponen katanya: ضَرَبَ (fi’il) + تُ (dhamir pelaku) + مْ (tanda jamak menjadi مُـ) + و (Wawu isyba’ penyambung) + هُ (dhamir objek).',
      },
      {
        arabic: 'ضَرَبَنِي وَيَضْرِبُنِي',
        translation: 'Dia telah memukulku dan dia sedang memukulku.',
        focusPart: 'نِ (Nun Wiqayah)',
        analysis: 'Tanpa Nun Wiqayah kata kerja akan berbunyi ضَرَبِي yang merusak tanda mabni fathah madhi dan dhommah mudhari’.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah merangkai fi’il dengan 14 dhamir objek:',
      steps: [
        'Tentukan bentuk fi’il beserta pelakunya (misal ضَرَبَ untuk dia, ضَرَبْتُمْ untuk kalian, يَضْرِبُ untuk sedang).',
        'Jika pelaku berakhir dengan ـتُمْ, dhommahkan Mim dan tambah Wawu mad sebelum menyambung objek (ضَرَبْتُمُو...).',
        'Tambahkan akhiran objek sesuai 14 posisi (ـهُ.. ـكُنَّ), dan wajib selipkan Nun Wiqayah (ـنِي) untuk objek orang pertama tunggal.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras dhamir bersambung dengan Fi’il (halaman 26) vs dengan Huruf Jar (halaman 27):',
      tables: [
        {
          title: 'Perbandingan Dhamir Manshub pada Fi’il vs Dhamir Majrur',
          headers: ['Persona Objek', 'Dengan Madhi (ضَرَبَهُ)', 'Dengan تُمْ (ضَرَبْتُمُوهُ)', 'Dengan Mudhari’ (يَضْرِبُهُ)'],
          rows: [
            ['Dia (l)', 'ضَرَبَهُ', 'ضَرَبْتُمُوهُ', 'يَضْرِبُهُ'],
            ['Mereka (l)', 'ضَرَبَهُمْ', 'ضَرَبْتُمُوهُمْ', 'يَضْرِبُهُمْ'],
            ['Kamu (l)', 'ضَرَبَكَ', 'ضَرَبْتُمُوكُمْ (atau كُمُوكَ)', 'يَضْرِبُكَ'],
            ['Saya (Mutakallim)', 'ضَرَبَنِي (wajib Nun)', 'ضَرَبْتُمُونِي', 'يَضْرِبُنِي'],
            ['Kami', 'ضَرَبَنَا', 'ضَرَبْتُمُونَا', 'يَضْرِبُنَا'],
          ],
          takeaway: 'Nun Wiqayah wajib sebelum Ya’ Mutakallim pada seluruh fi’il, sedangkan Wawu Isyba’ wajib menyambung تُمْ dengan dhamir objek.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'ضَرَبْتُمْهُ / ضَرَبِي / يَضْرِبِي',
        whyItHappens: 'Menempelkan dhamir langsung ke Mim sukun tanpa Wawu Isyba’ dan langsung ke Ya’ tanpa Nun Wiqayah.',
        correctForm: 'ضَرَبْتُمُوهُ / ضَرَبَنِي / يَضْرِبُنِي',
        howToAvoid: 'Setiap ـتُمْ + objek wajib menjadi ـتُمُو..., dan setiap fi’il + saya wajib berujung ـنِي.',
      },
    ],
    ringkasan: {
      coreRule: 'Tiga kolom Dhamir Manshub Muttashil pada fi’il (ضَرَبَهُ، ضَرَبْتُمُوهُ، يَضْرِبُهُ) mengajarkan dua aturan penting: penyisipan Wawu Isyba’ setelah ـتُمْ dan penyisipan Nun Wiqayah sebelum Ya’ Mutakallim.',
      keyTerms: ['ضَرَبَهُ', 'ضَرَبْتُمُوهُ', 'يَضْرِبُهُ', 'Wawu Isyba’', 'Nun Wiqayah'],
      mustRemember: [
        'Tiga kolom resmi pada hal. 26: ضَرَبَهُ، ضَرَبْتُمُوهُ، يَضْرِبُهُ.',
        'Nun Wiqayah (نِ) melindungi kata kerja dari harakat kasrah.',
      ],
      preQuizChecklist: ['Dapat mengurai unsur kata ضَرَبْتُمُوهُ dan alasan munculnya Nun pada ضَرَبَنِي.'],
    },
  },

  'amtsilah-dhamir-muttashil-isyarah': {
    chapterId: 'amtsilah-dhamir-muttashil-isyarah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 27 (Dhamir Jar, Nashab, Rafa’, & Isim Isyarah)',
    subTopics: [
      { id: 'lm-dmir3-jar', title: 'Kolom 1 — Dhamir Muttashil Mahal Jar & Kasrah Ha’ (بِهِ / بِهِمْ vs عَلَيْهِ)', sectionKey: 'B' },
      { id: 'lm-dmir3-munfashil', title: 'Kolom 2 & 3 — Dhamir Munfashil Nashab (إِيَّاهُ) vs Rafa’ (هُوَ)', sectionKey: 'C' },
      { id: 'lm-dmir3-isyarah', title: 'Kolom 4 — Isim Isyarah Dasar dalam Kitab (ذَا / ذَانِ / أُولَاءِ & تَا)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom kanan halaman 27 (halaman Arab 50) menyandingkan empat kolom sejajar 14 baris dhamir yang paling sering dibandingkan dalam tata bahasa Arab: Dhamir Jar bersambung Ba’ (بِهِ), Dhamir Nashab terpisah (إِيَّاهُ), Dhamir Rafa’ terpisah (هُوَ), serta kata tunjuk dasar (ذَا / تَا).',
      importance:
        'Membantu pelajar memetakan secara visual seluruh kata ganti dalam tiga posisi I’rab (Jar, Nashab, Rafa’) dan langsung melihat pasangan kata tunjuk yang cocok untuk mudzakkar maupun muannats.',
      disciplineRelation:
        'Berhubung erat langsung dengan Mutammimah Bab Ma’rifah (Sub-bab Al-Mudhmar dan Sub-bab Isim Isyarah) pada halaman 21–26 Mutammimah.',
      prerequisites: ['Mengenal pembagian 14 dhamir dan konsep dasar I’rab Rafa’, Nashab, Jar.'],
    },
    konsepDasar: {
      summary: 'Empat kolom halaman 27 memetakan seluruh fungsi I’rab kata ganti (Jar muttashil بِهِ, Nashab munfashil إِيَّاهُ, Rafa’ munfashil هُوَ) ditambah kata tunjuk pokok tanpa awalan Ha’ tanbih.',
      terms: [
        {
          termArabic: 'إِيَّاهُ (ضَمِيرُ النَّصْبِ الْمُنْفَصِلُ)',
          termIndo: 'Dhamir Nashab Munfashil',
          definition: 'Kata ganti objek yang berdiri sendiri tanpa menempel pada kata kerja, selalu diawali إِيَّاـ (seperti إِيَّاكَ نَعْبُدُ = hanya kepada-Mu kami menyembah).',
        },
        {
          termArabic: 'ذَا / تَا (أَسْمَاءُ الْإِشَارَةِ الْأَصْلِيَّةُ)',
          termIndo: 'Isim Isyarah Pokok',
          definition: 'Bentuk asli kata tunjuk sebelum diberi awalan هَا التنبيه (هَـ), yaitu ذَا (mufrad l), ذَانِ (berdua l), أُولَاءِ (jamak), serta تَا / تَانِ / أُولَاءِ untuk perempuan.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-dmir3-rule-1',
        title: 'Harakat Ha’ Dhamir Gha’ib (بِهِ vs ضَرَبَهُ) & Peta Empat Kolom Hal. 27',
        statement: 'بِهِ، بِهِمَا، بِهِمْ، بِهَا، بِهِمَا، بِهِنَّ ... بِي، بِنَا | إِيَّاهُ .. إِيَّانَا | هُوَ .. نَحْنُ | ذَا، ذَانِ، أُولَاءِ / تَا، تَانِ، أُولَاءِ.',
        simpleExplanation: 'Perhatikan perubahan bunyi pada Ha’ kata ganti orang ketiga (هُ): setelah Ba’ yang berharakat kasrah (بِـ), Ha’ ikut dikasrahkan agar ringan diucapkan menjadi بِهِ، بِهِمَا، بِهِمْ، بِهِنَّ (kecuali هَا yang tetap Alif: بِهَا). Pada orang pertama tunggal dengan Ba’, langsung disambung tanpa Nun Wiqayah menjadi بِي (denganku).',
        formingElements: ['Mahal Jar (Muttashil): بِهِ، بِهِمَا، بِهِمْ، بِهَا، بِهِمَا، بِهِنَّ، بِكَ.. بِي، بِنَا', 'Mahal Nashab (Munfashil): إِيَّاهُ.. إِيَّاكَ.. إِيَّايَ، إِيَّانَا', 'Mahal Rafa’ (Munfashil): هُوَ، هُمَا، هُمْ، هِيَ، هُمَا، هُنَّ، أَنْتَ.. أَنَا، نَحْنُ', 'Isim Isyarah: ذَا، ذَانِ، أُولَاءِ (mudzakkar) & تَا، تَانِ، أُولَاءِ (muannats)'],
        processOrReason: 'Huruf Ha’ pada بِهِ، بِهِمْ، بِهِنَّ mengikuti kasrah Ba’ (atau Ya’ sukun seperti عَلَيْهِ/فِيهِ), berbeda dengan pada ضَرَبَهُ dan إِيَّاهُ yang tetap berharakat dhommah karena huruf sebelumnya fathah/Alif.',
        applicationConditions: 'Kolom Isim Isyarah di sebelah kiri tabel dhamir hanya diisi pada 6 posisi orang ketiga (Gha’ib/Gha’ibah), sebab kata tunjuk menunjuk pihak yang ditunjuk ("itu/ini") sebagai ganti sebutan orang ketiga.',
        exceptions: 'Pada posisi orang ke-3 berdua (هُمَا) dan orang ke-2 berdua (أَنْتُمَا), lafadz dhamir antara laki-laki dan perempuan berbentuk sama persis (بِهِمَا، إِيَّاهُمَا، هُمَا، أَنْتُمَا) — berbeda dengan Isim Isyarah yang membedakan ذَانِ (l) vs تَانِ (p).',
        relationToOtherTopics: 'Melengkapi 3 kedudukan I’rab dhamir dalam Nahwu (Mutammimah hal. 21–24) agar pelajar tidak keliru memilih antara هُوَ, إِيَّاهُ, dan بِهِ.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'بِهِ (مَحَلُّ جَرٍّ) — إِيَّاهُ (مَحَلُّ نَصْبٍ) — هُوَ (مَحَلُّ رَفْعٍ) — ذَا (إِشَارَةٌ)',
        translation: 'Dengannya (Jar) – hanya dia (Nashab) – dia (Rafa’) – ini/itu (Isyarah).',
        focusPart: 'بِهِ (kasrah Ha’) vs إِيَّاهُ / هُوَ',
        analysis: 'Empat lafadz pada baris pertama tabel hal. 27 semuanya merujuk satu orang laki-laki tunggal, namun masing-masing menempati fungsi sintaksis yang berlainan.',
      },
      {
        arabic: 'بِي (مَعَ الْبَاءِ) vs ضَرَبَنِي (مَعَ الْفِعْلِ) vs إِيَّايَ vs أَنَا',
        translation: 'Denganku – memukulku – hanya aku (objek) – aku (subjek).',
        focusPart: 'Empat bentuk orang pertama tunggal (أَنَا)',
        analysis: 'Hanya dengan huruf jar tidak ada Nun Wiqayah (بِي); pada dhamir terpisah nashab memakai Ya’ fathah (إِيَّايَ); sedangkan subjek terpisah memakai أَنَا.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah memilih bentuk dhamir yang tepat berdasarkan posisi dalam kalimat:',
      steps: [
        'Jika berposisi subjek/mubtada’ terpisah -> pilih kolom Rafa’ (هُوَ، هِيَ، أَنْتَ، أَنَا).',
        'Jika berposisi objek yang harus didahulukan atau jatuh setelah إِلَّا -> pilih kolom Nashab Munfashil (إِيَّاهُ، إِيَّاكَ، إِيَّايَ).',
        'Jika didahului huruf jar (بِ، لِ، فِي، مِنْ، إِلَى) -> gunakan dhamir bersambung kolom Jar (بِهِ، بِي، بِكَ).',
        'Untuk menunjuk benda/orang berpasangan dengan Gha’ib -> gunakan ذَا/ذَانِ/أُولَاءِ (l) atau تَا/تَانِ/أُولَاءِ (p).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks sejajar empat kolom utama halaman 27 pada 5 baris perwakilan:',
      tables: [
        {
          title: 'Matriks Empat Kolom Dhamir & Isyarah (Hal. 27)',
          headers: ['Baris', 'Mahal Jar (بِـ)', 'Mahal Nashab', 'Mahal Rafa’', 'Isim Isyarah'],
          rows: [
            ['1 (هُوَ)', 'بِهِ', 'إِيَّاهُ', 'هُوَ', 'ذَا'],
            ['2 (هُمَا l)', 'بِهِمَا', 'إِيَّاهُمَا', 'هُمَا', 'ذَانِ'],
            ['3 (هُمْ)', 'بِهِمْ', 'إِيَّاهُمْ', 'هُمْ', 'أُولَاءِ'],
            ['4 (هِيَ)', 'بِهَا', 'إِيَّاهَا', 'هِيَ', 'تَا'],
            ['5 (هُمَا p)', 'بِهِمَا', 'إِيَّاهُمَا', 'هُمَا', 'تَانِ'],
            ['13 (أَنَا)', 'بِي', 'إِيَّايَ', 'أَنَا', '(—)'],
          ],
          takeaway: 'Satu baris merangkum empat kedudukan kata sekaligus sehingga memudahkan pengajaran perbandingan I’rab.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'بِهُ / بِنِي / إِيَّاهُمْ menjadi subjek mubtada’',
        whyItHappens: 'Tertukar antara bentuk dhommah Ha’ pada kata kerja dengan kasrah Ha’ setelah بِـ, atau salah meletakkan dhamir nashab di posisi rafa’.',
        correctForm: 'بِهِ / بِي / هُمْ (untuk subjek)',
        howToAvoid: 'Ingat patokan: setelah huruf jar kasrah atau Ya’ sukun, Ha’ kata ganti orang ke-3 wajib ikut kasrah (بِهِ، بِهِمْ، بِهِنَّ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tabel halaman 27 menyandingkan 14 dhamir pada Mahal Jar (بِهِ), Mahal Nashab Munfashil (إِيَّاهُ), Mahal Rafa’ Munfashil (هُوَ), serta 6 posisi Isim Isyarah dasar (ذَا/تَا).',
      keyTerms: ['بِهِ', 'إِيَّاهُ', 'هُوَ', 'ذَا / ذَانِ / أُولَاءِ', 'تَا / تَانِ'],
      mustRemember: [
        'Harakat Ha’ pada بِهِ، بِهِمْ، بِهِنَّ ikut kasrah menyesuaikan kasrah Ba’.',
        'Isim Isyarah pokok tanpa Ha’ tanbih dalam tabel adalah ذَا/تَا.',
      ],
      preQuizChecklist: ['Dapat menukar kalimat yang memakai هُوَ ke bentuk إِيَّاهُ dan بِهِ secara tepat.'],
    },
  },
};

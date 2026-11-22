import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_2B: Record<string, ChapterLearningModule> = {
  'amtsilah-mazid-3': {
    chapterId: 'amtsilah-mazid-3',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 15–16 (Tsulatsi Mazid 3 Huruf Bab 1: اِسْتَفْعَلَ)',
    subTopics: [
      { id: 'm3-istafala-ziyadah', title: 'Tiga Huruf Ziyadah اِسْتَفْعَلَ (ا + س + ت)', sectionKey: 'B' },
      { id: 'm3-istafala-enam-faedah', title: 'Enam Faedah Makna (Thalab, Wijdan, Tahawwul, dll.)', sectionKey: 'C' },
      { id: 'm3-istafala-masdar-ajwaf', title: 'Masdar Ajwaf اِسْتِجَابَةً / اِسْتِبَانَةً', sectionKey: 'D' },
      { id: 'm3-istafala-13-mauzun', title: 'Penerapan 13 Mauzun Lintas Bina’ (اِسْتَخْرَجَ–اِسْتَبْرَأَ)', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Bab Pertama Tsulatsi Mazid tiga huruf pada halaman 15–16 berwazan اِسْتَفْعَلَ يَسْتَفْعِلُ اسْتِفْعَالًا dengan tambahan Hamzah Washal, Sin, dan Ta’ di awal kata kerja tiga huruf asal.',
      importance:
        'Ini adalah wazan berawalan tiga huruf tambahan yang paling produktif dalam Al-Qur’an dan literatur klasik (misal اِسْتَغْفَرَ, اِسْتَخْرَجَ, اِسْتَقَرَّ, اِسْتَجَابَ) sekaligus menguji ketelitian i’lal pada masdar Ajwaf.',
      disciplineRelation:
        'Pengenalan makna dasar Thalab (memohon) dan Wijdan (menganggap bersifat) membantu penerjemahan tepat saat membaca teks gundul dalam kajian Nahwu.',
      prerequisites: ['Menguasai kelompok Tsulatsi Mazid 1–2 huruf dan kaidah I’lal Naql pada Ajwaf.'],
    },
    konsepDasar: {
      summary: 'Akar tiga huruf (ف ع ل) ditambah tiga huruf di muka (ا س ت) membentuk pola enam huruf (Sudasi) yang lazim menyatakan permintaan atau penilaian.',
      terms: [
        {
          termArabic: 'اِسْتَفْعَلَ يَسْتَفْعِلُ اسْتِفْعَالًا',
          termIndo: 'Wazan Istif’al',
          definition: 'Pola Tsulatsi Mazid dengan tambahan Hamzah Washal kasrah, Sin sukun, dan Ta’ fathah sebelum Fa’ fi’il.',
        },
        {
          termArabic: 'اِسْتِفْعَالَةً (لِلْأَجْوَافِ)',
          termIndo: 'Ta’ Kompensasi Masdar Ajwaf',
          definition: 'Penambahan Ta’ marbuthah di akhir masdar Ajwaf seperti اِسْتِجَابَةً dan اِسْتِبَانَةً sebagai pengganti Alif yang terbuang karena bertemunya dua sukun.',
          distinction: 'Sama prinsipnya dengan Masdar أَفْعَلَ Ajwaf (إِقَامَةً dari أَقَامَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm3-istafala-rule-1',
        title: 'Struktur Tashrif & Enam Faedah Makna Resmi Kitab',
        statement: 'اِسْتَفْعَلَ يَسْتَفْعِلُ اسْتِفْعَالًا وَمُسْتَفْعَلًا فَهُوَ مُسْتَفْعِلٌ وَذَاكَ مُسْتَفْعَلٌ، اِسْتَفْعِلْ لَا تَسْتَفْعِلْ مُسْتَفْعَلٌ مُسْتَفْعَلٌ.',
        simpleExplanation: 'Kitab Amtsilah memerinci 6 fungsi utama wazan اِسْتَفْعَلَ: (1) Thalab/meminta (اِسْتَغْفَرَ), (2) Wijdan/mendapati-menganggap (اِسْتَحْسَنَ), (3) Tahawwul/berubah menjadi (اِسْتَحْجَرَ الطِّينُ), (4) Takalluf (اِسْتَجْرَأَ), (5) Bermakna Mujarrad (اِسْتَقَرَّ), dan (6) Muthawa’ah أَفْعَلَ (أَرَاحَهُ فَاسْتَرَاحَ).',
        formingElements: ['Awalan Madhi: اِسْتَـ', 'Mudhari’: يَسْتَفْعِلُ (fathah mudhara’ah, kasrah ‘ain)', 'Masdar: اِسْتِفْعَالًا', 'Isim Fa’il: مُسْتَفْعِلٌ / Isim Maf’ul: مُسْتَفْعَلٌ'],
        processOrReason: 'Karena kata kerja ini diawali Hamzah Washal dan berjumlah 6 huruf pada madhi-nya, huruf mudhara’ah berharakat fathah (يَسْتَخْرِجُ), sedangkan ‘Ain pada Masdar dikasrah mengikuti Hamzah washal dan disisipi Alif sebelum Lam.',
        applicationConditions: 'Pada Naqish seperti اِسْتَرْشَى dan اِسْتَوْفَى, masdarnya membalik huruf akhir setelah Alif menjadi Hamzah: اِسْتِرْشَاءً dan اِسْتِيفَاءً.',
        exceptions: 'Pada bina’ Ajwaf seperti اِسْتَجَابَ (asalnya اِسْتَجْوَبَ), Alif masdar dibuang lalu diganti Ta’ marbuthah di akhir: اِسْتِجَابَةً.',
        relationToOtherTopics: 'Bandingkan Hamzah Qatha’ pada أَفْعَلَ (يُفْعِلُ, dhommah mudhara’ah) dengan Hamzah Washal pada اِسْتَفْعَلَ (يَسْتَفْعِلُ, fathah mudhara’ah).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِسْتَخْرَجَ يَسْتَخْرِجُ اسْتِخْرَاجًا وَمُسْتَخْرَجًا فَهُوَ مُسْتَخْرِجٌ وَذَاكَ مُسْتَخْرَجٌ، اِسْتَخْرِجْ لَا تَسْتَخْرِجْ',
        translation: 'Memohon keluar / mengeluarkan – sedang mengeluarkan – pengeluaran – yang mengeluarkan – yang dikeluarkan.',
        focusPart: 'اِسْتَخْرَجَ -> يَسْتَخْرِجُ -> اِسْتِخْرَاجًا',
        analysis: 'Contoh Shahih utama kitab; perhatikan kasrah ‘Ain (Ra’) pada mudhari’, isim fa’il, dan amr, serta fathahnya pada isim maf’ul, masdar mim, dan zaman/makan (مُسْتَخْرَجٌ).',
      },
      {
        arabic: 'اِسْتَجَابَ يَسْتَجِيبُ اسْتِجَابَةً وَمُسْتَجَابًا فَهُوَ مُسْتَجِيبٌ وَذَاكَ مُسْتَجَابٌ، اِسْتَجِبْ لَا تَسْتَجِبْ',
        translation: 'Mengabulkan / menyambut seruan – sedang mengabulkan – pengabulan.',
        focusPart: 'اِسْتِجَابَةً / اِسْتَجِبْ',
        analysis: 'Pada Ajwaf اِسْتَجَابَ, bentuk amr membuang Ya’ karena dua sukun (اِسْتَجِبْ bukan اِسْتَجِيبْ), dan masdarnya memakai Ta’ kompensasi menjadi اِسْتِجَابَةً.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk dan menganalisis wazan اِسْتَفْعَلَ:',
      steps: [
        'Kenali tiga huruf asal di belakang awalan اِسْتَـ (misal خ ر ج dari اِسْتَخْرَجَ).',
        'Bedakan faedah maknanya dari konteks kalimat (apakah memohon, menilai sifat, atau muthawa’ah).',
        'Kasrahkan ‘Ain pada Mudhari’, Isim Fa’il, dan Amr; fathahkan pada Isim Maf’ul & Zaman/Makan.',
        'Jika bina’nya Ajwaf, bentuk masdar dengan akhiran ـَةً (اِسْتِجَابَةً) dan buang huruf mad saat amr (اِسْتَجِبْ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan variasi 13 mauzun kitab pada beberapa bina’ utama:',
      tables: [
        {
          title: 'Variasi Bentuk pada Mauzun Kitab اِسْتَفْعَلَ (Hal. 15–16)',
          headers: ['Bina’', 'Madhi – Mudhari’', 'Masdar', 'Isim Fa’il / Amr'],
          rows: [
            ['Shahih', 'اِسْتَخْرَجَ يَسْتَخْرِجُ', 'اِسْتِخْرَاجًا', 'مُسْتَخْرِجٌ / اِسْتَخْرِجْ'],
            ['Mudha’af', 'اِسْتَمَدَّ يَسْتَمِدُّ', 'اِسْتِمْدَادًا', 'مُسْتَمِدٌّ / اِسْتَمِدَّ'],
            ['Mitsal Wawi', 'اِسْتَوْثَقَ يَسْتَوْثِقُ', 'اِسْتِيثَاقًا', 'مُسْتَوْثِقٌ / اِسْتَوْثِقْ'],
            ['Ajwaf', 'اِسْتَجَابَ يَسْتَجِيبُ', 'اِسْتِجَابَةً', 'مُسْتَجِيبٌ / اِسْتَجِبْ'],
            ['Naqish', 'اِسْتَرْشَى يَسْتَرْشِي', 'اِسْتِرْشَاءً', 'مُسْتَرْشٍ / اِسْتَرْشِ'],
            ['Mahmuz Fa’', 'اِسْتَأْمَنَ يَسْتَأْمِنُ', 'اِسْتِئْمَانًا', 'مُسْتَأْمِنٌ / اِسْتَأْمِنْ'],
          ],
          takeaway: 'Perhatikan perubahan Wawu sukun setelah kasrah menjadi Ya’ mad pada masdar Mitsal (اِسْتِيثَاقًا).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِسْتِجْوَابًا / اِسْتَجِيبْ',
        whyItHappens: 'Tidak menerapkan I’lal Ajwaf pada masdar dan Amr saat bertemu dua sukun.',
        correctForm: 'اِسْتِجَابَةً / اِسْتَجِبْ',
        howToAvoid: 'Bila kata dasar Ajwaf masuk pola اِسْتَفْعَلَ, masdarnya berakhiran ـَةً dan amr tunggalnya memendekkan huruf mad.',
      },
    ],
    ringkasan: {
      coreRule: 'Wazan اِسْتَفْعَلَ يَسْتَفْعِلُ menambah ا، س، ت di depan akar 3 huruf dengan 6 faedah utama dan aturan khusus masdar Ajwaf berakhiran ـَةً.',
      keyTerms: ['اِسْتَفْعَلَ', 'Thalab', 'Wijdan', 'Tahawwul', 'اِسْتِجَابَةً', 'اِسْتِيثَاقًا'],
      mustRemember: [
        'Tiga huruf ziyadah berada sekaligus di awal kata: ا، س، ت.',
        'Pada Mitsal Wawi (اِسْتَوْثَقَ), Wawu berubah menjadi Ya’ mad pada masdar (اِسْتِيثَاقًا).',
      ],
      preQuizChecklist: ['Hafal 6 faedah kitab untuk اِسْتَفْعَلَ dan perbedaan masdar Ajwaf vs Naqish.'],
    },
  },

  'amtsilah-mazid-3-ifauaa': {
    chapterId: 'amtsilah-mazid-3-ifauaa',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 16 (Tsulatsi Mazid 3 Huruf Bab 2: اِفْعَوْعَلَ)',
    subTopics: [
      { id: 'm3-ifauaa-ziyadah', title: 'Tiga Huruf Tambahan (Hamzah, Penggandaan ‘Ain, & Wawu)', sectionKey: 'B' },
      { id: 'm3-ifauaa-faedah', title: 'Faedah Mubalaghah & Makna Mujarrad (اِحْدَوْدَبَ / اِحْلَوْلَى)', sectionKey: 'C' },
      { id: 'm3-ifauaa-mauzun', title: 'Tashrif Mauzun Naqish Wawi اِحْلَوْلَى يَحْلَوْلِي', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kedua Tsulatsi Mazid tiga huruf pada halaman 16 kitab berwazan اِفْعَوْعَلَ يَفْعَوْعِلُ افْعِيعَالًا. Di dalam kitab Amtsilah, mauzun utama yang ditashrif secara lengkap adalah kata kerja Naqish Wawi اِحْلَوْلَى.',
      importance:
        'Mengenalkan pola penambahan yang tersebar di awal dan di antara pengulangan ‘Ain fi’il serta peluluhan huruf akhir Naqish pada masdarnya (اِحْلِيلَاءً).',
      disciplineRelation:
        'Melatih kepekaan membedakan tiga pola Mazid tiga huruf yang jarang namun tetap dijumpai dalam sastra Arab dan hadits (اِفْعَوْعَلَ، اِفْعَالَّ، اِفْعَوَّلَ).',
      prerequisites: ['Mengenal tiga huruf akar Tsulatsi dan perubahan Naqish Wawi menjadi Manqush pada Isim Fa’il.'],
    },
    konsepDasar: {
      summary: 'Akar tiga huruf (ح ل و pada اِحْلَوْلَى) ditambah Hamzah Washal di awal, pengulangan huruf ‘Ain (ل), dan sisipan Wawu di antara dua ‘Ain.',
      terms: [
        {
          termArabic: 'اِفْعَوْعَلَ يَفْعَوْعِلُ افْعِيعَالًا',
          termIndo: 'Wazan If’au’ala',
          definition: 'Pola fi’il mazid enam huruf yang umumnya digunakan untuk menyangatkan sifat atau keadaan lazim.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm3-ifauaa-rule-1',
        title: 'Unsur Ziyadah & Perubahan Bunyi Masdar اِفْعِيعَالًا',
        statement: 'اِحْلَوْلَى يَحْلَوْلِي احْلِيلَاءً وَمُحْلَوْلًى فَهُوَ مُحْلَوْلٍ وَذَاكَ مُحْلَوْلًى، اِحْلَوْلِ لَا تَحْلَوْلِ.',
        simpleExplanation: 'Dua faedah dicatat dalam kitab: (1) Mubalaghah / menyangatkan makna seperti اِحْدَوْدَبَ زَيْدٌ (sangat bungkuk punggungnya), dan (2) Makna Mujarrad seperti اِحْلَوْلَى التَّمْرُ (kurma itu manis).',
        formingElements: ['Tambahan 1: Hamzah Washal di awal', 'Tambahan 2: Menggandakan ‘Ain fi’il', 'Tambahan 3: Menyisipkan Wawu mati di antara dua ‘Ain', 'Masdar: Wawu mati setelah kasrah berganti Ya’ mad (اِفْعِيعَالًا)'],
        processOrReason: 'Pada bentuk madhi اِفْعَوْعَلَ terdapat Wawu sukun setelah fathah (اِحْلَوْلَى), namun pada masdar huruf sebelum Wawu dikasrahkan sehingga Wawu wajib ditukar menjadi Ya’ mad: اِحْلِيلَاءً.',
        applicationConditions: 'Karena اِحْلَوْلَى berasal dari akar ح-ل-و (Naqish Wawi), huruf akhir pada Isim Fa’il menjadi Manqush (مُحْلَوْلٍ) dan dibuang saat Fi’il Amr (اِحْلَوْلِ).',
        exceptions: 'Jika akar katanya Shahih seperti اِعْشَوْشَبَ (tumbuh subur berumput lebat), huruf akhirnya tidak luruh pada Amr (اِعْشَوْشِبْ).',
        relationToOtherTopics: 'Memperlihatkan kaidah qalb fonologi yang sama dengan مِيعَادٌ (Bab 2) dan اِسْتِيثَاقًا: Wawu sukun setelah kasrah selalu menjadi Ya’.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِحْلَوْلَى التَّمْرُ — اِحْلَوْلَى يَحْلَوْلِي احْلِيلَاءً فَهُوَ مُحْلَوْلٍ، اِحْلَوْلِ لَا تَحْلَوْلِ',
        translation: 'Kurma itu terasa manis — sedang manis — rasa manis — yang terasa manis.',
        focusPart: 'اِحْلَوْلَى -> احْلِيلَاءً -> مُحْلَوْلٍ',
        analysis: 'Dari akar ح-ل-و: huruf Lam digandakan dengan sisipan Wawu (لَوْلَ), dan pada masdar Wawu setelah kasrah berubah menjadi Ya’ (احْلِيلَاءً) sedangkan Wawu akhir setelah Alif berubah menjadi Hamzah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai bentuk اِفْعَوْعَلَ:',
      steps: [
        'Tandai huruf kembar di posisi tengah (‘Ain fi’il) yang dipisahkan oleh huruf Wawu.',
        'Keluarkan Hamzah Washal, ‘Ain tambahan, dan Wawu sisipan untuk menemukan akar 3 hurufnya.',
        'Ubah Wawu sukun menjadi Ya’ saat menurunkan Masdar berwazan اِفْعِيعَالًا.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras dua kata dalam contoh resmi Bab 2 Mazid 3 Huruf:',
      tables: [
        {
          title: 'Contoh Penjelas Kitab vs Mauzun Tashrif (Hal. 16)',
          headers: ['Kata', 'Akar Huruf', 'Faedah di Kitab', 'Bentuk Masdar'],
          rows: [
            ['اِحْدَوْدَبَ', 'ح د ب (Shahih)', 'Mubalaghah (sangat bungkuk)', 'اِحْدِيدَابًا'],
            ['اِحْلَوْلَى', 'ح ل و (Naqish)', 'Makna Mujarrad (manis)', 'اِحْلِيلَاءً'],
          ],
          takeaway: 'Keduanya menukar Wawu menjadi Ya’ mad dalam masdar.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِحْلِوْلَاءً atau مُحْلَوْلِيٌ (dalam keadaan rafa’ nakirah)',
        whyItHappens: 'Mempertahankan Wawu setelah kasrah di masdar dan mempertahankan Ya’ pada Isim Manqush.',
        correctForm: 'اِحْلِيلَاءً / مُحْلَوْلٍ',
        howToAvoid: 'Ingat kaidah: Wawu sukun setelah kasrah selalu diubah menjadi Ya’ (اِفْعِيعَالًا).',
      },
    ],
    ringkasan: {
      coreRule: 'Wazan اِفْعَوْعَلَ menambah Hamzah Washal, penggandaan ‘Ain, dan Wawu sisipan untuk makna Mubalaghah atau Mujarrad; masdarnya berpola اِفْعِيعَالًا.',
      keyTerms: ['اِفْعَوْعَلَ', 'اِفْعِيعَالًا', 'اِحْدَوْدَبَ', 'اِحْلَوْلَى'],
      mustRemember: [
        'Wazan ini selalu bermakna lazim.',
        'Mauzun resmi yang ditashrif penuh di halaman 16 kitab adalah اِحْلَوْلَى.',
      ],
      preQuizChecklist: ['Dapat menyebutkan 3 huruf tambahannya dan menganalisis perubahan masdar اِحْلِيلَاءً.'],
    },
  },

  'amtsilah-mazid-3-ifaalla': {
    chapterId: 'amtsilah-mazid-3-ifaalla',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 17 (Tsulatsi Mazid 3 Huruf Bab 3: اِفْعَالَّ)',
    subTopics: [
      { id: 'm3-ifaalla-ziyadah', title: 'Tiga Huruf Tambahan (Hamzah, Alif setelah ‘Ain, & Tasydid Lam)', sectionKey: 'B' },
      { id: 'm3-ifaalla-makna', title: 'Tingkat Intensitas Warna Lebih Kuat dari اِفْعَلَّ', sectionKey: 'C' },
      { id: 'm3-ifaalla-mauzun', title: 'Tiga Mauzun Kitab (اِحْمَارَّ، اِصْفَارَّ، اِبْيَاضَّ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Ketiga Tsulatsi Mazid tiga huruf pada halaman 17 adalah اِفْعَالَّ يَفْعَالُّ افْعِيلَالًا. Pola ini merupakan pengembangan tingkat lanjut dari wazan warna اِفْعَلَّ dengan menyisipkan Alif panjang sebelum tasydid akhir.',
      importance:
        'Sering muncul dalam hadits maupun tafsir klasik untuk menggambarkan kepekatan warna atau perubahan fisik secara sangat intens (seperti اِحْمَارَّ dan اِبْيَاضَّ).',
      disciplineRelation:
        'Berhubungan langsung dengan aturan tajwid Mad Lazim Kalimi Mutsaqqal (Alif mad disusul huruf bertasydid dalam satu kata).',
      prerequisites: ['Menguasai Bab 5 Tsulatsi Mazid 2 Huruf (اِفْعَلَّ يَفْعَلُّ / اِحْمَرَّ).'],
    },
    konsepDasar: {
      summary: 'Menambah Hamzah Washal di awal, Alif mad setelah ‘Ain fi’il, dan menggandakan Lam fi’il untuk menunjukkan intensitas maksimal pada sifat warna atau cacat.',
      terms: [
        {
          termArabic: 'اِفْعَالَّ يَفْعَالُّ افْعِيلَالًا',
          termIndo: 'Wazan If’alla (Mad + Tasydid)',
          definition: 'Wazan mazid enam huruf yang memanjangkan ‘Ain dengan Alif sebelum Lam bertasydid.',
          distinction: 'اِحْمَرَّ (memerah biasa/masuk sifat) sedangkan اِحْمَارَّ (memerah sangat menyala/pekat).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm3-ifaalla-rule-1',
        title: 'Struktur اِفْعَالَّ dan Perubahan Alif menjadi Ya’ di Masdar',
        statement: 'اِحْمَارَّ يَحْمَارُّ احْمِيرَارًا وَمُحْمَارًّا فَهُوَ مُحْمَارٌّ وَذَاكَ مُحْمَارٌّ، اِحْمَارَّ لَا تَحْمَارَّ.',
        simpleExplanation: 'Adanya Alif mad panjang sebelum huruf bertasydid membuat kata ini melambangkan warna/keadaan yang sangat kuat (مُبَالَغَةٌ فِي الدُّخُولِ فِي الصِّفَةِ). Saat masuk masdar, huruf sebelumnya dikasrahkan sehingga Alif berubah menjadi Ya’ mad (اِحْمِيرَارًا) dan tasydid terurai dipisah Alif masdar.',
        formingElements: ['Tambahan 1: Hamzah Washal awal', 'Tambahan 2: Alif mad setelah ‘Ain', 'Tambahan 3: Tasydid pada Lam fi’il', 'Masdar: اِحْمِيرَارًا / اِصْفِيرَارًا / اِبْيِيضَاضًا'],
        processOrReason: 'Di Isim Fa’il dan Isim Maf’ul keduanya berujung sama (مُحْمَارٌّ) karena huruf akhir sudah diidghamkan (asalnya مُحْمَارِرٌ untuk fa’il dan مُحْمَارَرٌ untuk maf’ul, lalu disukunkan huruf pertamanya untuk idgham).',
        applicationConditions: 'Khusus kata kerja lazim bertema warna/ciri lahiriah (اِحْمَارَّ, اِصْفَارَّ, اِبْيَاضَّ).',
        exceptions: 'Pada bentuk Isim Ajwaf Ya’i اِبْيَاضَّ, masdarnya mengandung dua Ya’ berurutan (Ya’ pengganti Alif ziyadah + Ya’ asal akar kata ب-ي-ض dibaca اِبْيِيضَاضًا).',
        relationToOtherTopics: 'Bandingkan langsung dengan اِحْمَرَّ (hal. 14) baik dari segi huruf ziyadah, panjang bacaan, maupun bentuk masdar (اِحْمِرَارًا vs اِحْمِيرَارًا).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِصْفَارَّ الْمَوْزُ — اِصْفَارَّ يَصْفَارُّ اصْفِيرَارًا فَهُوَ مُصْفَارٌّ',
        translation: 'Pisang itu menjadi sangat kuning menyala (matang pekat).',
        focusPart: 'اِصْفَارَّ -> اصْفِيرَارًا',
        analysis: 'Contoh asli kitab untuk faedah Mubalaghah warna; Alif panjang sesudah Fa’ berharakat fathah berubah menjadi Ya’ mad pada masdar karena Shad dikasrahkan (اِصْفِيرَارًا).',
      },
      {
        arabic: 'اِبْيَاضَّ يَبْيَاضُّ ابْيِيضَاضًا فَهُوَ مُبْيَاضٌّ',
        translation: 'Menjadi sangat putih cemerlang.',
        focusPart: 'اِبْيِيضَاضًا',
        analysis: 'Pada mauzun ketiga halaman 17 ini tampak dua huruf Ya’ berturut-turut pada masdarnya: Ya’ pertama milik akar ب-ي-ض dan Ya’ kedua adalah huruf pengganti Alif ziyadah setelah kasrah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara membedakan dan menasrif pola اِفْعَالَّ:',
      steps: [
        'Pastikan terdapat Alif mad (6 harakat dalam bacaan bersambung tasydid) setelah ‘Ain fi’il.',
        'Uraikan Lam yang bertasydid dan ubah Alif menjadi Ya’ mad saat membuat Masdar (اِحْمِيرَارًا).',
        'Pertahankan tasydid pada Amr dan Nahyi dengan menampakkan Fathah (atau kasrah saat terurai).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan dua pola warna di kitab Amtsilah:',
      tables: [
        {
          title: 'Kontras Pola Warna اِفْعَلَّ vs اِفْعَالَّ',
          headers: ['Aspek', 'Tsulatsi Mazid 2 Huruf (اِفْعَلَّ)', 'Tsulatsi Mazid 3 Huruf (اِفْعَالَّ)'],
          rows: [
            ['Contoh Kitab', 'اِحْمَرَّ، اِصْفَرَّ، اِبْيَضَّ', 'اِحْمَارَّ، اِصْفَارَّ، اِبْيَاضَّ'],
            ['Huruf Tambahan', 'Hamzah + Tasydid Lam (2 huruf)', 'Hamzah + Alif Mad + Tasydid Lam (3 huruf)'],
            ['Masdar', 'اِحْمِرَارًا (pendek)', 'اِحْمِيرَارًا (ber-Ya’ mad)'],
            ['Tingkat Makna', 'Masuk ke sifat warna / kuat', 'Mubalaghah intensitas warna tertinggi'],
          ],
          takeaway: 'Tambahan Alif mad memperkuat kadar sifat sekaligus memanjangkan vokal pada masdar menjadi Ya’.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِحْمَارَارًا atau menyamakan اِحْمَرَّ dengan اِحْمَارَّ',
        whyItHappens: 'Membiarkan Alif tetap Alif di masdar setelah kasrah atau tidak membaca panjang sebelum tasydid.',
        correctForm: 'اِحْمِيرَارًا / اِحْمَارَّ (Alif mad + Ra’ bertasydid)',
        howToAvoid: 'Setiap Alif tambahan di tengah wazan ini selalu berubah menjadi Ya’ mad saat memasuki masdar yang awal ‘Ain-nya dikasrahkan.',
      },
    ],
    ringkasan: {
      coreRule: 'Wazan اِفْعَالَّ يَفْعَالُّ menambah Hamzah Washal, Alif setelah ‘Ain, dan tasydid Lam untuk menyatakan intensitas warna yang paling kuat.',
      keyTerms: ['اِفْعَالَّ', 'اِفْعِيرَارًا', 'اِحْمَارَّ', 'اِصْفَارَّ', 'اِبْيَاضَّ'],
      mustRemember: [
        'Tiga mauzun di halaman 17: اِحْمَارَّ، اِصْفَارَّ، اِبْيَاضَّ.',
        'Masdar selalu memakai Ya’ mad sebelum penguraian dua Lam: اِحْمِيرَارًا.',
      ],
      preQuizChecklist: ['Mampu membedakan bentuk masdar اِحْمِرَارًا vs اِحْمِيرَارًا serta Isim Fa’il مُحْمَرٌّ vs مُحْمَارٌّ.'],
    },
  },

  'amtsilah-mazid-3-ifawwala': {
    chapterId: 'amtsilah-mazid-3-ifawwala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 17 (Tsulatsi Mazid 3 Huruf Bab 4: اِفْعَوَّلَ)',
    subTopics: [
      { id: 'm3-ifawwala-ziyadah', title: 'Tiga Huruf Tambahan (Hamzah & Dua Wawu Bertasydid)', sectionKey: 'B' },
      { id: 'm3-ifawwala-makna', title: 'Faedah Mubalaghah Lazim & Mauzun اِعْلَوَّطَ', sectionKey: 'C' },
      { id: 'm3-ifawwala-kontras', title: 'Perbedaan اِفْعَوَّلَ dengan اِفْعَوْعَلَ', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Bab Keempat sekaligus penutup kelompok Tsulatsi Mazid tiga huruf pada halaman 17 adalah wazan اِفْعَوَّلَ يَفْعَوِّلُ افْعِوَّالًا dengan contoh baku kitab اِعْلَوَّطَ (dan contoh kalimat اِخْرَوَّطَ).',
      importance:
        'Menuntaskan 12 wazan seluruh Tsulatsi Mazid (3 bab satu huruf + 5 bab dua huruf + 4 bab tiga huruf) sebelum kitab beralih ke Ruba’i Mazid.',
      disciplineRelation:
        'Membantu membedakan antara penambahan Wawu ganda di belakang ‘Ain (اِفْعَوَّلَ) dengan penambahan Wawu di antara dua ‘Ain yang digandakan (اِفْعَوْعَلَ).',
      prerequisites: ['Mengenal seluruh tiga wazan Tsulatsi Mazid 3 huruf sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Akar tiga huruf (ع ل ط) diberi tambahan Hamzah Washal di awal dan dua huruf Wawu berurutan (diidghamkan menjadi وّ) antara ‘Ain dan Lam fi’il.',
      terms: [
        {
          termArabic: 'اِفْعَوَّلَ يَفْعَوِّلُ افْعِوَّالًا',
          termIndo: 'Wazan If’awwala',
          definition: 'Pola fi’il mazid enam huruf dengan sisipan dua Wawu bertasydid sesudah ‘Ain fi’il; berbeda dengan huruf asal Wawu pada kata kerja berakar Wawu.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm3-ifawwala-rule-1',
        title: 'Struktur Tashrif & Faedah Mubalaghah Lazim اِعْلَوَّطَ',
        statement: 'اِعْلَوَّطَ يَعْلَوِّطُ اعْلِوَّاطًا وَمُعْلَوَّطًا فَهُوَ مُعْلَوِّطٌ وَذَاكَ مُعْلَوَّطٌ، اِعْلَوِّطْ لَا تَعْلَوِّطْ.',
        simpleExplanation: 'Faedah tunggal yang dicatat kitab adalah لِمُبَالَغَةِ اللَّازِمِ (menyangatkan makna kata kerja), seperti اِخْرَوَّطَ شُعَاعُ الشَّمْسِ (sinar matahari itu memanjang cepat). Sedangkan اِعْلَوَّطَ berarti memegang leher unta dan menaikinya.',
        formingElements: ['Tambahan 1: Hamzah Washal di awal', 'Tambahan 2–3: Dua huruf Wawu yang diidghamkan (وّ) sesudah ‘Ain', 'Mudhari’ & Isim Fa’il: kasrah di bawah tasydid Wawu (يَعْلَوِّطُ / مُعْلَوِّطٌ)'],
        processOrReason: 'Karena kedua huruf tambahannya adalah Wawu yang sudah bertasydid dan hidup pada masdarnya (tidak sukun seperti pada اِفْعَوْعَلَ), maka pada masdarnya huruf Wawu bertasydid itu TIDAK diubah menjadi Ya’, melainkan tetap dibaca اِعْلِوَّاطًا.',
        applicationConditions: 'Perhatikan harakat tasydid Wawu: fathah pada Madhi dan Isim Maf’ul (اِعْلَوَّطَ / مُعْلَوَّطٌ), kasrah pada Mudhari’, Isim Fa’il, Masdar, dan Amr (يَعْلَوِّطُ / اعْلِوَّاطًا).',
        exceptions: 'Wazan ini sangat terbatas kosakatanya dalam bahasa Arab (terutama اِعْلَوَّطَ dan اِخْرَوَّطَ).',
        relationToOtherTopics: 'Kontras kunci di soal latihan: mengapa masdar اِفْعَوْعَلَ mengubah Wawu menjadi Ya’ (اِحْلِيلَاءً) sedangkan اِفْعَوَّلَ mengekalkan Wawu bertasydid (اِعْلِوَّاطًا).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِعْلَوَّطَ يَعْلَوِّطُ اعْلِوَّاطًا فَهُوَ مُعْلَوِّطٌ وَذَاكَ مُعْلَوَّطٌ، اِعْلَوِّطْ لَا تَعْلَوِّطْ',
        translation: 'Memeluk leher unta dan menaikinya – sedang menaiki – hal menaiki – pelaku – objek.',
        focusPart: 'اِعْلَوَّطَ -> اعْلِوَّاطًا',
        analysis: 'Akar hurufnya adalah ع-ل-ط. Dua Wawu bertasydid di antara Lam dan Tha’ bertahan utuh pada seluruh tashrif termasuk masdar اِعْلِوَّاطًا karena bukan Wawu sukun.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi wazan اِفْعَوَّلَ:',
      steps: [
        'Cek apakah setelah huruf ke-2 akar kata terdapat huruf Wawu bertasydid (وّ).',
        'Bedakan dari اِفْعَوْعَلَ yang mengulang ‘Ain dan menyisipkan satu Wawu sukun.',
        'Pertahankan Wawu bertasydid dalam seluruh 10 sighah tashrifnya (termasuk masdar اِعْلِوَّاطًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan dua wazan Mazid tiga huruf yang sama-sama memuat sisipan Wawu:',
      tables: [
        {
          title: 'Kontras اِفْعَوْعَلَ vs اِفْعَوَّلَ',
          headers: ['Aspek', 'Bab 2 (اِفْعَوْعَلَ)', 'Bab 4 (اِفْعَوَّلَ)'],
          rows: [
            ['Mauzun Kitab', 'اِحْلَوْلَى (dan اِحْدَوْدَبَ)', 'اِعْلَوَّطَ (dan اِخْرَوَّطَ)'],
            ['Huruf Sisipan', 'Pengulangan ‘Ain + 1 Wawu sukun', '2 Wawu bertasydid (وّ) tanpa ulang ‘Ain'],
            ['Masdar', 'اِحْلِيلَاءً (Wawu jadi Ya’)', 'اِعْلِوَّاطًا (Wawu tetap utuh)'],
          ],
          takeaway: 'Perbedaan status sukun vs hidup-bertasydid menentukan apakah Wawu berubah jadi Ya’ di masdar.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِعْلِيَّاطًا atau mengira وّ adalah bagian akar kata',
        whyItHappens: 'Menyamakan masdar اِفْعَوَّلَ dengan اِحْلِيلَاءً atau tidak sadar bahwa dua Wawu pada اِعْلَوَّطَ adalah huruf tambahan.',
        correctForm: 'اِعْلِوَّاطًا (akar ع ل ط + ا + وّ)',
        howToAvoid: 'Wawu bertasydid yang hidup tidak boleh berubah menjadi Ya’ mad seperti Wawu sukun.',
      },
    ],
    ringkasan: {
      coreRule: 'Wazan اِفْعَوَّلَ يَفْعَوِّلُ menambah Hamzah Washal dan dua Wawu bertasydid untuk menyangatkan sifat lazim, dengan masdar mempertahankan tasydid Wawu (اِعْلِوَّاطًا).',
      keyTerms: ['اِفْعَوَّلَ', 'اِعْلَوَّطَ', 'اِخْرَوَّطَ', 'اِعْلِوَّاطًا'],
      mustRemember: [
        'Tiga huruf tambahan: Hamzah awal dan Wawu ganda (وّ) setelah ‘Ain.',
        'Masdar tetap memakai Wawu bertasydid: اِعْلِوَّاطًا.',
      ],
      preQuizChecklist: ['Mampu membedakan struktur & masdar اِفْعَوْعَلَ vs اِفْعَوَّلَ.'],
    },
  },

  'amtsilah-mulhaq-tadahraja': {
    chapterId: 'amtsilah-mulhaq-tadahraja',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 17 (Ruba’i Mazid 1 Huruf: تَفَعْلَلَ)',
    subTopics: [
      { id: 'mr1-tadahraja-ziyadah', title: 'Penambahan Ta’ Awal pada Ruba’i (تَفَعْلَلَ)', sectionKey: 'B' },
      { id: 'mr1-tadahraja-faedah', title: 'Faedah Muthawa’ah & Makna Mujarrad (تَدَحْرَجَ / تَلَأْلَأَ)', sectionKey: 'C' },
      { id: 'mr1-tadahraja-mauzun', title: 'Tashrif Lengkap Mauzun تَدَحْرَجَ & تَلَأْلَأَ', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Memasuki kategori Ruba’i Mazid (kata kerja berakar 4 huruf asli dengan imbuhan), bab pertama hanya menambah 1 huruf Ta’ di awal wazan دَحْرَجَ sehingga menjadi تَدَحْرَجَ (halaman 17 bagian bawah).',
      importance:
        'Menjadi pola induk bagi seluruh tujuh bab Mulhaq bi Tadahraja di halaman 18 sekaligus menandai perbedaan masdar antara Ruba’i Mujarrad (دَحْرَجَةً) dan Ruba’i Mazid (تَدَحْرُجًا).',
      disciplineRelation:
        'Dalam Nahwu, muthawa’ah mengubah fi’il muta’addi (دَحْرَجْتُ الْحَجَرَ = aku menggelindingkan batu) menjadi fi’il lazim (فَتَدَحْرَجَ = lalu batu itu pun menggelinding).',
      prerequisites: ['Menguasai Ruba’i Mujarrad (فَعْلَلَ يُفَعْلِلُ / دَحْرَجَ).'],
    },
    konsepDasar: {
      summary: 'Empat huruf asal (ف ع ل ل) diberi imbuhan satu huruf Ta’ di awal sehingga membentuk fi’il lima huruf (Khumasi) berharakat fathah hampir di seluruh fi’ilnya.',
      terms: [
        {
          termArabic: 'تَفَعْلَلَ يَتَفَعْلَلُ تَفَعْلُلًا',
          termIndo: 'Ruba’i Mazid Satu Huruf',
          definition: 'Wazan refleksif dari Ruba’i Mujarrad dengan menambah Ta’ fathah di awal.',
          distinction: 'Bedakan dengan تَفَعَّلَ (dari akar 3 huruf dengan tasydid ‘Ain) — pada تَفَعْلَلَ keempat huruf setelah Ta’ semuanya huruf asli.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'mr1-tadahraja-rule-1',
        title: 'Perubahan Harakat Fathah Mudhari’ & Dhommah Masdar تَدَحْرُجًا',
        statement: 'تَدَحْرَجَ يَتَدَحْرَجُ تَدَحْرُجًا وَمُتَدَحْرَجًا فَهُوَ مُتَدَحْرِجٌ وَذَاكَ مُتَدَحْرَجٌ، تَدَحْرَجْ لَا تَتَدَحْرَجْ.',
        simpleExplanation: 'Jika pada دَحْرَجَ mudhari’nya berharakat dhommah awal dan kasrah sebelum akhir (يُدَحْرِجُ), maka setelah ditambah Ta’ di awal mudhari’nya berubah menjadi fathah awal dan fathah sebelum akhir (يَتَدَحْرَجُ), sedangkan masdarnya selalu didhommah sebelum akhir (تَدَحْرُجًا).',
        formingElements: ['4 huruf asal: ف ع ل 1 ل 2', '1 huruf tambahan: Ta’ di awal', 'Masdar: تَفَعْلُلًا (dhommah Lam 1)', 'Isim Fa’il vs Maf’ul: مُتَدَحْرِجٌ (kasrah) vs مُتَدَحْرَجٌ (fathah)'],
        processOrReason: 'Karena kata yang berawalan Ta’ muthawa’ah (seperti تَبَاعَدَ, تَكَسَّرَ, dan تَدَحْرَجَ) bersifat lazim atau refleksif, ia menstabilkan vokal fathah pada seluruh Madhi, Mudhari’, dan Amr, lalu mendhommahkan huruf keempat pada Masdar.',
        applicationConditions: 'Kitab menyebut dua faedah: Muthawa’ah dari فَعْلَلَ (دَحْرَجْتُ الْحَجَرَ فَتَدَحْرَجَ) dan bermakna Mujarrad (تَلَأْلَأَ الزُّجَاجُ = kaca itu berkilau).',
        exceptions: 'Pada تَلَأْلَأَ (Mudha’af Ruba’i), penulisan hamzah akhir berubah mengikuti harakat sebelumnya: تَلَأْلُؤًا (di atas Wawu) pada masdar, dan مُتَلَأْلِئٌ (di atas Ya’) pada isim fa’il.',
        relationToOtherTopics: 'Pola harakatnya identik dengan تَفَعَّلَ dan تَفَاعَلَ: sama-sama berawalan Ta’, Mudhari’nya berharakat fathah sebelum akhir, dan Masdarnya didhommah sebelum akhir.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'دَحْرَجْتُ الْحَجَرَ فَتَدَحْرَجَ — تَدَحْرَجَ يَتَدَحْرَجُ تَدَحْرُجًا فَهُوَ مُتَدَحْرِجٌ',
        translation: 'Aku menggelindingkan batu itu, maka ia pun menggelinding.',
        focusPart: 'تَدَحْرَجَ -> يَتَدَحْرَجُ -> تَدَحْرُجًا',
        analysis: 'Contoh persis kitab untuk faedah Muthawa’ah. Huruf Ra’ tetap berharakat fathah pada Madhi, Mudhari’, dan Amr (تَدَحْرَجْ), hanya turun menjadi kasrah pada Isim Fa’il (مُتَدَحْرِجٌ) dan naik menjadi dhommah pada Masdar (تَدَحْرُجًا).',
      },
      {
        arabic: 'تَلَأْلَأَ الزُّجَاجُ — تَلَأْلَأَ يَتَلَأْلَأُ تَلَأْلُؤًا فَهُوَ مُتَلَأْلِئٌ',
        translation: 'Kaca itu bersinar berkilauan.',
        focusPart: 'تَلَأْلُؤًا / مُتَلَأْلِئٌ',
        analysis: 'Contoh Ruba’i Mudha’af (pengulangan ل-أ dua kali) bermakna mujarrad tanpa transitif sebelumnya.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedah kata berpola تَفَعْلَلَ:',
      steps: [
        'Buang Ta’ di awal kata dan periksa apakah sisa 4 huruf merupakan akar Ruba’i asli (د ح ر ج / ل أ ل أ).',
        'Pertahankan fathah sebelum akhir untuk Madhi, Mudhari’, dan Amr.',
        'Dhommahkan sebelum akhir untuk Masdar (تَدَحْرُجًا) dan kasrahkan untuk Isim Fa’il (مُتَدَحْرِجٌ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan Ruba’i Mujarrad dan Ruba’i Mazid 1 Huruf:',
      tables: [
        {
          title: 'Kontras دَحْرَجَ vs تَدَحْرَجَ',
          headers: ['Sighah', 'Ruba’i Mujarrad (دَحْرَجَ)', 'Ruba’i Mazid 1 Huruf (تَدَحْرَجَ)'],
          rows: [
            ['Madhi', 'دَحْرَجَ', 'تَدَحْرَجَ'],
            ['Mudhari’', 'يُدَحْرِجُ (dhommah-kasrah)', 'يَتَدَحْرَجُ (fathah-fathah)'],
            ['Masdar', 'دَحْرَجَةً / دِحْرَاجًا', 'تَدَحْرُجًا'],
            ['Isim Fa’il', 'مُدَحْرِجٌ', 'مُتَدَحْرِجٌ'],
            ['Fungsi Utama', 'Umumnya muta’addi (menggelindingkan)', 'Muthawa’ah / lazim (bergelinding)'],
          ],
          takeaway: 'Satu huruf Ta’ di awal mengubah relasi transitif menjadi refleksif sekaligus menyeragamkan harakat fathah pada fi’il.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَتَدَحْرِجُ atau تَدَحْرَجَةً',
        whyItHappens: 'Membawa kebiasaan harakat kasrah dari يُدَحْرِجُ atau akhiran ـَةً dari دَحْرَجَةً.',
        correctForm: 'يَتَدَحْرَجُ / تَدَحْرُجًا',
        howToAvoid: 'Semua fi’il berawalan Ta’ muthawa’ah (تَفَعَّلَ، تَفَاعَلَ، تَفَعْلَلَ) tidak pernah mengkasrahkan huruf sebelum akhir di mudhari’ maupun memakai ـَةً di masdar standar.',
      },
    ],
    ringkasan: {
      coreRule: 'Ruba’i Mazid 1 Huruf menambah Ta’ di depan فَعْلَلَ menjadi تَفَعْلَلَ يَتَفَعْلَلُ تَفَعْلُلًا untuk makna Muthawa’ah atau Mujarrad.',
      keyTerms: ['تَفَعْلَلَ', 'تَدَحْرَجَ', 'تَلَأْلَأَ', 'Muthawa’ah Ruba’i'],
      mustRemember: [
        'Harakat sebelum akhir di Mudhari’ & Amr adalah Fathah (يَتَدَحْرَجُ / تَدَحْرَجْ).',
        'Dua mauzun resmi kitab di hal. 17: تَدَحْرَجَ dan تَلَأْلَأَ.',
      ],
      preQuizChecklist: ['Dapat membedakan muthawa’ah pada تَدَحْرَجَ dan kaidah penulisan hamzah تَلَأْلُؤًا.'],
    },
  },

  'amtsilah-mulhaq-tadahraja-7': {
    chapterId: 'amtsilah-mulhaq-tadahraja-7',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 18 (Tujuh Bab Mulhaq bi Tadahraja)',
    subTopics: [
      { id: 'mr1-m7-faedah', title: 'Dua Faedah Mulhaq bi Tadahraja (Muthawa’ah & Tasybih)', sectionKey: 'B' },
      { id: 'mr1-m7-tiga-awal', title: 'Wazan تَجَلْبَبَ، تَجَوْرَبَ، dan Keunikan تَمَفْعَلَ (تَمَسْكَنَ)', sectionKey: 'C' },
      { id: 'mr1-m7-empat-akhir', title: 'Wazan تَشَيْطَنَ، تَرَهْوَكَ، تَشَرْيَفَ، dan تَسَلْقَى', sectionKey: 'D' },
      { id: 'mr1-m7-peta-lengkap', title: 'Pemetaan 7 Wazan vs 7 Pasangan Mulhaq bi Dahraja', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 18 kitab secara penuh menyajikan tujuh bab kata kerja Tsulatsi yang ditambah Ta’ di awal bersama satu huruf ilhaq agar pola tasrifnya menyamai تَدَحْرَجَ (Mulhaq bi Tadahraja).',
      importance:
        'Memahami ketujuh bab ini krusial karena di dalamnya terdapat kosakata populer yang sering disalahpahami akarnya, terutama تَمَسْكَنَ (wazan تَمَفْعَلَ dengan Mim tambahan) dan تَشَيْطَنَ (wazan تَفَيْعَلَ).',
      disciplineRelation:
        'Melengkapi simetri dengan tujuh bab Mulhaq bi Dahraja di halaman 7–8; perhatikan bahwa kitab memasukkan تَمَسْكَنَ sebagai bab ke-3 pada halaman 18 ini.',
      prerequisites: ['Mengenal 7 bab Mulhaq Ruba’i Mujarrad dan pola induk تَفَعْلَلَ (تَدَحْرَجَ).'],
    },
    konsepDasar: {
      summary: 'Akar tiga huruf diberi Ta’ di awal + satu huruf ilhaq lain sehingga berjumlah lima huruf dan mengikuti seluruh harakat serta masdar تَفَعْلَلَ (تَفَعْلُلًا).',
      terms: [
        {
          termArabic: 'اَلْمُلْحَقُ بِتَدَحْرَجَ',
          termIndo: 'Mulhaq bi Tadahraja',
          definition: 'Tujuh wazan kata kerja asal tiga huruf yang disamakan tasrifnya dengan تَدَحْرَجَ: تَفَعْلَلَ، تَفَوْعَلَ، تَمَفْعَلَ، تَفَيْعَلَ، تَفَعْوَلَ، تَفَعْيَلَ، dan تَفَعْلَى.',
        },
        {
          termArabic: 'تَشْبِيهُ الْفَاعِلِ بِأَصْلِ الْفِعْلِ',
          termIndo: 'Faedah Tasybih',
          definition: 'Pelaku bertingkah laku menyerupai makna akar kata, seperti تَشَيْطَنَ عَمْرٌو (Amr bertingkah seperti setan).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'mr1-m7-rule-1',
        title: 'Daftar Tujuh Bab Resmi Kitab di Halaman 18 & Catatan Wazan تَمَفْعَلَ',
        statement: '١. تَجَلْبَبَ (تَفَعْلَلَ)، ٢. تَجَوْرَبَ (تَفَوْعَلَ)، ٣. تَمَسْكَنَ (تَمَفْعَلَ)، ٤. تَشَيْطَنَ (تَفَيْعَلَ)، ٥. تَرَهْوَكَ (تَفَعْوَلَ)، ٦. تَشَرْيَفَ (تَفَعْيَلَ)، ٧. تَسَلْقَى (تَفَعْلَى).',
        simpleExplanation: 'Dua huruf ditambahkan pada akar 3 huruf: Ta’ di muka ditambah huruf ilhaq spesifik (penggandaan Lam pada تَجَلْبَبَ, Wawu pada تَجَوْرَبَ/تَرَهْوَكَ, Mim di depan akar س ك ن pada تَمَسْكَنَ, Ya’ pada تَشَيْطَنَ/تَشَرْيَفَ, dan Ya’ akhir menjadi Alif Maqshurah pada تَسَلْقَى).',
        formingElements: ['تَجَلْبَبَ (ج ل ب)', 'تَجَوْرَبَ (ج ر ب)', 'تَمَسْكَنَ (س ك ن + تَ + مَ)', 'تَشَيْطَنَ (ش ط ن / ش ي ط)', 'تَرَهْوَكَ (ر هـ ك)', 'تَشَرْيَفَ (ش ر ف)', 'تَسَلْقَى (س ل ق)'],
        processOrReason: 'Pada Bab 7 (تَسَلْقَى — Naqish/akhiran Ya’), huruf Ya’ di masdar tetap memaksa huruf sebelumnya dikasrahkan agar sepadan bunyi sehingga dibaca تَسَلْقِيًا (bukan تَسَلْقُيًا), dan pada isim fa’il berlaku hukum Isim Manqush (مُتَسَلْقٍ).',
        applicationConditions: 'Kitab menyebut dua faedah untuk kelompok ini: Muthawa’ah dari mulhaq dahraja (جَلْبَبْتُ زَيْدًا فَتَجَلْبَبَ) dan Tasybih (تَشَيْطَنَ).',
        exceptions: 'Khusus تَمَسْكَنَ (dari akar س-ك-ن atau mengikuti lafadz مِسْكِينٌ), sebagian ahli nahwu membincang apakah Mim-nya tambahan (تَمَفْعَلَ) atau tawahhum huruf asal, namun dalam tabel halaman 18 kitab Amtsilah secara eksplisit ditetapkan pada urutan ke-3.',
        relationToOtherTopics: 'Bandingkan dengan kelompok 7 bab Mulhaq bi Dahraja pada halaman 7–8 (جَلْبَبَ، حَوْقَلَ، بَيْطَرَ، جَهْوَرَ، شَرْيَفَ، سَلْقَى، قَلْنَسَ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'تَمَسْكَنَ يَتَمَسْكَنُ تَمَسْكُنًا فَهُوَ مُتَمَسْكِنٌ، تَمَسْكَنْ لَا تَتَمَسْكَنْ',
        translation: 'Bersikap merendah / menampakkan kemiskinan.',
        focusPart: 'تَمَسْكَنَ (تَمَفْعَلَ)',
        analysis: 'Setelah Ta’ awal terdapat Mim tambahan sebelum akar س-ك-ن, namun pola harakat dan masdarnya (تَمَسْكُنًا) berjalan persis mengikuti تَدَحْرُجًا.',
      },
      {
        arabic: 'تَسَلْقَى يَتَسَلْقَى تَسَلْقِيًا فَهُوَ مُتَسَلْقٍ، تَسَلْقَ لَا تَتَسَلْقَ',
        translation: 'Berbaring telentang di atas punggungnya.',
        focusPart: 'تَسَلْقَى -> تَسَلْقِيًا -> مُتَسَلْقٍ / تَسَلْقَ',
        analysis: 'Pasangan muthawa’ah langsung dari سَلْقَى. Pada masdar Qaf dikasrahkan untuk menyesuaikan Ya’ (تَسَلْقِيًا), sedangkan pada Fi’il Amr Alif Maqshurah terbuang karena jazm sehingga tertulis تَسَلْقَ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengenali ketujuh wazan Mulhaq bi Tadahraja:',
      steps: [
        'Identifikasi awalan Ta’ fathah (تَـ) di posisi pertama.',
        'Temukan satu huruf tambahan kedua selain Ta’ (Mim sebelum Fa’ pada تَمَسْكَنَ, Wawu/Ya’ di tengah pada 4 bab lain, atau ganda/Alif maqshurah di akhir).',
        'Terapkan pola masdar تَفَعْلُلًا kecuali pada Bab 7 (تَسَلْقَى -> تَسَلْقِيًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Daftar lengkap 7 Bab Mulhaq bi Tadahraja pada halaman 18:',
      tables: [
        {
          title: 'Tujuh Bab Mulhaq bi Tadahraja (Hal. 18)',
          headers: ['No', 'Wazan', 'Mauzun Kitab', 'Masdar', 'Amr'],
          rows: [
            ['1', 'تَفَعْلَلَ', 'تَجَلْبَبَ', 'تَجَلْبُبًا', 'تَجَلْبَبْ'],
            ['2', 'تَفَوْعَلَ', 'تَجَوْرَبَ', 'تَجَوْرُبًا', 'تَجَوْرَبْ'],
            ['3', 'تَمَفْعَلَ', 'تَمَسْكَنَ', 'تَمَسْكُنًا', 'تَمَسْكَنْ'],
            ['4', 'تَفَيْعَلَ', 'تَشَيْطَنَ', 'تَشَيْطُنًا', 'تَشَيْطَنْ'],
            ['5', 'تَفَعْوَلَ', 'تَرَهْوَكَ', 'تَرَهْوُكًا', 'تَرَهْوَكْ'],
            ['6', 'تَفَعْيَلَ', 'تَشَرْيَفَ', 'تَشَرْيُفًا', 'تَشَرْيَفْ'],
            ['7', 'تَفَعْلَى', 'تَسَلْقَى', 'تَسَلْقِيًا', 'تَسَلْقَ'],
          ],
          takeaway: 'Enam bab pertama bermasdar dhommah sebelum akhir (-ُـًـا), hanya Bab 7 (Naqish) yang berkasrah sebelum Ya’ (-ِيًا).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'تَسَلْقُيًا pada masdar Bab 7 atau تَمْسَكَنَ',
        whyItHappens: 'Memaksakan harakat dhommah sebelum Ya’ akhir pada تَسَلْقَى atau salah membaca sukun/fathah pada تَمَسْكَنَ.',
        correctForm: 'تَسَلْقِيًا / تَمَسْكَنَ يَتَمَسْكَنُ',
        howToAvoid: 'Huruf sebelum Ya’ di akhir masdar wajib disesuaikan menjadi kasrah (تَسَلْقِيًا) agar selaras secara fonetik Arab.',
      },
    ],
    ringkasan: {
      coreRule: 'Tujuh bab Mulhaq bi Tadahraja berawalan Ta’ plus satu huruf ilhaq untuk makna Muthawa’ah atau Tasybih dengan masdar dhommah sebelum akhir (kecuali تَسَلْقِيًا).',
      keyTerms: ['تَجَلْبَبَ', 'تَجَوْرَبَ', 'تَمَسْكَنَ', 'تَشَيْطَنَ', 'تَرَهْوَكَ', 'تَشَرْيَفَ', 'تَسَلْقَى'],
      mustRemember: [
        'Bab ke-3 dalam kitab adalah تَمَسْكَنَ (تَمَفْعَلَ).',
        'Masdar Bab 7 berubah menjadi تَسَلْقِيًا dan Amr-nya تَسَلْقَ.',
      ],
      preQuizChecklist: ['Hafal urutan 7 mauzun halaman 18 dan perubahan bunyi pada تَسَلْقَى.'],
    },
  },

  'amtsilah-mulhaq-ihranjama': {
    chapterId: 'amtsilah-mulhaq-ihranjama',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 19 (Ruba’i Mazid 2 Huruf Bab 1: اِفْعَنْلَلَ / اِحْرَنْجَمَ)',
    subTopics: [
      { id: 'mr2-ihranjama-ziyadah', title: 'Dua Huruf Tambahan (Hamzah Washal Awal & Nun Sesudah ‘Ain)', sectionKey: 'B' },
      { id: 'mr2-ihranjama-tashrif', title: 'Faedah Muthawa’ah & Tashrif Mauzun اِحْرَنْجَمَ', sectionKey: 'C' },
      { id: 'mr2-ihranjama-kontras', title: 'Perbedaan Huruf Asal اِحْرَنْجَمَ vs Huruf Ziyadah اِقْعَنْسَسَ', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Pada bagian atas halaman 19 (halaman penutup Tashrif Istilahi), kitab memaparkan bab pertama dari Ruba’i Mazid dua huruf yaitu wazan اِفْعَنْلَلَ يَفْعَنْلِلُ افْعِنْلَالًا dengan contoh baku اِحْرَنْجَمَ.',
      importance:
        'Menjadi pola dasar enam huruf untuk Ruba’i yang disusul langsung oleh dua wazan Mulhaq-nya (اِقْعَنْسَسَ dan اِسْلَنْقَى).',
      disciplineRelation:
        'Melatih ketelitian membedakan pola ber-Nun sisipan setelah ‘Ain fi’il (اِفْعَنْلَلَ pada Ruba’i) dari pola ber-Nun di awal (اِنْفَعَلَ pada Tsulatsi).',
      prerequisites: ['Menguasai Ruba’i Mujarrad (دَحْرَجَ) dan Ruba’i Mazid 1 Huruf (تَدَحْرَجَ).'],
    },
    konsepDasar: {
      summary: 'Akar empat huruf asli (ح ر ج م) menerima dua tambahan: Hamzah Washal di awal dan Nun sukun sesudah ‘Ain fi’il sehingga menjadi kata kerja enam huruf.',
      terms: [
        {
          termArabic: 'اِفْعَنْلَلَ يَفْعَنْلِلُ افْعِنْلَالًا',
          termIndo: 'Wazan If’anlala',
          definition: 'Ruba’i Mazid 2 huruf dengan awalan Hamzah Washal kasrah dan sisipan Nun sukun setelah ‘Ain fi’il.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'mr2-ihranjama-rule-1',
        title: 'Struktur Tashrif & Faedah Muthawa’ah حَرْجَمْتُ الْإِبِلَ فَاحْرَنْجَمَ',
        statement: 'اِحْرَنْجَمَ يَحْرَنْجِمُ احْرِنْجَامًا وَمُحْرَنْجَمًا فَهُوَ مُحْرَنْجِمٌ وَذَاكَ مُحْرَنْجَمٌ، اِحْرَنْجِمْ لَا تَحْرَنْجِمْ.',
        simpleExplanation: 'Faedah wazan ini dalam kitab adalah untuk muthawa’ah dari Ruba’i Mujarrad (فَعْلَلَ), contoh kalimat bakunya: حَرْجَمْتُ الْإِبِلَ فَاحْرَنْجَمَ (aku menghalau/mengumpulkan unta-unta itu, lalu mereka pun berdesakan berkumpul).',
        formingElements: ['4 huruf asal: ح ر ج م', 'Tambahan 1: Hamzah Washal awal (اِ)', 'Tambahan 2: Nun sukun setelah ‘Ain (نْ)', 'Masdar: اِحْرِنْجَامًا (kasrah awal & ketiga + Alif sebelum Mim)'],
        processOrReason: 'Karena kata kerja ini diawali Hamzah Washal dan tidak ber-Ta’, huruf sebelum akhir dikasrahkan pada Mudhari’, Isim Fa’il, dan Amr (يَحْرَنْجِمُ / مُحْرَنْجِمٌ / اِحْرَنْجِمْ) dan difathahkan pada Isim Maf’ul & Zaman/Makan (مُحْرَنْجَمٌ).',
        applicationConditions: 'Keempat huruf lainnya (selain Hamzah dan Nun) semuanya asli—berbeda dengan Bab Mulhaq sesudahnya yang hanya berakar 3 huruf.',
        exceptions: 'Pada penggunaan sehari-hari maupun kitab klasik, wazan ini bersifat jarang namun sangat penting sebagai patokan kaidah wazan.',
        relationToOtherTopics: 'Bandingkan letak Nun tambahan: pada اِنْكَسَرَ Nun berada di awal sebelum Fa’, sedangkan pada اِحْرَنْجَمَ Nun berada di tengah sesudah ‘Ain.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'حَرْجَمْتُ الْإِبِلَ فَاحْرَنْجَمَ — اِحْرَنْجَمَ يَحْرَنْجِمُ احْرِنْجَامًا فَهُوَ مُحْرَنْجِمٌ',
        translation: 'Aku mengumpulkan unta-unta, maka mereka pun berkumpul berdesakan.',
        focusPart: 'اِحْرَنْجَمَ (ح ر ج م + ا + نْ)',
        analysis: 'Huruf Nun di antara Ra’ dan Jim adalah ziyadah, sedangkan huruf pertama Ha’, kedua Ra’, keempat Jim, dan kelima Mim semuanya huruf asli (Ruba’i).',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara mengidentifikasi pola اِفْعَنْلَلَ:',
      steps: [
        'Temukan Hamzah Washal di awal dan huruf Nun sukun di tengah (posisi huruf ke-4).',
        'Pastikan 4 huruf tersisa adalah huruf asal yang berlainan (bukan hasil penggandaan akhir seperti اِقْعَنْسَسَ).',
        'Kasrahkan huruf sebelum akhir di Mudhari’ & Amr; sisipkan Alif sebelum huruf akhir di Masdar (اِحْرِنْجَامًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras letak huruf Nun antara Tsulatsi Mazid (اِنْفَعَلَ) dan Ruba’i Mazid (اِفْعَنْلَلَ):',
      tables: [
        {
          title: 'Perbandingan اِنْفَعَلَ vs اِفْعَنْلَلَ',
          headers: ['Aspek', 'اِنْفَعَلَ (اِنْكَسَرَ)', 'اِفْعَنْلَلَ (اِحْرَنْجَمَ)'],
          rows: [
            ['Jumlah Huruf Asal', '3 huruf (ك س ر)', '4 huruf (ح ر ج م)'],
            ['Posisi Nun Ziyadah', 'Huruf ke-2 sebelum Fa’ fi’il', 'Huruf ke-4 sesudah ‘Ain fi’il'],
            ['Masdar', 'اِنْكِسَارًا', 'اِحْرِنْجَامًا'],
          ],
          takeaway: 'Posisi huruf Nun membedakan dua keluarga besar wazan muthawa’ah ber-Hamzah Washal.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira huruf Nun pada اِحْرَنْجَمَ adalah huruf asal atau mengira kata ini berasal dari 3 huruf',
        whyItHappens: 'Tidak terbiasa memisahkan sisipan Nun di tengah kata.',
        correctForm: 'Akar 4 huruf ح ر ج م + ا + ن',
        howToAvoid: 'Cek bentuk mujarradnya yang tertera di contoh kitab sendiri: حَرْجَمْتُ (dari حَرْجَمَ tanpa Hamzah & Nun).',
      },
    ],
    ringkasan: {
      coreRule: 'Ruba’i Mazid 2 Huruf Bab 1 menambah Hamzah Washal dan Nun sesudah ‘Ain pada akar 4 huruf menjadi اِفْعَنْلَلَ يَفْعَنْلِلُ افْعِنْلَالًا (اِحْرَنْجَمَ) bermakna Muthawa’ah.',
      keyTerms: ['اِفْعَنْلَلَ', 'اِحْرَنْجَمَ', 'اِحْرِنْجَامًا', 'حَرْجَمَ'],
      mustRemember: [
        'Akar kata اِحْرَنْجَمَ ada 4 huruf (ح ر ج م), bukan 3.',
        'Tambahan dua hurufnya: Hamzah Washal di awal dan Nun sukun sesudah ‘Ain.',
      ],
      preQuizChecklist: ['Dapat menasrif penuh 10 sighah اِحْرَنْجَمَ dan membedakannya dari اِقْعَنْسَسَ.'],
    },
  },

  'amtsilah-mulhaq-ihranjama-2': {
    chapterId: 'amtsilah-mulhaq-ihranjama-2',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 19 (Dua Bab Mulhaq bi Ihranjama: اِقْعَنْسَسَ & اِسْلَنْقَى)',
    subTopics: [
      { id: 'mr2-m2-konsep', title: 'Ilhaq dari 3 Huruf ke Wazan 6 Huruf (اِحْرَنْجَمَ)', sectionKey: 'B' },
      { id: 'mr2-m2-iqansasa', title: 'Bab 1 Mulhaq: اِفْعَنْلَلَ dengan Gandakan Akhir (اِقْعَنْسَسَ)', sectionKey: 'C' },
      { id: 'mr2-m2-islanqa', title: 'Bab 2 Mulhaq: اِفْعَنْلَى dengan Tambahan Ya’ (اِسْلَنْقَى)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Di bagian tengah halaman 19, kitab menyajikan dua bab kata kerja berakar tiga huruf yang diberi tiga tambahan sekaligus agar menjadi enam huruf dan sejajar dengan wazan اِحْرَنْجَمَ, yaitu اِقْعَنْسَسَ dan اِسْلَنْقَى.',
      importance:
        'Keduanya memperlihatkan dua strategi berbeda saat meng-ilhaq-kan kata berakar 3 huruf ke pola Ruba’i Mazid 6 huruf tanpa menimbulkan idgham.',
      disciplineRelation:
        'Pada pembahasan Fakkul Idgham, اِقْعَنْسَسَ menjadi contoh unik bahwa penggandaan huruf akhir pada bab ilhaq tidak boleh diidghamkan (tidak dibaca اِقْعَنْسَّ) agar irama harakatnya tetap persis seperti اِحْرَنْجَمَ.',
      prerequisites: ['Menguasai pola induk اِحْرَنْجَمَ (اِفْعَنْلَلَ) dan konsep dasar Ilhaq.'],
    },
    konsepDasar: {
      summary: 'Akar 3 huruf ditambah Hamzah Washal awal, Nun sukun sesudah ‘Ain, lalu huruf ke-6 di akhir berupa pengulangan Lam (اِقْعَنْسَسَ) atau tambahan Ya’ (اِسْلَنْقَى).',
      terms: [
        {
          termArabic: 'مُلْحَقٌ بِاحْرَنْجَمَ',
          termIndo: 'Mulhaq bi Ihranjama',
          definition: 'Dua wazan tiga huruf asal yang ditimbang mengikuti Ruba’i Mazid اِحْرَنْجَمَ (اِفْعَنْلَلَ و اِفْعَنْلَى).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'mr2-m2-rule-1',
        title: 'Mengapa Dua Sin pada اِقْعَنْسَسَ Tidak Diidghamkan & Perubahan اِسْلَنْقَى',
        statement: '١. اِقْعَنْسَسَ يَقْعَنْسِسُ اقْعِنْسَاسًا (أَصْلُهُ قَعِسَ). ٢. اِسْلَنْقَى يَسْلَنْقِي اسْلِنْقَاءً فَهُوَ مُسْلَنْقٍ (أَصْلُهُ سَلَقَ).',
        simpleExplanation: 'Pada اِقْعَنْسَسَ (akar ق-ع-س), kedua huruf Sin (سَسَ) sengaja dibiarkan terpisah harakatnya (tidak diidghamkan) agar susunan bunyinya sama dengan حْرَنْجَمَ. Sedangkan pada اِسْلَنْقَى (akar س-ل-ق), tambahan ketiganya adalah huruf Ya’ di akhir yang menjadi Alif Maqshurah.',
        formingElements: ['Akar اِقْعَنْسَسَ: ق ع س + ا + ن + س', 'Akar اِسْلَنْقَى: س ل ق + ا + ن + ي', 'Masdar اِقْعَنْسَسَ: اِقْعِنْسَاسًا', 'Masdar اِسْلَنْقَى: اِسْلِنْقَاءً (Ya’ akhir jadi Hamzah setelah Alif)'],
        processOrReason: 'Karena tujuan utama Ilhaq adalah menyamai irama harakat dan sukun wazan induk (اِحْرَنْجَمَ = O O / O / /), pengidghaman pada سَسَ akan merusak pola irama tersebut sehingga idgham dilarang pada bab ilhaq ini.',
        applicationConditions: 'Kitab menyebut faedahnya adalah لِمُطَاوَعَةِ اللَّازِمِ (atau menyangatkan sifat posisi tubuh): اِقْعَنْسَسَ berarti membusungkan dada sambil menarik punggung; اِسْلَنْقَى berarti tidur telentang.',
        exceptions: 'Pada اِسْلَنْقَى, Isim Fa’ilnya mengikuti hukum Isim Manqush (مُسْلَنْقٍ) dan Amr-nya membuang huruf ‘illat akhir (اِسْلَنْقِ).',
        relationToOtherTopics: 'Bandingkan pelarangan idgham pada اِقْعَنْسَسَ dengan wajibnya idgham pada اِحْمَرَّ dan اِقْشَعَرَّ (karena keduanya bab Mazid bukan Ilhaq).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِقْعَنْسَسَ الرَّجُلُ — اِقْعَنْسَسَ يَقْعَنْسِسُ اقْعِنْسَاسًا فَهُوَ مُقْعَنْسِسٌ، اِقْعَنْسِسْ',
        translation: 'Laki-laki itu membusungkan dada ke depan dan menarik punggungnya ke belakang.',
        focusPart: 'سَسَ tanpa tasydid',
        analysis: 'Dari akar ق-ع-س: ditambah Hamzah, Nun setelah ‘Ain, dan satu Sin di akhir yang tetap dipisah bunyinya (يَقْعَنْسِسُ) demi kesetimbangan ilhaq.',
      },
      {
        arabic: 'اِسْلَنْقَى يَسْلَنْقِي اسْلِنْقَاءً فَهُوَ مُسْلَنْقٍ، اِسْلَنْقِ لَا تَسْلَنْقِ',
        translation: 'Dia berbaring terlentang di atas punggungnya.',
        focusPart: 'اِسْلَنْقَى -> اسْلِنْقَاءً -> مُسْلَنْقٍ -> اِسْلَنْقِ',
        analysis: 'Dari akar س-ل-ق (sama akar dengan سَلْقَى & تَسَلْقَى). Perhatikan perubahan akhir menjadi Hamzah di masdar (اسْلِنْقَاءً) dan hilangnya Alif di Amr (اِسْلَنْقِ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedakan Bab 1 dan Bab 2 Mulhaq bi Ihranjama:',
      steps: [
        'Cek apakah huruf ke-4 berupa Nun sukun sesudah Hamzah + Fa’ + ‘Ain.',
        'Jika dua huruf terakhir identik dan tidak bertasydid (سَسَ), ia termasuk Mulhaq Bab 1 (اِقْعَنْسَسَ).',
        'Jika huruf terakhir berupa Alif Maqshurah/Ya’ setelah huruf Qaf, ia termasuk Mulhaq Bab 2 (اِسْلَنْقَى).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan perbedaan dua bab Mulhaq bi Ihranjama:',
      tables: [
        {
          title: 'Kontras اِقْعَنْسَسَ vs اِسْلَنْقَى',
          headers: ['Aspek', 'Bab 1 (اِقْعَنْسَسَ)', 'Bab 2 (اِسْلَنْقَى)'],
          rows: [
            ['Wazan', 'اِفْعَنْلَلَ', 'اِفْعَنْلَى'],
            ['Akar 3 Huruf', 'ق - ع - س', 'س - ل - ق'],
            ['Huruf Ilhaq Akhir', 'Menggandakan Lam (س)', 'Menambah Ya’ di akhir'],
            ['Masdar / Amr', 'اِقْعِنْسَاسًا / اِقْعَنْسِسْ', 'اِسْلِنْقَاءً / اِسْلَنْقِ'],
          ],
          takeaway: 'Keduanya berasal dari akar 3 huruf (berbeda dari اِحْرَنْجَمَ yang berakar 4 huruf).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِقْعَنْسَّ (mengidghamkan dua Sin) atau اِسْلَنْقَايً',
        whyItHappens: 'Menerapkan aturan idgham otomatis tanpa ingat aturan ilhaq, atau lupa membalik Ya’ setelah Alif menjadi Hamzah.',
        correctForm: 'اِقْعَنْسَسَ / اِسْلِنْقَاءً',
        howToAvoid: 'Bab Ilhaq selalu menjaga kesamaan harakat hurufnya dengan اِحْرَنْجَمَ, sehingga kedua huruf akhir اِقْعَنْسَسَ wajib terpisah.',
      },
    ],
    ringkasan: {
      coreRule: 'Dua bab Mulhaq bi Ihranjama berasal dari akar 3 huruf dengan 3 tambahan: اِقْعَنْسَسَ (gandakan akhir tanpa idgham) dan اِسْلَنْقَى (tambah Ya’ akhir).',
      keyTerms: ['اِقْعَنْسَسَ', 'اِسْلَنْقَى', 'اسْلِنْقَاءً', 'ق ع س', 'س ل ق'],
      mustRemember: [
        'Dua Sin pada اِقْعَنْسَسَ tidak boleh ditasydidkan.',
        'اِسْلَنْقَى seakar dengan سَلْقَى dan تَسَلْقَى (س-ل-ق).',
      ],
      preQuizChecklist: ['Dapat membedakan sumber akar kata اِحْرَنْجَمَ (4 huruf) dengan اِقْعَنْسَسَ/اِسْلَنْقَى (3 huruf).'],
    },
  },

  'amtsilah-mulhaq-iqsyarra': {
    chapterId: 'amtsilah-mulhaq-iqsyarra',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 19 (Ruba’i Mazid 2 Huruf Bab 2: اِفْعَلَلَّ — Penutup Istilahi)',
    subTopics: [
      { id: 'mr2-iqsyarra-ziyadah', title: 'Dua Huruf Tambahan (Hamzah Washal & Tasydid Lam Kedua)', sectionKey: 'B' },
      { id: 'mr2-iqsyarra-masdar', title: 'Dua Bentuk Masdar Kitab (اِفْعِلَّالًا & فُعَلِّلَةً/طُمَأْنِينَةً)', sectionKey: 'C' },
      { id: 'mr2-iqsyarra-mauzun', title: 'Tashrif Mauzun اِقْشَعَرَّ & اِطْمَأَنَّ dan Penutup Istilahi', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab penutup seluruh bagian Tashrif Istilahi pada bagian bawah halaman 19 adalah Ruba’i Mazid dua huruf Bab 2: اِفْعَلَلَّ يَفْعَلِلُّ افْعِلَّالًا, yang diwakili oleh dua kata kerja sangat populer: اِقْشَعَرَّ (merinding) dan اِطْمَأَنَّ (tenteram tenang).',
      importance:
        'Kata اِطْمَأَنَّ muncul berulang dalam Al-Qur’an (seperti يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ), sehingga penguasaan perubahan huruf Hamzah serta dua masdarnya memiliki manfaat langsung dalam memahami teks suci.',
      disciplineRelation:
        'Menutup tuntas seluruh 35+ bab Tashrif Istilahi sebelum pelajar beranjak ke halaman 20 (Tashrif Lughawi 14 dhamir).',
      prerequisites: ['Menguasai Ruba’i Mujarrad (فَعْلَلَ) dan hukum idgham dua huruf sejenis.'],
    },
    konsepDasar: {
      summary: 'Empat huruf asal Ruba’i (ق ش ع ر dan ط م أ ن) ditambah Hamzah Washal di awal dan penggandaan Lam kedua (huruf terakhir) dengan tasydid untuk menunjukkan intensitas.',
      terms: [
        {
          termArabic: 'اِفْعَلَلَّ يَفْعَلِلُّ افْعِلَّالًا',
          termIndo: 'Wazan If’alalla',
          definition: 'Ruba’i Mazid 2 huruf dengan awalan Hamzah Washal dan tasydid pada huruf ke-4 asal (رّ pada اِقْشَعَرَّ, نّ pada اِطْمَأَنَّ).',
        },
        {
          termArabic: 'تَمَّ التَّصْرِيفُ الِاصْطِلَاحِيُّ',
          termIndo: 'Khatimah Tashrif Istilahi',
          definition: 'Kalimat penanda selesainya seluruh bab perubahan bentuk kata (10 sighah) di dasar halaman 19 sebelum beralih ke Tashrif Lughawi.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'mr2-iqsyarra-rule-1',
        title: 'Struktur Tashrif اِقْشَعَرَّ & اِطْمَأَنَّ serta Dua Masdarnya',
        statement: 'اِقْشَعَرَّ يَقْشَعِرُّ اقْشِعْرَارًا وَقُشَعْرِيرَةً؛ اِطْمَأَنَّ يَطْمَئِنُّ اطْمِئْنَانًا وَطُمَأْنِينَةً فَهُوَ مُطْمَئِنٌّ وَذَاكَ مُطْمَأَنٌّ.',
        simpleExplanation: 'Faedahnya adalah لِمُبَالَغَةِ اللَّازِمِ (menyangatkan sifat lazim, misal kulitnya sangat merinding). Pada mudhari’ dan isim fa’il, ‘Ain kedua (Lam pertama) dikasrahkan: يَقْشَعِرُّ / مُقْشَعِرٌّ dan يَطْمَئِنُّ / مُطْمَئِنٌّ (Hamzah ditulis di atas kursi Ya’ karena dikasrah).',
        formingElements: ['4 huruf asal: ق ش ع ر / ط م أ ن', 'Tambahan 1: Hamzah Washal awal', 'Tambahan 2: Penggandaan huruf terakhir dengan tasydid', 'Masdar qiyasi: اِقْشِعْرَارًا / اِطْمِئْنَانًا', 'Masdar kedua dalam kitab: قُشَعْرِيرَةً / طُمَأْنِينَةً'],
        processOrReason: 'Karena huruf terakhir bertasydid bukan bab Ilhaq melainkan bab Mazid untuk intensitas, kedua huruf akhir wajib diidghamkan (اِقْشَعَرَّ، اِطْمَأَنَّ) dan baru diurai ketika bertemu Alif masdar (اِقْشِعْرَارًا / اِطْمِئْنَانًا) atau saat bertemu Nun Niswah di Lughawi.',
        applicationConditions: 'Perhatikan perubahan kursi penulisan Hamzah pada اِطْمَأَنَّ: di atas Alif saat berharakat fathah (اِطْمَأَنَّ / مُطْمَأَنٌّ), dan di atas nabrah Ya’ saat berharakat kasrah (يَطْمَئِنُّ / مُطْمَئِنٌّ).',
        exceptions: 'Pada bentuk Amr, boleh dibaca bertasydid fathah/kasrah/dhommah ringan (اِقْشَعِرَّ / اِطْمَئِنَّ) sebagaimana kaidah mudha’af akhir atau diurai menjadi اِطْمَئِنِنْ.',
        relationToOtherTopics: 'Bandingkan wajibnya idgham di اِقْشَعَرَّ dengan terlarangnya idgham pada bab Ilhaq اِقْعَنْسَسَ tepat di atasnya pada halaman yang sama (hal. 19).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِقْشَعَرَّ الْجِلْدُ — اِقْشَعَرَّ يَقْشَعِرُّ اقْشِعْرَارًا وَقُشَعْرِيرَةً فَهُوَ مُقْشَعِرٌّ',
        translation: 'Kulit itu merinding hebat (karena dingin atau takut/khusyuk).',
        focusPart: 'اِقْشَعَرَّ -> اقْشِعْرَارًا وَقُشَعْرِيرَةً',
        analysis: 'Huruf Ra’ ganda bertasydid pada fi’il lalu terurai menjadi Ra’ sukun dan Ra’ berharakat setelah Alif pada masdar اِقْشِعْرَارًا.',
      },
      {
        arabic: 'اِطْمَأَنَّ يَطْمَئِنُّ اطْمِئْنَانًا وَطُمَأْنِينَةً فَهُوَ مُطْمَئِنٌّ وَذَاكَ مُطْمَأَنٌّ، اِطْمَئِنَّ',
        translation: 'Telah tenang tenteram – sedang tenang – ketenangan – yang tenang (seperti النَّفْسُ الْمُطْمَئِنَّةُ).',
        focusPart: 'يَطْمَئِنُّ / مُطْمَئِنٌّ vs مُطْمَأَنٌّ',
        analysis: 'Kasrah di bawah Hamzah pada Isim Fa’il (مُطْمَئِنٌّ) membedakannya dengan fathah di atas Hamzah pada Isim Maf’ul & Masdar Mim (مُطْمَأَنٌّ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif wazan اِفْعَلَلَّ:',
      steps: [
        'Tandai Hamzah Washal di awal dan huruf akhir yang bertasydid setelah akar 4 huruf.',
        'Pada Mudhari’, Isim Fa’il, dan Amr, kasrahkan huruf ke-4 (sebelum huruf bertasydid): يَطْمَئِنُّ، مُطْمَئِنٌّ.',
        'Uraikan huruf bertasydid pada masdar qiyasi اِفْعِلَّالًا (اِطْمِئْنَانًا) serta hafalkan masdar keduanya (طُمَأْنِينَةً).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras penting di halaman 19 antara Mazid (اِفْعَلَلَّ) dan Mulhaq (اِفْعَنْلَلَ):',
      tables: [
        {
          title: 'Kontras اِقْشَعَرَّ / اِطْمَأَنَّ vs اِقْعَنْسَسَ (Hal. 19)',
          headers: ['Aspek', 'اِفْعَلَلَّ (اِقْشَعَرَّ / اِطْمَأَنَّ)', 'اِفْعَنْلَلَ Mulhaq (اِقْعَنْسَسَ)'],
          rows: [
            ['Akar Kata', '4 huruf asli (ق ش ع ر / ط م أ ن)', '3 huruf asli (ق ع س)'],
            ['Status Idgham Akhir', 'Wajib Idgham (رّ / نّ)', 'Dilarang Idgham (سَسَ) demi Ilhaq'],
            ['Masdar', 'اقْشِعْرَارًا وَقُشَعْرِيرَةً / اطْمِئْنَانًا وَطُمَأْنِينَةً', 'اقْعِنْسَاسًا'],
          ],
          takeaway: 'Perbedaan status Bab Mazid vs Bab Ilhaq langsung menentukan boleh tidaknya mengidghamkan dua huruf kembar di akhir kata.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مُطْمَأِنٌّ atau menyamakan akar اِطْمَأَنَّ dengan 3 huruf',
        whyItHappens: 'Keliru menaruh huruf Hamzah di atas Alif ketika berharakat kasrah, atau keliru mengira hanya ada 3 huruf asal.',
        correctForm: 'مُطْمَئِنٌّ (Hamzah di atas nabrah Ya’) dengan akar 4 huruf ط-م-أ-ن',
        howToAvoid: 'Ingat kaidah Imla’: Hamzah berharakat kasrah di tengah kata ditulis di atas nabrah (ئـ), dan Isim Fa’il wazan ini selalu berkasrah sebelum tasydid akhir.',
      },
    ],
    ringkasan: {
      coreRule: 'Ruba’i Mazid 2 Huruf Bab 2 berwazan اِفْعَلَلَّ (اِقْشَعَرَّ & اِطْمَأَنَّ) menutup seluruh Tashrif Istilahi di halaman 19 dengan dua pola masdar.',
      keyTerms: ['اِفْعَلَلَّ', 'اِقْشَعَرَّ', 'اِطْمَأَنَّ', 'طُمَأْنِينَةً', 'قُشَعْرِيرَةً'],
      mustRemember: [
        'Tashrif Istilahi berakhir resmi di halaman 19 pada Bab اِفْعَلَلَّ.',
        'اِطْمَأَنَّ berakar 4 huruf (ط م أ ن) dan bermasdar ganda: اِطْمِئْنَانًا dan طُمَأْنِينَةً.',
      ],
      preQuizChecklist: ['Siap merangkum seluruh peta 35+ bab Tashrif Istilahi dan masuk ke Tashrif Lughawi (Hal. 20).'],
    },
  },
};

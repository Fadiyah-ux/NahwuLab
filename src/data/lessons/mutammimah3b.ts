import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_3B: Record<string, ChapterLearningModule> = {
  'mutammimah-maful-maah': {
    chapterId: 'mutammimah-maful-maah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 61–62 (Bab al-Maf’ul Ma’ah: Wawu Ma’iyyah & 3 Hukumnya)',
    subTopics: [
      { id: 'n37-mmah-definisi', title: 'Definisi Maf’ul Ma’ah, Makna مَعَ, & Syarat Didahului Kalimat Penuh', sectionKey: 'B' },
      { id: 'n37-mmah-3hukum', title: 'Tiga Hukum Kata Sesudah Wawu: Wajib Nashab, Unggul Nashab, & Unggul ‘Athaf', sectionKey: 'C' },
      { id: 'n37-mmah-contoh', title: 'Analisis Kontras اسْتَوَى الْمَاءُ وَالْخَشَبَةَ vs جَاءَ زَيْدٌ وَعَمْرٌو', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 61–62 mengupas Maf’ul kelima sekaligus terakhir dalam kelompok Manshubat: Maf’ul Ma’ah (Isim Manshub setelah Wawu bermakna "bersama / bersamaan dengan") serta tiga hukum pemilihannya dibanding ‘Athaf.',
      importance:
        'Kapan huruf وَ dibaca sebagai penggabung setara (‘Athaf) seperti جَاءَ زَيْدٌ وَعَمْرٌو dan kapan wajib dibaca Nashab sebagai Maf’ul Ma’ah seperti اسْتَوَى الْمَاءُ وَالْخَشَبَةَ atau قُمْتُ وَزَيْدًا? Bab ini memberi parameter sintaksis yang tegas.',
      disciplineRelation:
        'Menutup kelompok Mafa’il Khamsah sekaligus menjembatani ke Bab ‘Athaf pada aturan penyambungan dhamir muttashil tanpa taukid.',
      prerequisites: ['Memahami dasar huruf ‘Athaf Wawu dan aturan meng-‘athaf-kan kepada Dhamir Marfu’ Muttashil.'],
    },
    konsepDasar: {
      summary: 'Maf’ul Ma’ah ialah Isim Manshub yang terletak sesudah Wawu bermakna مَعَ ("bersama") dan wajib didahului Fi’il atau kata yang semakna/berbau Fi’il; hubungan hukum antara Wawu Ma’iyyah dan Wawu ‘Athaf terbagi tepat menjadi 3 keadaan.',
      terms: [
        {
          termArabic: 'وَاوُ الْمَعِيَّةِ',
          termIndo: 'Wawu Ma’iyyah (Penunjuk Penyertaan)',
          definition: 'Huruf Wawu yang bermakna مَعَ ("bersama / seiring dengan") untuk menyatakan penyertaan tanpa harus mengikutkan hukum pekerjaan kepada kata sesudahnya.',
        },
        {
          termArabic: 'الْأَحْوَالُ الثَّلَاثَةُ لِلِاسْمِ بَعْدَ الْوَاوِ',
          termIndo: 'Tiga Kondisi Hukum Kata Sesudah Wawu',
          definition: '1. Wajib Nashab sebagai Maf’ul Ma’ah karena mustahil ber-‘athaf; 2. Boleh keduanya namun Unggul Nashab karena ‘athaf merusak atau lemah secara lafaz; 3. Boleh keduanya namun Unggul ‘Athaf karena ‘athafnya kuat dan tanpa halangan.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n37-rule-1',
        title: 'Tiga Kondisi Hukum Kata Sesudah Wawu & Syarat Didahului Jumlah',
        statement: 'لِلِاسْمِ الْوَاقِعِ بَعْدَ الْوَاوِ ثَلَاثُ أَحْوَالٍ: وُجُوبُ النَّصْبِ إِذَا امْتَنَعَ الْعَطْفُ، وَتَرْجِيحُ النَّصْبِ إِذَا أَمْكَنَ الْعَطْفُ بِضَعْفٍ، وَتَرْجِيحُ الْعَطْفِ إِذَا أَمْكَنَ بِلَا ضَعْفٍ.',
        simpleExplanation: 'Uji pertama ketika menjumpai Wawu + Isim adalah: bisakah kata kerja berlaku juga bagi kata sesudah Wawu? (1) Jika MUSTAHIL secara makna atau terlarang secara kaidah nahwu seperti اسْتَوَى الْمَاءُ وَالْخَشَبَةَ (air naik sejajar bersama kayu—kayu tidak ikut naik bersama air!) atau سِرْتُ وَالنِّيلَ atau مَرَرْتُ بِكَ وَزَيْدًا (meng-‘athaf-kan ke dhamir majrur tanpa mengulang huruf jar), maka WAJIB Nashab sebagai Maf’ul Ma’ah! (2) Jika ‘athaf masih sah tetapi lemah secara kaidah karena meng-‘athaf-kan langsung ke Dhamir Rafa’ Muttashil tanpa taukid (قُمْتُ وَزَيْدًا — lebih utama daripada قُمْتُ وَزَيْدٌ), maka UNGGUL Nashab sebagai Maf’ul Ma’ah. (3) Jika ‘athaf murni mulus tanpa kelemahan (جَاءَ زَيْدٌ وَعَمْرٌو atau قُمْتُ أَنَا وَزَيْدٌ), maka UNGGUL ‘Athaf!',
        formingElements: [
          '1. Wajib Nashab (tak bisa ‘athaf makna/nahwu): اسْتَوَى الْمَاءُ وَالْخَشَبَةَ / مَا شَأْنُكَ وَزَيْدًا / جِئْتُ وَطُلُوعَ الشَّمْسِ',
          '2. Unggul Nashab (bisa ‘athaf tapi lemah): قُمْتُ وَزَيْدًا (karena menghubungkan ke dhamir muttashil rafa’ تُ tanpa pemisah أَنَا)',
          '3. Unggul ‘Athaf: جَاءَ زَيْدٌ وَعَمْرٌو / قُمْتُ أَنَا وَزَيْدٌ (dengan adanya pemisah أَنَا, ‘athaf kembali paling utama)',
        ],
        processOrReason: 'Karena ‘athaf adalah hukum asal huruf Wawu ketika makna dan kaidah mengizinkan; baru berpindah ke Ma’iyyah bila ‘athaf terhalang atau melemahkan struktur.',
        applicationConditions: 'Ingat syarat wajib sebelum Wawu: harus didahului Jumlah Fi’liyyah atau Isim beramal fi’il (seperti أَنَا سَائِرٌ وَالنِّيلَ); dilarang pada susunan tanpa amil fi’il seperti كُلُّ رَجُلٍ وَضَيْعَتُهُ (itu ‘athaf biasa yang khabarnya dibuang).',
        relationToOtherTopics: 'Aturan melemahnya ‘athaf langsung pada Dhamir Marfu’ Muttashil tanpa fashl dan pelarangan ‘athaf ke Dhamir Majrur tanpa ulang jar dibahas rinci kembali pada Bab ‘Athaf (Hal. 83–85).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اسْتَوَى الْمَاءُ وَالْخَشَبَةَ / قُمْتُ وَزَيْدًا / جَاءَ زَيْدٌ وَعَمْرٌو',
        translation: 'Air naik sejajar dengan kayu pengukur / Aku berdiri bersama Zaid / Zaid dan Amr telah datang.',
        focusPart: 'الْخَشَبَةَ (Wajib Nashab), زَيْدًا (Unggul Nashab), dan عَمْرٌو (Unggul ‘Athaf)',
        analysis: 'Pada contoh ke-1 kayu bukan pelaku kenaikan air -> Wajib Maf’ul Ma’ah; pada contoh ke-2 tidak ada dhamir pemisah أَنَا setelah قُمْتُ -> Unggul Maf’ul Ma’ah; pada contoh ke-3 makna & lafaz mulus -> Unggul ‘Athaf Marfu’.',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur memilih antara Maf’ul Ma’ah dan ‘Athaf sesudah Wawu:',
      steps: [
        'Pastikan di depan kalimat ada Fi’il atau kata bermakna Fi’il.',
        'Uji kecocokan makna: apakah kata sesudah Wawu ikut melakukan pekerjaan? Jika tidak -> Wajib Maf’ul Ma’ah.',
        'Jika ikut melakukan pekerjaan, cek aturan nahwunya: jika menyambung ke dhamir marfu’ muttashil tanpa fashl -> Unggul Nashab; jika menyambung sempurna (isim zhahir / ada pemisah) -> Unggul ‘Athaf.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 3 Hukum Isim Pasca Wawu (Hal. 61–62):',
      tables: [
        {
          title: 'Tiga Hukum Kata Sesudah Wawu (Hal. 61–62)',
          headers: ['Hukum', 'Sebab Penentuan', 'Contoh Baku Kitab'],
          rows: [
            ['Wajib Nashab (Maf’ul Ma’ah)', 'Mustahil ‘athaf secara makna atau terlarang secara sintaksis', 'اسْتَوَى الْمَاءُ وَالْخَشَبَةَ'],
            ['Unggul Nashab (boleh ‘Athaf)', '‘Athaf sah tapi lemah (langsung ke dhamir marfu’ muttashil tanpa pemisah)', 'قُمْتُ وَزَيْدًا'],
            ['Unggul ‘Athaf (boleh Nashab)', '‘Athaf sempurna tanpa halangan makna maupun lafaz', 'جَاءَ زَيْدٌ وَعَمْرٌو / قُمْتُ أَنَا وَزَيْدٌ'],
          ],
          takeaway: 'Adanya dhamir fashl seperti أَنَا pada قُمْتُ أَنَا وَزَيْدٌ langsung mengembalikan keunggulan kepada ‘Athaf.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Membaca اسْتَوَى الْمَاءُ وَالْخَشَبَةُ (Marfu’) atau menganggap جَاءَ زَيْدٌ وَعَمْرٌو unggul jadi Maf’ul Ma’ah',
        whyItHappens: 'Mengabaikan uji logika pelaku serta prioritas ‘Athaf ketika bebas hambatan.',
        correctForm: 'اسْتَوَى الْمَاءُ وَالْخَشَبَةَ (Wajib Nashab); جَاءَ زَيْدٌ وَعَمْرٌو (Unggul ‘Athaf)',
        howToAvoid: 'Ajukan pertanyaan: "Apakah kayu juga ikut berbuat naik?" Tidak -> wajib Maf’ul Ma’ah!',
      },
    ],
    ringkasan: {
      coreRule: 'Maf’ul Ma’ah ialah Isim Manshub sesudah Wawu bermakna مَعَ yang didahului fi’il/serupa fi’il; hukumnya Wajib Nashab jika ‘athaf mustahil, Unggul Nashab jika ‘athaf lemah, dan Unggul ‘Athaf jika mulus.',
      keyTerms: ['Maf’ul Ma’ah', 'Wawu Ma’iyyah', 'Wajib Nashab', 'Unggul Nashab', 'Unggul ‘Athaf'],
      mustRemember: [
        'Contoh Wajib Nashab: اسْتَوَى الْمَاءُ وَالْخَشَبَةَ.',
        'Contoh Unggul Nashab: قُمْتُ وَزَيْدًا (tanpa pemisah أَنَا).',
      ],
      preQuizChecklist: ['Siap menentukan kapan kata sesudah Wawu Wajib Nashab, Unggul Nashab, atau Unggul ‘Athaf.'],
    },
  },

  'mutammimah-musyabbah-maful': {
    chapterId: 'mutammimah-musyabbah-maful',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 62–63 (Bab al-Musyabbah bil-Maf’ul bihi: Ma’mul Shifah Musyabbahah)',
    subTopics: [
      { id: 'n38-mmb-definisi', title: 'Mengapa Ma’mul Shifah Musyabbahah yang Ma’rifah Disebut Musyabbah bil-Maf’ul?', sectionKey: 'B' },
      { id: 'n38-mmb-3wajah', title: 'Tiga Wajah I’rab Ma’mul Shifah Musyabbahah: Rafa’ (Fa’il), Nashab (Tamyiz/Musyabbah), & Jar (Idhafah)', sectionKey: 'C' },
      { id: 'n38-mmb-rujukan', title: 'Hubungan dengan Bab Asma’ ‘Amilah (Hal. 90–91)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 62–63 membahas item ke-14 dalam daftar Manshubat Mutammimah yang tidak tercantum terpisah dalam matan Al-Ajurumiyyah: Al-Musyabbah bil-Maf’ul bihi — yaitu kata benda ber-ma’rifah yang dinashabkan oleh Shifah Musyabbahah (seperti حَسَنٌ وَجْهَهُ atau الْحَسَنُ الْوَجْهَ).',
      importance:
        'Secara hakiki, Shifah Musyabbahah (حَسَنٌ / كَرِيمٌ / طَاهِرٌ) berasal dari Fi’il Lazim yang mustahil punya Maf’ul Bih sejati; namun saat pelengkapnya Ma’rifah dan dibaca Nashab (الْوَجْهَ / وَجْهَهُ), ia tidak bisa disebut Tamyiz (karena Tamyiz wajib Nakirah!) — maka ahli nahwu memberinya nama khusus: Al-Musyabbah bil-Maf’ul bihi!',
      disciplineRelation:
        'Dirujuk silang oleh Imam Al-Haththab ke pembahasan rinci seluruh ma’mul Shifah Musyabbahah di Bab Asma’ al-‘Amilah (Hal. 90–91).',
      prerequisites: ['Mengerti perbedaan Fi’il Lazim vs Muta’addi serta syarat Tamyiz yang harus Nakirah.'],
    },
    konsepDasar: {
      summary: 'Isim yang menjadi pelengkap (Ma’mul) bagi Shifah Musyabbahah (seperti حَسَنٌ) saat dibaca Nashab terbagi dua: bila Nakirah (حَسَنٌ وَجْهًا) disebut Tamyiz, dan bila Ma’rifah (حَسَنٌ وَجْهَهُ atau حَسَنٌ الْوَجْهَ) disebut Al-Musyabbah bil-Maf’ul bihi.',
      terms: [
        {
          termArabic: 'الْمُشَبَّهُ بِالْمَفْعُولِ بِهِ',
          termIndo: 'Al-Musyabbah bil-Maf’ul bihi',
          definition: 'Isim Ma’rifah Manshub yang menjadi pelengkap Shifah Musyabbahah (contoh: مَرَرْتُ بِرَجُلٍ حَسَنٍ الْوَجْهَ / حَسَنٍ وَجْهَهُ); disebut "menyerupai Maf’ul Bih" karena Shifah Musyabbahah bersifat Lazim sehingga tidak menashabkan Maf’ul Bih hakiki, namun juga tidak dapat disebut Tamyiz karena tidak Nakirah.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n38-rule-1',
        title: 'Membedakan 3 Wajah Ma’mul Shifah Musyabbahah: Fa’il, Tamyiz, Musyabbah bil-Maf’ul, & Mudhaf Ilaih',
        statement: 'وَمَعْمُولُ الصِّفَةِ الْمُشَبَّهَةِ إِنْ رُفِعَ فَهُوَ فَاعِلٌ، وَإِنْ جُرَّ فَبِالْإِضَافَةِ، وَإِنْ نُصِبَ فَإِنْ كَانَ نَكِرَةً فَهُوَ تَمْيِيزٌ وَإِنْ كَانَ مَعْرِفَةً فَهُوَ مُشَبَّهٌ بِالْمَفْعُولِ بِهِ.',
        simpleExplanation: 'Bila Anda berjumpa ungkapan seperti زَيْدٌ حَسَنٌ + kata وَجْه: perhatikan harakat kata وَجْه dan statusnya! (1) Jika dibaca Rafa’ (وَجْهُهُ) -> dia Fa’il dari حَسَنٌ; (2) Jika dibaca Jar (حَسَنُ الْوَجْهِ / حَسَنُ وَجْهِهِ) -> dia Mudhaf Ilaih (Idhafah Lafzhiyyah); (3) Jika dibaca Nashab dan NAKIRAH (حَسَنٌ وَجْهًا) -> dia Tamyiz (atau musyabbah menurut sebagian, namun baku kitab = Tamyiz); (4) Jika dibaca Nashab dan MA’RIFAH (حَسَنٌ الْوَجْهَ / حَسَنٌ وَجْهَهُ) -> inilah yang wajib disebut Al-Musyabbah bil-Maf’ul bihi!',
        formingElements: [
          'Rafa’: زَيْدٌ حَسَنٌ وَجْهُهُ -> Fa’il',
          'Nashab Nakirah: زَيْدٌ حَسَنٌ وَجْهًا -> Tamyiz',
          'Nashab Ma’rifah: زَيْدٌ حَسَنٌ الْوَجْهَ / وَجْهَهُ -> Musyabbah bil-Maf’ul bihi',
          'Jar: زَيْدٌ حَسَنُ الْوَجْهِ -> Mudhaf Ilaih (Idhafah Lafzhiyyah)',
        ],
        processOrReason: 'Karena kata sifat dari Fi’il Lazim (حَسُنَ) menyerupai Isim Fa’il Muta’addi (ضَارِبٌ) dalam menerima tiga harakat pelengkapnya, maka pelengkapnya yang Ma’rifah diberi kedudukan meniru Maf’ul Bih.',
        applicationConditions: 'Jika Shifah Musyabbahahnya sendiri ber-Alif-Lam dan ma’mulnya ber-Alif-Lam (الْحَسَنُ الْوَجْهَ), seluruh wajah (Rafa’, Nashab, Jar) tetap sah; namun bila Shifah ber-Al dan ma’mulnya bebas Al tanpa dhamir ke ber-Al (الْحَسَنُ وَجْهِ زَيْدٍ) terlarang dalam Idhafah.',
        relationToOtherTopics: 'Rincian lengkap tabel kombinasi 36/18 bentuk ma’mul Shifah Musyabbahah akan dibahas khusus kembali pada Bab Asma’ ‘Amilah (Hal. 90–91).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'زَيْدٌ حَسَنٌ وَجْهُهُ / حَسَنٌ وَجْهًا / حَسَنٌ الْوَجْهَ / حَسَنُ الْوَجْهِ',
        translation: 'Zaid itu tampan wajahnya (dalam empat variasi susunan i’rab).',
        focusPart: 'وَجْهُهُ، وَجْهًا، الْوَجْهَ، الْوَجْهِ',
        analysis: 'وَجْهُهُ (Rafa’ = Fa’il), وَجْهًا (Nashab Nakirah = Tamyiz), الْوَجْهَ (Nashab Ma’rifah = Musyabbah bil-Maf’ul bihi), dan الْوَجْهِ (Jar = Mudhaf Ilaih).',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara mengidentifikasi jabatan ma’mul Shifah Musyabbahah:',
      steps: [
        'Kenali Shifah Musyabbahahnya (حَسَنٌ، كَرِيمٌ، طَاهِرٌ، شَدِيدٌ).',
        'Lihat harakat akhir ma’mulnya: Rafa’ -> Fa’il; Jar -> Mudhaf Ilaih.',
        'Jika Manshub, cek apakah Nakirah (-> Tamyiz) atau Ma’rifah (-> Musyabbah bil-Maf’ul bihi).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Empat Status Ma’mul Shifah Musyabbahah (Hal. 62–63):',
      tables: [
        {
          title: 'Identifikasi Jabatan Ma’mul Shifah Musyabbahah (Hal. 62–63)',
          headers: ['Harakat & Ciri Ma’mul', 'Jabatan I’rab', 'Contoh Kitab'],
          rows: [
            ['Marfu’', 'Fa’il bagi Shifah Musyabbahah', 'زَيْدٌ حَسَنٌ وَجْهُهُ'],
            ['Manshub + Nakirah', 'Tamyiz', 'زَيْدٌ حَسَنٌ وَجْهًا'],
            ['Manshub + Ma’rifah', 'Al-Musyabbah bil-Maf’ul bihi', 'زَيْدٌ حَسَنٌ الْوَجْهَ / وَجْهَهُ'],
            ['Majrur', 'Mudhaf Ilaih (Idhafah Lafzhiyyah)', 'زَيْدٌ حَسَنُ الْوَجْهِ'],
          ],
          takeaway: 'Hanya ma’mul Shifah Musyabbahah yang Manshub dan Ma’rifah-lah yang dinamai Al-Musyabbah bil-Maf’ul bihi.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyebut الْوَجْهَ pada حَسَنٌ الْوَجْهَ sebagai Maf’ul Bih hakiki atau Tamyiz',
        whyItHappens: 'Menganggap semua pelengkap kata sifat manshub itu Maf’ul Bih (padahal حَسُنَ fi’il lazim) atau Tamyiz (padahal الْوَجْهَ ber-Al / Ma’rifah).',
        correctForm: 'الْوَجْهَ berstatus Al-Musyabbah bil-Maf’ul bihi Manshub',
        howToAvoid: 'Ingat dua saringan: Tamyiz wajib Nakirah; Shifah Musyabbahah selalu Lazim — maka Manshub Ma’rifah di belakangnya wajib disebut Musyabbah bil-Maf’ul.',
      },
    ],
    ringkasan: {
      coreRule: 'Al-Musyabbah bil-Maf’ul bihi ialah Isim Ma’rifah yang dinashabkan oleh Shifah Musyabbahah (seperti حَسَنٌ الْوَجْهَ / وَجْهَهُ); berbeda dengan Fa’il (Marfu’), Tamyiz (Manshub Nakirah), dan Mudhaf Ilaih (Majrur).',
      keyTerms: ['Musyabbah bil-Maf’ul bihi', 'Shifah Musyabbahah', 'Ma’mul Ma’rifah', 'Tamyiz vs Fa’il'],
      mustRemember: [
        'Bila ma’mul manshubnya Nakirah (حَسَنٌ وَجْهًا) -> Tamyiz; bila Ma’rifah (حَسَنٌ الْوَجْهَ) -> Musyabbah bil-Maf’ul bihi.',
      ],
      preQuizChecklist: ['Siap membedakan ke-4 status i’rab ma’mul Shifah Musyabbahah.'],
    },
  },

  'mutammimah-hal': {
    chapterId: 'mutammimah-hal',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 63–64 (Bab al-Hal: Syarat Hal & Shahibul Hal + Rabith)',
    subTopics: [
      { id: 'n39-hal-syarat', title: 'Syarat Hal (Washf Nakirah Fadhlah) & Shahibul Hal (Ma’rifah + Musawwighat Nakirah)', sectionKey: 'B' },
      { id: 'n39-hal-bentuk', title: 'Tiga Bentuk Hal: Mufrad, Jumlah (Ismiyyah/Fi’liyyah + Rabith), & Syibhul Jumlah', sectionKey: 'C' },
      { id: 'n39-hal-rabith', title: 'Tiga Jenis Pengikat (Rabith) pada Hal Jumlah & Larangan Wawu pada Mudhari’ Positif', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 63–64 membedah Bab al-Hal (keterangan sifat/kondisi pelaku atau objek ketika pekerjaan terjadi), meliputi syarat Nakirah bagi Hal dan Ma’rifah bagi Shahibul Hal (beserta kapan Shahibul Hal boleh Nakirah), serta pembagian Hal menjadi Mufrad, Jumlah, dan Syibhul Jumlah.',
      importance:
        'Ayat Al-Qur’an penuh dengan struktur Hal Jumlah seperti وَالشَّمْسُ طَالِعَةٌ / وَقَدْ خَلَقَكُمْ أَطْوَارًا / لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَى / فَخَرَجَ مِنْهَا خَائِفًا. Memahami kapan Wawu Haliyyah wajib/boleh muncul dan bagaimana membedakan Hal dari Na’at ("Setelah Ma’rifah = Hal, setelah Nakirah = Sifat") adalah keahlian pokok pembaca kitab kuning.',
      disciplineRelation:
        'Berkontras langsung dengan Bab Tamyiz (Hal. 64–65) serta bersaudara erat dengan Bab Na’at dan Khabar.',
      prerequisites: ['Menguasai perbedaan Nakirah dan Ma’rifah serta jenis-jenis Jumlah dan Syibhul Jumlah.'],
    },
    konsepDasar: {
      summary: 'Hal ialah sifat (Isim Washf) yang NAKIRAH dan pelengkap (Fadhlah) untuk menerangkan keadaan Shahibul Hal yang pada asalnya MA’RIFAH saat peristiwa terjadi; dapat berbentuk Mufrad, Jumlah (wajib Rabith), maupun Syibhul Jumlah.',
      terms: [
        {
          termArabic: 'الْحَالُ وَصَاحِبُ الْحَالِ',
          termIndo: 'Hal (Keterangan Keadaan) & Shahibul Hal',
          definition: 'Hal menjelaskan kondisi atau posisi (seperti رَاكِبًا dalam جَاءَ زَيْدٌ رَاكِبًا), wajib Nakirah dan Musytaq (atau ditakwil musytaq); sedangkan Shahibul Hal ialah pemilik keadaan (زَيْدٌ), wajib Ma’rifah kecuali ada pemboleh (Musawwigh).',
        },
        {
          termArabic: 'رَابِطُ الْحَالِ الْجُمْلَةِ',
          termIndo: 'Tiga Pengikat (Rabith) Hal Jumlah',
          definition: 'Kalimat yang menjadi Hal wajib dihubungkan kepada Shahibul Hal oleh salah satu dari 3 pengikat: (1) Dhamir saja (اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ), (2) Wawu Haliyyah saja (لَئِنْ أَكَلَهُ الذِّئْبُ وَنَحْنُ عُصْبَةٌ), atau (3) Wawu + Dhamir bersama-sama (خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n39-rule-1',
        title: 'Kapan Shahibul Hal Boleh Nakirah, Hal Jamid Ditakwil, & Aturan Wawu Haliyyah',
        statement: 'وَلَا يَكُونُ الْحَالُ إِلَّا نَكِرَةً وَلَا يَكُونُ صَاحِبُهَا إِلَّا مَعْرِفَةً إِلَّا بِمُسَوِّغٍ، وَالْجُمْلَةُ الْوَاقِعَةُ حَالًا لَا بُدَّ فِيهَا مِنْ رَابِطٍ.',
        simpleExplanation: 'Empat kaidah penting halaman 63–64: (1) Bila Hal secara lafaz tampak Ma’rifah seperti جَاءَ زَيْدٌ وَحْدَهُ atau ادْخُلُوا الْأَوَّلَ فَالْأَوَّلَ, ditakwil menjadi Nakirah (مُنْفَرِدًا / مُتَرَتِّبِينَ); demikian pula bila berbentuk Isim Jamid (بِعْتُهُ يَدًا بِيَدٍ = مُنَاجَزَةً; كَرَّ عَلَيْهِ أَسَدًا = شُجَاعًا). (2) Shahibul Hal boleh Nakirah dengan 3 pemboleh utama: didahului Hal tersebut (لِمَيَّةَ مُوحِشًا طَلَلٌ), dikhususkan dengan sifat/idhafah (فِي أَرْبَعَةِ أَيَّامٍ سَوَاءً لِلسَّائِلِينَ), atau didahului Nafi/Istifham (وَمَا أَهْلَكْنَا مِنْ قَرْيَةٍ إِلَّا وَلَهَا كِتَابٌ). (3) Pada Hal Jumlah berupa Fi’il Mudhari’ positif (tanpa قَدْ) seperti جَاءَ زَيْدٌ يَضْحَكُ, TERLARANG memakai Wawu (hanya Dhamir saja!); bila ada Wawu sebelum Mudhari’ seperti وَتَظُنُّونَ, harus ditakdirkan Mubtada’ (وَهُمْ/وَأَنْتُمْ تَظُنُّونَ). (4) Pada Hal Jumlah Ismiyyah, umumnya memakai Wawu + Dhamir (وَأَنْتُمْ سُكَارَى) atau Wawu saja.',
        formingElements: [
          '3 Syarat Shahibul Hal boleh Nakirah: Hal mendahuluinya, ditakhshish (sifat/idhafah), atau sesudah Nafi/Istifham',
          '3 Bentuk Hal: Mufrad (فَخَرَجَ مِنْهَا خَائِفًا), Jumlah Ismiyyah/Fi’liyyah (+ Rabith), Syibhul Jumlah (فَخَرَجَ عَلَى قَوْمِهِ فِي زِينَتِهِ)',
          'Kaidah emas jumlah setelah kata benda: الْجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ (Jumlah pasca Nakirah = Na’at; pasca Ma’rifah = Hal)',
        ],
        processOrReason: 'Karena bila Shahibul Hal masih Nakirah murni tanpa pengkhususan lalu langsung disusul kata sifat Nakirah, pendengar akan otomatis menafsirkannya sebagai Na’at (sifat) alih-alih Hal; mendahulukan Hal mencegah kerancuan itu.',
        applicationConditions: 'Khusus Fi’il Madhi positif yang menjadi Hal wajib memakai قَدْ secara zhahir atau muqaddar (أَوْ جَاءُوكُمْ حَصِرَتْ صُدُورُهُمْ = قَدْ حَصِرَتْ).',
        relationToOtherTopics: 'Bandingkan struktur Hal Jumlah yang wajib punya Rabith dengan Khabar Jumlah (Hal. 37) dan Na’at Jumlah (Hal. 81).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَخَرَجَ مِنْهَا خَائِفًا / لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَى / فَخَرَجَ عَلَى قَوْمِهِ فِي زِينَتِهِ',
        translation: 'Maka keluarlah ia darinya dalam keadaan takut / Jangan dekati shalat dalam keadaan kalian mabuk / Maka ia keluar kepada kaumnya dalam kemegahannya.',
        focusPart: 'خَائِفًا (Mufrad), وَأَنْتُمْ سُكَارَى (Jumlah Ismiyyah), فِي زِينَتِهِ (Syibhul Jumlah)',
        analysis: 'Ketiganya Hal dengan Shahibul Hal Ma’rifah; pada وَأَنْتُمْ سُكَارَى pengikatnya adalah Wawu Haliyyah + Dhamir أَنْتُمْ sekaligus (jumlahnya bermahal Nashab).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengenali dan menganalisis Hal di dalam teks Arab:',
      steps: [
        'Ajukan pertanyaan "Bagaimana keadaannya saat perbuatan terjadi?" (مُتَعَلِّقْ pada Fa’il atau Maf’ul).',
        'Pastikan sifat penjelas berstatus Nakirah (atau ditakwil Nakirah) dan pemilik keadaannya (Shahibul Hal) Ma’rifah atau Nakirah bermusawwigh.',
        'Jika Hal berbentuk kalimat (Jumlah), identifikasi Rabithnya (Dhamir, Wawu, atau Wawu + Dhamir) dan hindari Wawu pada Mudhari’ positif langsung.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Tiga Bentuk Hal & Syarat Shahibul Hal (Hal. 63–64):',
      tables: [
        {
          title: 'Bentuk Hal dan Syarat Pengikatnya (Hal. 63–64)',
          headers: ['Bentuk Hal', 'Syarat / Pengikat (Rabith)', 'Contoh Kitab'],
          rows: [
            ['Hal Mufrad', 'Sifat Nakirah selaras gender & bilangan Shahibul Hal', 'فَخَرَجَ مِنْهَا خَائِفًا'],
            ['Hal Jumlah (Ismiyyah/Fi’liyyah)', 'Wajib Rabith: Dhamir / Wawu / keduanya (Mudhari’ positif: tanpa Wawu)', 'لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَى'],
            ['Hal Syibhul Jumlah', 'Zharf atau Jar-Majrur menggantung pada takdir كَائِنًا', 'فَخَرَجَ عَلَى قَوْمِهِ فِي زِينَتِهِ'],
          ],
          takeaway: 'Jumlah sesudah kata Ma’rifah yang lengkap kalamnya berkedudukan Hal (mahal Nashab); jumlah sesudah kata Nakirah murni berkedudukan Na’at.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai Hal Ma’rifah tanpa takwil, atau menyisipkan Wawu pada Mudhari’ positif langsung (جَاءَ زَيْدٌ وَيَضْحَكُ)',
        whyItHappens: 'Menyamakan Hal dengan Khabar atau tidak tahu larangan Wawu sebelum Fi’il Mudhari’ mutsbat.',
        correctForm: 'جَاءَ زَيْدٌ يَضْحَكُ (hanya dhamir mustatir sebagai Rabith) atau وَهُوَ يَضْحَكُ',
        howToAvoid: 'Jika ingin memakai Wawu bersama Mudhari’ positif, letakkan Dhamir Mubtada’ di tengahnya (وَهُوَ يَضْحَكُ).',
      },
    ],
    ringkasan: {
      coreRule: 'Hal ialah sifat Nakirah penjelas keadaan Shahibul Hal (yang asalnya Ma’rifah kecuali dengan Musawwighat); terdiri atas Mufrad, Jumlah (+ Rabith Wawu/Dhamir), dan Syibhul Jumlah.',
      keyTerms: ['Hal Nakirah', 'Shahibul Hal', 'Musawwighat', 'Rabith Jumlah', 'Wawu Haliyyah'],
      mustRemember: [
        'Kaidah kunci: Jumlah pasca Nakirah = Na’at; pasca Ma’rifah = Hal.',
        'Hal Fi’il Mudhari’ mutsbat langsung (جَاءَ زَيْدٌ يَضْحَكُ) hanya ber-rabith Dhamir tanpa Wawu.',
      ],
      preQuizChecklist: ['Siap membedakan Hal Mufrad, Jumlah (+ Rabith), Syibhul Jumlah, serta syarat Shahibul Hal.'],
    },
  },

  'mutammimah-tamyiz': {
    chapterId: 'mutammimah-tamyiz',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 64–65 (Bab at-Tamyiz: Tamyiz Dzat vs Tamyiz Nisbah)',
    subTopics: [
      { id: 'n40-tamyiz-dzat', title: 'Tamyiz Dzat / Mufrad (Luas, Takar, Timbang, & Bilangan 11–99)', sectionKey: 'B' },
      { id: 'n40-tamyiz-nisbah', title: 'Tamyiz Nisbah / Jumlah: Manqul (اشْتَعَلَ الرَّأْسُ شَيْبًا) vs Ghair Manqul', sectionKey: 'C' },
      { id: 'n40-tamyiz-kontras', title: 'Perbandingan Tegas: Tamyiz (Jamid) vs Hal (Musytaq)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 64–65 membedah Bab at-Tamyiz (kata benda Nakirah penjelas kesamaran kata atau nisbah kalimat), mencakup dua jenis besar: Tamyiz Dzat (penjelas ukuran/bilangan) dan Tamyiz Nisbah (penjelas kesamaran hubungan dalam kalimat seperti وَاشْتَعَلَ الرَّأْسُ شَيْبًا).',
      importance:
        'Mengapa setelah angka 11–99 (أَحَدَ عَشَرَ كَوْكَبًا / تِسْعٌ وَتِسْعُونَ نَعْجَةً) kata bendanya wajib tunggal Manshub, sementara setelah رِطْلٌ زَيْتًا boleh juga dijarkan dengan مِنْ atau Idhafah? Dan apa beda mendasarnya dari Hal? Bab ini menuntaskan seluruhnya.',
      disciplineRelation:
        'Terhubung erat dengan Bab ‘Adad (Hal. 94–95) untuk rincian angka dan Bab Hal (Hal. 63–64) untuk uji kontras.',
      prerequisites: ['Memahami definisi Isim Jamid vs Musytaq serta konsep Fa’il, Maf’ul, dan Mubtada’.'],
    },
    konsepDasar: {
      summary: 'Tamyiz ialah Isim Jamid (umumnya) yang NAKIRAH dan Manshub untuk menghilangkan kesamaran suatu kata benda tunggal (Tamyiz Dzat) atau kesamaran relasi dalam satu kalimat (Tamyiz Nisbah).',
      terms: [
        {
          termArabic: 'تَمْيِيزُ الذَّاتِ (الْمُفْرَدِ)',
          termIndo: 'Tamyiz Dzat (Penjelas Takaran/Bilangan)',
          definition: 'Menjelaskan kesamaran satu kata sebelumnya: (1) Ukuran luas/jarak (شِبْرٌ أَرْضًا), (2) Takaran/Kail (قَفِيزٌ بُرًّا), (3) Timbangan/Wazn (مَنَوَانِ سَمْنًا), dan (4) Bilangan ‘Adad 11–99 (أَحَدَ عَشَرَ كَوْكَبًا / عِشْرُونَ دِرْهَمًا).',
        },
        {
          termArabic: 'تَمْيِيزُ النِّسْبَةِ (الْجُمْلَةِ)',
          termIndo: 'Tamyiz Nisbah (Peralihan vs Non-Peralihan)',
          definition: 'Menjelaskan kesamaran maksud kalimat; terbagi Manqul (peralihan dari Fa’il: وَاشْتَعَلَ الرَّأْسُ شَيْبًا = اشتعل شيب الرأس; dari Maf’ul: وَفَجَّرْنَا الْأَرْضَ عُيُونًا; dari Mubtada’: أَنَا أَكْثَرُ مِنْكَ مَالًا) dan Ghair Manqul (امْتَلَأَ الْإِنَاءُ مَاءً / لِلَّهِ دَرُّهُ فَارِسًا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n40-rule-1',
        title: 'Hukum Idhafah/Min pada Tamyiz Dzat, Asal Peralihan Tamyiz Nisbah, & 4 Perbedaan dari Hal',
        statement: 'التَّمْيِيزُ اسْمٌ نَكِرَةٌ جَامِدٌ غَالِبًا مُفَسِّرٌ لِمَا انْبَهَمَ مِنَ الذَّوَاتِ أَوِ النِّسَبِ، وَلَا يَجُوزُ تَقْدِيمُهُ عَلَى عَامِلِهِ عَلَى الْأَصَحِّ.',
        simpleExplanation: 'Empat kaidah penting yang membedakan Tamyiz dari Hal dan menyempurnakan penggunaannya: (1) Tamyiz Dzat pasca takaran/timbangan/luas boleh dibaca Manshub (شِبْرٌ أَرْضًا), Majrur oleh Idhafah (شِبْرُ أَرْضٍ), atau Majrur oleh مِنْ (شِبْرٌ مِنْ أَرْضٍ) selama bukan bilangan; khusus bilangan 11–99 WAJIB tunggal Manshub! (2) Pada Tamyiz Nisbah Manqul dari Fa’il/Maf’ul/Mubtada’, Anda dapat mengecek keasliannya dengan mengembalikan kata Tamyiz tersebut ke depan: وَاشْتَعَلَ الرَّأْسُ شَيْبًا asalnya اشْتَعَلَ شَيْبُ الرَّأْسِ (Fa’il); وَفَجَّرْنَا الْأَرْضَ عُيُونًا asalnya فَجَّرْنَا عُيُونَ الْأَرْضِ (Maf’ul); أَنَا أَكْثَرُ مِنْكَ مَالًا asalnya مَالِي أَكْثَرُ مِنْ مَالِكَ (Mubtada’). (3) Tamyiz wajib Nakirah mutlak (menurut Bashrah) dan umumnya Isim Jamid (benda/zat bukan sifat); sedangkan Hal umumnya Musytaq dan terkadang tampak Ma’rifah untuk ditakwil. (4) Tamyiz tidak mendahului amilnya menurut pendapat ashah.',
        formingElements: [
          'Tamyiz Dzat 4 jenis: Misahah (luas), Kail (takar), Wazn (timbang), ‘Adad (11–99)',
          'Tamyiz Nisbah Manqul 3 asal: Fa’il (وَاشْتَعَلَ الرَّأْسُ شَيْبًا), Maf’ul (وَفَجَّرْنَا الْأَرْضَ عُيُونًا), Mubtada’ (أَنَا أَكْثَرُ مِنْكَ مَالًا)',
          'Kontras Hal vs Tamyiz: Hal = sifat/musytaq, menjelaskan bentuk/kondisi, boleh Jumlah/Syibhul Jumlah; Tamyiz = jamid, menjelaskan zat/jenis/nisbah, selalu Isim Mufrad',
        ],
        processOrReason: 'Mengapa Tamyiz selalu berbentuk Isim Mufrad dan tidak pernah Jumlah? Karena fungsinya menamai zat/jenis yang disamarkan, sedangkan penamaan jenis hanya dilakukan oleh kata benda tunggal.',
        applicationConditions: 'Pada susunan أَفْعَلُ التَّفْضِيلِ (lebih... daripada...), kata benda sesudahnya dibaca Manshub sebagai Tamyiz bila BUKAN sejenis dengan Mubtada’nya (أَنَا أَكْثَرُ مِنْكَ مَالًا — saya bukan harta!); bila sejenis (زَيْدٌ أَفْضَلُ رَجُلٍ — Zaid adalah seorang lelaki), maka wajib dijarkan dengan Idhafah!',
        relationToOtherTopics: 'Untuk tamyiz bilangan 3–10 (jamak majrur) dan 100/1000 (mufrad majrur), rinciannya dibahas di Bab ‘Adad (Hal. 94–95).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا / وَاشْتَعَلَ الرَّأْسُ شَيْبًا / أَنَا أَكْثَرُ مِنْكَ مَالًا',
        translation: 'Sungguh aku melihat sebelas bintang / Dan kepala telah dipenuhi uban / Aku lebih banyak darimu hartanya.',
        focusPart: 'كَوْكَبًا (Tamyiz ‘Adad), شَيْبًا (Manqul Fa’il), dan مَالًا (Manqul Mubtada’)',
        analysis: 'كَوْكَبًا Tamyiz Dzat pasca bilangan 11; شَيْبًا dan مَالًا adalah Tamyiz Nisbah yang dipindahkan dari kedudukan Fa’il dan Mubtada’ asli.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedakan Tamyiz dari Hal dan Maf’ul saat membaca teks:',
      steps: [
        'Cek apakah kata Manshub Nakirah berada tepat setelah ukuran (luas/takar/timbang/angka 11–99) -> pasti Tamyiz Dzat.',
        'Jika berada setelah kalimat lengkap yang maknanya masih samar ("lebih baik apa?" / "penuh oleh apa?") dan berupa Isim Jamid -> Tamyiz Nisbah.',
        'Bandingkan dengan Hal: bila berupa sifat pelaku saat beraksi ("dalam keadaan...") -> Hal; bila menyebut zat/unsur penjelas kadar/hubungan ("dari segi...") -> Tamyiz.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi Tamyiz vs Hal dan jenis-jenis Tamyiz (Hal. 64–65):',
      tables: [
        {
          title: 'Perbandingan Tegas: Hal vs Tamyiz (Hal. 63–65)',
          headers: ['Aspek Pembeda', 'Al-Hal (الْحَالُ)', 'At-Tamyiz (التَّمْيِيزُ)'],
          rows: [
            ['Asal Bentuk Kata', 'Umumnya Musytaq / Kata Sifat (رَاكِبًا، خَائِفًا)', 'Umumnya Jamid / Kata Benda Dasar (عَسَلًا، شَيْبًا، مَالًا)'],
            ['Bentuk Struktur', 'Bisa Mufrad, Jumlah, maupun Syibhul Jumlah', 'Selalu Isim Mufrad (tidak pernah Jumlah)'],
            ['Fungsi Makna', 'Menerangkan keadaan pelaku/objek ("dalam kondisi...")', 'Menghilangkan kesamaran zat/nisbah ("dari segi/berupa...")'],
            ['Kandungan Arti Huruf', 'Mengandung makna فِي ("dalam keadaan")', 'Mengandung makna مِنْ ("berupa / dari segi")'],
          ],
          takeaway: 'Pasca Isim Tafdhil (أَكْثَرُ/أَفْضَلُ): bila bukan sejenis dengan subjek maka Manshub Tamyiz (أَكْثَرُ مَالًا); bila sejenis maka Majrur Idhafah (أَفْضَلُ رَجُلٍ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'زَيْدٌ أَفْضَلُ رَجُلًا (menashabkan yang sejenis), atau mem-jamak-kan tamyiz angka 20 (عِشْرُونَ دَرَاهِمَ)',
        whyItHappens: 'Melupakan syarat sejenis pada Tafdhil dan aturan tamyiz angka 11–99 yang wajib Mufrad Manshub.',
        correctForm: 'زَيْدٌ أَفْضَلُ رَجُلٍ (Majrur Idhafah karena Zaid sejenis dengan lelaki) dan عِشْرُونَ دِرْهَمًا (Mufrad Manshub)',
        howToAvoid: 'Uji kesamaan jenis subjek dengan kata sesudah Tafdhil; untuk angka 11–99 selalu gunakan bentuk tunggal manshub.',
      },
    ],
    ringkasan: {
      coreRule: 'Tamyiz ialah Isim Jamid Nakirah Manshub untuk menghilangkan kesamaran zat (ukuran/bilangan 11–99) atau kesamaran nisbah (peralihan Fa’il/Maf’ul/Mubtada’ maupun non-peralihan); ia selalu berbentuk Isim Mufrad dan bermakna مِنْ.',
      keyTerms: ['Tamyiz Dzat', 'Tamyiz Nisbah', 'Manqul vs Ghair Manqul', 'Kontras Hal vs Tamyiz'],
      mustRemember: [
        'Tiga asal Tamyiz Nisbah Manqul: Fa’il (اشْتَعَلَ الرَّأْسُ شَيْبًا), Maf’ul (فَجَّرْنَا الْأَرْضَ عُيُونًا), dan Mubtada’ (أَنَا أَكْثَرُ مِنْكَ مَالًا).',
        'Bilangan 11–99 wajib diikuti Tamyiz Mufrad Manshub (أَحَدَ عَشَرَ كَوْكَبًا).',
      ],
      preQuizChecklist: ['Siap membedakan Tamyiz Dzat vs Nisbah serta membedakan Tamyiz dari Hal secara cepat.'],
    },
  },

  'mutammimah-mustatsna': {
    chapterId: 'mutammimah-mustatsna',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 66–69 (Bab al-Mustatsna: 8 Perangkat, إِلَّا, غَيْرُ/سِوَى, خَلَا/عَدَا/حَاشَا)',
    subTopics: [
      { id: 'n41-ist-illa', title: 'Tiga Kondisi Mustatsna dengan إِلَّا (Taam Mujab, Taam Manfi, Naqish Mufarragh)', sectionKey: 'B' },
      { id: 'n41-ist-ghair', title: 'Hukum غَيْرُ dan سِوَى (Mengambil Hukum Kata Setelah إِلَّا + Meng-jar-kan Mustatsna)', sectionKey: 'C' },
      { id: 'n41-ist-khala', title: 'Perbedaan خَلَا/عَدَا/حَاشَا Tanpa مَا (Nashab/Jar) vs Setelah مَا (Wajib Nashab) & Munqathi’', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 66–69 menguraikan tuntas Bab Istitsna’ (pengecualian): delapan perangkat pengecuali (إِلَّا، غَيْرُ، سِوَى/سُوَى/سَوَاءٌ، خَلَا، عَدَا، حَاشَا), tiga kondisi kalimat pada إِلَّا, aturan khusus غَيْرُ dan سِوَى, hingga kapan خَلَا dan عَدَا berstatus Fi’il (menashabkan) vs Huruf Jar (meng-jar-kan).',
      importance:
        'Kesalahan membaca harakat kata sesudah إِلَّا dalam Al-Qur’an maupun hadis (seperti فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا vs مَا فَعَلُوهُ إِلَّا قَلِيلٌ vs وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ) seluruhnya bersumber pada ketidaktahuan tiga kondisi Istitsna’ di halaman 66–67 ini!',
      disciplineRelation:
        'Menjadi bab penutup besar di jajaran Manshubat (Hal. 66–69) tepat sebelum memasuki Bab Makhfudhat (Hal. 69).',
      prerequisites: ['Membedakan kalimat positif (Mujab) vs negatif (Manfi: nafi/nahyi/istifham) dan adanya Mustatsna Minhu.'],
    },
    konsepDasar: {
      summary: 'Perangkat Istitsna’ berjumlah delapan dalam 3 golongan: (1) Huruf إِلَّا (hukum kata sesudahnya bergantung 3 kondisi kalimat); (2) Isim غَيْرُ/سِوَى (selalu meng-jar-kan Mustatsna dan lafaz غَيْرُ sendiri yang menerima i’rab kata sesudah إِلَّا); (3) Kata bermuka ganda خَلَا/عَدَا/حَاشَا (boleh Nashab sebagai Fi’il atau Jar sebagai Huruf bila tanpa مَا, dan wajib Nashab bila didahului مَا).',
      terms: [
        {
          termArabic: 'التَّامُّ الْمُوجَبُ / التَّامُّ الْمَنْفِيُّ / النَّاقِصُ الْمُفَرَّغُ',
          termIndo: 'Tiga Kondisi Istitsna’ dengan إِلَّا',
          definition: 'Taam Mujab = kalimat positif & Mustatsna Minhu disebut (WAJIB Nashab: قَامَ الْقَوْمُ إِلَّا زَيْدًا); Taam Manfi = kalimat nafi/nahyi/istifham & Mustatsna Minhu disebut (boleh Badal ikut minhu ATAU Nashab: مَا قَامَ الْقَوْمُ إِلَّا زَيْدٌ / إِلَّا زَيْدًا); Naqish Mufarragh = kalimat negatif & Mustatsna Minhu dibuang (mengikuti kebutuhan amil sebelum إِلَّا: مَا قَامَ إِلَّا زَيْدٌ / مَا رَأَيْتُ إِلَّا زَيْدًا / مَا مَرَرْتُ إِلَّا بِزَيْدٍ).',
        },
        {
          termArabic: 'الِاسْتِثْنَاءُ الْمُتَّصِلُ وَالْمُنْقَطِعُ',
          termIndo: 'Istitsna’ Muttashil vs Munqathi’',
          definition: 'Muttashil ialah Mustatsna sejenis bagian dari Mustatsna Minhu (قَامَ الْقَوْمُ إِلَّا زَيْدًا); Munqathi’ ialah Mustatsna BUKAN bagian/jenis dari Mustatsna Minhu (قَامَ الْقَوْمُ إِلَّا حِمَارًا / مَا لَهُمْ بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ) sehingga menurut Hijaz WAJIB Nashab meski kalimatnya negatif!',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n41-rule-1',
        title: 'Cara Menghitung I’rab إِلَّا, غَيْرُ/سِوَى, dan خَلَا/عَدَا/حَاشَا',
        statement: 'فَالْمُسْتَثْنَى بِإِلَّا يُنْصَبُ إِذَا كَانَ الْكَلَامُ تَامًّا مُوجَبًا، وَإِنْ كَانَ مَنْفِيًّا تَامًّا جَازَ فِيهِ الْبَدَلُ وَالنَّصْبُ، وَإِنْ كَانَ نَاقِصًا فَعَلَى حَسَبِ الْعَوَامِلِ... وَبِغَيْرٍ وَسِوًى مَجْرُورٌ لَا غَيْرُ.',
        simpleExplanation: 'Ada dua trik praktis paling akurat agar tidak pernah salah membaca bab Istitsna’: (1) Untuk إِلَّا pada Naqish Mufarragh (ketika di depan إِلَّا belum ada kelompok asal / Mustatsna Minhu), tutup dengan jari huruf nafi dan kata إِلَّا, lalu baca sisanya! Misalnya مَا ضَرَبْتُ إِلَّا زَيْدًا -> baca ضَرَبْتُ زَيْدًا (Maf’ul Bih = Manshub!). (2) Untuk غَيْرُ dan سِوَى: ingat kata setelahnya SELALU Majrur sebagai Mudhaf Ilaih (قَامَ الْقَوْمُ غَيْرَ زَيْدٍ); sedangkan lafaz غَيْرُ sendiri persis menggantikan tempat kata setelah إِلَّا — jadi pada Taam Mujab ia dibaca غَيْرَ (Manshub), pada Taam Manfi boleh غَيْرُ/غَيْرَ, dan pada Naqish sesuai amil (مَا قَامَ غَيْرُ زَيْدٍ). (3) Untuk خَلَا، عَدَا، حَاشَا: selama TIDAK diawali مَا Mashdariyyah, kata setelahnya boleh Manshub (karena dianggap Fi’il Madhi) atau Majrur (karena dianggap Huruf Jar); namun begitu muncul مَا di depannya (مَا خَلَا اللَّهَ / مَا عَدَا زَيْدًا), keduanya PASTI Fi’il sehingga kata setelahnya WAJIB Manshub!',
        formingElements: [
          'إِلَّا (3 kondisi): Taam Mujab (wajib Nashab: فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا), Taam Manfi (Badal/Nashab: مَا فَعَلُوهُ إِلَّا قَلِيلٌ / قَلِيلًا), Naqish (sesuai amil)',
          'غَيْرُ & سِوَى/سُوَى/سَوَاءٌ: Mudhaf -> kata sesudahnya wajib Majrur; i’rab غَيْرُ sendiri ikut 3 kondisi di atas (سِوَى ber-harakat muqaddarah)',
          'خَلَا/عَدَا/حَاشَا tanpa مَا: boleh Nashab (Fi’il) atau Jar (Huruf Jar)',
          'مَا خَلَا / مَا عَدَا (+ مَا): WAJIB Nashab (karena مَا Mashdariyyah hanya masuk pada Fi’il!)',
        ],
        processOrReason: 'Karena مَا Mashdariyyah hanya boleh masuk pada kata kerja (Fi’il), maka keberadaannya di depan خَلَا dan عَدَا memastikan keduanya berstatus Fi’il (bukan huruf jar), sehingga objek di belakangnya harus Manshub sebagai Maf’ul Bih.',
        applicationConditions: 'Catatan kitab: Mustatsna Munqathi’ (seperti مَا لَهُمْ بِهِ مِنْ عِلْمٍ إِلَّا اتِّبَاعَ الظَّنِّ — prasangka bukan bagian dari ilmu!) menurut jumhur ulama Hijaz wajib dibaca Nashab meskipun kalimatnya negatif (Taam Manfi), sedangkan Bani Tamim membolehkan Badal jika memungkinkan.',
        exceptions: 'Dalam hadis/syair klasik, حَاشَا sangat jarang diawali مَا dibandingkan خَلَا dan عَدَا.',
        relationToOtherTopics: 'Ketika إِلَّا dipakai dalam Naqish Mufarragh bersama kalimat positif yang mustahil secara bahasa, di Al-Qur’an ia selalu hadir bersama Nafi, Nahyi, atau Istifham Inkari (هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ = مَا جَزَاءُ...!).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا / مَا فَعَلُوهُ إِلَّا قَلِيلٌ / قَامَ الْقَوْمُ مَا خَلَا زَيْدًا',
        translation: 'Maka mereka meminumnya kecuali sedikit / Mereka tidak melakukannya kecuali sedikit / Kaum itu berdiri selain Zaid.',
        focusPart: 'إِلَّا قَلِيلًا (Taam Mujab), إِلَّا قَلِيلٌ (Taam Manfi Badal), dan مَا خَلَا زَيْدًا (Wajib Nashab)',
        analysis: 'قَلِيلًا pertama wajib Nashab (Muttashil Taam Mujab); قَلِيلٌ kedua mengikuti Wau sebagai Badal Marfu’ (Taam Manfi); زَيْدًا wajib Nashab karena didahului مَا Mashdariyyah sebelum خَلَا.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat menentukan i’rab dalam Bab Istitsna’:',
      steps: [
        'Identifikasi perangkatnya: إِلَّا, غَيْرُ/سِوَى, atau خَلَا/عَدَا/حَاشَا.',
        'Jika إِلَّا: cek apakah kalimat positif/negatif & apakah Mustatsna Minhu ada; jika Taam Mujab -> wajib Nashab; Taam Manfi Muttashil -> Badal (utama) atau Nashab; Naqish -> hapus nafi + إِلَّا lalu i’rab normal.',
        'Jika غَيْرُ/سِوَى -> jarkan kata di belakangnya dan pindahkan i’rab إِلَّا ke kata غَيْرُ/سِوَى; jika خَلَا/عَدَا -> cek apakah ada مَا (ada مَا = Wajib Nashab; tanpa مَا = boleh Nashab/Jar).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 8 Perangkat Istitsna’ (Hal. 66–69):',
      tables: [
        {
          title: 'Aturan Lengkap Delapan Perangkat Istitsna’ (Hal. 66–69)',
          headers: ['Perangkat', 'Kondisi / Syarat', 'Hukum Kata Sesudahnya', 'Contoh Kitab'],
          rows: [
            ['إِلَّا', 'Taam Mujab (atau Munqathi’ Hijaz)', 'WAJIB Nashab', 'فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا'],
            ['إِلَّا', 'Taam Manfi Muttashil', 'Badal ikut Minhu (utama) / Nashab', 'مَا فَعَلُوهُ إِلَّا قَلِيلٌ / قَلِيلًا'],
            ['إِلَّا', 'Naqish Mufarragh (tak ada Minhu)', 'Mengikuti kebutuhan amil sebelum إِلَّا', 'وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ'],
            ['غَيْرُ / سِوَى', 'Semua kondisi', 'Kata sesudah WAJIB Majrur; غَيْرُ ambil i’rab', 'قَامَ الْقَوْمُ غَيْرَ زَيْدٍ'],
            ['خَلَا / عَدَا / حَاشَا', 'Tanpa مَا vs Dengan مَا', 'Tanpa مَا: Nashab/Jar; Dengan مَا: WAJIB Nashab', 'خَلَا زَيْدٍ/زَيْدًا vs مَا خَلَا زَيْدًا'],
          ],
          takeaway: 'Trik tutup nafi + إِلَّا hanya berlaku untuk kondisi Naqish Mufarragh (yang belum memiliki Mustatsna Minhu).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مَا خَلَا زَيْدٍ (meng-jar-kan sesudah مَا خَلَا) atau menashabkan رَسُولًا pada وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ',
        whyItHappens: 'Lupa bahwa مَا Mashdariyyah mengunci خَلَا sebagai Fi’il dan lupa mengenali Naqish Mufarragh (tidak ada Mustatsna Minhu sebelum إِلَّا).',
        correctForm: 'مَا خَلَا زَيْدًا (wajib Nashab) dan وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ (Khabar Marfu’)',
        howToAvoid: 'Cek dua hal: apakah ada مَا sebelum خَلَا/عَدَا, dan apakah kelompok asal (Mustatsna Minhu) disebut sebelum إِلَّا.',
      },
    ],
    ringkasan: {
      coreRule: 'Mustatsna memakai 8 perangkat: إِلَّا (Taam Mujab wajib nashab, Taam Manfi badal/nashab, Naqish sesuai amil), غَيْرُ/سِوَى (meng-jar-kan mustatsna), serta خَلَا/عَدَا/حَاشَا (nashab/jar tanpa مَا, wajib nashab dengan مَا).',
      keyTerms: ['Taam Mujab', 'Taam Manfi', 'Naqish Mufarragh', 'Munqathi’', 'غَيْرُ / سِوَى', 'مَا خَلَا'],
      mustRemember: [
        'Bila Munqathi’ (seperti إِلَّا اتِّبَاعَ الظَّنِّ), jumhur Hijaz mewajibkan Nashab meski kalimatnya negatif.',
        'مَا خَلَا dan مَا عَدَا wajib menashabkan kata sesudahnya.',
      ],
      preQuizChecklist: ['Siap menentukan i’rab semua jenis Mustatsna pada إِلَّا, غَيْرُ/سِوَى, dan خَلَا/عَدَا/حَاشَا.'],
    },
  },

  'mutammimah-makhfudhat': {
    chapterId: 'mutammimah-makhfudhat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 69–72 (Bab Makhfudhat al-Asma’: 20 Huruf Jar & Maknanya)',
    subTopics: [
      { id: 'n42-makhfudh-3', title: 'Tiga Penyebab Isim Dibaca Khafadh/Jar (Huruf Jar, Idhafah, & Tabi’)', sectionKey: 'B' },
      { id: 'n42-makhfudh-20', title: 'Inventarisasi 20 Huruf Jar dan Rincian Makna Utamanya', sectionKey: 'C' },
      { id: 'n42-makhfudh-khas', title: 'Kekhususan رُبَّ (Nakirah), مُذْ/مُنْذُ (Zaman), dan Huruf Qasam (وَ/بِـ/تَـ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 69–72 membuka bagian ketiga sintaksis Arab: Makhfudhat al-Asma’ (Isim-Isim yang wajib dibaca Jar/Khafadh), diawali pembagian 3 jenis Makhfudh serta ulasan terperinci seluruh 20 Huruf Jar beserta makna dan kekhususan masing-masing.',
      importance:
        'Dalam bahasa Arab klasik, satu huruf jar saja — seperti مِنْ، إِلَى، عَنْ، عَلَى، فِي، ب، ل، رُبَّ — membawa nuansa makna teologis dan hukum yang berbeda (misal مِنْ untuk sebagian vs permulaan vs penjelas jenis). Tambahan huruf seperti مُذْ، مُنْذُ، وَاوُ رُبَّ، dan تَاءُ الْقَسَمِ juga kerap menjebak pelajar jika tidak dipetakan syaratnya.',
      disciplineRelation:
        'Langsung bersambung ke bab berikutnya tentang Makhfudh sebab Idhafah (Hal. 72–73) dan Bab Tawabi’ (Hal. 79–89).',
      prerequisites: ['Menguasai tiga tanda Khafadh (Kasrah, Ya’, & Fathah pada Hal. 10–11).'],
    },
    konsepDasar: {
      summary: 'Isim dibaca Khafadh/Jar hanya karena salah satu dari 3 sebab: (1) didahului Huruf Jar (20 huruf), (2) menjadi Mudhaf Ilaih (Idhafah), atau (3) mengikuti Isim Majrur (Tawabi’). Sebagian huruf jar berlaku umum bagi Zhahir & Dhamir, sebagian lain khusus untuk Isim Zhahir tertentu.',
      terms: [
        {
          termArabic: 'حُرُوفُ الْجَرِّ الْعِشْرُونَ',
          termIndo: 'Dua Puluh Huruf Jar Menurut Mutammimah',
          definition: 'مِنْ، إِلَى، حَتَّى، خَلَا، حَاشَا، عَدَا، فِي، عَنْ، عَلَى، مُذْ، مُنْذُ، رُبَّ، اللَّامُ، كَيْ، الْوَاوُ، التَّاءُ، الْكَافُ، الْبَاءُ، لَعَلَّ (Uqail), dan مَتَى (Hudzail).',
        },
        {
          termArabic: 'وَاوُ رُبَّ وَتَاءُ الْقَسَمِ',
          termIndo: 'Wawu Rubba & Ta’ Qasam',
          definition: 'Wawu di awal kalimat diikuti Isim Nakirah Majrur menyimpan رُبَّ yang dibuang (وَلَيْلٍ كَمَوْجِ الْبَحْرِ); sedangkan Ta’ Qasam (تَـ) hanya masuk pada Lafzul Jalalah (تَاللَّهِ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n42-rule-1',
        title: 'Pembagian Huruf Jar: Khusus Isim Zhahir Tertentu vs Berlaku Umum pada Zhahir & Dhamir',
        statement: 'الْمَخْفُوضَاتُ ثَلَاثَةُ أَنْوَاعٍ: مَخْفُوضٌ بِالْحَرْفِ، وَمَخْفُوضٌ بِالْإِضَافَةِ، وَتَابِعٌ لِلْمَخْفُوضِ... وَمِنْ حُرُوفِ الْجَرِّ مَا لَا يَجُرُّ إِلَّا الظَّاهِرَ.',
        simpleExplanation: 'Dari 20 huruf jar yang dicatat kitab (termasuk 2 dialek langka لَعَلَّ dan مَتَى), sebagian besar (مِنْ، إِلَى، عَنْ، عَلَى، فِي، الْبَاءُ، اللَّامُ) bisa masuk baik pada Isim Zhahir maupun Dhamir (مِنْكَ / مِنْ زَيْدٍ). Sebaliknya, ada 7 huruf khusus hanya meng-jar-kan Isim Zhahir (tidak boleh Dhamir): (1) مُذْ dan مُنْذُ khusus Isim Zaman (مُذْ يَوْمِ الْجُمُعَةِ); (2) حَتَّى (حَتَّى مَطْلَعِ الْفَجْرِ); (3) الْكَافُ tasybih (كَالْبَدْرِ); (4) وَاوُ الْقَسَمِ (وَاللَّهِ / وَالتِّينِ); (5) تَاءُ الْقَسَمِ khusus Lafzul Jalalah (تَاللَّهِ لَأَكِيدَنَّ أَصْنَامَكُمْ); (6) رُبَّ khusus Isim Nakirah dengan makna sedikit/banyak (رُبَّ رَجُلٍ كَرِيمٍ لَقِيتُهُ); (7) كَيْ Ta’liliah saat masuk pada مَا istifham atau Mashdar.',
        formingElements: [
          'Makna مِنْ: Ibtida’ (من المسجد الحرام), Tab’idh (منهم), Bayan (من الأوثان)',
          'Makna إِلَى & حَتَّى: Intiha’/batas akhir (إلى المسجد الأقصى / حتى مطلع الفجر)',
          'Makna فِي (Zharfiyyah), عَنْ (Mujawazah), عَلَى (Isti’la’), الْبَاءُ (Ilshaq/Isti’anah/Sababiyyah/Qasam), اللَّامُ (Milk/Ikhtishash/Ta’lil), الْكَافُ (Tasybih)',
          'Huruf Qasam: الْبَاءُ (masuk Zhahir & Dhamir: بِاللَّهِ/بِكَ), الْوَاوُ (Zhahir saja: وَاللَّهِ), التَّاءُ (khusus اللَّهِ/رَبِّ الْكَعْبَةِ: تَاللَّهِ)',
        ],
        processOrReason: 'Karena huruf sumpah Ta’ lebih lemah pengamalannya daripada Wawu dan Ba’, ia dikhususkan pada nama Allah yang agung agar mudah dikenali maksud sumpahnya.',
        applicationConditions: 'Jika ditemukan مُذْ atau مُنْذُ diikuti Isim MARFU’ (مُذْ يَوْمَانِ / مُذْ يَوْمُ الْجُمُعَةِ), maka statusnya bukan Huruf Jar melainkan Isim Mubtada’/Khabar (awal waktu = أَوَّلُ ذَلِكَ يَوْمَانِ).',
        exceptions: 'Pada syair Arab yang sangat jarang, Kaf Tasybih pernah masuk ke dhamir, namun kaidah bakunya khusus Isim Zhahir.',
        relationToOtherTopics: 'Untuk kata setelah رُبَّ yang berupa huruf Wawu saja (وَلَيْلٍ...), Wawu itu bukan yang meng-jar-kan melainkan hanya penganti tempatnya رُبَّ yang dibuang.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'سُبْحَانَ الَّذِي أَسْرَى بِعَبْدِهِ لَيْلًا مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى / تَاللَّهِ / رُبَّ رَجُلٍ صَالِحٍ لَقِيتُ',
        translation: 'Maha Suci Dzat yang memperjalankan hamba-Nya pada malam hari dari Masjidil Haram ke Masjidil Aqsha / Demi Allah / Betapa sedikit/banyak lelaki shalih yang aku temui.',
        focusPart: 'مِنَ، إِلَى، تَاللَّهِ، رُبَّ رَجُلٍ',
        analysis: 'مِنَ bermakna Ibtida’ Ghayah dan إِلَى bermakna Intiha’ Ghayah; تَاللَّهِ memakai Ta’ Qasam khusus Lafzul Jalalah; رُبَّ khusus meng-jar-kan Nakirah (رَجُلٍ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi huruf jar dan kedudukan katanya:',
      steps: [
        'Kenali apakah kata didahului salah satu dari 20 huruf jar.',
        'Pastikan maknanya sesuai konteks (Ibtida’, Intiha’, Zharfiyyah, Sababiyyah, Tasybih, Qasam, dll.).',
        'Periksa kekhususannya: bila رُبَّ -> harus Nakirah; bila تَـ Qasam -> khusus Allah; bila مُذْ/مُنْذُ diikuti Majrur -> Huruf Jar (jika diikuti Marfu’ -> Mubtada’/Khabar).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta klasifikasi 3 Huruf Qasam dan huruf jar khusus (Hal. 69–72):',
      tables: [
        {
          title: 'Kekhususan Huruf Jar Utama (Hal. 69–72)',
          headers: ['Huruf Jar', 'Cakupan Sasaran', 'Makna / Syarat Utama', 'Contoh Kitab'],
          rows: [
            ['مِنْ، إِلَى، عَنْ، عَلَى، فِي، اللَّامُ، الْبَاءُ', 'Isim Zhahir & Dhamir', 'Permulaan, tujuan, melampaui, atas, dalam, milik, sebab', 'مِنَ الْمَسْجِدِ / بِكَ / لِلَّهِ'],
            ['حَتَّى، الْكَافُ، الْوَاوُ (قَسَمٍ)', 'Khusus Isim Zhahir', 'Batas akhir, penyerupaan, sumpah', 'حَتَّى مَطْلَعِ الْفَجْرِ / كَالْبَدْرِ / وَالشَّمْسِ'],
            ['التَّاءُ (قَسَمٍ)', 'Khusus Lafzul Jalalah (terjarang الرَّبّ)', 'Sumpah takjub/penegasan', 'تَاللَّهِ تَفْتَأُ تَذْكُرُ يُوسُفَ'],
            ['رُبَّ (dan وَاوُ رُبَّ)', 'Khusus Isim Nakirah Zhahir', 'Menyatakan banyak/sedikit (Taqlil/Taktsir)', 'رُبَّ رَجُلٍ كَرِيمٍ / وَلَيْلٍ...'],
            ['مُذْ / مُنْذُ', 'Khusus Isim Zaman Zhahir', 'Bermakna مِنْ atau فِي (jika majrur); jika marfu’ -> Isim', 'مَا رَأَيْتُهُ مُذْ يَوْمِ الْجُمُعَةِ'],
          ],
          takeaway: 'Perbedaan tiga huruf sumpah: الْبَاءُ (paling umum: Zhahir, Dhamir, dan boleh bersama fi’il sumpah); الْوَاوُ (Zhahir saja); التَّاءُ (khusus Allah).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai رُبَّ pada kata Ma’rifah (رُبَّ زَيْدٍ), atau memakai تَـ Qasam pada selain nama Allah (تَالْقَمَرِ), atau menyangka مُذْ يَوْمَانِ majrur',
        whyItHappens: 'Melupakan syarat Nakirah pada رُبَّ, kekhususan Lafzul Jalalah pada تَـ, dan status Isim pada مُذْ bila kata sesudahnya Marfu’.',
        correctForm: 'رُبَّ رَجُلٍ (Nakirah), وَالْقَمَرِ / تَاللَّهِ, serta مُذْ يَوْمَانِ (مُذْ sebagai Isim Mubtada’)',
        howToAvoid: 'Cek tiga syarat pembatas tersebut setiap menjumpai رُبَّ، تَـ، dan مُذْ/مُنْذُ.',
      },
    ],
    ringkasan: {
      coreRule: 'Makhfudhat terbagi 3 sebab: Huruf Jar (20 huruf), Idhafah, dan Tawabi’; di antara 20 huruf jar ada yang umum (Zhahir & Dhamir) dan yang khusus (رُبَّ untuk Nakirah, مُذْ/مُنْذُ untuk Zaman, تَـ untuk Allah, وَ/كَـ/حَتَّى untuk Zhahir).',
      keyTerms: ['3 Makhfudhat', '20 Huruf Jar', '3 Huruf Qasam', 'رُبَّ Nakirah', 'مُذْ / مُنْذُ'],
      mustRemember: [
        'Tiga huruf sumpah: Ba’ (paling luas: Zhahir & Dhamir), Wawu (Zhahir saja), Ta’ (khusus Allah).',
        'مُذْ/مُنْذُ diikuti Majrur = Huruf Jar; diikuti Marfu’ = Isim.',
      ],
      preQuizChecklist: ['Siap mengenali fungsi makna 20 huruf jar beserta syarat khusus masing-masing.'],
    },
  },

  'mutammimah-makhfudh-idhafah': {
    chapterId: 'mutammimah-makhfudh-idhafah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 72–73 (Bab al-Makhfudh bil-Idhafah: Maknawiyah vs Lafzhiyyah)',
    subTopics: [
      { id: 'n43-idhafah-buang', title: 'Kewajiban Membuang Tanwin & Nun Tatsniyah/Jamak pada Mudhaf', sectionKey: 'B' },
      { id: 'n43-idhafah-3takdir', title: 'Tiga Takdir Huruf Jar pada Idhafah Maknawiyah (لِـ، مِنْ، فِي)', sectionKey: 'C' },
      { id: 'n43-idhafah-lafzh', title: 'Idhafah Maknawiyah (Memakrifahkan/Takhshish) vs Lafzhiyyah (Sekadar Meringankan)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 72–73 memaparkan sebab kedua Isim dibaca Khafadh/Jar: menjadi Mudhaf Ilaih (Idhafah), meliputi perubahan fisik pada kata pertama (pembuangan tanwin & Nun tatsniyah/jamak), 3 makna huruf jar tersirat (لِـ، مِنْ، فِي), dan pembedaan mendasar antara Idhafah Maknawiyah dan Idhafah Lafzhiyyah.',
      importance:
        'Mengapa kita membaca تَبَّتْ يَدَا أَبِي لَهَبٍ (buang Nun dari يَدَانِ), مُرْسِلُو النَّاقَةِ (buang Nun dari مُرْسِلُونَ), dan الضَّارِبُ زَيْدٍ atau حَسَنُ الْوَجْهِ boleh memakai ال di kata pertama padahal غُلَامُ زَيْدٍ dilarang memakai ال (tidak boleh الْغُلَامُ زَيْدٍ)? Seluruh jawabannya ada pada pembedaan Idhafah Maknawiyah vs Lafzhiyyah di halaman 72–73!',
      disciplineRelation:
        'Menghubungkan Bab Ma’rifah Mudhaf (Hal. 30) dan Bab Musyabbah bil-Maf’ul (Hal. 62) serta Bab Isim ‘Amilah (Hal. 89–92).',
      prerequisites: ['Menguasai tanda Tatsniyah/Jamak Mudzakkar serta perbedaan Isim Jamid vs Sifat Musytaq (Fa’il/Maf’ul/Shifah).'],
    },
    konsepDasar: {
      summary: 'Pada setiap susunan Idhafah, Mudhaf wajib membuang tanwin dan Nun tatsniyah/jamak serta menjadi bebas dari ال (kecuali 5 tempat pada Idhafah Lafzhiyyah); Idhafah Maknawiyah menyimpan makna salah satu dari 3 huruf jar (لِـ، مِنْ، فِي) dan memberi faedah ta’rif/takhshish, sedangkan Idhafah Lafzhiyyah hanya bertujuan meringankan lafaz.',
      terms: [
        {
          termArabic: 'الْإِضَافَةُ الْمَعْنَوِيَّةُ وَتَقْدِيرُهَا (اللَّامُ، مِنْ، فِي)',
          termIndo: 'Idhafah Maknawiyah & Tiga Takdir Maknanya',
          definition: 'Penyandaran selain sifat kepada ma’mulnya yang memberi efek Ma’rifah (bila Mudhaf Ilaih Ma’rifah) atau Takhshish (bila Nakirah) serta menakdirkan 3 huruf jar: (1) فِي jika Mudhaf Ilaih wadah waktu/tempat (مَكْرُ اللَّيْلِ، صَاحِبَيِ السِّجْنِ); (2) مِنْ jika Mudhaf Ilaih bahan pembuat & sah dijadikan khabar (خَاتَمُ حَدِيدٍ = خَاتَمٌ مِنْ حَدِيدٍ); (3) اللَّامُ untuk kepemilikan/pengkhususan di selain dua kasus itu (غُلَامُ زَيْدٍ = غُلَامٌ لِزَيْدٍ).',
        },
        {
          termArabic: 'الْإِضَافَةُ اللَّفْظِيَّةُ',
          termIndo: 'Idhafah Lafzhiyyah (Sekadar Peringanan Lafaz)',
          definition: 'Bila Mudhaf adalah sifat (Isim Fa’il/Maf’ul bermakna hal/istiqbal atau Shifah Musyabbahah) dan Mudhaf Ilaihnya adalah ma’mulnya (Fa’il/Maf’ul-nya), seperti هَذَا ضَارِبُ زَيْدٍ الْآنَ / مَعْمُورُ الدَّارِ / حَسَنُ الْوَجْهِ. Ia tidak memakrifahkan Mudhaf (boleh jadi Na’at bagi Nakirah!) dan boleh memakai ال di kata pertama dalam syarat tertentu.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n43-rule-1',
        title: 'Kapan Boleh Memasukkan ال pada Mudhaf (Lima Kasus Idhafah Lafzhiyyah)',
        statement: 'وَالْإِضَافَةُ قِسْمَانِ: مَعْنَوِيَّةٌ... وَلَفْظِيَّةٌ وَهِيَ أَنْ يَكُونَ الْمُضَافُ وَصْفًا مُضَافًا إِلَى مَعْمُولِهِ؛ وَلَا تَجْتَمِعُ أَلْ وَالْإِضَافَةُ إِلَّا فِي الْمُضَافِ فِي الْإِضَافَةِ اللَّفْظِيَّةِ بِشُرُوطٍ.',
        simpleExplanation: 'Aturan wajib saat menyambungkan dua kata menjadi Idhafah: (1) Hapus tanwin (غُلَامٌ + زَيْدٍ -> غُلَامُ زَيْدٍ) dan hapus Nun tatsniyah/jamak mudzakkar (غُلَامَانِ + زَيْدٍ -> غُلَامَا زَيْدٍ; مُسْلِمُونَ + مِصْرَ -> مُسْلِمُو مِصْرَ). (2) Pada Idhafah Maknawiyah, HARAM memberi ال di kata pertama (tak boleh الْغُلَامُ زَيْدٍ). (3) Pada Idhafah Lafzhiyyah, membuang tanwin hanya untuk meringankan ucapan (tidak memakrifahkan Mudhaf — terbukti boleh mensifati kata Nakirah: هَدْيًا بَالِغَ الْكَعْبَةِ!). Oleh karena tidak terjadi benturan dua alat ma’rifah, maka ال BOLEH masuk ke Mudhaf pada Idhafah Lafzhiyyah apabila Mudhaf Ilaihnya (a) juga ber-Al (الضَّارِبُ الرَّجُلِ), (b) mudhaf ke kata ber-Al (الضَّارِبُ رَأْسِ الرَّجُلِ), (c) mudhaf ke dhamir yang merujuk ke kata ber-Al (الرَّجُلُ الضَّارِبُ غُلَامِهِ), atau (d) Mudhafnya sendiri berbentuk Tatsniyah/Jamak Mudzakkar Salim (الضَّارِبَا زَيْدٍ / الْمُقِيمِي الصَّلَاةِ!).',
        formingElements: [
          '3 Takdir Idhafah Maknawiyah: (1) فِي (وَصَاحِبَيِ السِّجْنِ / مَكْرُ اللَّيْلِ), (2) مِنْ (خَاتَمُ حَدِيدٍ / ثَوْبُ خَزٍّ), (3) لِـ (بَيْتُ اللَّهِ / كِتَابُ زَيْدٍ — terbanyak)',
          'Ciri cepat Idhafah Lafzhiyyah: kata pertama Isim Fa’il / Isim Maf’ul (hal/istiqbal) / Shifah Musyabbahah + kata kedua Fa’il/Maf’ulnya',
          'Bentuk pemeliharaan Nun pada Jamak Muannats? Nun pada Jamak Muannats TIDAK ada; Nun pada Tatsniyah & Jamak Mudzakkar WAJIB dibuang (يَدَا أَبِي لَهَبٍ / غَيْرُ مُحِلِّي الصَّيْدِ)',
        ],
        processOrReason: 'Karena Isim Fa’il ضَارِبُ زَيْدٍ yang bermakna sekarang/akan datang sejatinya masih berstatus Nakirah (sama seperti يَضْرِبُ زَيْدًا), ia boleh dimasuki ال Maushulah tanpa terjadi penumpukan dua ta’rif.',
        applicationConditions: 'Jika Isim Fa’il bermakna LAMPAU (seperti هَذَا ضَارِبُ زَيْدٍ أَمْسِ), maka sifat amalnya gugur sehingga berubah menjadi Idhafah Maknawiyah (memakrifahkan Mudhaf dan haram memakai ال bersama Idhafah!).',
        relationToOtherTopics: 'Contoh Ayat Al-Qur’an هَدْيًا بَالِغَ الْكَعْبَةِ membuktikan Idhafah Lafzhiyyah tetap Nakirah karena بَالِغَ الْكَعْبَةِ menjadi Na’at dari هَدْيًا yang Nakirah!',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'هَدْيًا بَالِغَ الْكَعْبَةِ / الضَّارِبَا زَيْدٍ / تَبَّتْ يَدَا أَبِي لَهَبٍ / خَاتَمُ حَدِيدٍ',
        translation: 'Hewan kurban yang sampai ke Ka’bah / Dua orang yang memukul Zaid / Celakalah kedua tangan Abu Lahab / Cincin dari besi.',
        focusPart: 'بَالِغَ الْكَعْبَةِ, الضَّارِبَا زَيْدٍ, يَدَا أَبِي لَهَبٍ, خَاتَمُ حَدِيدٍ',
        analysis: 'بَالِغَ الْكَعْبَةِ Idhafah Lafzhiyyah sehingga tetap Nakirah (sah jadi Na’at هَدْيًا); الضَّارِبَا زَيْدٍ boleh ber-Al karena Mudhaf Tatsniyah pada Idhafah Lafzhiyyah; يَدَا membuang Nun dari يَدَانِ; خَاتَمُ حَدِيدٍ bermakna مِنْ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai susunan Idhafah:',
      steps: [
        'Pastikan kata pertama sudah membuang tanwin dan Nun tatsniyah/jamaknya.',
        'Cek jenis kata pertama: bila bukan sifat (jamid) atau sifat bermakna lampau -> Idhafah Maknawiyah (tentukan takdirnya: فِي untuk waktu/tempat, مِنْ untuk bahan, atau لِـ untuk lainnya).',
        'Jika kata pertama sifat (Isim Fa’il/Maf’ul hal-istiqbal atau Shifah Musyabbahah) disandarkan ke ma’mulnya -> Idhafah Lafzhiyyah (tidak memakrifahkan & boleh memakai ال pada 5 syarat kitab).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi Idhafah Maknawiyah vs Idhafah Lafzhiyyah (Hal. 72–73):',
      tables: [
        {
          title: 'Perbedaan Idhafah Maknawiyah vs Lafzhiyyah (Hal. 72–73)',
          headers: ['Aspek', 'Idhafah Maknawiyah (الْمَحْضَةُ)', 'Idhafah Lafzhiyyah (غَيْرُ الْمَحْضَةِ)'],
          rows: [
            ['Bentuk Mudhaf', 'Kata benda biasa / Sifat bermakna lampau', 'Sifat (Fa’il/Maf’ul hal-istiqbal atau Shifah Musyabbahah)'],
            ['Faedah', 'Memakrifahkan (bila ke Ma’rifah) / Takhshish (bila ke Nakirah)', 'Sekadar meringankan ucapan (tidak memakrifahkan)'],
            ['Takdir Huruf Jar', 'Menyimpan makna لِـ، مِنْ، atau فِي', 'Tidak menakdirkan huruf jar (hanya menyandarkan ke ma’mul)'],
            ['Masuknya ال pada Mudhaf', 'DILARANG mutlak', 'BOLEH pada kondisi tertentu (misal Tatsniyah/Jamak/Mudhaf Ilaih ber-Al)'],
            ['Contoh Kitab / Ayat', 'غُلَامُ زَيْدٍ، خَاتَمُ حَدِيدٍ، مَكْرُ اللَّيْلِ', 'هَدْيًا بَالِغَ الْكَعْبَةِ / الضَّارِبُ الرَّجُلِ / حَسَنُ الْوَجْهِ'],
          ],
          takeaway: 'Pada Idhafah Lafzhiyyah, Mudhaf tetap berstatus Nakirah walau Mudhaf Ilaihnya Ma’rifah (terbukti dari بَالِغَ الْكَعْبَةِ yang jadi Na’at bagi هَدْيًا).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menetapkan Nun pada tatsniyah mudhaf (يَدَانِ زَيْدٍ), atau mengira بَالِغَ الْكَعْبَةِ Ma’rifah karena bersandar ke الْكَعْبَةِ',
        whyItHappens: 'Melupakan kewajiban membuang Nun pada setiap Mudhaf dan menyamakan Idhafah Lafzhiyyah dengan Maknawiyah.',
        correctForm: 'يَدَا زَيْدٍ (Nun dibuang) dan بَالِغَ الْكَعْبَةِ (Idhafah Lafzhiyyah tetap Nakirah)',
        howToAvoid: 'Lakukan uji sederhana: bila kata pertama adalah sifat bermakna sedang/akan atau Shifah Musyabbahah, ia Lafzhiyyah (tidak memakrifahkan).',
      },
    ],
    ringkasan: {
      coreRule: 'Mudhaf wajib membuang tanwin dan Nun tatsniyah/jamak; Idhafah terbagi menjadi Maknawiyah (menyimpan takdir لِـ، مِنْ، atau فِي serta memberi faedah ma’rifah/takhshish) dan Lafzhiyyah (sifat + ma’mulnya, sekadar meringankan lafaz dan boleh ber-Al dalam syarat tertentu).',
      keyTerms: ['Idhafah Maknawiyah', 'Idhafah Lafzhiyyah', 'Takdir لِـ / مِنْ / فِي', 'Hadzf Tanwin & Nun'],
      mustRemember: [
        'Tiga takdir makna Idhafah Maknawiyah: فِي (مَكْرُ اللَّيْلِ), مِنْ (خَاتَمُ حَدِيدٍ), dan لِـ (غُلَامُ زَيْدٍ).',
        'هَدْيًا بَالِغَ الْكَعْبَةِ adalah bukti Idhafah Lafzhiyyah tetap berstatus Nakirah.',
      ],
      preQuizChecklist: ['Siap membedakan 3 takdir Idhafah Maknawiyah serta membedakannya dari Idhafah Lafzhiyyah.'],
    },
  },
};

import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_1A: Record<string, ChapterLearningModule> = {
  'amtsilah-muqaddimah-sambutan': {
    chapterId: 'amtsilah-muqaddimah-sambutan',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 1–3 (Sampul, Judul & Sambutan Menteri Agama RI 1965)',
    subTopics: [
      { id: 'intro-identitas', title: 'Identitas Kitab & Pengarang', sectionKey: 'A' },
      { id: 'intro-sambutan', title: 'Sambutan Menteri Agama RI (1965)', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Bagian pembuka ini bukan bab kaidah sharaf, melainkan tiga halaman orientasi naskah asli: sampul kaligrafi, halaman judul dengan keterangan pengarang K.H. Muhammad Ma’shum bin Ali (Kwaron, Jombang), serta kata sambutan Menteri Agama RI Prof. K.H. Saifuddin Zuhri tertanggal 25 Juli 1965.',
      importance:
        'Memahami sanad keilmuan dan latar historis penyusunan kitab di Madrasah Salafiyah Syafi’iyah membantu pelajar mengenali metode khas kitab: ringkas, berbasis tabel praktik (amtsilah), dan langsung menghubungkan wazan dengan ragam bina’.',
      disciplineRelation:
        'Sebagai pengantar kitab ilmu Sharaf, bagian ini mengarahkan pelajar sebelum memasuki Tashrif Istilahi pada halaman 4 dan Tashrif Lughawi pada halaman 20.',
      prerequisites: ['Belum memerlukan prasyarat kaidah sharaf; cukup memahami huruf hijaiyah berharakat.'],
    },
    konsepDasar: {
      summary: 'Informasi bibliografis dan kedudukan historis edisi resmi Maktabah Salim bin Sa’d Nabhan Surabaya.',
      terms: [
        {
          termArabic: 'الْأَمْثِلَةُ التَّصْرِيفِيَّةُ',
          termIndo: 'Al-Amtsilah at-Tashrifiyyah',
          definition: 'Judul kitab yang secara harfiah berarti "Contoh-contoh Perubahan Kata (Tashrif)", disusun oleh Syaikh Muhammad Ma’shum bin Ali.',
        },
        {
          termArabic: 'لِلْمَدَارِسِ السَّلَفِيَّةِ الشَّافِعِيَّةِ',
          termIndo: 'Madrasah Salafiyah Syafi’iyah',
          definition: 'Lembaga pendidikan pesantren (Tebuireng/Seblak Jombang) yang secara resmi menetapkan kitab ini sebagai kurikulum sharaf dasar.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'رَحِمَهُ اللَّهُ تَعَالَى وَنَفَعَ بِعُلُومِهِ آمِينَ',
        translation: 'Semoga Allah Ta’ala merahmatinya dan memberi kemanfaatan melalui ilmu-ilmunya, amin.',
        focusPart: 'Ungkapan doa di halaman judul',
        analysis: 'Merupakan adab ilmiah tradisi pesantren yang mendoakan keberkahan ilmu sang pengarang sebelum mulai mengaji isi kitab.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara memanfaatkan bagian pengantar ini sebelum mulai menghafal wazan:',
      steps: [
        'Cermati halaman 1–3 pada penampil PDF untuk melihat tata letak naskah cetakan klasik Surabaya.',
        'Pahami bahwa kitab ini mengutamakan hafalan pola wazan-mauzun melalui tabel (bukan syarah prosa panjang), sehingga bagian penjelasan di bawah setiap bab SmartKib disusun sebagai pendamping belajar mandiri.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbedaan isi tiga halaman awal dengan halaman kaidah kitab:',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Bab 1 merupakan halaman sampul, identitas pengarang, dan sambutan resmi (non-kaidah), sehingga tidak memiliki kuis evaluasi di Latihan & Kuis.',
      keyTerms: ['K.H. Ma’shum Ali', 'Salim Nabhan Surabaya', 'Prof. K.H. Saifuddin Zuhri (1965)'],
      mustRemember: [
        'Pembahasan kaidah Tashrif Istilahi baru dimulai pada Bab 2 (Tsulatsi Mujarrad Bab 1: فَعَلَ - يَفْعُلُ) di halaman PDF 4.',
      ],
      preQuizChecklist: ['Bab pengantar ini berstatus non-kaidah dan berlanjut langsung ke Tsulatsi Mujarrad Bab 1.'],
    },
  },

  'amtsilah-tsulatsi-1': {
    chapterId: 'amtsilah-tsulatsi-1',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 4 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 1)',
    subTopics: [
      { id: 't1-rumus-harakat', title: 'Rumus Harakat Fathu Dhommin (فَعَلَ - يَفْعُلُ)', sectionKey: 'C' },
      { id: 't1-sepuluh-sighah', title: 'Urutan 10 Sighah Tashrif Istilahi', sectionKey: 'B' },
      { id: 't1-lima-mauzun', title: 'Penerapan 5 Bina’ Mauzun (نَصَرَ–أَمَلَ)', sectionKey: 'D' },
      { id: 't1-ilal-ajwaf-naqish', title: 'Perubahan I’lal pada مَدَّ, صَانَ, dan غَزَا', sectionKey: 'C' },
      { id: 't1-hamzah-washal', title: 'Harakat Dhommah Hamzah Washal Fi’il Amr (اُنْصُرْ)', sectionKey: 'E' },
    ],
    pengantar: {
      topicOverview:
        'Bab Pertama Tsulatsi Mujarrad merupakan gerbang utama Tashrif Istilahi pada halaman 4 kitab. Di sinilah pelajar diperkenalkan pada pola dasar tiga huruf asli dengan harakat ‘Ain fi’il madhi fathah dan mudhari’ dhommah (فَعَلَ - يَفْعُلُ).',
      importance:
        'Urutan sepuluh sighah yang diperkenalkan pada bab ini menjadi tulang punggung seluruh bab Tashrif Istilahi berikutnya, dari Bab 1 hingga Ruba’i Mazid.',
      disciplineRelation:
        'Penguasaan wazan dan mauzun Bab 1 sangat menentukan ketepatan membaca fi’il mudhari’, membentuk amr (اُنْصُرْ vs صُنْ), dan mengenali isim fa’il/maf’ul dalam ilmu Nahwu.',
      prerequisites: ['Mengenal tiga posisi huruf dasar kata kerja Arab: Fa’ fi’il (ف), ‘Ain fi’il (ع), dan Lam fi’il (ل).'],
    },
    konsepDasar: {
      summary: 'Pada Tsulatsi Mujarrad Bab 1, kata kerja asal berjumlah tepat 3 huruf tanpa tambahan huruf ziyadah pada madhi-nya, dengan harakat ‘Ain berubah dari Fathah menjadi Dhommah.',
      terms: [
        {
          termArabic: 'فَعَلَ يَفْعُلُ (فَتْحُ ضَمٍّ)',
          termIndo: 'Fathu Dhommin',
          definition: 'Rumus perubahan harakat ‘Ain fi’il: berharakat fathah pada Fi’il Madhi (فَعَلَ) dan dhommah pada Fi’il Mudhari’ (يَفْعُلُ).',
          distinction: 'Berbeda dengan Bab 2 (Fathu Kasrin: ضَرَبَ يَضْرِبُ) dan Bab 3 (Fathatani: فَتَحَ يَفْتَحُ).',
        },
        {
          termArabic: 'اَلصِّيَغُ الْعَشْرُ',
          termIndo: 'Sepuluh Sighah Istilahi',
          definition: 'Rangkaian sepuluh bentuk kata dalam satu baris tabel kitab: Madhi, Mudhari’, Masdar, Masdar Mim, Isim Fa’il, Isim Maf’ul, Fi’il Amr, Fi’il Nahyi, Isim Zaman/Makan, dan Isim Alat.',
        },
        {
          termArabic: 'الْمَوْزُونُ',
          termIndo: 'Mauzun',
          definition: 'Kata kerja nyata yang ditimbang atau dicocokkan mengikuti pola wazan (pada Bab 1 kitab: نَصَرَ، مَدَّ، صَانَ، غَزَا، أَمَلَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't1-rule-1',
        title: 'Struktur Baku Wazan Bab 1 (فَعَلَ - يَفْعُلُ)',
        statement: 'فَعَلَ يَفْعُلُ فَعْلًا وَمَفْعَلًا فَهُوَ فَاعِلٌ وَذَاكَ مَفْعُولٌ، أُفْعُلْ لَا تَفْعُلْ مَفْعَلٌ مَفْعَلٌ مِفْعَلٌ.',
        simpleExplanation: 'Dari satu akar kata kerja Bab 1 diturunkan seluruh kategori kata turunan mulai dari kata kerja lampau hingga nama alat secara berurutan.',
        formingElements: ['Madhi: فَعَلَ', 'Mudhari’: يَفْعُلُ', 'Masdar: فَعْلًا & مَفْعَلًا', 'Isim Fa’il: فَاعِلٌ', 'Isim Maf’ul: مَفْعُولٌ', 'Amr & Nahyi: اُفْعُلْ / لَا تَفْعُلْ', 'Zaman/Makan/Alat: مَفْعَلٌ / مَفْعَلٌ / مِفْعَلٌ'],
        processOrReason: 'Karena ‘Ain fi’il mudhari’ berharakat dhommah (يَنْصُرُ), maka Isim Zaman dan Isim Makan mengambil pola fathah ‘Ain (مَنْصَرٌ), sedangkan Hamzah Washal pada Fi’il Amr ikut berharakat dhommah (اُنْصُرْ).',
        applicationConditions: 'Berlaku penuh untuk kata kerja Shahih seperti نَصَرَ؛ untuk kata kerja mu’tal atau mudha’af, struktur dasar tetap sama namun mengalami penyesuaian bunyi (i’lal/idgham).',
        exceptions: 'Masdar pada kitab berpola umum فَعْلًا, namun untuk kata kerja tertentu di luar mauzun utama bentuk masdar tetap mengacu pada pendengaran Arab (sama’i), misalnya أَمَلًا.',
        relationToOtherTopics: 'Harakat dhommah Hamzah Washal (اُنْصُرْ) membedakan Bab 1 dan Bab 5 dari Bab 2, 3, 4, dan 6 yang Hamzah Washalnya dikasrahkan (اِفْعِلْ / اِفْعَلْ).',
        sourceType: 'pokok-kitab',
      },
      {
        id: 't1-rule-2',
        title: 'Penerapan 5 Bina’ pada Mauzun Resmi Bab 1',
        statement: 'Lima mauzun pada halaman 4 mewakili lima bina’ berbeda: Shahih (نَصَرَ), Mudha’af (مَدَّ), Ajwaf Wawi (صَانَ), Naqish Wawi (غَزَا), dan Mahmuz Fa’ (أَمَلَ).',
        simpleExplanation: 'Setiap jenis huruf penyusun kata menghasilkan ciri perubahan bunyi yang khas ketika ditasrif melalui sepuluh sighah.',
        formingElements: ['نَصَرَ (Shahih)', 'مَدَّ (asal مَدَدَ, Mudha’af)', 'صَانَ (asal صَوَنَ, Ajwaf Wawi)', 'غَزَا (asal غَزَوَ, Naqish Wawi)', 'أَمَلَ (Mahmuz Fa’)'],
        processOrReason: 'Pada صَانَ, Wawu pindah harakat di mudhari’ (يَصْوُنُ -> يَصُونُ) lalu hilang di amr (صُنْ) menghindari dua sukun. Pada غَزَا, Wawu hilang di isimu fa’il nakirah (غَازٍ) dan amr (اُغْزُ).',
        applicationConditions: 'Identifikasi bina’ dilakukan pada bentuk dasar tiga huruf asli sebelum dimasuki huruf tambahan atau dhamir.',
        exceptions: 'Pada Mahmuz Fa’ أَمَلَ, hamzah mad dan hamzah sukun pada Isim Fa’il bergabung menjadi Mad (آمِلٌ), sedangkan Isim Alatnya menjadi مِئْمَلٌ.',
        relationToOtherTopics: 'Kaidah perubahan صَانَ dan غَزَا di Bab 1 dirinci lebih lanjut dalam Tashrif Lughawi (Hal. 20–24) dan ringkasan I’lal.',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'نَصَرَ يَنْصُرُ نَصْرًا وَمَنْصَرًا فَهُوَ نَاصِرٌ وَذَاكَ مَنْصُورٌ، اُنْصُرْ لَا تَنْصُرْ مَنْصَرٌ مَنْصَرٌ مِنْصَرٌ',
        translation: 'Telah menolong – sedang/akan menolong – pertolongan – orang yang menolong – yang ditolong – tolonglah – jangan menolong – waktu/tempat menolong – alat menolong.',
        focusPart: 'نَصَرَ — يَنْصُرُ — اُنْصُرْ',
        analysis: 'Huruf Shad (‘Ain fi’il) berharakat fathah pada madhi lalu dhommah pada mudhari’, sehingga Hamzah Washal amr otomatis berharakat dhommah.',
      },
      {
        arabic: 'صَانَ يَصُونُ صَوْنًا وَمَصَانًا فَهُوَ صَائِنٌ وَذَاكَ مَصُونٌ، صُنْ لَا تَصُنْ مَصَانٌ مَصَانٌ مِصْوَنٌ',
        translation: 'Telah menjaga – sedang menjaga – penjagaan – penjaga – yang dijaga – jagalah – jangan jaga – tempat/waktu menjaga – alat menjaga.',
        focusPart: 'صَانَ -> يَصُونُ -> صُنْ / مَصُونٌ',
        analysis: 'Asalnya صَوَنَ (Wawu jadi Alif), mudhari’ يَصْوُنُ dipindah harakatnya menjadi يَصُونُ, Isim Maf’ul مَصْوُونٌ dibuang satu Wawu jadi مَصُونٌ, dan Amr يَصُونُ dijazmkan membuang Wawu menjadi صُنْ tanpa perlu Hamzah Washal.',
        comparisonNote: 'Bandingkan dengan نَصَرَ yang memakai Hamzah Washal (اُنْصُرْ) karena huruf setelah mudhara’ah-nya sukun (يَنْـ), sedangkan صُنْ huruf setelah mudhara’ahnya hidup (يَصُـ).',
      },
      {
        arabic: 'غَزَا يَغْزُو غَزْوًا وَمَغْزًى فَهُوَ غَازٍ وَذَاكَ مَغْزُوٌّ، اُغْزُ لَا تَغْزُ مَغْزًى مَغْزًى مِغْزًى',
        translation: 'Telah memerangi – sedang memerangi – peperangan – penyerang – yang diperangi – perangilah – jangan perangi.',
        focusPart: 'غَازٍ / مَغْزُوٌّ / اُغْزُ',
        analysis: 'Isim Fa’il غَازِوٌ menjadi غَازِيٌ lalu dibuang Ya’-nya saat nakirah rafa’ menjadi غَازٍ; Isim Maf’ul مَغْزُوْوٌ diidghamkan dua Wawu-nya menjadi مَغْزُوٌّ; Fi’il Amr membuang huruf ‘illat akhir menjadi اُغْزُ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menimbang kata kerja Bab 1 mengikuti kitab Amtsilah:',
      steps: [
        'Pastikan kata berpola madhi فَعَلَ dan mudhari’ يَفْعُلُ (Fathu Dhommin).',
        'Tentukan jenis bina’nya (Shahih, Mudha’af, Ajwaf Wawi, Naqish Wawi, atau Mahmuz Fa’).',
        'Turunkan 10 sighah berurutan: dimulai Masdar (فَعْلًا), Masdar Mim (مَفْعَلًا), Isim Fa’il (فَاعِلٌ), Isim Maf’ul (مَفْعُولٌ).',
        'Untuk membentuk Fi’il Amr, buang huruf mudhara’ah dari يَفْعُلُ lalu sukun-kan akhir; bila huruf berikutnya sukun tambahkan Hamzah Washal dhommah (اُنْصُرْ), bila hidup langsung baca tanpa hamzah (صُنْ / مُدَّ).',
        'Terapkan pola مَفْعَلٌ untuk Zaman/Makan dan مِفْعَلٌ untuk Isim Alat.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan ciri harakat dan pembentukan Amr pada lima mauzun resmi Bab 1:',
      tables: [
        {
          title: 'Matriks 5 Mauzun Resmi Kitab pada Tsulatsi Mujarrad Bab 1 (Hal. 4)',
          headers: ['Bina’', 'Madhi & Mudhari’', 'Isim Fa’il', 'Isim Maf’ul', 'Fi’il Amr', 'Zaman / Alat'],
          rows: [
            ['Shahih', 'نَصَرَ يَنْصُرُ', 'نَاصِرٌ', 'مَنْصُورٌ', 'اُنْصُرْ', 'مَنْصَرٌ / مِنْصَرٌ'],
            ['Mudha’af', 'مَدَّ يَمُدُّ', 'مَادٌّ', 'مَمْدُودٌ', 'مُدَّ', 'مَمَدٌّ / مِمَدٌّ'],
            ['Ajwaf Wawi', 'صَانَ يَصُونُ', 'صَائِنٌ', 'مَصُونٌ', 'صُنْ', 'مَصَانٌ / مِصْوَنٌ'],
            ['Naqish Wawi', 'غَزَا يَغْزُو', 'غَازٍ', 'مَغْزُوٌّ', 'اُغْزُ', 'مَغْزًى / مِغْزًى'],
            ['Mahmuz Fa’', 'أَمَلَ يَأْمُلُ', 'آمِلٌ', 'مَأْمُولٌ', 'اُؤْمُلْ', 'مَأْمَلٌ / مِئْمَلٌ'],
          ],
          takeaway: 'Kelima mauzun di atas menjadi patokan seluruh kaidah Fathu Dhommin.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِصُنْ atau اُصُنْ / لَا تَصُونُ',
        whyItHappens: 'Menambahkan Hamzah Washal pada Ajwaf atau lupa membuang huruf mad Wawu saat jazm/nahyi.',
        correctForm: 'صُنْ — لَا تَصُنْ',
        howToAvoid: 'Cek huruf setelah Ya’ mudhara’ah pada يَصُونُ: huruf Shad sudah berharakat dhommah, sehingga tidak butuh Hamzah Washal.',
      },
      {
        wrongForm: 'اِنْصُرْ (Hamzah kasrah) pada Bab 1',
        whyItHappens: 'Tertukar dengan pola Hamzah Washal Bab 2 (اِضْرِبْ) atau Bab 3 (اِفْتَحْ).',
        correctForm: 'اُنْصُرْ (Hamzah dhommah)',
        howToAvoid: 'Ingat patokan: jika ‘Ain fi’il mudhari’ berharakat dhommah, Hamzah Washal Fi’il Amr wajib dhommah.',
      },
      {
        wrongForm: 'مَنْصِرٌ untuk Isim Makan Bab 1',
        whyItHappens: 'Mengkasrahkan ‘Ain seperti pada Bab 2 (مَضْرِبٌ).',
        correctForm: 'مَنْصَرٌ (fathah ‘Ain)',
        howToAvoid: 'Wazan Zaman/Makan Bab 1 selalu berpola مَفْعَلٌ dengan ‘Ain berharakat fathah.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 1 berwazan فَعَلَ يَفْعُلُ (Fathu Dhommin), menghasilkan Amr اُفْعُلْ (dhommah Hamzah), Zaman/Makan مَفْعَلٌ (fathah ‘Ain), dan diterapkan pada lima bina’ dasar.',
      keyTerms: ['Fathu Dhommin', '10 Sighah', 'Shahih', 'Mudha’af', 'Ajwaf Wawi', 'Naqish Wawi', 'Mahmuz Fa’'],
      mustRemember: [
        'Urutan 10 sighah wajib hafal di luar kepala mulai Madhi hingga Isim Alat.',
        'Amr dari غَزَا adalah اُغْزُ (tanpa Wawu); Amr dari صَانَ adalah صُنْ (tanpa Alif/Wawu dan tanpa Hamzah).',
        'Isim Fa’il dari أَمَلَ menjadi آمِلٌ (dengan Mad).',
      ],
      preQuizChecklist: [
        'Mampu membedakan 10 sighah dari نَصَرَ hingga أَمَلَ.',
        'Memahami alasan harakat dhommah pada اُنْصُرْ dan hilangnya Wawu pada صُنْ serta اُغْزُ.',
      ],
    },
  },

  'amtsilah-tsulatsi-2': {
    chapterId: 'amtsilah-tsulatsi-2',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 4–5 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 2)',
    subTopics: [
      { id: 't2-rumus-harakat', title: 'Rumus Fathu Kasrin (فَعَلَ - يَفْعِلُ)', sectionKey: 'C' },
      { id: 't2-zaman-makan', title: 'Pola Zaman/Makan مَفْعِلٌ (Kasrah ‘Ain)', sectionKey: 'C' },
      { id: 't2-mitsal-hadzf', title: 'Pembuangan Wawu pada Mitsal Wawi (وَعَدَ -> يَعِدُ)', sectionKey: 'D' },
      { id: 't2-lafif-amr', title: 'Fi’il Amr 1 Huruf pada Lafif Mafruq (وَقَى -> قِ)', sectionKey: 'D' },
      { id: 't2-sebelas-mauzun', title: 'Sebelas Ragam Bina’ pada Bab 2', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kedua Tsulatsi Mujarrad (halaman 4–5) berpola فَعَلَ - يَفْعِلُ (Fathu Kasrin). Bab ini memuat koleksi mauzun terbanyak ke-2 dan paling lengkap ragam bina’-nya karena mencakup 11 contoh dari Shahih hingga Lafif dan Mahmuz ganda.',
      importance:
        'Pada bab inilah pelajar pertama kali bertemu kaidah penghapusan Wawu pada bina’ Mitsal (وَعَدَ يَعِدُ عِدْ) dan pemendekan drastis Lafif Mafruq hingga tinggal satu huruf pada Fi’il Amr (وَقَى يَقِي قِ).',
      disciplineRelation:
        'Banyak kosakata paling sering dipakai dalam Al-Qur’an dan kitab kuning berasal dari Bab 2 (ضَرَبَ، وَعَدَ، سَارَ، وَقَى، جَاءَ/فَاءَ).',
      prerequisites: ['Menguasai 10 urutan sighah pada Bab 1 Tsulatsi Mujarrad.'],
    },
    konsepDasar: {
      summary: 'Ciri Bab 2 adalah harakat ‘Ain fi’il madhi fathah dan mudhari’ kasrah, yang juga mengubah pola Isim Zaman & Makan menjadi kasrah (مَفْعِلٌ).',
      terms: [
        {
          termArabic: 'فَعَلَ يَفْعِلُ (فَتْحُ كَسْرٍ)',
          termIndo: 'Fathu Kasrin',
          definition: 'Harakat ‘Ain fi’il madhi fathah dan ‘Ain fi’il mudhari’ kasrah, seperti ضَرَبَ يَضْرِبُ.',
        },
        {
          termArabic: 'لَفِيفٌ مَفْرُوقٌ وَمَقْرُونٌ',
          termIndo: 'Lafif Mafruq dan Lafif Maqrun',
          definition: 'Kata berhuruf illat ganda: terpisah (Fa’ dan Lam berupa huruf illat seperti وَقَى) disebut Mafruq; bergandengan (‘Ain dan Lam berupa huruf illat seperti شَوَى) disebut Maqrun.',
        },
        {
          termArabic: 'الْمِثَالُ الْوَاوِيُّ',
          termIndo: 'Mitsal Wawi',
          definition: 'Kata yang huruf pertamanya (Fa’ fi’il) berupa Wawu, seperti وَعَدَ dan وَأَدَ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't2-rule-1',
        title: 'Harakat Kasrah pada Amr dan Isim Zaman/Makan Bab 2',
        statement: 'اِفْعِلْ لَا تَفْعِلْ مَفْعِلٌ مَفْعِلٌ مِفْعَلٌ (dari ضَرَبَ: اِضْرِبْ، مَضْرِبٌ، مِضْرَبٌ).',
        simpleExplanation: 'Karena ‘Ain mudhari’ Bab 2 berharakat kasrah (يَضْرِبُ), maka Hamzah Washal Fi’il Amr dikasrahkan (اِضْرِبْ) dan ‘Ain fi’il pada Isim Zaman serta Isim Makan ikut dikasrahkan (مَفْعِلٌ).',
        formingElements: ['Madhi: فَعَلَ', 'Mudhari’: يَفْعِلُ', 'Amr: اِفْعِلْ (Hamzah kasrah)', 'Zaman & Makan: مَفْعِلٌ (kasrah ‘Ain)', 'Alat: مِفْعَلٌ (tetap fathah ‘Ain)'],
        processOrReason: 'Kesesuaian kasrah mudhari’ diturunkan langsung pada Isim Zaman/Makan berwazan مَفْعِلٌ—berbeda dari Bab 1 dan Bab 3 yang memakai مَفْعَلٌ.',
        applicationConditions: 'Berlaku untuk seluruh bina’ pada Bab 2 kecuali Naqish dan Lafif (seperti مَسْرًى dari سَرَى) yang huruf akhirnya Alif maqshurah.',
        exceptions: 'Pada Mitsal Wawi tertentu Isim Alat memanjangkan vokal menjadi مِيعَادٌ (asalnya مِوْعَادٌ, Wawu mati setelah kasrah berubah jadi Ya’).',
        relationToOtherTopics: 'Bandingkan mîzân Zaman/Makan Bab 2 (مَفْعِلٌ) dengan Bab 6 (مَفْعِلٌ) yang sama-sama ber‘ain mudhari’ kasrah.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 't2-rule-2',
        title: 'Penghapusan Wawu pada Mitsal Wawi dan Amr 1 Huruf pada Lafif Mafruq',
        statement: 'وَعَدَ يَعِدُ عِدَةً وَمَوْعِدًا ... عِدْ لَا تَعِدْ؛ وَقَى يَقِي وِقَايَةً ... قِ لَا تَقِ.',
        simpleExplanation: 'Pada Mitsal Wawi Bab 2, huruf Wawu di awal fi’il terbuang pada Mudhari’ dan Amr karena terjepit di antara huruf mudhara’ah Ya’ yang difathah dan huruf ‘Ain yang dikasrah.',
        formingElements: ['Asal Mudhari’ وَعَدَ: يَوْعِدُ -> يَعِدُ', 'Amr وَعَدَ: عِدْ (Wawu terbuang)', 'Asal Mudhari’ وَقَى: يَوْقِي -> يَقِي', 'Amr وَقَى: قِ (Wawu awal & Ya’ akhir terbuang)'],
        processOrReason: 'Di awal dibuang Wawu-nya (sebab terjepit ya’-fathah dan kasrah), dan di akhir pada Lafif Mafruq dibuang Ya’-nya karena tanda jazm/amr mu’tal akhir—menyisakan satu huruf Qaf berharakat kasrah (قِ)!',
        applicationConditions: 'Hanya terjadi bila huruf awal adalah Wawu dan ‘Ain mudhari’ dikasrah (atau difathah Bab 3 karena huruf halaq seperti وَضَعَ يَضَعُ). Tidak terjadi pada Mitsal Ya’i (يَسَرَ -> يَيْسِرُ).',
        exceptions: 'Pada bentuk selain mudhari’/amr (seperti Masdar Mim مَوْعِدًا atau Isim Maf’ul مَوْعُودٌ), huruf Wawu kembali utuh.',
        relationToOtherTopics: 'Pola serupa berlanjut pada وَمِقَ يَمِقُ مِقْ di Bab 6 dan وَفَى يَفِي فِ di halaman PDF 24.',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'ضَرَبَ يَضْرِبُ ضَرْبًا وَمَضْرَبًا فَهُوَ ضَارِبٌ وَذَاكَ مَضْرُوبٌ، اِضْرِبْ لَا تَضْرِبْ مَضْرِبٌ مَضْرِبٌ مِضْرَبٌ',
        translation: 'Telah memukul – sedang memukul – pukulan – pemukul – yang dipukul – pukullah – jangan memukul – waktu/tempat memukul – alat memukul.',
        focusPart: 'اِضْرِبْ / مَضْرِبٌ / مِضْرَبٌ',
        analysis: 'Perhatikan perbedaan penting: Zaman & Makan berharakat kasrah pada Ra’ (مَضْرِبٌ), sedangkan Isim Alat berharakat kasrah di awal dan fathah pada Ra’ (مِضْرَبٌ).',
      },
      {
        arabic: 'وَعَدَ يَعِدُ عِدَةً وَمَوْعِدًا فَهُوَ وَاعِدٌ وَذَاكَ مَوْعُودٌ، عِدْ لَا تَعِدْ مَوْعِدٌ مَوْعِدٌ مِيعَادٌ',
        translation: 'Telah berjanji – sedang berjanji – janji – pemberi janji – yang dijanjikan – berjanjilah – jangan berjanji.',
        focusPart: 'يَعِدُ — عِدَةً — عِدْ — مِيعَادٌ',
        analysis: 'Wawu hilang pada mudhari’ يَعِدُ, amr عِدْ, dan masdar عِدَةً (diganti Ta’ marbuthah di akhir), namun tetap utuh pada مَوْعِدٌ dan berubah jadi Ya’ pada مِيعَادٌ.',
      },
      {
        arabic: 'وَقَى يَقِي وِقَايَةً وَمَوْقًى فَهُوَ وَاقٍ وَذَاكَ مَوْقِيٌّ، قِ لَا تَقِ مَوْقًى',
        translation: 'Telah menjaga/melindungi – sedang menjaga – penjagaan – penjaga – yang dijaga – jagalah – jangan jaga.',
        focusPart: 'وَقَى -> يَقِي -> قِ',
        analysis: 'Contoh terpendek Fi’il Amr dalam kitab: huruf pertama (Wawu) hilang sebagaimana Mitsal, dan huruf terakhir (Ya’) hilang sebagaimana Naqish yang dijazmkan.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat menasrif Bab 2 tanpa terkecoh oleh perubahan bentuk bina’:',
      steps: [
        'Tentukan harakat madhi-mudhari’ Fathu Kasrin (فَعَلَ - يَفْعِلُ).',
        'Bila kata berawal Wawu (Mitsal Wawi), buang Wawu-nya pada mudhari’, amr, dan nahyi (وَعَدَ -> يَعِدُ -> عِدْ).',
        'Bila kata adalah Mitsal Ya’i (يَسَرَ), pertahankan Ya’ pada mudhari’ (يَيْسِرُ), namun pada amr ubah Ya’ sukun menjadi mad (اِيْسِرْ).',
        'Untuk Isim Zaman & Makan, pakai kasrah ‘Ain (مَفْعِلٌ), kecuali pada Naqish/Lafif (مَسْرًى، مَوْقًى).',
        'Untuk Lafif Maqrun (شَوَى), hanya huruf terakhir yang diperlakukan seperti Naqish, sedangkan Wawu tengah tidak berubah (شَوَى يَشْوِي).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan perbandingan delapan bina’ menonjol dari sebelas mauzun Bab 2 (Hal. 4–5):',
      tables: [
        {
          title: 'Perbandingan Mauzun Bab 2 Lintas Bina’ (Hal. 4–5)',
          headers: ['Bina’', 'Madhi – Mudhari’', 'Fi’il Amr', 'Zaman/Makan', 'Ciri Khusus'],
          rows: [
            ['Shahih', 'ضَرَبَ يَضْرِبُ', 'اِضْرِبْ', 'مَضْرِبٌ', 'Kasrah pada ‘Ain zaman/makan'],
            ['Mudha’af', 'فَرَّ يَفِرُّ', 'فِرَّ', 'مَفِرٌّ', 'Idgham Ra’ ganda'],
            ['Mitsal Wawi', 'وَعَدَ يَعِدُ', 'عِدْ', 'مَوْعِدٌ', 'Buang Wawu di mudhari’ & amr'],
            ['Mitsal Ya’i', 'يَسَرَ يَيْسِرُ', 'اِيْسِرْ', 'مَيْسِرٌ', 'Ya’ tidak dibuang di mudhari’'],
            ['Ajwaf Ya’i', 'سَارَ يَسِيرُ', 'سِرْ', 'مَسِيرٌ', 'Ya’ dibuang saat amr sukun'],
            ['Naqish Ya’i', 'سَرَى يَسْرِي', 'اِسْرِ', 'مَسْرًى', 'Buang Ya’ pada amr'],
            ['Lafif Mafruq', 'وَقَى يَقِي', 'قِ', 'مَوْقًى', 'Amr tinggal 1 huruf (قِ)'],
            ['Mahmuz+Ajwaf', 'فَاءَ يَفِيءُ', 'فِئْ', 'مَفِيءٌ', 'Ya’ tengah + Hamzah akhir'],
          ],
          takeaway: 'Perbedaan paling krusial ada pada nasib huruf pertama (Mitsal Wawi vs Mitsal Ya’i) dan huruf akhir pada Lafif.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَوْعِدُ atau اِوْعِدْ',
        whyItHappens: 'Membiarkan huruf Wawu pada Mitsal Wawi Bab 2 tetap tertulis di mudhari’ dan amr.',
        correctForm: 'يَعِدُ — عِدْ',
        howToAvoid: 'Ingat kaidah Mitsal Wawi Fathu Kasrin: Wawu selalu luruh di mudhari’, amr, dan nahyi.',
      },
      {
        wrongForm: 'مَضْرَبٌ untuk tempat memukul',
        whyItHappens: 'Menyamakan Isim Makan Bab 2 dengan pola مَنْصَرٌ pada Bab 1.',
        correctForm: 'مَضْرِبٌ (kasrah Ra’)',
        howToAvoid: 'Cek mudhari’nya: يَضْرِبُ berharakat kasrah, maka Zaman & Makan wajib مَضْرِبٌ.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 2 berwazan فَعَلَ يَفْعِلُ (Fathu Kasrin), memakai Hamzah kasrah di Amr (اِفْعِلْ), pola Zaman/Makan مَفْعِلٌ, serta menjadi induk kaidah luruhnya Wawu Mitsal dan Amr satu huruf قِ.',
      keyTerms: ['Fathu Kasrin', 'مَفْعِلٌ', 'Mitsal Wawi', 'Lafif Mafruq', 'Lafif Maqrun', 'فَاءَ / وَأَدَ'],
      mustRemember: [
        'Mitsal Wawi membuang Wawu di mudhari’ & amr: وَعَدَ -> يَعِدُ -> عِدْ.',
        'Lafif Mafruq وَقَى menjadi قِ (1 huruf) pada amr dan لَا تَقِ pada nahyi.',
        'Sebelas mauzun pada Bab 2 terbentang dari akhir halaman 4 hingga halaman 5.',
      ],
      preQuizChecklist: [
        'Mampu membedakan perubahan وَعَدَ (Mitsal Wawi) dan يَسَرَ (Mitsal Ya’i).',
        'Memahami penyebab Zaman/Makan Bab 2 menjadi مَضْرِبٌ namun Alatnya tetap مِضْرَبٌ.',
      ],
    },
  },

  'amtsilah-tsulatsi-3': {
    chapterId: 'amtsilah-tsulatsi-3',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 5 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 3)',
    subTopics: [
      { id: 't3-rumus-fathatani', title: 'Rumus Fathatani (فَعَلَ - يَفْعَلُ)', sectionKey: 'C' },
      { id: 't3-huruf-halaq', title: 'Peran Huruf Halaq (ء هـ ع ح غ خ)', sectionKey: 'C' },
      { id: 't3-ra-a-yara', title: 'Keunikan Tashrif رَأَى يَرَى dan Amr رَ', sectionKey: 'D' },
      { id: 't3-enam-mauzun', title: 'Enam Mauzun Resmi Bab 3 (فَتَحَ–رَأَى)', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Bab Ketiga Tsulatsi Mujarrad (halaman 5) berpola فَعَلَ - يَفْعَلُ (Fathatani): huruf ‘Ain berharakat fathah pada Madhi dan tetap fathah pada Mudhari’. Bab ini dicirikan oleh keberadaan huruf tenggorokan (halaq).',
      importance:
        'Selain mengenalkan syarat huruf halaq pada Bab 3, kitab menampilkan kata kerja paling populer dalam Al-Qur’an yang mengalami peluluhan hamzah di mudhari’, yakni رَأَى يَرَى (melihat).',
      disciplineRelation:
        'Berhubungan langsung dengan aturan pembentukan Fi’il Amr yang membutuhkan Hamzah Washal kasrah (اِفْتَحْ), bukan fathah.',
      prerequisites: ['Menguasai 10 sighah dasar dan perbedaan Fathu Dhommin (Bab 1) serta Fathu Kasrin (Bab 2).'],
    },
    konsepDasar: {
      summary: 'Pada Bab 3, ‘Ain fi’il madhi dan mudhari’ sama-sama difathahkan karena umumnya dipengaruhi huruf halaq di posisi ‘Ain atau Lam.',
      terms: [
        {
          termArabic: 'فَعَلَ يَفْعَلُ (فَتْحَتَانِ)',
          termIndo: 'Fathatani',
          definition: 'Dua harakat fathah pada ‘Ain fi’il Madhi dan ‘Ain fi’il Mudhari’, seperti فَتَحَ يَفْتَحُ.',
        },
        {
          termArabic: 'حُرُوفُ الْحَلْقِ',
          termIndo: 'Enam Huruf Halaq',
          definition: 'Huruf yang makhrajnya dari tenggorokan: Hamzah (ء), Ha’ (هـ), ‘Ain (‘ع), Ha’ kecil (ح), Ghain (غ), dan Kha’ (خ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't3-rule-1',
        title: 'Syarat Huruf Halaq pada Bab 3 & Pola Turunannya',
        statement: 'فَعَلَ يَفْعَلُ فَعْلًا وَمَفْعَلًا فَهُوَ فَاعِلٌ وَذَاكَ مَفْعُولٌ، اِفْعَلْ لَا تَفْعَلْ مَفْعَلٌ مَفْعَلٌ مِفْعَالٌ.',
        simpleExplanation: 'Salah satu dari ‘Ain atau Lam fi’il kata kerja Bab 3 hampir selalu berupa huruf halaq yang memudahkan pengucapan harakat fathah di mudhari’. Hamzah Washal Amr-nya dikasrahkan (اِفْتَحْ) karena tidak ada Hamzah Washal berharakat fathah pada fi’il.',
        formingElements: ['‘Ain/Lam berupa ء/هـ/ع/ح/غ/خ (misal فَتَحَ memiliki ح)', 'Amr memakai Hamzah kasrah: اِفْعَلْ', 'Zaman/Makan: مَفْعَلٌ (fathah)', 'Alat contoh Bab 3 di kitab: مِفْعَالٌ (مِفْتَاحٌ)'],
        processOrReason: 'Karena huruf halaq bersifat terbuka dan berat bila dipadukan dengan harakat dhommah/kasrah terus-menerus, lisan Arab mempertahankannya pada fathah.',
        applicationConditions: 'Keberadaan huruf halaq merupakan syarat kecenderungan bab ini (tidak berarti setiap kata berhuruf halaq wajib masuk Bab 3).',
        exceptions: 'Pada Mitsal Wawi وَضَعَ (Lam-nya huruf halaq ع), Wawu tetap hilang di mudhari’ (يَضَعُ) karena asalnya berharakat kasrah sebelum diringankan ke fathah demi huruf halaq.',
        relationToOtherTopics: 'Berbeda dengan Bab 1 & 2, Fi’il Amr Bab 3 ber-Hamzah kasrah namun Isim Zaman & Makannya ber-‘Ain fathah (مَفْتَحٌ).',
        sourceType: 'penjelasan-pedagogis',
      },
      {
        id: 't3-rule-2',
        title: 'Peringanan (Takhfif) Hamzah pada Kata Kerja رَأَى يَرَى',
        statement: 'رَأَى يَرَى رُؤْيَةً وَمَرْأًى فَهُوَ رَاءٍ وَذَاكَ مَرْئِيٌّ، رَ لَا تَرَ مَرْأًى مَرْأًى مِرْآةٌ.',
        simpleExplanation: 'Pada fi’il mudhari’ يَرْأَى, harakat fathah Hamzah dipindahkan ke Ra’ lalu Hamzah dibuang untuk meringankan pengucapan yang sangat sering dipakai, menjadi يَرَى.',
        formingElements: ['Madhi: رَأَى (Hamzah masih ada)', 'Mudhari’ asal: يَرْأَى -> يَرَى', 'Amr: رَ (satu huruf saja) / jamak: رَوْا', 'Isim Alat: مِرْآةٌ (cermin)'],
        processOrReason: 'Setelah Hamzah luruh di mudhari’, saat dibuat Fi’il Amr huruf Ya’ akhir ikut terbuang karena jazm, sehingga hanya tersisa satu huruf berharakat fathah (رَ — lihatlah!).',
        applicationConditions: 'Pembuangan Hamzah terjadi di seluruh fi’il mudhari’ (يَرَى، تَرَى، أَرَى، نَرَى), amr (رَ), dan nahyi (لَا تَرَ); namun Hamzah kembali muncul pada Madhi (رَأَى) dan Zaman/Makan/Alat (مَرْأًى / مِرْآةٌ).',
        exceptions: 'Bila tidak dimasuki amil jazm pada mufrad, Alif maqshurah tetap terbaca (يَرَى), dan bila bertemu jama’ mudzakkar menjadi يَرَوْنَ.',
        relationToOtherTopics: 'Bandingkan keunikan Amr satu huruf رَ (fathah, dari رَأَى) dengan قِ (kasrah, dari وَقَى di Bab 2).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَتَحَ يَفْتَحُ فَتْحًا وَمَفْتَحًا فَهُوَ فَاتِحٌ وَذَاكَ مَفْتُوحٌ، اِفْتَحْ لَا تَفْتَحْ مَفْتَحٌ مَفْتَحٌ مِفْتَاحٌ',
        translation: 'Telah membuka – sedang membuka – pembukaan – pembuka – yang dibuka – bukalah – jangan buka – tempat membuka – kunci (alat membuka).',
        focusPart: 'فَتَحَ — يَفْتَحُ — مِفْتَاحٌ',
        analysis: 'Huruf Ha’ (ح) sebagai Lam fi’il termasuk huruf halaq; Isim Alatnya dalam kitab menggunakan pola مِفْعَالٌ yaitu مِفْتَاحٌ.',
      },
      {
        arabic: 'وَضَعَ يَضَعُ وَضْعًا وَمَوْضِعًا فَهُوَ وَاضِعٌ وَذَاكَ مَوْضُوعٌ، ضَعْ لَا تَضَعْ مَوْضِعٌ مَوْضِعٌ مِيضَاعٌ',
        translation: 'Telah meletakkan – sedang meletakkan – peletakan – yang meletakkan – yang diletakkan – letakkanlah – tempat/alat meletakkan.',
        focusPart: 'وَضَعَ -> يَضَعُ -> ضَعْ',
        analysis: 'Meskipun mudhari’nya berharakat fathah (يَضَعُ), huruf Wawu tetap terbuang sebagaimana Bab 2 karena huruf halaq ع masuk setelah kaidah kasrah awal; perhatikan juga Zaman/Makannya dalam kitab tetap tertulis مَوْضِعٌ (kasrah Dhad).',
      },
      {
        arabic: 'رَأَى يَرَى رُؤْيَةً وَمَرْأًى فَهُوَ رَاءٍ وَذَاكَ مَرْئِيٌّ، رَ لَا تَرَ مَرْأًى مَرْأًى مِرْآةٌ',
        translation: 'Telah melihat – sedang melihat – penglihatan – yang melihat – yang dilihat – lihatlah – jangan lihat – tempat melihat – cermin.',
        focusPart: 'رَأَى / يَرَى / رَ / مِرْآةٌ',
        analysis: 'Isim Fa’ilnya berbentuk Manqush رَاءٍ (hamzah muncul lagi), dan Isim Maf’ulnya مَرْئِيٌّ (hasil pertemuan Wawu maf’ul dan Ya’).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi dan menasrif kata kerja Bab 3:',
      steps: [
        'Cek apakah pada posisi ‘Ain atau Lam terdapat salah satu dari 6 huruf halaq (ء، هـ، ع، ح، غ، خ).',
        'Pastikan madhi dan mudhari’ sama-sama fathah pada ‘Ain (فَتَحَ يَفْتَحُ).',
        'Bentuk Fi’il Amr dengan Hamzah Washal kasrah (اِفْتَحْ) dan Zaman/Makan dengan fathah ‘Ain (مَفْتَحٌ).',
        'Khusus وَضَعَ (Mitsal Wawi), buang Wawu di mudhari’ (يَضَعُ) dan amr (ضَعْ).',
        'Khusus رَأَى, buang Hamzah di mudhari’ (يَرَى) dan sisakan Ra’ fathah pada amr (رَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan ciri struktur antar Bab 1, Bab 2, dan Bab 3 Tsulatsi Mujarrad:',
      tables: [
        {
          title: 'Kontras Bab 1, Bab 2, dan Bab 3 Tsulatsi Mujarrad',
          headers: ['Aspek', 'Bab 1 (نَصَرَ)', 'Bab 2 (ضَرَبَ)', 'Bab 3 (فَتَحَ)'],
          rows: [
            ['Rumus ‘Ain', 'Fathu Dhommin (فَعَلَ يَفْعُلُ)', 'Fathu Kasrin (فَعَلَ يَفْعِلُ)', 'Fathatani (فَعَلَ يَفْعَلُ)'],
            ['Harakat Hamzah Amr', 'Dhommah (اُنْصُرْ)', 'Kasrah (اِضْرِبْ)', 'Kasrah (اِفْتَحْ)'],
            ['Zaman & Makan', 'مَفْعَلٌ (مَنْصَرٌ)', 'مَفْعِلٌ (مَضْرِبٌ)', 'مَفْعَلٌ (مَفْتَحٌ)'],
            ['Syarat Huruf', 'Umum', 'Umum', '‘Ain atau Lam berupa huruf halaq'],
          ],
          takeaway: 'Hamzah Washal Fi’il Amr hanya didhommahkan di Bab 1 (dan 5), sedangkan di Bab 2 & 3 selalu dikasrahkan.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'أَفْتَحْ atau اُفْتَحْ untuk Fi’il Amr فَتَحَ',
        whyItHappens: 'Menduga Hamzah Amr mengikuti fathah atau dhommah seperti huruf mudhari’ atau Bab 1.',
        correctForm: 'اِفْتَحْ (Hamzah Washal kasrah)',
        howToAvoid: 'Hamzah Washal pada fi’il tidak pernah berharakat fathah; ia hanya berharakat dhommah bila ‘Ain mudhari’ dhommah, selain itu kasrah.',
      },
      {
        wrongForm: 'يَرْأَى atau اِرْأَ sebagai bentuk standar رَأَى',
        whyItHappens: 'Lupa bahwa Hamzah ‘Ain pada mudhari’ dan amr رَأَى wajib dibuang untuk takhfif.',
        correctForm: 'يَرَى — رَ — لَا تَرَ',
        howToAvoid: 'Hafalkan sepaket mauzun unik terakhir di halaman 5: رَأَى يَرَى رَ لَا تَرَ مِرْآةٌ.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 3 berwazan فَعَلَ يَفْعَلُ (Fathatani), ditandai huruf halaq di ‘Ain/Lam, memakai Amr اِفْعَلْ (kasrah Hamzah), dan memuat tashrif istimewa وَضَعَ serta رَأَى يَرَى.',
      keyTerms: ['Fathatani', 'Huruf Halaq', 'اِفْتَحْ', 'مِفْتَاحٌ', 'رَأَى يَرَى رَ', 'وَضَعَ يَضَعُ ضَعْ'],
      mustRemember: [
        'Enam huruf halaq: ء، هـ، ع، ح، غ، خ.',
        'Amr dari وَضَعَ adalah ضَعْ; Amr dari رَأَى adalah رَ.',
        'Isim Alat رَأَى adalah مِرْآةٌ (cermin).',
      ],
      preQuizChecklist: [
        'Hafal 6 huruf halaq dan dapat menjelaskan alasan Hamzah Amr اِفْتَحْ dikasrahkan.',
        'Memahami mengapa pada يَرَى Hamzah hilang namun pada رَأَى dan مَرْأًى Hamzah tetap ada.',
      ],
    },
  },

  'amtsilah-tsulatsi-4': {
    chapterId: 'amtsilah-tsulatsi-4',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 5–6 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 4)',
    subTopics: [
      { id: 't4-rumus-kasru-fathin', title: 'Rumus Kasru Fathin (فَعِلَ - يَفْعَلُ)', sectionKey: 'C' },
      { id: 't4-absen-alat', title: 'Ketiadaan Isim Alat di Tabel Bab 4', sectionKey: 'B' },
      { id: 't4-ajwaf-khafa', title: 'Ajwaf Bab 4 & Asal Huruf (خَافَ / هَابَ -> خَفْ / هَبْ)', sectionKey: 'D' },
      { id: 't4-naqish-lafif', title: 'Naqish & Lafif Bab 4 (رَضِيَ / قَوِيَ / رَوِيَ)', sectionKey: 'D' },
      { id: 't4-mahmuz-14', title: 'Mahmuz & Bina’ Lengkap 14 Mauzun Bab 4', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Bab Keempat Tsulatsi Mujarrad (halaman 5–6) berwazan فَعِلَ - يَفْعَلُ (Kasru Fathin). Bab ini menandai perubahan harakat ‘Ain madhi menjadi kasrah untuk kata kerja pengetahuan, perasaan, keadaan, serta perubahan fisik.',
      importance:
        'Kitab menampilkan 14 mauzun lengkap pada Bab 4, dan secara penting tidak lagi menyertakan kolom Isim Alat karena watak makna kata kerjanya yang banyak berkaitan dengan kondisi batin/keadaan.',
      disciplineRelation:
        'Menjadi kunci membedakan Ajwaf yang tetap ber-Alif di mudhari’ (خَافَ يَخَافُ) dari Ajwaf Bab 1 & 2 (صَانَ يَصُونُ dan سَارَ يَسِيرُ).',
      prerequisites: ['Menguasai Bab 1–3 Tsulatsi Mujarrad dan mengenal klasifikasi Ajwaf serta Naqish.'],
    },
    konsepDasar: {
      summary: 'Pada Bab 4, ‘Ain fi’il madhi berharakat kasrah dan mudhari’nya berharakat fathah (فَعِلَ يَفْعَلُ), biasanya bermakna sifat, rasa, atau perolehan ilmu.',
      terms: [
        {
          termArabic: 'فَعِلَ يَفْعَلُ (كَسْرُ فَتْحٍ)',
          termIndo: 'Kasru Fathin',
          definition: 'Rumus ‘Ain fi’il madhi kasrah dan ‘Ain fi’il mudhari’ fathah, seperti عَلِمَ يَعْلَمُ.',
        },
        {
          termArabic: 'وَجِلَ — يَوْجَلُ',
          termIndo: 'Mitsal Wawi yang Tetap Wawu',
          definition: 'Berbeda dari Bab 2 (وَعَدَ -> يَعِدُ), pada Bab 4 Wawu di awal kata (وَجِلَ) tidak dibuang pada mudhari’ (يَوْجَلُ) karena ‘Ain-nya berharakat fathah.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't4-rule-1',
        title: 'Struktur Wazan Bab 4 & Ketiadaan Isim Alat di Kitab',
        statement: 'فَعِلَ يَفْعَلُ فِعْلًا وَمَفْعَلًا فَهُوَ فَاعِلٌ وَذَاكَ مَفْعُولٌ، اِفْعَلْ لَا تَفْعَلْ مَفْعَلٌ مَفْعَلٌ.',
        simpleExplanation: 'Di halaman 5–6 kitab Amtsilah, deret sighah Bab 4 berhenti pada Isim Zaman & Makan (مَفْعَلٌ) tanpa kolom Isim Alat.',
        formingElements: ['Madhi: فَعِلَ', 'Mudhari’: يَفْعَلُ', 'Amr: اِفْعَلْ (Hamzah kasrah)', 'Zaman/Makan: مَفْعَلٌ (fathah ‘Ain)', 'Isim Alat: Tidak dicantumkan di tabel kitab'],
        processOrReason: 'Karena banyak kata kerja Bab 4 bermakna kondisi batin atau sifat (seperti takut خَافَ, ridha رَضِيَ, berdosa أَثِمَ), ia tidak membutuhkan instrumen fisik/alat sehingga kolom Isim Alat ditiadakan di tabel kitab.',
        applicationConditions: 'Pada mauzun muta’addi (transitif) seperti عَلِمَ dan عَضَّ tetap dicantumkan Isim Maf’ul (مَعْلُومٌ، مَعْضُوضٌ).',
        exceptions: 'Meskipun dalam tabel dasar tertulis masdar فِعْلًا (عِلْمًا), pada praktiknya masdar kata kerja Bab 4 sangat bervariasi secara sama’i (خَوْفًا، رِضًا، وَجَلًا، بَرَاءَةً).',
        relationToOtherTopics: 'Bab 5 juga tidak mencantumkan Isim Alat dan bahkan meniadakan Isim Maf’ul.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 't4-rule-2',
        title: 'Perilaku Khusus Mitsal Wawi (وَجِلَ) dan Ajwaf (خَافَ / هَابَ) di Bab 4',
        statement: 'وَجِلَ يَوْجَلُ ... اِيْجَلْ؛ خَافَ يَخَافُ ... خَفْ؛ هَابَ يَهَابُ ... هَبْ.',
        simpleExplanation: 'Pada Bab 4, Mitsal Wawi mempertahankan Wawu di mudhari’ (يَوْجَلُ), sedangkan Ajwaf (baik asal Wawu خَوِفَ maupun Ya’ هَيِبَ) sama-sama menampakkan Alif di madhi dan mudhari’ lalu membuangnya saat amr (خَفْ / هَبْ).',
        formingElements: ['وَجِلَ -> يَوْجَلُ -> اِيْجَلْ (Wawu jadi Ya’ karena kasrah)', 'خَافَ (asal خَوِفَ) -> يَخَافُ (asal يَخْوَفُ) -> خَفْ', 'هَابَ (asal هَيِبَ) -> يَهَابُ (asal يَهْيَبُ) -> هَبْ'],
        processOrReason: 'Pada يَخْوَفُ, fathah Wawu dipindahkan ke Kha’ lalu Wawu berubah Alif (يَخَافُ). Saat amr menjadi sukun di Fa’ akhir, Alif mati dibuang menghindari dua sukun (خَفْ). Sementara pada اِيْجَلْ, Wawu sukun setelah Hamzah kasrah berubah menjadi Ya’ sukun.',
        applicationConditions: 'Saat خَافَ bersambung dhamir mutaharrik pada Tashrif Lughawi (Hal. 20), huruf Kha’ dikasrahkan menjadi خِفْتَ (mengisyaratkan asal ‘Ain-nya berharakat kasrah pada Bab 4).',
        exceptions: 'Berbeda dengan يَوْجَلُ yang tidak membuang Wawu di mudhari’, pada عَضَّ يَعَضُّ mudha’af tidak mengalami kasrah tetapi tetap menjaga idgham.',
        relationToOtherTopics: 'Membandingkan خَافَ (خِفْتَ) dengan صَانَ (صُنْتَ) pada Hal. 20–21 sangat penting.',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'عَلِمَ يَعْلَمُ عِلْمًا وَمَعْلَمًا فَهُوَ عَالِمٌ وَذَاكَ مَعْلُومٌ، اِعْلَمْ لَا تَعْلَمْ مَعْلَمٌ مَعْلَمٌ',
        translation: 'Telah mengetahui – sedang mengetahui – ilmu – orang yang berilmu – yang diketahui – ketahuilah – jangan ketahui.',
        focusPart: 'عَلِمَ — يَعْلَمُ — مَعْلَمٌ (tanpa alat)',
        analysis: 'Contoh Shahih utama Bab 4: memiliki Isim Fa’il عَالِمٌ dan Isim Maf’ul مَعْلُومٌ, namun berhenti sampai Zaman/Makan مَعْلَمٌ.',
      },
      {
        arabic: 'خَافَ يَخَافُ خَوْفًا وَمَخَافَةً فَهُوَ خَائِفٌ وَذَاكَ مَخُوفٌ، خَفْ لَا تَخَفْ مَخَافٌ مَخَافٌ',
        translation: 'Telah takut – sedang takut – ketakutan – yang takut – yang ditakuti – takutlah – jangan takut.',
        focusPart: 'خَافَ / خَوْفًا / خَفْ',
        analysis: 'Masdarnya خَوْفًا mengungkap bahwa huruf ‘illat tengahnya sebenarnya Wawu (asal خَوِفَ), bukan Alif asli; saat amr Alif luruh menjadi خَفْ.',
      },
      {
        arabic: 'رَضِيَ يَرْضَى رِضًا وَمَرْضَاةً فَهُوَ رَاضٍ وَذَاكَ مَرْضِيٌّ، اِرْضَ لَا تَرْضَ مَرْضًى مَرْضًى',
        translation: 'Telah ridha – sedang ridha – keridhaan – yang ridha – yang diridhai – ridhalah.',
        focusPart: 'رَضِيَ / يَرْضَى / مَرْضِيٌّ / اِرْضَ',
        analysis: 'Pada Naqish kasrah Madhi (رَضِيَ), huruf Ya’ tetap terdengar di madhi lalu menjadi Alif Maqshurah di mudhari’ (يَرْضَى), dan terbuang di amr (اِرْضَ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif kata kerja Bab 4 (Kasru Fathin):',
      steps: [
        'Kenali harakat kasrah ‘Ain pada Madhi (عَلِمَ، رَضِيَ) atau kemunculan Alif pada Madhi-Mudhari’ Ajwaf (خَافَ يَخَافُ).',
        'Pertahankan Wawu pada Mitsal Wawi mudhari’ (يَوْجَلُ), dan ubah menjadi Ya’ setelah Hamzah kasrah di Amr (اِيْجَلْ).',
        'Pada Ajwaf Bab 4, buang Alif pada posisi Amr & Nahyi (خَفْ / لَا تَخَفْ).',
        'Jangan membuatkan kolom Isim Alat pada tabel Bab 4.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras perubahan Mitsal dan Ajwaf antara Bab 2 dan Bab 4:',
      tables: [
        {
          title: 'Perbandingan Bina’ Mu’tal pada Bab 2 vs Bab 4',
          headers: ['Kategori Bina’', 'Bab 2 (فَعَلَ - يَفْعِلُ)', 'Bab 4 (فَعِلَ - يَفْعَلُ)', 'Perbedaan Kunci'],
          rows: [
            ['Mitsal Wawi', 'وَعَدَ يَعِدُ — عِدْ', 'وَجِلَ يَوْجَلُ — اِيْجَلْ', 'Wawu luruh di Bab 2, tetap di Bab 4'],
            ['Ajwaf', 'سَارَ يَسِيرُ — سِرْ', 'خَافَ يَخَافُ — خَفْ', 'Mudhari’ Bab 2 pakai Ya’, Bab 4 pakai Alif'],
            ['Naqish', 'سَرَى يَسْرِي — اِسْرِ', 'رَضِيَ يَرْضَى — اِرْضَ', 'Madhi Bab 4 menampakkan Ya’ (رَضِيَ)'],
            ['Isim Alat', 'Tercantum (مِضْرَبٌ)', 'Tidak dicantumkan di kitab', 'Bab 4 banyak bermakna batin/keadaan'],
          ],
          takeaway: 'Ciri mudhari’ يَخَافُ dan bertahannya Wawu di يَوْجَلُ membedakan Bab 4 dengan tegas.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَجِلُ (membuang Wawu) dari وَجِلَ',
        whyItHappens: 'Menyamakan وَجِلَ Bab 4 dengan وَعَدَ Bab 2.',
        correctForm: 'يَوْجَلُ — اِيْجَلْ',
        howToAvoid: 'Wawu Mitsal hanya luruh jika harakat ‘Ain mudhari’nya kasrah (Bab 2/6) atau fathah asal kasrah (Bab 3 huruf halaq), tidak pada Bab 4.',
      },
      {
        wrongForm: 'اِخَفْ atau خَافْ untuk Fi’il Amr خَافَ',
        whyItHappens: 'Lupa membuang Alif karena pertemuan dua sukun saat huruf Fa’ akhir disukunkan.',
        correctForm: 'خَفْ — لَا تَخَفْ',
        howToAvoid: 'Dari يَخَافُ buang Ya’ mudhara’ah dan Alif sukun setelah sukunnya Fa’, tinggal خَفْ.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 4 berwazan فَعِلَ يَفْعَلُ (Kasru Fathin), memuat 14 mauzun lintas bina’, meniadakan kolom Isim Alat di kitab, mempertahankan Wawu pada يَوْجَلُ, serta memunculkan Alif pada Ajwaf (خَافَ يَخَافُ -> خَفْ).',
      keyTerms: ['Kasru Fathin', '14 Mauzun', 'Tanpa Isim Alat', 'وَجِلَ يَوْجَلُ', 'خَافَ يَخَافُ خَفْ', 'رَضِيَ يَرْضَى'],
      mustRemember: [
        'Pada Lafif Maqrun Bab 4 seperti قَوِيَ (kuat) dan رَوِيَ (segar), masdarnya mengalami idgham: قُوَّةً dan رَيًّا.',
        'Amr dari خَافَ dan هَابَ adalah خَفْ dan هَبْ.',
      ],
      preQuizChecklist: [
        'Dapat menjelaskan mengapa Isim Alat tidak tercantum di tabel Bab 4 kitab.',
        'Dapat membedakan tashrif وَجِلَ يَوْجَلُ dengan وَعَدَ يَعِدُ.',
      ],
    },
  },

  'amtsilah-tsulatsi-5': {
    chapterId: 'amtsilah-tsulatsi-5',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 6–7 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 5)',
    subTopics: [
      { id: 't5-rumus-dhommu-dhommin', title: 'Rumus Dhommu Dhommin (فَعُلَ - يَفْعُلُ)', sectionKey: 'C' },
      { id: 't5-khusus-lazim', title: 'Sifat Lazim & Ketiadaan Isim Maf’ul/Alat', sectionKey: 'C' },
      { id: 't5-shifah-musyabbahah', title: 'Pengganti Isim Fa’il dengan Shifah Musyabbahah', sectionKey: 'B' },
      { id: 't5-empatbelas-mauzun', title: '14 Mauzun Sifat Kitab (حَسُنَ–بَطُؤَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kelima Tsulatsi Mujarrad (halaman 6–7) berwazan فَعُلَ - يَفْعُلُ (Dhommu Dhommin). Berbeda secara radikal dari empat bab sebelumnya, seluruh kata kerja Bab 5 berstatus Lazim (intransitif) yang menyatakan tabiat atau sifat permanen.',
      importance:
        'Karena seluruh kata kerjanya intransitif (tidak memiliki objek), Bab 5 di kitab menghilangkan baris "وَذَاكَ مَفْعُولٌ" dan Isim Alat, serta mengganti wazan فَاعِلٌ dengan aneka pola Shifah Musyabbahah.',
      disciplineRelation:
        'Wazan sifat yang lahir dari Bab 5 (حَسَنٌ، سَرِيٌّ، طَوِيلٌ، شُجَاعٌ) akan ditasrif secara lughawi pada bagian akhir kitab (halaman 29–31).',
      prerequisites: ['Memahami perbedaan fi’il Muta’addi (butuh objek) dan Lazim (tidak butuh objek).'],
    },
    konsepDasar: {
      summary: 'Seluruh kosakata Bab 5 adalah kata sifat tabiat yang berpola madhi dan mudhari’ sama-sama dhommah pada ‘Ain fi’ilnya.',
      terms: [
        {
          termArabic: 'فَعُلَ يَفْعُلُ (ضَمُّ ضَمٍّ)',
          termIndo: 'Dhommu Dhommin',
          definition: '‘Ain fi’il madhi dan mudhari’ keduanya berharakat dhommah, seperti حَسُنَ يَحْسُنُ.',
        },
        {
          termArabic: 'الْفِعْلُ اللَّازِمُ',
          termIndo: 'Fi’il Lazim',
          definition: 'Kata kerja yang maknanya cukup dengan pelaku (fa’il) tanpa membutuhkan objek penderita (maf’ul bih), sehingga tidak memiliki Isim Maf’ul.',
        },
        {
          termArabic: 'الصِّفَةُ الْمُشَبَّهَةُ',
          termIndo: 'Shifah Musyabbahah',
          definition: 'Kata sifat tetap yang dibentuk dari fi’il lazim (terutama Bab 5) dengan pola beragam (فَعَلٌ، فَعْلٌ، فَعِيلٌ، فَعَالٌ، فَعُولٌ) sebagai pengganti Isim Fa’il standar.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't5-rule-1',
        title: 'Struktur Khusus Wazan Bab 5 Tanpa Isim Maf’ul & Isim Alat',
        statement: 'فَعُلَ يَفْعُلُ فُعْلًا وَمَفْعَلًا فَهُوَ فَعِلٌ، أُفْعُلْ لَا تَفْعُلْ مَفْعَلٌ مَفْعَلٌ.',
        simpleExplanation: 'Di halaman 6–7 kitab, urutan sighah Bab 5 langsung melompat dari sifat ("فَهُوَ فَعِلٌ / حَسَنٌ...") menuju Fi’il Amr ("اُحْسُنْ") tanpa menyertakan "وَذَاكَ مَفْعُولٌ" dan tanpa Isim Alat.',
        formingElements: ['Madhi & Mudhari’: فَعُلَ - يَفْعُلُ', 'Sifat pengganti Isim Fa’il: فَعِلٌ / فَعَلٌ / فَعِيلٌ / فَعَالٌ / فَعُولٌ / فَعْلٌ', 'Amr: اُفْعُلْ (Hamzah dhommah karena ‘Ain mudhari’ dhommah)', 'Zaman/Makan: مَفْعَلٌ (fathah ‘Ain)'],
        processOrReason: 'Isim Maf’ul mustahil dibentuk langsung dari fi’il lazim tanpa perantara huruf jar, dan sifat permanen seperti baik/berani/mulia tidak menggunakan alat fisik.',
        applicationConditions: 'Berlaku mutlak untuk seluruh 14 mauzun resmi Bab 5 di halaman 6–7.',
        exceptions: 'Pada contoh وَقُرَ dan يَمُنَ di halaman 7, kitab tetap menyertakan bentuk sifat khas masing-masing (وَقُورٌ dan مَيْمُونٌ, bukan *وَقُرٌ atau *يَامِنٌ).',
        relationToOtherTopics: 'Hamzah Washal Amr Bab 5 sama dengan Bab 1 (keduanya berharakat dhommah: اُحْسُنْ، اُنْصُرْ).',
        sourceType: 'pokok-kitab',
      },
      {
        id: 't5-rule-2',
        title: 'Variasi Pola Shifah Musyabbahah pada 14 Mauzun Bab 5',
        statement: 'Contoh kitab: حَسُنَ (حَسَنٌ), ضَخُمَ (ضَخْمٌ), جَنُبَ (جُنُبٌ), شَجُعَ (شُجَاعٌ), جَبُنَ (جَبَانٌ), نَجُسَ (نَجِسٌ), طَالَ (طَوِيلٌ), سَرُوَ (سَرِيٌّ), أَدُبَ (أَدِيبٌ), لَؤُمَ (لَئِيمٌ), بَطُؤَ (بَطِيءٌ).',
        simpleExplanation: 'Sifat turunan Bab 5 tidak mengikuti satu pola baku فَاعِلٌ seperti bab lain, melainkan memiliki beragam wazan sifat yang harus diperhatikan per kata.',
        formingElements: ['فَعَلٌ: حَسَنٌ', 'فَعْلٌ: ضَخْمٌ', 'فُعُلٌ: جُنُبٌ', 'فُعَالٌ: شُجَاعٌ', 'فَعَالٌ: جَبَانٌ', 'فَعِلٌ: نَجِسٌ', 'فَعُولٌ: وَقُورٌ', 'فَعِيلٌ: طَوِيلٌ، أَدِيبٌ، وَجِيهٌ، لَئِيمٌ، بَطِيءٌ، سَرِيٌّ (asal سَرِيوٌ)'],
        processOrReason: 'Karena kata sifat melekat permanen sebagai karakter, bahasa Arab memakai aneka pola Shifah Musyabbahah yang paling dominan adalah فَعِيلٌ (seperti طَوِيلٌ dan أَدِيبٌ).',
        applicationConditions: 'Bentuk sifat ini harus dipelajari sesuai contoh resmi kitab dan kamus karena tidak dibentuk sewenang-wenang ke pola فَاعِلٌ.',
        exceptions: 'Kata طَالَ pada Bab 5 tampak identik dengan bentuk Ajwaf Bab 1 (seperti صَانَ), namun pembedanya adalah mudhari’nya يَطُولُ bermakna "panjang" dan sifatnya طَوِيلٌ serta bila bertemu dhamir menjadi طُلْتَ.',
        relationToOtherTopics: 'Tashrif mufrad-tatsniyah-jamak dari sifat-sifat ini (حَسَنٌ، سَرِيٌّ، طَوِيلٌ، أَدِيبٌ، وَجِيهٌ، لَئِيمٌ، بَطِيءٌ، جَبَانٌ، وَقُورٌ، مَيْمُونٌ) disajikan tuntas pada halaman PDF 29–31.',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'حَسُنَ يَحْسُنُ حُسْنًا وَمَحْسَنًا فَهُوَ حَسَنٌ، اُحْسُنْ لَا تَحْسُنْ مَحْسَنٌ مَحْسَنٌ',
        translation: 'Telah baik/elok – sedang baik – kebaikan – yang baik – baiklah – jangan baik (buruk) – waktu/tempat baik.',
        focusPart: 'فَهُوَ حَسَنٌ — اُحْسُنْ',
        analysis: 'Perhatikan tidak adanya "وَذَاكَ مَحْسُونٌ" dan sifatnya memakai حَسَنٌ (bukan *حَاسِنٌ), sementara Amr-nya memakai Hamzah dhommah (اُحْسُنْ).',
      },
      {
        arabic: 'طَالَ يَطُولُ طُولًا وَمَطَالًا فَهُوَ طَوِيلٌ، طُلْ لَا تَطُلْ مَطَالٌ مَطَالٌ',
        translation: 'Telah panjang/tinggi – sedang memanjang – panjangnya – yang panjang – memanjanglah – jangan memanjang.',
        focusPart: 'طَالَ يَطُولُ — فَهُوَ طَوِيلٌ — طُلْ',
        analysis: 'Asalnya طَوُلَ (Ajwaf Wawi Bab 5); sifatnya berbentuk طَوِيلٌ dan Amr-nya membuang Wawu menjadi طُلْ.',
      },
      {
        arabic: 'سَرُوَ يَسْرُو سَرْوًا وَسَرْوَةً وَمَسْرًى فَهُوَ سَرِيٌّ، اُسْرُ لَا تَسْرُ مَسْرًى مَسْرًى',
        translation: 'Telah mulia/dermawan – sedang mulia – kemuliaan – yang mulia – bermulialah.',
        focusPart: 'سَرُوَ -> سَرِيٌّ -> اُسْرُ',
        analysis: 'Asal sifatnya سَرِيوٌ berwazan فَعِيلٌ, lalu Wawu bertemu Ya’ sukun berubah menjadi Ya’ dan diidghamkan menjadi سَرِيٌّ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif Bab 5 secara akurat sesuai kitab:',
      steps: [
        'Pastikan madhi dan mudhari’ sama-sama berharakat dhommah (فَعُلَ - يَفْعُلُ) dan bermakna sifat.',
        'Hilangkan kolom Isim Maf’ul dan Isim Alat.',
        'Ganti posisi "فَهُوَ فَاعِلٌ" dengan pola Shifah Musyabbahah yang sesuai untuk kata tersebut (misal حَسَنٌ، ضَخْمٌ، شُجَاعٌ، طَوِيلٌ، أَدِيبٌ).',
        'Bentuk Fi’il Amr dengan Hamzah dhommah (اُحْسُنْ / اُسْرُ) atau langsung tanpa Hamzah pada Ajwaf (طُلْ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Daftar variasi pola Shifah Musyabbahah dalam 14 mauzun Bab 5 pada halaman 6–7 kitab:',
      tables: [
        {
          title: 'Ragam Pola Shifah Musyabbahah Resmi Bab 5 (Hal. 6–7)',
          headers: ['Pola Sifat', 'Fi’il Madhi', 'Bentuk Sifat di Kitab', 'Arti'],
          rows: [
            ['فَعَلٌ', 'حَسُنَ', 'حَسَنٌ', 'Baik / bagus'],
            ['فَعْلٌ', 'ضَخُمَ', 'ضَخْمٌ', 'Besar / gemuk'],
            ['فُعُلٌ', 'جَنُبَ', 'جُنُبٌ', 'Berhadas besar / menjauh'],
            ['فُعَالٌ', 'شَجُعَ', 'شُجَاعٌ', 'Berani'],
            ['فَعَالٌ', 'جَبُنَ', 'جَبَانٌ', 'Penakut'],
            ['فَعِلٌ', 'نَجُسَ', 'نَجِسٌ', 'Kotor / najis'],
            ['فَعُولٌ', 'وَقُرَ', 'وَقُورٌ', 'Berwibawa / tenang'],
            ['فَعِيلٌ', 'طَالَ / سَرُوَ / أَدُبَ / بَطُؤَ', 'طَوِيلٌ / سَرِيٌّ / أَدِيبٌ / بَطِيءٌ', 'Panjang / mulia / beradab / lambat'],
            ['مَفْعُولٌ (khusus)', 'يَمُنَ', 'مَيْمُونٌ', 'Diberkahi / beruntung'],
          ],
          takeaway: 'Setiap kata Bab 5 memiliki sifat tetap bawaan yang kembali dimunculkan pada halaman 29–31 kitab.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'فَهُوَ حَاسِنٌ وَذَاكَ مَحْسُونٌ',
        whyItHappens: 'Memaksakan pola فَاعِلٌ dan مَفْعُولٌ Bab 1 pada Bab 5 yang lazim.',
        correctForm: 'فَهُوَ حَسَنٌ (tanpa Isim Maf’ul)',
        howToAvoid: 'Ingat bahwa seluruh Bab 5 bersifat lazim: tidak punya Isim Maf’ul dan memakai Shifah Musyabbahah.',
      },
      {
        wrongForm: 'اِحْسُنْ (Hamzah kasrah)',
        whyItHappens: 'Menyamakan Hamzah Amr Bab 5 dengan Bab 4 (اِعْلَمْ).',
        correctForm: 'اُحْسُنْ (Hamzah dhommah)',
        howToAvoid: 'Mudhari’nya يَحْسُنُ (dhommah), sehingga Hamzah Washal wajib dhommah.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 5 berwazan فَعُلَ يَفْعُلُ (Dhommu Dhommin), khusus untuk fi’il lazim bermakna sifat, tanpa Isim Maf’ul dan Isim Alat, serta memakai beragam wazan Shifah Musyabbahah.',
      keyTerms: ['Dhommu Dhommin', 'Fi’il Lazim', 'Shifah Musyabbahah', 'Tanpa Isim Maf’ul', 'اُحْسُنْ', 'طَوِيلٌ / سَرِيٌّ'],
      mustRemember: [
        'Bab 5 adalah satu-satunya bab Tsulatsi Mujarrad yang seluruh kata kerjanya pasti Lazim.',
        'Sebanyak 14 mauzun tercantum lengkap pada halaman PDF 6–7.',
      ],
      preQuizChecklist: [
        'Mampu menyebutkan alasan tidak adanya Isim Maf’ul di Bab 5.',
        'Hafal bentuk sifat dari mauzun utama Bab 5 (حَسَنٌ، ضَخْمٌ، شُجَاعٌ، طَوِيلٌ، سَرِيٌّ، وَقُورٌ، أَدِيبٌ، بَطِيءٌ).',
      ],
    },
  },

  'amtsilah-tsulatsi-6': {
    chapterId: 'amtsilah-tsulatsi-6',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 7 (Tashrif Istilahi — Tsulatsi Mujarrad Bab 6)',
    subTopics: [
      { id: 't6-rumus-kasratani', title: 'Rumus Kasratani (فَعِلَ - يَفْعِلُ)', sectionKey: 'C' },
      { id: 't6-dua-mauzun', title: 'Dua Mauzun Kitab: حَسِبَ & وَمِقَ', sectionKey: 'D' },
      { id: 't6-zaman-makan-kasrah', title: 'Pola Zaman/Makan مَفْعِلٌ (Kasrah ‘Ain)', sectionKey: 'C' },
    ],
    pengantar: {
      topicOverview:
        'Bab Keenam Tsulatsi Mujarrad (halaman 7) berwazan فَعِلَ - يَفْعِلُ (Kasratani). Bab ini merupakan penutup enam bab Tsulatsi Mujarrad sekaligus bab yang paling sedikit kosakatanya dalam bahasa Arab.',
      importance:
        'Kitab Amtsilah hanya mencantumkan dua mauzun saja di halaman 7: Shahih (حَسِبَ = mengira) dan Mitsal Wawi (وَمِقَ = mencintai), serta menguji ketelitian pelajar pada posisi harakat kasrah yang muncul di madhi, mudhari’, amr, dan zaman/makan.',
      disciplineRelation:
        'Melengkapi peta enam kemungkinan kombinasi harakat ‘Ain fi’il Tsulatsi Mujarrad (1–6) sebelum beralih ke Ruba’i Mujarrad.',
      prerequisites: ['Menguasai Bab 1–5 Tsulatsi Mujarrad.'],
    },
    konsepDasar: {
      summary: 'Pada Bab 6, ‘Ain fi’il berharakat kasrah baik di Fi’il Madhi maupun di Fi’il Mudhari’ (Kasratani).',
      terms: [
        {
          termArabic: 'فَعِلَ يَفْعِلُ (كَسْرَتَانِ)',
          termIndo: 'Kasratani',
          definition: 'Harakat kasrah ganda pada ‘Ain fi’il Madhi dan Mudhari’, seperti حَسِبَ يَحْسِبُ dan وَمِقَ يَمِقُ.',
        },
        {
          termArabic: 'مَفْعِلٌ',
          termIndo: 'Pola Zaman/Makan Bab 6',
          definition: 'Karena ‘Ain mudhari’nya kasrah, Isim Zaman dan Makan Bab 6 berwazan مَفْعِلٌ dengan kasrah ‘Ain (مَحْسِبٌ، مَوْمِقٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 't6-rule-1',
        title: 'Struktur Baku Wazan Bab 6 (Kasratani) & Dua Mauzun Resmi',
        statement: 'فَعِلَ يَفْعِلُ فُعْلَانًا وَمَفْعَلًا فَهُوَ فَاعِلٌ وَذَاكَ مَفْعُولٌ، اِفْعِلْ لَا تَفْعِلْ مَفْعِلٌ مَفْعِلٌ.',
        simpleExplanation: 'Seluruh posisi ‘Ain dari Madhi (فَعِلَ), Mudhari’ (يَفْعِلُ), Amr (اِفْعِلْ), Nahyi (لَا تَفْعِلْ), hingga Zaman dan Makan (مَفْعِلٌ) berharakat kasrah—dan di tabel kitab halaman 7 tidak mencantumkan Isim Alat.',
        formingElements: ['Madhi: حَسِبَ / وَمِقَ', 'Mudhari’: يَحْسِبُ / يَمِقُ', 'Masdar: حِسْبَانًا / مِقَةً', 'Zaman/Makan: مَحْسِبٌ / مَوْمِقٌ (kasrah ‘Ain)', 'Isim Alat: Tidak tercantum di tabel Bab 6 kitab'],
        processOrReason: 'Karena ‘Ain fi’ilnya berturut-turut kasrah dan tidak berat kecuali pada Wawu Mitsal, pada وَمِقَ huruf Wawu dibuang pada mudhari’ (يَمِقُ), amr (مِقْ), dan masdar (مِقَةً).',
        applicationConditions: 'حَسِبَ dalam bahasa Arab juga bisa dibaca dengan mudhari’ fathah Bab 4 (يَحْسَبُ), namun di sini khusus dibahas pola Kasratani (يَحْسِبُ).',
        exceptions: 'Pada Masdar Mim kitab tetap menggunakan pola مَفْعَلًا (مَحْسَبًا، مَوْمَقًا) dengan fathah ‘Ain, berbeda dengan Isim Zaman/Makannya yang kasrah (مَحْسِبٌ، مَوْمِقٌ).',
        relationToOtherTopics: 'Kesamaan kasrah mudhari’ menjadikan Zaman/Makan Bab 6 (مَفْعِلٌ) identik dengan Bab 2 (مَضْرِبٌ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'حَسِبَ يَحْسِبُ حِسْبَانًا وَمَحْسَبًا فَهُوَ حَاسِبٌ وَذَاكَ مَحْسُوبٌ، اِحْسِبْ لَا تَحْسِبْ مَحْسِبٌ مَحْسِبٌ',
        translation: 'Telah mengira/menghitung – sedang mengira – perkiraan – yang mengira – yang dikira – kiralah – jangan kira – waktu/tempat mengira.',
        focusPart: 'حَسِبَ — يَحْسِبُ — مَحْسَبًا vs مَحْسِبٌ',
        analysis: 'Perhatikan pembeda halus pada halaman 7 kitab: Masdar Mimnya berharakat fathah pada Sin (مَحْسَبًا), sedangkan Isim Zaman & Makannya berharakat kasrah (مَحْسِبٌ).',
      },
      {
        arabic: 'وَمِقَ يَمِقُ مِقَةً وَمَوْمِقًا فَهُوَ وَامِقٌ وَذَاكَ مَوْمُوقٌ، مِقْ لَا تَمِقْ مَوْمِقٌ مَوْمِقٌ',
        translation: 'Telah mencintai – sedang mencintai – rasa cinta – pecinta – yang dicintai – cintailah – jangan cintai – tempat/waktu mencintai.',
        focusPart: 'وَمِقَ -> يَمِقُ -> مِقْ',
        analysis: 'Mitsal Wawi yang mengikuti aturan peluluhan Wawu penuh: Wawu hilang pada mudhari’ (يَمِقُ), amr (مِقْ), dan masdar (مِقَةً, berimbuhan Ta’ pengganti di akhir), namun kembali hadir di Isim Maf’ul (مَوْمُوقٌ) dan Zaman/Makan (مَوْمِقٌ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif Bab 6 Kasratani:',
      steps: [
        'Cek apakah madhi dan mudhari’ sama-sama mengkasrahkan ‘Ain (فَعِلَ - يَفْعِلُ).',
        'Bila Mitsal Wawi (وَمِقَ), buang Wawu di mudhari’ (يَمِقُ), amr (مِقْ), dan nahyi (لَا تَمِقْ).',
        'Pastikan Hamzah Amr berharakat kasrah (اِحْسِبْ) dan Isim Zaman/Makan berharakat kasrah pada ‘Ain (مَحْسِبٌ، مَوْمِقٌ).',
        'Tidak perlu menyertakan Isim Alat sesuai tabel halaman 7 kitab.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Rekap lengkap 6 Bab Tsulatsi Mujarrad di halaman 4–7 kitab Amtsilah:',
      tables: [
        {
          title: 'Peta 6 Bab Tsulatsi Mujarrad (Hal. 4–7)',
          headers: ['Bab', 'Rumus', 'Contoh Utama', 'Hamzah Amr', 'Zaman/Makan'],
          rows: [
            ['Bab 1', 'فَعَلَ يَفْعُلُ (Fathu Dhommin)', 'نَصَرَ يَنْصُرُ', 'Dhommah (اُنْصُرْ)', 'مَفْعَلٌ (مَنْصَرٌ)'],
            ['Bab 2', 'فَعَلَ يَفْعِلُ (Fathu Kasrin)', 'ضَرَبَ يَضْرِبُ', 'Kasrah (اِضْرِبْ)', 'مَفْعِلٌ (مَضْرِبٌ)'],
            ['Bab 3', 'فَعَلَ يَفْعَلُ (Fathatani)', 'فَتَحَ يَفْتَحُ', 'Kasrah (اِفْتَحْ)', 'مَفْعَلٌ (مَفْتَحٌ)'],
            ['Bab 4', 'فَعِلَ يَفْعَلُ (Kasru Fathin)', 'عَلِمَ يَعْلَمُ', 'Kasrah (اِعْلَمْ)', 'مَفْعَلٌ (مَعْلَمٌ)'],
            ['Bab 5', 'فَعُلَ يَفْعُلُ (Dhommu Dhommin)', 'حَسُنَ يَحْسُنُ', 'Dhommah (اُحْسُنْ)', 'مَفْعَلٌ (مَحْسَنٌ)'],
            ['Bab 6', 'فَعِلَ يَفْعِلُ (Kasratani)', 'حَسِبَ يَحْسِبُ', 'Kasrah (اِحْسِبْ)', 'مَفْعِلٌ (مَحْسِبٌ)'],
          ],
          takeaway: 'Hanya Bab 2 dan Bab 6 yang Zaman/Makannya berwazan مَفْعِلٌ (kasrah ‘Ain); selebihnya مَفْعَلٌ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مَوْمَقٌ untuk Isim Makan وَمِقَ',
        whyItHappens: 'Tertukar dengan pola Zaman/Makan Bab 4 atau Masdar Mim-nya.',
        correctForm: 'مَوْمِقٌ (kasrah Mim ke-2)',
        howToAvoid: 'Bab 6 memiliki ‘Ain mudhari’ kasrah (يَمِقُ), sehingga Zaman & Makan selalu kasrah (مَوْمِقٌ).',
      },
      {
        wrongForm: 'يَوْمِقُ atau اِوْمِقْ',
        whyItHappens: 'Tidak membuang Wawu pada Mitsal Wawi saat mudhari’nya kasrah.',
        correctForm: 'يَمِقُ — مِقْ',
        howToAvoid: 'Setiap Mitsal Wawi yang ‘Ain mudhari’nya kasrah (Bab 2 dan Bab 6) selalu membuang Wawu.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mujarrad Bab 6 berwazan فَعِلَ يَفْعِلُ (Kasratani), hanya mencantumkan 2 mauzun di kitab (حَسِبَ dan وَمِقَ), memakai Zaman/Makan مَفْعِلٌ, serta membuang Wawu pada وَمِقَ -> يَمِقُ -> مِقْ.',
      keyTerms: ['Kasratani', 'حَسِبَ يَحْسِبُ', 'وَمِقَ يَمِقُ مِقْ', 'مَفْعِلٌ'],
      mustRemember: [
        'Hanya dua mauzun tercantum di Bab 6 kitab: حَسِبَ (Shahih) dan وَمِقَ (Mitsal Wawi).',
        'Bab 6 menutup seluruh enam bab Tsulatsi Mujarrad di halaman PDF 7.',
      ],
      preQuizChecklist: [
        'Hafal keenam rumus Tsulatsi Mujarrad beserta perbedaan Zaman/Makan dan Hamzah Amr-nya.',
      ],
    },
  },

  'amtsilah-rubai-mujarrad': {
    chapterId: 'amtsilah-rubai-mujarrad',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 7 + Lembar Suplemen Hal. Arab 10–11',
    subTopics: [
      { id: 'rm-wazan-tunggal', title: 'Wazan Tunggal فَعْلَلَ - يُفَعْلِلُ', sectionKey: 'C' },
      { id: 'rm-huruf-mudharaah-dhommah', title: 'Huruf Mudhara’ah Dhommah pada Ruba’i', sectionKey: 'C' },
      { id: 'rm-isim-mim-identik', title: 'Kesamaan Lafadz Masdar Mim, Maf’ul & Zaman/Makan', sectionKey: 'F' },
      { id: 'rm-fiil-naht', title: 'Fi’il Naht Akronim Dzikir (بَسْمَلَ–حَوْقَلَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Setelah menuntaskan enam bab kata kerja tiga huruf asal, kitab memasuki Ruba’i Mujarrad (kata kerja berhuruf asal empat tanpa imbuhan) yang hanya memiliki satu wazan baku: فَعْلَلَ - يُفَعْلِلُ.',
      importance:
        'Bab ini menjadi cetakan induk (asal) bagi tujuh wazan Mulhaq Ruba’i dan memuat lima fi’il Naht (kata kerja ringkasan dzikir) yang sangat terkenal di khazanah pesantren seperti بَسْمَلَ dan حَوْقَلَ.',
      disciplineRelation:
        'Huruf mudhara’ah dhommah (يُـ) yang baru muncul di sini menjadi tanda khas bagi seluruh fi’il 4 huruf (baik Ruba’i Mujarrad maupun Tsulatsi Mazid 1 huruf seperti فَعَّلَ، فَاعَلَ، أَفْعَلَ).',
      prerequisites: ['Menguasai konsep wazan-mauzun dan urutan 10 sighah dari Bab 1–6.'],
    },
    konsepDasar: {
      summary: 'Ruba’i Mujarrad menambahkan Lam kedua pada pola wazan (ف-ع-ل-ل) karena seluruh empat hurufnya adalah huruf asli.',
      terms: [
        {
          termArabic: 'فَعْلَلَ يُفَعْلِلُ',
          termIndo: 'Wazan Tunggal Ruba’i Mujarrad',
          definition: 'Satu-satunya pola dasar kata kerja empat huruf asli, ditandai sukun pada huruf kedua dan harakat dhommah pada huruf mudhara’ah.',
        },
        {
          termArabic: 'النَّحْتُ',
          termIndo: 'Fi’il Naht (Akronim)',
          definition: 'Pembentukan kata kerja empat huruf dengan merangkum huruf-huruf pilihan dari satu ungkapan kalimat penuh, seperti بَسْمَلَ dari بِسْمِ اللَّهِ.',
        },
        {
          termArabic: 'مُفَعْلَلٌ',
          termIndo: 'Pola Berbagi Empat Sighah',
          definition: 'Bentuk baku bermim dhommah dan fathah sebelum akhir yang dipakai bersama oleh Masdar Mim, Isim Maf’ul, Isim Zaman, dan Isim Makan.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'rm-rule-1',
        title: 'Struktur Baku Ruba’i Mujarrad (فَعْلَلَ - يُفَعْلِلُ)',
        statement: 'فَعْلَلَ يُفَعْلِلُ فَعْلَلَةً وَفِعْلَالًا وَمُفَعْلَلًا فَهُوَ مُفَعْلِلٌ وَذَاكَ مُفَعْلَلٌ، فَعْلِلْ لَا تُفَعْلِلْ مُفَعْلَلٌ مُفَعْلَلٌ.',
        simpleExplanation: 'Dari fi’il 4 huruf asli, huruf mudhara’ah wajib didhommahkan (يُدَحْرِجُ), huruf sebelum akhir dikasrahkan pada mudhari’ & isim fa’il (مُدَحْرِجٌ), lalu difathahkan pada isim maf’ul, masdar mim, zaman, dan makan (مُدَحْرَجٌ).',
        formingElements: ['Dua Masdar standar: فَعْلَلَةً (دَحْرَجَةً) dan فِعْلَالًا (دِحْرَاجًا)', 'Isim Fa’il: مُفَعْلِلٌ (Mim dhommah, kasrah sebelum akhir)', 'Isim Maf’ul/Zaman/Makan/Masdar Mim: مُفَعْلَلٌ (Mim dhommah, fathah sebelum akhir)', 'Amr tanpa Hamzah Washal: فَعْلِلْ (دَحْرِجْ)'],
        processOrReason: 'Karena huruf ke-2 pada يَفْعَلِلُ berharakat fathah (tidak sukun setelah huruf mudhara’ah), Fi’il Amr (دَحْرِجْ) tidak memerlukan Hamzah Washal.',
        applicationConditions: 'Semua 4 huruf harus asli (bukan huruf ziyadah). Bagian awal mauzun tampil di PDF hal. 7, sedangkan حَمْدَلَ، هَيْلَلَ، حَوْقَلَ berada pada lembar suplemen halaman cetak Arab 10–11.',
        exceptions: 'Bentuk Masdar kedua فِعْلَالًا jarang terpakai pada sebagian kata non-mudha’af selain دِحْرَاجًا, sedangkan pada Mudha’af Ruba’i (seperti زَلْزَلَ/وَسْوَسَ) masdarnya sangat masyhur dengan pola فِعْلَالًا (وِسْوَاسًا) dan فَعْلَالًا.',
        relationToOtherTopics: 'Pola tunggal ini di-ilhaq-kan (diserupakan timbangannya) oleh tujuh bab Mulhaq Ruba’i berikutnya.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 'rm-rule-2',
        title: 'Lima Fi’il Naht Resmi dalam Kitab Amtsilah',
        statement: 'بَسْمَلَ (بِسْمِ اللَّهِ)، سَبْحَلَ (سُبْحَانَ اللَّهِ)، حَمْدَلَ (الْحَمْدُ لِلَّهِ)، هَيْلَلَ (لَا إِلَهَ إِلَّا اللَّهُ)، حَوْقَلَ (لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ).',
        simpleExplanation: 'Kelima kata kerja ini merangkum bacaan dzikir yang utuh menjadi satu kata kerja 4 huruf berarti "mengucapkan bacaan dzikir tersebut".',
        formingElements: ['بَسْمَلَ: membaca Basmalah', 'سَبْحَلَ: membaca Subhanallah', 'حَمْدَلَ: membaca Alhamdulillah', 'هَيْلَلَ: membaca La ilaha illallah', 'حَوْقَلَ: membaca La haula wa la quwwata illa billah'],
        processOrReason: 'Kaidah Naht memadatkan kalimat panjang agar efisien dalam penulisan syarah dan periwayatan.',
        applicationConditions: 'Walaupun berasal dari gabungan kalimat, secara ilmu sharaf kelimanya ditimbang sebagai Ruba’i Mujarrad (atau sebagian ulama menggolongkan حَوْقَلَ dan هَيْلَلَ secara bentuk ke wazan فَوْعَلَ/فَيْعَلَ, namun Kiai Ma’shum menempatkannya dalam deretan Ruba’i Mujarrad di Hal. 7 & suplemen).',
        exceptions: 'Bedakan حَوْقَلَ (Naht dari لاحول di Bab Ruba’i Mujarrad) dengan حَوْقَلَ (Mulhaq Bab 2 dari akar ح-ق-ل bermakna berjalan lemah karena tua).',
        relationToOtherTopics: 'Tercatat sebagai keunikan khas kitab Amtsilah yang tidak selalu ditemukan dalam kitab sharaf ringkas lainnya.',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'دَحْرَجَ يُدَحْرِجُ دَحْرَجَةً وَدِحْرَاجًا وَمُدَحْرَجًا فَهُوَ مُدَحْرِجٌ وَذَاكَ مُدَحْرَجٌ، دَحْرِجْ لَا تُدَحْرِجْ مُدَحْرَجٌ مُدَحْرَجٌ',
        translation: 'Telah menggelindingkan – sedang menggelindingkan – gelindingan – yang menggelindingkan – yang digelindingkan – gelindingkanlah.',
        focusPart: 'مُدَحْرِجٌ vs مُدَحْرَجٌ',
        analysis: 'Perbedaan satu harakat sebelum akhir menentukan arti aktif (مُدَحْرِجٌ kasrah) atau pasif/tempat/waktu/masdar mim (مُدَحْرَجٌ fathah).',
      },
      {
        arabic: 'وَسْوَسَ يُوَسْوِسُ وَسْوَسَةً وَوِسْوَاسًا وَمُوَسْوَسًا فَهُوَ مُوَسْوِسٌ وَذَاكَ مُوَسْوَسٌ، وَسْوِسْ',
        translation: 'Telah membisikkan keraguan – sedang membisikkan – bisikan – pembisik (setan) – yang dibisiki – bisikkanlah.',
        focusPart: 'وَسْوَسَ (Mudha’af Ruba’i)',
        analysis: 'Mudha’af pada Ruba’i berarti huruf ke-1 & ke-3 sama (و), serta huruf ke-2 & ke-4 sama (س), sehingga tidak diidghamkan.',
      },
      {
        arabic: 'بَسْمَلَ يُبَسْمِلُ بَسْمَلَةً وَبِسْمَالًا فَهُوَ مُبَسْمِلٌ، بَسْمِلْ لَا تُبَسْمِلْ',
        translation: 'Mengucapkan Bismillah – sedang mengucapkan Bismillah – ucapan Basmalah – yang berbasmalah.',
        focusPart: 'بَسْمَلَ (Fi’il Naht)',
        analysis: 'Menunjukkan cara ringkas menyebut tindakan membaca Basmalah dalam satu fi’il mutasharrif penuh.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif fi’il 4 huruf asli (Ruba’i Mujarrad):',
      steps: [
        'Pastikan keempat huruf memang huruf asal (contoh د-ح-ر-ج atau ط-أ-ط-أ).',
        'Dhommahkan huruf mudhara’ah (يُدَحْرِجُ) dan kasrahkan huruf sebelum akhir.',
        'Buat dua masdar baku: ber-Ta’ marbuthah (دَحْرَجَةً) dan ber-Alif panjang (دِحْرَاجًا), lalu masdar mim berawal مُـ dengan fathah sebelum akhir (مُدَحْرَجًا).',
        'Bedakan Isim Fa’il (kasrah sebelum akhir: مُدَحْرِجٌ) dari Isim Maf’ul/Zaman/Makan (fathah sebelum akhir: مُدَحْرَجٌ).',
        'Bentuk Fi’il Amr langsung tanpa Hamzah Washal: دَحْرِجْ.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras kunci antara Tsulatsi Mujarrad dan Ruba’i Mujarrad:',
      tables: [
        {
          title: 'Perbandingan Struktur Tsulatsi Mujarrad vs Ruba’i Mujarrad',
          headers: ['Unsur', 'Tsulatsi Mujarrad (Bab 1–6)', 'Ruba’i Mujarrad (1 Bab)'],
          rows: [
            ['Jumlah Wazan', '6 Bab', '1 Bab saja (فَعْلَلَ يُفَعْلِلُ)'],
            ['Huruf Mudhara’ah', 'Fathah (يَنْصُرُ، يَضْرِبُ)', 'Dhommah (يُدَحْرِجُ)'],
            ['Hamzah Washal di Amr', 'Pakai (اُنْصُرْ، اِضْرِبْ) kecuali Mu’tal', 'Tidak pakai (دَحْرِجْ)'],
            ['Pola Isim Fa’il', 'فَاعِلٌ', 'مُفَعْلِلٌ (Mim dhommah, kasrah sebelum akhir)'],
            ['Pola Isim Maf’ul & Zaman/Makan', 'Berbeda (مَفْعُولٌ vs مَفْعَلٌ/مَفْعِلٌ)', 'Sama-sama مُفَعْلَلٌ'],
          ],
          takeaway: 'Begitu masuk fi’il 4 huruf, seluruh aturan Mim dhommah berlaku menggantikan pola فَاعِلٌ/مَفْعُولٌ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَدَحْرِجُ (fathah huruf mudhara’ah) atau دَاحْرِجٌ (Isim Fa’il)',
        whyItHappens: 'Membawa kebiasaan fathah mudhara’ah dan pola فَاعِلٌ dari Tsulatsi Mujarrad.',
        correctForm: 'يُدَحْرِجُ — مُدَحْرِجٌ',
        howToAvoid: 'Hafalkan kaidah emas: setiap fi’il madhi 4 huruf pasti huruf mudhara’ahnya dhommah dan Isim Fa’ilnya diawali Mim dhommah.',
      },
      {
        wrongForm: 'اِدَحْرِجْ (menambah Hamzah di Fi’il Amr)',
        whyItHappens: 'Mengira semua fi’il amr harus diawali Hamzah.',
        correctForm: 'دَحْرِجْ',
        howToAvoid: 'Setelah membuang يُـ dari يُدَحْرِجُ, huruf د sudah berharakat fathah sehingga langsung terbaca tanpa Hamzah bantu.',
      },
    ],
    ringkasan: {
      coreRule: 'Ruba’i Mujarrad hanya memiliki satu wazan فَعْلَلَ يُفَعْلِلُ dengan huruf mudhara’ah dhommah, Isim Fa’il مُفَعْلِلٌ, Masdar Mim/Maf’ul/Zaman/Makan مُفَعْلَلٌ, serta mencakup 5 fi’il Naht dzikir.',
      keyTerms: ['فَعْلَلَ يُفَعْلِلُ', 'Mudha’af Ruba’i', 'Fi’il Naht', 'بَسْمَلَ', 'سَبْحَلَ', 'حَمْدَلَ', 'هَيْلَلَ', 'حَوْقَلَ'],
      mustRemember: [
        'Tidak ada Isim Alat dalam tabel Ruba’i Mujarrad.',
        'Sebelas mauzun dalam kitab mencakup 3 kata di lembar suplemen Arab hal. 10–11 (حَمْدَلَ، هَيْلَلَ، حَوْقَلَ).',
      ],
      preQuizChecklist: [
        'Mampu membedakan arti dan bentuk مُدَحْرِجٌ dan مُدَحْرَجٌ.',
        'Hafal 5 fi’il Naht beserta kepanjangan kalimat dzikir asalnya.',
      ],
    },
  },
};

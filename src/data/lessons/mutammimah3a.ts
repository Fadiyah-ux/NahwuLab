import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_3A: Record<string, ChapterLearningModule> = {
  'mutammimah-manshubat': {
    chapterId: 'mutammimah-manshubat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 54 (Bab Manshubat al-Asma’: 15 Jenis Isim Manshub)',
    subTopics: [
      { id: 'n29-manshub-15', title: 'Inventarisasi Lengkap 15 Golongan Isim Manshub dalam Mutammimah', sectionKey: 'B' },
      { id: 'n29-manshub-kelompok', title: 'Pengelompokan: 5 Maf’ul, Penjelas (Hal/Tamyiz/Mustatsna), Munada, & Nawasikh', sectionKey: 'C' },
      { id: 'n29-manshub-peta', title: 'Memetakan Penyebab Nashab dalam Kalimat Lengkap', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 54 meresmikan pembukaan bagian kedua sintaksis Arab: daftar lengkap 15 Isim Manshub (kata benda yang wajib dibaca Nashab).',
      importance:
        'Sebagaimana 10 Marfu’at mencakup tiang kalimat, 15 Manshubat mencakup hampir seluruh pelengkap kalimat (Fudhlah) mulai dari kelima jenis Maf’ul hingga Hal, Tamyiz, Mustatsna, Munada, dan unsur Nawasikh.',
      disciplineRelation:
        'Menjadi daftar isi fungsional bagi 15 bab besar dari Hal. 54 hingga Hal. 69 sebelum memasuki Makhfudhat.',
      prerequisites: ['Menguasai 5 tanda Nashab (Fathah, Alif, Kasrah, Ya’, & Muqaddar) beserta 10 Marfu’at.'],
    },
    konsepDasar: {
      summary: 'Isim Manshub berjumlah 15 golongan: 5 jenis Maf’ul (Bih, Muthlaq, Fihi, Ajlih, Ma’ah), 3 penjelas/pengecuali (Hal, Tamyiz, Mustatsna), Munada, Musyabbah bil-Maf’ul, 4 unsur Nawasikh (Khabar Kaana, Khabar Huruf Laisa, Isim Inna, Isim Laa Jins), dan Tawabi’ lil-Manshub.',
      terms: [
        {
          termArabic: 'الْمَنْصُوبَاتُ الْخَمْسَةَ عَشَرَ',
          termIndo: 'Lima Belas Isim Manshub Resmi Kitab',
          definition: '1. Maf’ul Bih, 2. Masdar/Maf’ul Muthlaq, 3. Zharf Zaman/Makan (Maf’ul Fihi), 4. Hal, 5. Tamyiz, 6. Mustatsna, 7. Isim Laa Jins, 8. Munada, 9. Maf’ul Min Ajlih, 10. Maf’ul Ma’ah, 11. Khabar Kaana (+ Huruf Laisa/Muqarabah), 12. Isim Inna, 13. Dua Maf’ul Zhanna, 14. Musyabbah bil-Maf’ul, 15. Tawabi’ lil-Manshub.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n29-rule-1',
        title: 'Mengelompokkan 15 Manshubat Agar Mudah Diingat & Dianalisis',
        statement: 'الْمَنْصُوبَاتُ خَمْسَةَ عَشَرَ: الْمَفْعُولُ بِهِ، وَالْمَصْدَرُ، وَظَرْفُ الزَّمَانِ وَالْمَكَانِ، وَالْحَالُ، وَالتَّمْيِيزُ، وَالْمُسْتَثْنَى، وَاسْمُ لَا، وَالْمُنَادَى، وَالْمَفْعُولُ مِنْ أَجْلِهِ، وَالْمَفْعُولُ مَعَهُ، وَخَبَرُ كَانَ وَأَخَوَاتِهَا، وَاسْمُ إِنَّ وَأَخَوَاتِهَا، وَالتَّابِعُ لِلْمَنْصُوبِ.',
        simpleExplanation: 'Agar tidak kewalahan menghafal 15 item, kelompokkan ke dalam 4 klaster: (A) 5 Maf’ul yang seluruhnya berasal dari relasi kata kerja (Maf’ul Bih = objek, Muthlaq = penegas kata kerja, Fihi = waktu/tempat, Ajlih = alasan, Ma’ah = penyertaan); (B) 3 Penjelas keadaan/kadar/pengecualian (Hal, Tamyiz, Mustatsna) + Munada + Musyabbah bil-Maf’ul; (C) Hasil Amil Nawasikh (Khabar Kaana/Huruf Laisa/Muqarabah, Isim Inna, Isim Laa Jins, Maf’ulain Zhanna); dan (D) Pengikut (Tawabi’ lil-Manshub).',
        formingElements: ['5 Maf’ul (Mafa’il Khamsah)', 'Hal, Tamyiz, Mustatsna, Munada, Musyabbah', 'Unsur Nawasikh Manshub', 'Tawabi’ lil-Manshub'],
        processOrReason: 'Karena setiap pelengkap sesudah terpenuhinya Subjek-Predikat (‘Umdah) pada asalnya berada dalam kedudukan Nashab.',
        applicationConditions: 'Sebagian dari 15 golongan ini (seperti Isim Laa Mufrad dan Munada Mufrad ‘Alam) berstatus Mabni fi mahalli Nashab.',
        relationToOtherTopics: 'Beberapa poin (Nawasikh) sudah dibahas di Hal. 39–53, sedangkan Maf’ul sampai Mustatsna diuraikan di Hal. 54–69.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'ضَرَبَ زَيْدٌ عَمْرًا ضَرْبًا شَدِيدًا يَوْمَ الْجُمُعَةِ تَأْدِيبًا لَهُ وَالْخَشَبَةَ رَاكِبًا',
        translation: 'Zaid memukul Amr dengan pukulan keras pada hari Jumat untuk mendidiknya bersama kayu itu dalam keadaan berkendara.',
        focusPart: 'عَمْرًا، ضَرْبًا، يَوْمَ، تَأْدِيبًا، رَاكِبًا',
        analysis: 'Maf’ul Bih (عَمْرًا), Maf’ul Muthlaq (ضَرْبًا), Zharf Zaman (يَوْمَ), Maf’ul li-Ajlih (تَأْدِيبًا), dan Hal (رَاكِبًا).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi penyebab sebuah Isim dibaca Nashab:',
      steps: [
        'Cek apakah terkena amil Nawasikh (إِنَّ، كَانَ، ظَنَّ، لَا Jins).',
        'Cek apakah termasuk salah satu dari 5 Maf’ul (objek, masdar penguat, waktu/tempat, alasan, setelah Wawu Ma’iyyah).',
        'Cek apakah penjelas keadaan pelaku/objek (Hal), penjelas kadar/nisbah samar (Tamyiz), pengecualian (Mustatsna), panggilan (Munada), atau pengikut kata manshub.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta klaster 15 Isim Manshub (Hal. 54):',
      tables: [
        {
          title: 'Empat Klaster 15 Isim Manshub (Hal. 54)',
          headers: ['Klaster', 'Daftar Jabatan', 'Ciri Khas'],
          rows: [
            ['5 Maf’ul', 'Bih, Muthlaq, Fihi, Ajlih, Ma’ah', 'Menerangkan objek, penguat, waktu/tempat, alasan, penyertaan'],
            ['Penjelas & Panggilan', 'Hal, Tamyiz, Mustatsna, Munada, Musyabbah', 'Keterangan sifat/kadar, kecuali, panggilan'],
            ['Nawasikh Manshub', 'Khabar Kaana/Laisa/Muqarabah, Isim Inna/Laa, Maf’ul Zhanna', 'Masukan pengubah Jumlah Ismiyyah'],
            ['Tawabi’', 'Na’at, ‘Athaf, Taukid, Badal lil-Manshub', 'Mengikuti kata manshub sebelumnya'],
          ],
          takeaway: 'Mengenali fungsi makna tiap klaster menghindarkan tertukarnya Hal dengan Tamyiz maupun Maf’ul Muthlaq dengan Maf’ul Ajlih.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Tertukar antara Maf’ul Muthlaq (ضَرَبْتُ ضَرْبًا) dan Maf’ul Ajlih (قُمْتُ إِجْلَالًا)',
        whyItHappens: 'Sama-sama berbentuk Masdar Manshub.',
        correctForm: 'Maf’ul Muthlaq satu akar huruf dengan fi’ilnya; Maf’ul Ajlih berbeda akar dan menjawab pertanyaan "mengapa"',
        howToAvoid: 'Uji akar kata masdarnya terhadap kata kerja di depan kalimat.',
      },
    ],
    ringkasan: {
      coreRule: 'Mutammimah menetapkan 15 Isim Manshub meliputi 5 Maf’ul, Hal, Tamyiz, Mustatsna, Munada, Musyabbah bil-Maf’ul, unsur Nawasikh manshub, dan Tawabi’ lil-Manshub.',
      keyTerms: ['15 Manshubat', 'Mafa’il Khamsah', 'Fudhlah', 'Nawasikh Manshub'],
      mustRemember: [
        'Kelima Maf’ul ialah: Maf’ul Bih, Maf’ul Muthlaq, Maf’ul Fihi, Maf’ul Min Ajlih, dan Maf’ul Ma’ah.',
      ],
      preQuizChecklist: ['Siap memetakan seluruh 15 golongan Isim Manshub sebelum mempelajarinya per bab.'],
    },
  },

  'mutammimah-maful-bihi': {
    chapterId: 'mutammimah-maful-bihi',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 54–55 (Bab al-Maf’ul bihi: Zhahir, Dhamir, & Pembuangan Amil)',
    subTopics: [
      { id: 'n30-mb-bentuk', title: 'Maf’ul Bih Zhahir & Dhamir (12 Muttashil vs 12 Munfashil)', sectionKey: 'B' },
      { id: 'n30-mb-hadzf', title: 'Pembuangan Amil Jaiz (خَيْرًا) vs Wajib (Tahdzir, Ighra’, Isytighal, Munada)', sectionKey: 'C' },
      { id: 'n30-mb-tahdzir', title: 'Pola Khusus Tahdzir (إِيَّاكَ وَالْكَذِبَ) & Ighra’ (أَخَاكَ أَخَاكَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 54–55 mengupas Maf’ul Bih (objek penderita perbuatan pelaku): bentuk Zhahir vs Dhamirnya, pembatasan jumlah objek pada Fi’il Muta’addi (1, 2, atau 3 Maf’ul), hingga kapan kata kerja pengamalnya dibuang secara Jaiz maupun Wajib.',
      importance:
        'Ungkapan peringatan dalam kitab seperti إِيَّاكَ وَالشَّرَّ ("Jauhilah dirimu dari keburukan!") dan ajakan seperti الصَّدْقَ الصَّدْقَ ("Peganglah kejujuran!") tampak hanya berupa kata benda manshub tanpa kata kerja di depannya—karena fi’ilnya dibuang secara wajib sebagai bentuk Tahdzir/Ighra’!',
      disciplineRelation:
        'Membuka langsung Bab Isytighal (Hal. 55–56) dan Bab Munada (Hal. 56–58) yang sebenarnya merupakan cabang dari Maf’ul Bih.',
      prerequisites: ['Menguasai Dhamir Muttashil & Munfashil Nashab (Bab Dhamir Hal. 22–23).'],
    },
    konsepDasar: {
      summary: 'Maf’ul Bih ialah Isim Manshub yang menjadi sasaran pekerjaan pelaku; terbagi Zhahir dan Dhamir (Muttashil 12 & Munfashil 12), dan terkadang amil fi’ilnya dibuang secara boleh (menjawab pertanyaan) atau secara wajib (Tahdzir, Ighra’, Isytighal, Munada).',
      terms: [
        {
          termArabic: 'التَّحْذِيرُ وَالْإِغْرَاءُ',
          termIndo: 'Tahdzir (Peringatan) & Ighra’ (Anjuran)',
          definition: 'Tahdzir ialah memperingatkan lawan bicara dari hal buruk agar menghindarinya (إِيَّاكَ وَالنِّفَاقَ / الْأَسَدَ الْأَسَدَ = احْذَرْ); Ighra’ ialah mendorong lawan bicara melakukan hal terpuji (أَخَاكَ أَخَاكَ / الصِّدْقَ وَالْأَمَانَةَ = الْزَمْ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n30-rule-1',
        title: 'Kaidah Pembuangan Amil Maf’ul Bih secara Jaiz vs Wajib',
        statement: 'وَقَدْ يُحْذَفُ عَامِلُهُ جَوَازًا إِذَا دَلَّ عَلَيْهِ دَلِيلٌ، وَوُجُوبًا فِي أَبْوَابٍ مِنْهَا: التَّحْذِيرُ، وَالْإِغْرَاءُ، وَالِاشْتِغَالُ، وَالنِّدَاءُ.',
        simpleExplanation: 'Bila ditanya مَاذَا أَنْزَلَ رَبُّكُمْ? lalu dijawab قَالُوا خَيْرًا, kata خَيْرًا dibaca Manshub oleh fi’il أَنْزَلَ yang dibuang secara JAIZ karena sudah disebut dalam pertanyaan. Sebaliknya, pada empat tempat amilnya WAJIB dibuang (haram dimunculkan bersama struktur tersebut): (1) Tahdzir memakai إِيَّاكَ (إِيَّاكَ وَالْكَذِبَ), atau pengulangan/athaf (الْأَسَدَ الْأَسَدَ / رَأْسَكَ وَالسَّيْفَ); (2) Ighra’ dengan pengulangan atau athaf (الْمُرُوءَةَ وَالنَّجْدَةَ); (3) Isytighal; dan (4) Munada.',
        formingElements: [
          'Tahdzir wajib buang fi’il: semua bentuk إِيَّاكَ/إِيَّاكُمَا.., serta pengulangan/athaf (النَّارَ النَّارَ)',
          'Tahdzir/Ighra’ tunggal tanpa ulang/athaf: boleh buang atau tampakkan fi’il (الْأَسَدَ / احْذَرِ الْأَسَدَ)',
          'Fi’il ber-Maf’ul: 1 Maf’ul (ضَرَبَ), 2 Maf’ul asal Mubtada’-Khabar (ظَنَّ), 2 Maf’ul bukan Mubtada’-Khabar (أَعْطَى/كَسَا), 3 Maf’ul (أَعْلَمَ/أَرَى)',
        ],
        processOrReason: 'Karena pengulangan kata, pemakaian huruf athaf, atau kata ganti إِيَّاكَ sudah menggantikan fungsi penekanan kata kerja perintah (احْذَرْ / الْزَمْ) sehingga kata kerja aslinya wajib dilesapkan.',
        applicationConditions: 'Pada إِيَّاكَ وَالنِّفَاقَ, susunan asalnya dua kalimat dengan dua fi’il yang dibuang: إِيَّاكَ أُحَذِّرُ وَاحْذَرِ النِّفَاقَ.',
        relationToOtherTopics: 'Isytighal dan Munada dijabarkan secara mandiri tepat di dua bab berikutnya (Hal. 55–58).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'إِيَّاكَ وَالنِّفَاقَ / أَخَاكَ أَخَاكَ / وَقِيلَ لِلَّذِينَ اتَّقَوْا مَاذَا أَنْزَلَ رَبُّكُمْ قَالُوا خَيْرًا',
        translation: 'Jauhilah dirimu dari kemunafikan / Jaga saudaramu! / Dikatakan: Apa yang Tuhanmu turunkan? Mereka menjawab: Kebaikan.',
        focusPart: 'إِيَّاكَ وَالنِّفَاقَ, أَخَاكَ أَخَاكَ, dan خَيْرًا',
        analysis: 'إِيَّاكَ Maf’ul Bih dari fi’il wajib buang (Tahdzir); أَخَاكَ pertama Maf’ul Bih dari الْزَمْ wajib buang (Ighra’), kedua Taukid Lafdzi; خَيْرًا Maf’ul Bih dari أَنْزَلَ yang dibuang secara Jaiz.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengenali Maf’ul Bih khususnya saat kata kerjanya tersembunyi:',
      steps: [
        'Bila ada Fi’il Muta’addi -> cari objek Manshub (Zhahir atau Dhamir, boleh mendahului Fa’il).',
        'Bila hanya ada Isim Manshub berdiri sendiri sebagai jawaban pertanyaan -> takdirkan fi’ilnya dibuang secara Jaiz (قَالُوا خَيْرًا = أَنْزَلَ خَيْرًا).',
        'Bila berupa peringatan (إِيَّاكَ وَ... / kata buruk diulang) atau anjuran terulang (الصِّدْقَ الصِّدْقَ) -> Maf’ul Bih dengan fi’il wajib dibuang.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Pembuangan Amil Maf’ul Bih: Jaiz vs Wajib (Hal. 54–55):',
      tables: [
        {
          title: 'Jenis Pembuangan Amil pada Maf’ul Bih (Hal. 54–55)',
          headers: ['Status', 'Kasus', 'Contoh', 'Takdir Amil'],
          rows: [
            ['Jaiz (Boleh)', 'Jawaban pertanyaan / adanya petunjuk konteks', 'قَالُوا خَيْرًا / أَهْلًا وَسَهْلًا', 'أَنْزَلَ خَيْرًا / أَتَيْتَ أَهْلًا'],
            ['Wajib (Tahdzir)', 'إِيَّاكَ + وَ... / pengulangan / athaf bahaya', 'إِيَّاكَ وَالشَّرَّ / النَّارَ النَّارَ', 'أُحَذِّرُ / اِحْذَرْ'],
            ['Wajib (Ighra’)', 'Pengulangan atau athaf sifat terpuji', 'أَخَاكَ أَخَاكَ / الصِّدْقَ وَالْوَفَاءَ', 'اِلْزَمْ'],
          ],
          takeaway: 'Tanpa pengulangan atau athaf dan bukan إِيَّاكَ, pembuangan amil pada Tahdzir/Ighra’ hukumnya Jaiz saja.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira خَيْرًا pada قَالُوا خَيْرًا marfu’ karena kata benda mandiri, atau memunculkan fi’il bersama إِيَّاكَ وَالْكَذِبَ',
        whyItHappens: 'Melupakan amil yang dibuang dari konteks pertanyaan serta larangan memunculkan fi’il pada Tahdzir ber-إِيَّاكَ.',
        correctForm: 'قَالُوا خَيْرًا (manshub karena takdir أَنْزَلَ خَيْرًا); إِيَّاكَ وَالْكَذِبَ (amilnya wajib disembunyikan)',
        howToAvoid: 'Kembalikan jawaban kepada kata kerja pertanyaannya, dan hafalkan rumus wajib-buang pada Tahdzir & Ighra’.',
      },
    ],
    ringkasan: {
      coreRule: 'Maf’ul Bih (Zhahir maupun 24 Dhamir Muttashil/Munfashil) adalah sasaran pekerjaan; amilnya boleh dibuang bila ada qarinah (seperti jawaban pertanyaan) dan wajib dibuang pada Tahdzir (dengan إِيَّاكَ/ulang/athaf), Ighra’ (ulang/athaf), Isytighal, dan Munada.',
      keyTerms: ['Maf’ul Bih', 'Tahdzir', 'Ighra’', 'Hadzf Amil Jaiz/Wajib'],
      mustRemember: [
        'Bentuk khas Tahdzir: إِيَّاكَ وَالنِّفَاقَ; contoh Ighra’: أَخَاكَ أَخَاكَ.',
        'Contoh Hadzf Jaiz dari Al-Qur’an: مَاذَا أَنْزَلَ رَبُّكُمْ قَالُوا خَيْرًا.',
      ],
      preQuizChecklist: ['Siap mengenali Maf’ul Bih baik yang tampak amilnya maupun yang dibuang secara Jaiz atau Wajib.'],
    },
  },

  'mutammimah-isytighal': {
    chapterId: 'mutammimah-isytighal',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 55–56 (Bab al-Isytighal: 4 Keadaan I’rab Isim yang Didahulukan)',
    subTopics: [
      { id: 'n31-isytighal-definisi', title: 'Rukun Tiga Isytighal: Masyghul ‘Anhu, Amil Masyghul, & Dhamirnya', sectionKey: 'B' },
      { id: 'n31-isytighal-nashab', title: 'Kapan Wajib Nashab (setelah أَدَاةُ التَّحْضِيضِ/Syarat) & Unggul Nashab (setelah Thalab)', sectionKey: 'C' },
      { id: 'n31-isytighal-rafa', title: 'Kapan Wajib Rafa’ (setelah إِذَا الفُجَائِيَّةِ) & Unggul Rafa’ (وَكُلَّ إِنْسَانٍ vs جَنَّاتُ عَدْنٍ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 55–56 mengupas salah satu bab sintaksis klasik paling ikonik dalam Al-Qur’an: Isytighal — ketika suatu Isim diletakkan di depan, lalu kata kerja di belakangnya sudah "sibuk" mengikat kata ganti (dhamir) dari isim tersebut (contoh: زَيْدًا ضَرَبْتُهُ atau زَيْدٌ ضَرَبْتُهُ).',
      importance:
        'Tanpa bab ini, pembaca Al-Qur’an akan bingung mengapa وَكُلَّ إِنْسَانٍ أَلْزَمْنَاهُ طَائِرَهُ dan وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا atau جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا berbeda bacaan nashab dan rafa’nya. Bab ini merinci empat hukum (Wajib Nashab, Unggul Nashab, Wajib Rafa’, Unggul Rafa’) beserta alasan qira’ahnya!',
      disciplineRelation:
        'Cabang langsung dari Bab Maf’ul Bih (Hal. 54–55) dengan amil wajib dibuang apabila Isimnya dibaca Nashab.',
      prerequisites: ['Membedakan kata bersadar kalam seperti huruf syarat/tahdhidh/إِذَا dan jumlah thalabiyyah.'],
    },
    konsepDasar: {
      summary: 'Isytighal terjadi saat satu Isim didahulukan lalu diikuti Fi’il yang sibuk menashabkan dhamir yang merujuk ke Isim tersebut; bila Isim itu dibaca Nashab ia menjadi Maf’ul Bih dari fi’il sepadan yang wajib dibuang (زَيْدًا ضَرَبْتُهُ = ضَرَبْتُ زَيْدًا ضَرَبْتُهُ), dan bila dibaca Rafa’ ia menjadi Mubtada’.',
      terms: [
        {
          termArabic: 'الِاشْتِغَالُ (الْمَشْغُولُ عَنْهُ)',
          termIndo: 'Isytighal (Amil Sibuk oleh Dhamir)',
          definition: 'Struktur di mana Isim (Masyghul ‘Anhu) seandainya fi’il sesudahnya bebas dari dhamirnya tentu langsung bisa menashabkan Isim tersebut; karena fi’il sudah sibuk dengan dhamir (هُ), ditakdirkan fi’il tersembunyi di depan bila Isim dibaca Nashab.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n31-rule-1',
        title: 'Lima Hukum Isim Sebelum Amil Sibuk: Wajib Nashab, Unggul Nashab, Wajib Rafa’, Seimbang, & Unggul Rafa’',
        statement: 'يَتَرَجَّحُ النَّصْبُ إِذَا وَلِيَ فِعْلًا طَلَبِيًّا، وَيَجِبُ بَعْدَ مَا يَخْتَصُّ بِالْفِعْلِ، وَيَجِبُ الرَّفْعُ بَعْدَ مَا يَخْتَصُّ بِالِابْتِدَاءِ، وَيَتَرَجَّحُ الرَّفْعُ إِذَا تَجَرَّدَ.',
        simpleExplanation: 'Hukum Isim di depan (زَيْدًا / زَيْدٌ) ditentukan oleh huruf yang mendahuluinya atau jenis kata kerja di belakangnya: (1) WAJIB NASHAB bila didahului kata yang khusus masuk ke Fi’il seperti huruf syarat/tahdhidh (هَلَّا زَيْدًا أَكْرَمْتَهُ / إِنْ زَيْدًا لَقِيتَهُ); (2) UNGGUL NASHAB (boleh Rafa’ tapi lebih baik Nashab) bila fi’il sesudahnya berupa Thalab/perintah/larangan/doa (زَيْدًا اضْرِبْهُ / وَلَا تَهِنُوا...), atau setelah huruf ‘athaf yang bersandar ke Jumlah Fi’liyyah (قَامَ زَيْدٌ وَعَمْرًا أَكْرَمْتُهُ), atau setelah kata yang umumnya diikuti fi’il (أَزَيْدًا ضَرَبْتَهُ?); (3) WAJIB RAFA’ bila didahului kata yang khusus masuk ke Mubtada’ seperti إِذَا الفُجَائِيَّةِ (خَرَجْتُ فَإِذَا زَيْدٌ يَضْرِبُهُ عَمْرٌو); (4) UNGGUL RAFA’ (boleh Nashab, lebih utama Rafa’) bila Isim berdiri murni tanpa pendahulu apa-apa (زَيْدٌ ضَرَبْتُهُ — karena tak butuh mentakdirkan kata yang dibuang!).',
        formingElements: [
          '1. Wajib Nashab: setelah perangkat khusus Fi’il (إِنْ، هَلَّا، لَوْلَا tahdhidh)',
          '2. Unggul Nashab: sebelum Fi’il Thalab (زَيْدًا اضْرِبْهُ), setelah kata berprioritas fi’il (أَ/مَا/لَا/إِنْ), atau ‘athaf ke Jumlah Fi’liyyah (وَأَنْعَامًا خَلَقَهَا)',
          '3. Wajib Rafa’: setelah perangkat khusus Jumlah Ismiyyah (إِذَا الفُجَائِيَّةِ)',
          '4. Seimbang: ‘athaf pada kalimat bermuka dua (Jumlah Kubra: زَيْدٌ قَامَ أَبُوهُ وَعَمْرًا أَكْرَمْتُهُ)',
          '5. Unggul Rafa’: bila berdiri sendiri tanpa syarat di atas (زَيْدٌ ضَرَبْتُهُ / جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا)',
        ],
        processOrReason: 'Mengapa murni tanpa pendahulu lebih unggul dibaca Rafa’ (زَيْدٌ ضَرَبْتُهُ)? Karena membacanya sebagai Mubtada’ tidak memerlukan asumsi adanya fi’il terbuang, sedangkan asalnya ucapan tidak mengandaikan kata yang dibuang jika bisa di-i’rab utuh!',
        applicationConditions: 'Pada bentuk wajib/unggul Nashab, kata kerja yang ditakdirkan di depan tidak boleh dimunculkan secara lafaz karena dhamir di belakang sudah menggantikannya.',
        exceptions: 'Pada ayat وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا meskipun didahului perintah (فَاقْطَعُوا), dibaca Rafa’ karena adanya huruf Fa’ atau sebagai khabar Mubtada’ yang dibuang (وَفِيمَا يُتْلَى عَلَيْكُمْ حُكْمُ السَّارِقِ...).',
        relationToOtherTopics: 'Bila tidak ada dhamir yang merujuk balik atau kata kerja di belakang tidak mampu beramal (seperti dihalangi oleh shadarah/istifham: زَيْدٌ هَلْ ضَرَبْتُهُ), maka terlarang Nashab dan Wajib Rafa’.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'زَيْدًا اضْرِبْهُ (ترجيح النصب) vs جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا (ترجيح الرفع) vs وَالْأَنْعَامَ خَلَقَهَا',
        translation: 'Pukullah Zaid / Surga ‘Adn mereka akan memasukinya / Dan binatang ternak Dia ciptakan.',
        focusPart: 'زَيْدًا (Unggul Nashab), جَنَّاتُ (Unggul Rafa’), وَالْأَنْعَامَ (Unggul Nashab)',
        analysis: 'زَيْدًا unggul Nashab karena fi’il sesudahnya Amr (Thalab); جَنَّاتُ unggul Rafa’ karena bebas pendahulu sehingga cukup jadi Mubtada’; وَالْأَنْعَامَ unggul Nashab karena di-athaf-kan ke Jumlah Fi’liyyah sebelumnya (خَلَقَ الْإِنْسَانَ...).',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur menentukan hukum Isim pada pola Isytighal:',
      steps: [
        'Pastikan kata kerja di belakang benar-benar menyibukkan diri dengan Dhamir yang merujuk ke Isim di depan.',
        'Periksa apa yang mendahului Isim: alat khusus Fi’il (Wajib Nashab) atau alat khusus Isim seperti إِذَا Faja’iyyah (Wajib Rafa’).',
        'Jika tidak ada keduanya: lihat apakah Fi’ilnya Thalab atau di-athaf-kan ke Jumlah Fi’liyyah (-> Unggul Nashab), atau murni tanpa syarat (-> Unggul Rafa’).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Lima kondisi hukum Isim dalam Bab Isytighal (Hal. 55–56):',
      tables: [
        {
          title: 'Lima Hukum Isim pada Bab Isytighal (Hal. 55–56)',
          headers: ['Hukum Isim', 'Kondisi Pemicu', 'Contoh Kitab'],
          rows: [
            ['Wajib Nashab', 'Didahului alat khusus Fi’il (إِنْ، هَلَّا)', 'هَلَّا زَيْدًا أَكْرَمْتَهُ'],
            ['Unggul Nashab', 'Fi’ilnya Thalab / ‘Athaf ke Jumlah Fi’liyyah / pasca Istifham', 'زَيْدًا اضْرِبْهُ / وَالْأَنْعَامَ خَلَقَهَا'],
            ['Wajib Rafa’', 'Didahului alat khusus Isim (إِذَا Faja’iyyah) / terhalang shadarah', 'خَرَجْتُ فَإِذَا زَيْدٌ يَضْرِبُهُ عَمْرٌو'],
            ['Seimbang', '‘Athaf pada kalimat bermuka dua (Mubtada’ + Khabar Fi’liyyah)', 'زَيْدٌ قَامَ وَعَمْرًا/عَمْرٌو أَكْرَمْتُهُ'],
            ['Unggul Rafa’', 'Berdiri murni tanpa pendahulu atau pemicu Nashab', 'زَيْدٌ ضَرَبْتُهُ / جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا'],
          ],
          takeaway: 'Ketika dibaca Nashab, kedudukannya adalah Maf’ul Bih dari fi’il tersembunyi yang sepadan dengan fi’il di belakangnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyebut زَيْدًا pada زَيْدًا ضَرَبْتُهُ sebagai Maf’ul Muqaddam dari ضَرَبْتُ yang tampak di belakang',
        whyItHappens: 'Menganggap satu kata kerja bisa menashabkan dua objek (زَيْدًا dan هُ) sekaligus.',
        correctForm: 'ضَرَبْتُ sudah sibuk dengan dhamir هُ; maka زَيْدًا dinashabkan oleh fi’il tersembunyi (ضَرَبْتُ زَيْدًا ضَرَبْتُهُ)',
        howToAvoid: 'Ingat kaidah: satu fi’il muta’addi satu objek tak boleh menashabkan isim di depan sekaligus dhamirnya di belakang.',
      },
    ],
    ringkasan: {
      coreRule: 'Isytighal ialah mendahulukan Isim yang dhamirnya diikat oleh fi’il di belakangnya; hukumnya ada 5 (Wajib Nashab, Unggul Nashab, Wajib Rafa’, Seimbang, Unggul Rafa’), dan jika Nashab maka amilnya wajib ditakdirkan dibuang.',
      keyTerms: ['Isytighal', 'Masyghul ‘Anhu', 'Unggul Nashab (Thalab)', 'Wajib Rafa’ (إِذَا)', 'Unggul Rafa’'],
      mustRemember: [
        'Fi’il sesudah Isim yang berbentuk Thalab (اضْرِبْهُ) mengunggulkan Nashab.',
        'Tanpa pemicu apa pun (زَيْدٌ ضَرَبْتُهُ), Rafa’ sebagai Mubtada’ lebih unggul karena tak butuh takdir.',
      ],
      preQuizChecklist: ['Siap menentukan kapan Isim pada pola Isytighal wajib/unggul Nashab vs wajib/unggul Rafa’.'],
    },
  },

  'mutammimah-munada': {
    chapterId: 'mutammimah-munada',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 56–57 (Bab al-Munada: 5 Jenis & Panggilan Kata Ber-Al)',
    subTopics: [
      { id: 'n32-munada-2mabni', title: 'Dua Munada Mabni atas Tanda Rafa’ (Mufrad ‘Alam & Nakirah Maqshudah)', sectionKey: 'B' },
      { id: 'n32-munada-3manshub', title: 'Tiga Munada Mu’rab Manshub (Nakirah Ghair Maqshudah, Mudhaf, Syabih)', sectionKey: 'C' },
      { id: 'n32-munada-al', title: 'Kaidah Memanggil Kata Ber-Al (يَا أَيُّهَا النَّاسُ / اللَّهُمَّ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 56–57 membedah hukum panggilan (Nida’): delapan huruf panggil (يَا، أَيَا، هَيَا، أَيْ، أَ..), pengelompokan 5 jenis Munada menjadi 2 yang Mabni dan 3 yang Manshub, serta cara memanggil kata benda yang diawali Alif-Lam (يَا أَيُّهَا / يَا اللَّهُ / اللَّهُمَّ).',
      importance:
        'Mengapa kita mengucapkan يَا مُحَمَّدُ (dhommah tanpa tanwin) namun mengucapkan يَا رَسُولَ اللَّهِ (fathah) dan يَا أَيُّهَا النَّاسُ (pakai أَيُّهَا bukan يَا النَّاسُ)? Semua kaidah paling esensial seputar panggilan dalam doa dan Al-Qur’an diterangkan di bab ini.',
      disciplineRelation:
        'Langsung disambung dengan bab khusus Munada Mudhaf ke Ya’ Mutakallim (Hal. 57–58).',
      prerequisites: ['Memahami definisi Mufrad di Bab Laa (bukan Mudhaf & Syabihnya) dan konsep Mabni mahal Nashab.'],
    },
    konsepDasar: {
      summary: 'Munada asalnya Maf’ul Bih dari fi’il أَدْعُو yang wajib dibuang; terbagi menjadi 5 jenis: dua jenis berhukum MABNI atas tanda rafa’nya tanpa tanwin (Mufrad ‘Alam & Nakirah Maqshudah) dan tiga jenis berhukum MU’RAB MANSHUB (Nakirah Ghair Maqshudah, Mudhaf, Syabih bil-Mudhaf).',
      terms: [
        {
          termArabic: 'الْمُنَادَى الْمَبْنِيُّ عَلَى مَا يُرْفَعُ بِهِ',
          termIndo: 'Dua Munada Mabni (Mufrad ‘Alam & Nakirah Maqshudah)',
          definition: 'Jika memanggil nama tunggal/dua/jamak yang bukan mudhaf (يَا زَيْدُ، يَا زَيْدَانِ، يَا زَيْدُونَ) atau memanggil satu orang tertentu tanpa menyebut namanya (Nakirah Maqshudah: يَا رَجُلُ!), ia MABNI atas dhommah/alif/wawu di mahal Nashab—TANPA tanwin!',
        },
        {
          termArabic: 'الْمُنَادَى الْمَنْصُوبُ لَفْظًا',
          termIndo: 'Tiga Munada Manshub Lafaz',
          definition: 'Nakirah Ghair Maqshudah (panggilan umum tak tentu seperti ucapan orang buta: يَا رَجُلًا خُذْ بِيَدِي), Mudhaf (يَا عَبْدَ اللَّهِ), dan Syabih bil-Mudhaf (يَا طَالِعًا جَبَلًا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n32-rule-1',
        title: 'Membedakan Nakirah Maqshudah vs Ghair Maqshudah serta Cara Memanggil Kata Ber-Al',
        statement: 'فَالْمُنَادَى خَمْسَةُ أَنْوَاعٍ... يُبْنَى الْمُفْرَدُ الْعَلَمُ وَالنَّكِرَةُ الْمَقْصُودَةُ عَلَى مَا يُرْفَعَانِ بِهِ مِنْ غَيْرِ تَنْوِينٍ، وَيُنْصَبُ الثَّلَاثَةُ الْبَاقِيَةُ.',
        simpleExplanation: 'Perbedaan praktis antara Nakirah Maqshudah dan Ghair Maqshudah sangat jelas lewat maksud pembicara: jika Anda melihat seorang murid di depan Anda lalu memanggil "يَا طَالِبُ!" (ditujukan khusus kepadanya), itu Maqshudah (dhommah tanpa tanwin); jika penceramah atau pengemis buta menyeru umum kepada siapa saja "يَا غَافِلًا تَنَبَّهْ!" / "يَا رَجُلًا خُذْ بِيَدِي", itu Ghair Maqshudah (fathah bertanwin!). Selain itu, dilarang menggabungkan يَا langsung dengan kata ber-Al (tidak boleh يَا الرَّجُلُ) kecuali pada lafaz جَلَالَةٍ (يَا اللَّهُ atau dihapus يَا lalu diganti Mim bertasydid menjadi اللَّهُمَّ). Untuk kata ber-Al lainnya, wajib disisipi أَيُّهَا (mudzakkar) / أَيَّتُهَا (muannats) atau Isim Isyarah: يَا أَيُّهَا النَّاسُ / يَا أَيَّتُهَا النَّفْسُ (أَيُّ mabni dhommah, هَا tanbih, kata ber-Al sesudahnya jadi Na’at/Badal Marfu’!).',
        formingElements: [
          'Huruf Nida’: يَا (umum dekat/jauh), أَ / أَيْ (dekat), أَيَا / هَيَا (jauh)',
          '2 Mabni (atas tanda rafa’): يَا زَيْدُ، يَا زَيْدَانِ، يَا زَيْدُونَ (Mabni dhommah/alif/wawu mahal Nashab)',
          '3 Manshub: يَا غَافِلًا (Ghair Maqshudah), يَا رَسُولَ اللَّهِ (Mudhaf), يَا حَسَنًا وَجْهُهُ (Syabih bil-Mudhaf)',
          'Panggil ber-Al: يَا أَيُّهَا + [Isim ber-Al marfu’] / khusus lafaz Allah: يَا اللَّهُ (dengan Qath’ atau Washal) atau اللَّهُمَّ',
        ],
        processOrReason: 'Karena huruf Nida’ dan Alif-Lam sama-sama berfungsi mengkhususkan objek yang dipanggil, maka keduanya dilarang berkumpul langsung kecuali lewat penyekat أَيُّهَا atau kekhususan nama Allah.',
        applicationConditions: 'Khusus pada اللَّهُمَّ, huruf Mim bertasydid di akhir merupakan pengganti (iwadh) dari huruf يَا di awal, sehingga dilarang menggabungkan keduanya menjadi يَا اللَّهُمَّ dalam prosa baku!',
        exceptions: 'Bila seseorang memanggil nama diri yang punya Al bawaan di dalam kalimat panggil tidak langsung, tetap memakai أَيُّهَا atau mencabut Al pada beberapa nama khusus.',
        relationToOtherTopics: 'Bandingkan definisi Mufrad di Bab Munada ini dengan definisi Mufrad di Bab Laa Linafyil Jins (Hal. 48) yang sama-sama berarti "non-Mudhaf dan non-Syabih bil-Mudhaf".',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَا نُوحُ قَدْ جَادَلْتَنَا / يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ / قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ',
        translation: 'Wahai Nuh sungguh engkau telah membantah kami / Wahai sekalian manusia bertakwalah kepada Tuhanmu / Katakanlah: Ya Allah pemilik kerajaan.',
        focusPart: 'يَا نُوحُ, يَا أَيُّهَا النَّاسُ, dan اللَّهُمَّ',
        analysis: 'نُوحُ Mufrad ‘Alam Mabni dhommah mahal Nashab; أَيُّ pada أَيُّهَا Munada Nakirah Maqshudah Mabni dhommah dan النَّاسُ Na’at/Badal marfu’; اللَّهُمَّ asalnya يَا اللَّهُ di mana يَا diganti Mim bertasydid.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan harakat/tanda Munada:',
      steps: [
        'Cek apakah Munada berupa kata ber-Al -> jika ya, wajib pakai أَيُّهَا/أَيَّتُهَا (lalu isim ber-Alnya marfu’), kecuali Lafzul Jalalah (يَا اللَّهُ / اللَّهُمَّ).',
        'Jika tanpa Al: cek apakah satu kata non-mudhaf? Bila nama diri (‘Alam) atau sasaran spesifik (Maqshudah) -> MABNI atas tanda rafa’ tanpa tanwin (يَا زَيْدُ، يَا مُسْلِمُونَ).',
        'Jika umum tak tertentu (Ghair Maqshudah), Mudhaf, atau Syabih bil-Mudhaf -> MANSHUB (يَا طَالِبًا، يَا عَبْدَ اللَّهِ، يَا طَالِعًا جَبَلًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 5 Jenis Munada (Hal. 56–57):',
      tables: [
        {
          title: 'Pembagian Lima Jenis Munada (Hal. 56–57)',
          headers: ['Kelompok', 'Jenis Munada', 'Hukum I’rab', 'Contoh'],
          rows: [
            ['Mabni (1)', 'Mufrad ‘Alam', 'Mabni atas tanda rafa’ tanpa tanwin', 'يَا زَيْدُ، يَا زَيْدَانِ، يَا زَيْدُونَ'],
            ['Mabni (2)', 'Nakirah Maqshudah (tertentu)', 'Mabni atas tanda rafa’ tanpa tanwin', 'يَا رَجُلُ، يَا جِبَالُ'],
            ['Manshub (3)', 'Nakirah Ghair Maqshudah (umum)', 'Mu’rab Manshub bertanwin', 'يَا رَجُلًا خُذْ بِيَدِي'],
            ['Manshub (4)', 'Mudhaf', 'Mu’rab Manshub tanpa tanwin', 'يَا رَسُولَ اللَّهِ'],
            ['Manshub (5)', 'Syabih bil-Mudhaf', 'Mu’rab Manshub bertanwin', 'يَا طَالِعًا جَبَلًا'],
          ],
          takeaway: 'Pada يَا أَيُّهَا النَّاسُ, kata أَيُّ-lah yang menjadi Munada Mabni Dhommah, sedangkan النَّاسُ menjadi Na’at/Badal Marfu’.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَا مُحَمَّدٌ (bertanwin), يَا اللّهُمَّ (menggabung يَا dan Mim), atau يَا النَّاسُ (memanggil Al langsung)',
        whyItHappens: 'Melupakan hilangnya tanwin pada Munada Mabni dan melupakan fungsi Mim pengganti يَا pada اللَّهُمَّ.',
        correctForm: 'يَا مُحَمَّدُ (tanpa tanwin), اللَّهُمَّ / يَا اللَّهُ, dan يَا أَيُّهَا النَّاسُ',
        howToAvoid: 'Ingat larangan menggabung يَا + ال (pakai أَيُّهَا) dan larangan menggabung يَا + اللَّهُمَّ.',
      },
    ],
    ringkasan: {
      coreRule: 'Munada terbagi 5: dua jenis Mabni atas tanda rafa’ tanpa tanwin (Mufrad ‘Alam & Nakirah Maqshudah) dan tiga jenis Manshub lafaz (Nakirah Ghair Maqshudah, Mudhaf, Syabih bil-Mudhaf); kata ber-Al dipanggil memakai أَيُّهَا/أَيَّتُهَا kecuali lafaz Allah (يَا اللَّهُ / اللَّهُمَّ).',
      keyTerms: ['Munada Mabni', 'Nakirah Maqshudah', 'Nakirah Ghair Maqshudah', 'يَا أَيُّهَا', 'اللَّهُمَّ'],
      mustRemember: [
        'يَا زَيْدَانِ dan يَا زَيْدُونَ termasuk Munada Mufrad ‘Alam yang Mabni atas Alif / Wawu mahal Nashab.',
        'Jangan gabungkan huruf يَا di awal dengan Mim di akhir pada اللَّهُمَّ.',
      ],
      preQuizChecklist: ['Siap membedakan ke-5 jenis Munada serta hukum memanggil kata ber-Al.'],
    },
  },

  'mutammimah-munada-ya': {
    chapterId: 'mutammimah-munada-ya',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 57–58 (Fashl: Munada Mudhaf ila Ya’ al-Mutakallim & Tabi’ al-Munada)',
    subTopics: [
      { id: 'n33-mya-6lughat', title: 'Enam Lughat (Bacaan) Munada Mudhaf ke Ya’ Mutakallim (يَا عِبَادِ.. يَا رَبُّ)', sectionKey: 'B' },
      { id: 'n33-mya-khusus', title: 'Bentuk Khusus يَا أَبَتِ / يَا أُمَّتِ & يَا ابْنَ أُمَّ / يَا ابْنَ عَمَّ', sectionKey: 'C' },
      { id: 'n33-mya-tabi', title: 'Ringkasan Hukum Tabi’ al-Munada (Pengikut Munada Mabni)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 57–58 merinci salah satu bentuk Munada Mudhaf yang paling sering hadir dalam doa dan ayat Al-Qur’an: ketika kata yang dipanggil disandarkan kepada Ya’ Mutakallim ("Wahai Tuhanku", "Wahai hamba-hamba-Ku", "Wahai ayahku") — mencakup 6 variasi bacaan fasih serta kekhususan kata أَبٌ/أُمٌّ dan ابْنَ أُمَّ.',
      importance:
        'Mengapa Al-Qur’an kadang menulis رَبِّ (tanpa Ya’, kasrah saja), kadang يَا عِبَادِيَ (Ya’ berfathah), kadang يَا حَسْرَتَا (Alif), dan kadang يَا أَبَتِ (memakai Ta’)? Seluruh variasi bacaan Al-Qur’an ini dijabarkan tuntas sebagai 6 lughat otentik di bab ini!',
      disciplineRelation:
        'Melengkapi Bab Munada (Hal. 56–57) sekaligus memperkenalkan kaidah pengikut (Tabi’) Munada sebelum beralih ke Maf’ul Muthlaq.',
      prerequisites: ['Menguasai hukum Munada Mudhaf dan I’rab Taqdiri Mudhaf ke Ya’ Mutakallim.'],
    },
    konsepDasar: {
      summary: 'Munada Mudhaf kepada Ya’ Mutakallim (selain bentuk Mu’tal akhir yang wajib menetapkan Ya’ berfathah seperti يَا فَتَايَ) memiliki 6 dialek bacaan fasih dalam bahasa Arab dan Al-Qur’an—yang paling sering dipakai ialah membuang Ya’ dan mencukupkan kasrah (يَا عِبَادِ / رَبِّ).',
      terms: [
        {
          termArabic: 'اللُّغَاتُ السِّتُّ فِي الْمُنَادَى الْمُضَافِ لِيَاءِ الْمُتَكَلِّمِ',
          termIndo: 'Enam Variasi Munada ke Ya’ Mutakallim',
          definition: '1. Buang Ya’ & sisakan kasrah (يَا عِبَادِ — terbanyak), 2. Tetapkan Ya’ sukun (يَا عِبَادِيْ), 3. Tetapkan Ya’ fathah (يَا عِبَادِيَ), 4. Ganti Ya’ dengan Alif (يَا حَسْرَتَا / يَا أَسَفَا), 5. Buang Alif & sisakan fathah (يَا غُلَامَ), 6. Buang Ya’ & ganti dhommah karena niat terputus (يَا رَبُّ / يَا أُمُّ — terjarang).',
        },
        {
          termArabic: 'يَا أَبَتِ وَيَا أُمَّتِ',
          termIndo: 'Penggantian Ya’ dengan Ta’ pada أَبٌ & أُمٌّ',
          definition: 'Khusus kata أَبِي dan أُمِّي saat dipanggil boleh mengganti Ya’ Mutakallim dengan Ta’ Ta’nits berkasrah/berfathah (يَا أَبَتِ / يَا أُمَّتِ), namun terlarang menggabung Ta’ sekaligus Ya’ bersama-sama (tidak boleh يَا أَبَتِي).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n33-rule-1',
        title: 'Enam Lughat Lengkap, Dua Bentuk Gabungan (يَا ابْنَ أُمَّ), & Tabi’ al-Munada',
        statement: 'إِذَا أُضِيفَ الْمُنَادَى الصَّحِيحُ إِلَى يَاءِ الْمُتَكَلِّمِ جَازَ فِيهِ سِتُّ لُغَاتٍ... وَإِذَا كَانَ الْمُنَادَى أَبًا أَوْ أُمًّا جَازَ تَعْوِيضُ التَّاءِ عَنِ الْيَاءِ.',
        simpleExplanation: 'Bila kata sebelum Ya’ Mutakallim merupakan kata Shahih (seperti عِبَادٌ، رَبٌّ، غُلَامٌ), maka seluruh 6 wajah sah menurut kadar kefasihannya: yang terbanyak dalam Al-Qur’an ialah membuang Ya’ dan membiarkan kasrah (رَبِّ أَرِنِي / يَا عِبَادِ فَاتَّقُونِ); di tempat kedua Ya’ disukunkan (يَا عِبَادِيْ لَا خَوْفٌ عَلَيْكُمْ) atau difathahkan (يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا); lalu membalik kasrah+Ya’ menjadi fathah+Alif khususnya pada ungkapan duka/seruan (يَا حَسْرَتَا / يَا أَسَفَى عَلَى يُوسُفَ). Adapun khusus dua kata panggilan majemuk يَا ابْنَ أُمَّ dan يَا ابْنَ عَمَّ (Mudhaf ke Mudhaf yang bersandar ke Ya’), terbanyak adalah membuang Ya’ sambil membaca fathah (يَا ابْنَ أُمَّ إِنَّ الْقَوْمَ اسْتَضْعَفُونِي) atau kasrah (قَالَ يَبْنَؤُمَّ / يَا ابْنَ أُمِّ), dan terlarang memunculkan Ya’ di luar darurat syair!',
        formingElements: [
          '6 Lughat (dari paling sering -> jarang): (1) يَا عِبَادِ, (2) يَا عِبَادِيْ, (3) يَا عِبَادِيَ, (4) يَا عِبَادَا / يَا حَسْرَتَا, (5) يَا غُلَامَ, (6) يَا رَبُّ (dhommah)',
          'Khusus أَبٌ/أُمٌّ: boleh seluruh 6 lughat + boleh mengganti Ya’ dengan Ta’ berkasrah/berfathah (يَا أَبَتِ / يَا أُمَّتِ)',
          'Khusus يَا ابْنَ أُمَّ / يَا ابْنَ عَمَّ: empat lughat (fathah Mim, kasrah Mim, lalu sangat jarang Alif atau Ya’)',
        ],
        processOrReason: 'Karena panggilan sering diucapkan cepat dalam percakapan dan doa, huruf Ya’ Mutakallim yang ringan di ujung paling sering diringkas dengan hanya meninggalkan kasrah penunjuknya.',
        applicationConditions: 'Jika kata yang dipanggil adalah Mu’tal Akhir (seperti فَتَى atau قَاضِي disandarkan ke Ya’), tidak berlaku pembuangan Ya’; wajib menetapkan Ya’ berfathah (يَا فَتَايَ، يَا قَاضِيَّ).',
        exceptions: 'Pada يَا أَبَتِ, karena Ta’ adalah pengganti (iwadh) dari Ya’ Mutakallim, dilarang keras menyatukan pengganti dan yang diganti (يَا أَبَتِي tidak fasih).',
        relationToOtherTopics: 'Untuk kata sifat/pengikut (Na’at, Taukid, ‘Athaf Bayan) sesudah Munada Mabni seperti يَا زَيْدُ الظَّرِيفُ/الظَّرِيفَ, boleh dibaca Rafa’ (ikut lafaz mabni) maupun Nashab (ikut mahal), sedangkan bila sifatnya Mudhaf (يَا زَيْدُ صَاحِبَ عَمْرٍو) WAJIB Nashab.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَا عِبَادِ فَاتَّقُونِ / يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا / يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ / يَا ابْنَ أُمَّ لَا تَأْخُذْ بِلِحْيَتِي',
        translation: 'Wahai hamba-hamba-Ku bertakwalah kepada-Ku / Wahai hamba-hamba-Ku yang melampaui batas / Wahai ayahku kerjakanlah apa yang diperintahkan / Wahai putra ibuku jangan pegang janggutku.',
        focusPart: 'عِبَادِ، عِبَادِيَ، أَبَتِ، ابْنَ أُمَّ',
        analysis: 'Masing-masing merepresentasikan Lughat #1 (buang Ya’ sisakan kasrah), Lughat #3 (tetap Ya’ fathah), penggantian Ta’ dari Ya’ pada أَبٌ, dan pembuangan Ya’ dengan fathah Mim pada ابْنَ أُمَّ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai variasi Munada ke Ya’ Mutakallim:',
      steps: [
        'Cek apakah Munada termasuk kata shahih atau Mu’tal (bila Mu’tal seperti يَا فَتَايَ wajib tetapkan Ya’ fathah).',
        'Bila Shahih, kenali salah satu dari 6 lughat (tersering: رَبِّ / عِبَادِ dengan Ya’ Mutakallim muqaddar dibuang karena takhfif).',
        'Bila kata أَبٌ/أُمٌّ memakai Ta’ (يَا أَبَتِ), identifikasi Ta’ tersebut sebagai pengganti Ya’ Mutakallim (berstatus mahal Jar Mudhaf Ilaih atau huruf iwadh).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Enam Variasi Munada Mudhaf ke Ya’ Mutakallim (Hal. 57–58):',
      tables: [
        {
          title: 'Enam Lughat & Kasus Khusus (Hal. 57–58)',
          headers: ['Variasi', 'Bentuk Tampilan', 'Contoh Ayat / Kitab', 'Keterangan'],
          rows: [
            ['Lughat 1 (Terbanyak)', 'Buang Ya’, sisakan Kasrah', 'يَا عِبَادِ فَاتَّقُونِ / رَبِّ', 'Paling fasih & umum'],
            ['Lughat 2 & 3', 'Ya’ Sukun / Ya’ Fathah', 'يَا عِبَادِيْ / يَا عِبَادِيَ الَّذِينَ', 'Menampakkan Ya’ asli'],
            ['Lughat 4 & 5', 'Ganti Alif / Buang Alif sisakan Fathah', 'يَا حَسْرَتَا / يَا غُلَامَ', 'Sering di ungkapan duka/seruan'],
            ['Lughat 6 (Terjarang)', 'Buang Ya’, akhir Dhommah', 'يَا رَبُّ / يَا أُمُّ', 'Diniatkan terputus dari idhafah'],
            ['Khusus أَبٌ / أُمٌّ & ابْنَ أُمَّ', 'يَا أَبَتِ (ganti Ta’) / يَا ابْنَ أُمَّ', 'يَا أَبَتِ افْعَلْ / يَا ابْنَ أُمَّ', 'Tak boleh gabung Ta’ + Ya’ (يَا أَبَتِي)'],
          ],
          takeaway: 'Meskipun huruf Ya’ di ujung رَبِّ atau يَا عِبَادِ dibuang secara tulisan, kata tersebut tetap berstatus Mudhaf (Manshub dengan Fathah Muqaddarah).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menggabungkan Ta’ dan Ya’ (يَا أَبَتِي) atau menyangka رَبِّ pada رَبِّ اغْفِرْ لِي itu Majrur dengan huruf jar terbuang',
        whyItHappens: 'Menganggap Ta’ sekadar huruf penguat biasa dan mengira kasrah di bawah Ba’ رَبِّ adalah kasrah jar.',
        correctForm: 'يَا أَبَتِ (Ta’ pengganti Ya’, tak boleh digabung); رَبِّ ialah Munada Mudhaf Manshub dengan Fathah Muqaddarah di atas Ba’ karena kasrah munasabah sebelum Ya’ yang dibuang',
        howToAvoid: 'Cek selalu konteks doa/panggilan di awal kalimat: رَبِّ hampir selalu bermakna يَا رَبِّي.',
      },
    ],
    ringkasan: {
      coreRule: 'Munada Shahih yang di-idhafahkan ke Ya’ Mutakallim memiliki 6 variasi bacaan (terbanyak membuang Ya’ dengan kasrah: يَا عِبَادِ/رَبِّ); khusus أَبٌ/أُمٌّ boleh mengganti Ya’ dengan Ta’ (يَا أَبَتِ), dan khusus يَا ابْنَ أُمَّ terbanyak berfathah atau berkasrah tanpa Ya’.',
      keyTerms: ['6 Lughat Munada', 'يَا عِبَادِ', 'يَا أَبَتِ', 'يَا ابْنَ أُمَّ', 'Tabi’ Munada'],
      mustRemember: [
        'رَبِّ dalam doa adalah Munada Mudhaf Manshub (Fathah Muqaddarah) dengan Ya’ Mutakallim dibuang.',
        'Jangan gabungkan Ta’ pengganti dan Ya’ bersamaan pada يَا أَبَتِ.',
      ],
      preQuizChecklist: ['Siap mengenali ke-6 variasi Munada ke Ya’ Mutakallim serta hukum يَا أَبَتِ dan يَا ابْنَ أُمَّ.'],
    },
  },

  'mutammimah-maful-muthlaq': {
    chapterId: 'mutammimah-maful-muthlaq',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 58–59 (Bab al-Maf’ul al-Muthlaq / Al-Mashdar)',
    subTopics: [
      { id: 'n34-mm-jenis', title: 'Maf’ul Muthlaq Lafzhi vs Ma’nawi (قَعَدْتُ جُلُوسًا)', sectionKey: 'B' },
      { id: 'n34-mm-3fungsi', title: 'Tiga Fungsi Utama: Taukid, Bayan Nau’, & Bayan ‘Adad', sectionKey: 'C' },
      { id: 'n34-mm-naib', title: 'Pengganti Masdar (كُلّ/بَعْضُ، Bilangan, Alat, Isyarah) & Amil Dibuang (سُبْحَانَ اللَّهِ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 58–59 memaparkan Maf’ul Muthlaq (Masdar penguat/penjelas fi’ilnya): perbedaan Lafzhi dan Ma’nawi, 3 fungsinya (penegas, penjelas ragam, penjelas bilangan), kata-kata yang dapat mewakilinya sebagai Na’ib ‘anil Maf’ul Muthlaq, serta ungkapan masyhur seperti سُبْحَانَ اللَّهِ dan مَعَاذَ اللَّهِ yang fi’ilnya wajib dibuang.',
      importance:
        'Dalam ayat seperti فَلَا تَمِيلُوا كُلَّ الْمَيْلِ dan فَاجْلِدُوهُمْ ثَمَانِينَ جَلْدَةً, yang berstatus Maf’ul Muthlaq bukan masdarnya langsung melainkan kata كُلَّ dan ثَمَانِينَ yang menggantikan posisinya! Bab ini membuka rahasia struktur tersebut secara jelas.',
      disciplineRelation:
        'Berlanjut ke Maf’ul Fihi (Zharf) dan Maf’ul Min Ajlih di halaman 59–61.',
      prerequisites: ['Mengenal bentuk Masdar dasar (Amtsilah Bab 1–6) dan membedakan fi’il seakar kata.'],
    },
    konsepDasar: {
      summary: 'Maf’ul Muthlaq ialah Masdar penegas atau penjelas jenis/bilangan amilnya (Lafzhi bila huruf akarnya sama, Ma’nawi bila semakna); posisinya dapat digantikan oleh kata tertentu (Na’ib ‘anil Maf’ul Muthlaq) seperti كُلّ، بَعْضُ yang mudhaf ke masdar, sifatnya, bilangannya, atau alatnya.',
      terms: [
        {
          termArabic: 'الْمَفْعُولُ الْمُطْلَقُ اللَّفْظِيُّ وَالْمَعْنَوِيُّ',
          termIndo: 'Maf’ul Muthlaq Lafzhi vs Ma’nawi',
          definition: 'Lafzhi apabila masdarnya cocok huruf dan maknanya dengan fi’ilnya (وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا); Ma’nawi apabila cocok maknanya saja namun berbeda lafaz akar katanya (قَعَدْتُ جُلُوسًا / فَرِحْتُ جَذَلًا).',
        },
        {
          termArabic: 'النَّائِبُ عَنِ الْمَفْعُولِ الْمُطْلَقِ',
          termIndo: 'Pengganti Maf’ul Muthlaq',
          definition: 'Kata selain masdar dari fi’il itu sendiri yang naik menggantikan posisinya sebagai Manshub, seperti كُلّ/بَعْضُ mudhaf ke masdar (فَلَا تَمِيلُوا كُلَّ الْمَيْلِ), sifat masdar (وَاذْكُرِ اسْمَ رَبِّكَ كَثِيرًا = ذِكْرًا كَثِيرًا), bilangan (ثَمَانِينَ جَلْدَةً), dan alat (ضَرَبْتُهُ سَوْطًا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n34-rule-1',
        title: 'Tiga Fungsi Maf’ul Muthlaq, Hukum Tanda Bilangannya, & Ungkapan Dibuang Amilnya',
        statement: 'وَيَقَعُ الْمَفْعُولُ الْمُطْلَقُ تَأْكِيدًا لِعَامِلِهِ، أَوْ مُبَيِّنًا لِنَوْعِهِ، أَوْ مُبَيِّنًا لِعَدَدِهِ... وَقَدْ يُحْذَفُ عَامِلُ الْمُؤَكِّدِ أَوِ الْمُبَيِّنِ لِقَرِينَةٍ أَوْ سَمَاعًا.',
        simpleExplanation: 'Perbedaan perilaku tata bahasa ketiga fungsi Maf’ul Muthlaq sangat spesifik: (1) Mu’akkid li-‘Amilihi (penegas semata, seperti ضَرَبْتُ ضَرْبًا) TIDAK BOLEH ditasniyahkan dan tidak boleh dijamakkan karena merupakan penegasan hakikat kata kerja; (2) Mubayyin lin-Nau’ (penjelas ragam lewat sifat/idhafah/ber-Al, seperti سِرْتُ سَيْرًا حَسَنًا / سَيْرَ زَيْدٍ) boleh ditasniyahkan/dijamakkan sesuai ragamnya; (3) Mubayyin lil-‘Adad (penjelas hitungan, seperti ضَرَبْتُ ضَرْبَةً / ضَرْبَتَيْنِ / ضَرَبَاتٍ) boleh ditasniyahkan dan dijamakkan. Selain itu, banyak masdar terkenal yang amil fi’ilnya dibuang wajib secara sima’i seperti سُبْحَانَ اللَّهِ (أُسَبِّحُ سُبْحَانَ اللَّهِ), مَعَاذَ اللَّهِ (أَعُوذُ مَعَاذَ اللَّهِ), لَبَّيْكَ وَسَعْدَيْكَ (di-nashab dengan Ya’ karena berpola tatsniyah bermakna berulang-ulang!).',
        formingElements: [
          '3 Fungsi: (1) Taukid (وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا), (2) Bayan Nau’ (فَأَخَذْنَاهُمْ أَخْذَ عَزِيزٍ مُقْتَدِرٍ), (3) Bayan ‘Adad (فَدُكَّتَا دَكَّةً وَاحِدَةً)',
          'Na’ib utama: كُلّ/بَعْضُ mudhaf ke masdar, sifatnya (طَوِيلًا/كَثِيرًا), bilangannya (ثَمَانِينَ), isyarahnya (ضَرَبْتُهُ ذَلِكَ الضَّرْبَ), masdar sinonim',
          'Masdar wajib dibuang fi’ilnya: سُبْحَانَ اللَّهِ، مَعَاذَ اللَّهِ، حَمْدًا وَشُكْرًا، لَبَّيْكَ وَسَعْدَيْكَ',
        ],
        processOrReason: 'Karena fungsi Taukid sekadar mengulangi hakikat makna dasar fi’il (tanpa membatasi jumlah), ia tak masuk akal bila diduakan atau dijamakkan.',
        applicationConditions: 'Jika ditemukan Masdar Manshub tanpa kata kerja di awal ungkapan tasbih/doa (سُبْحَانَ، حَمْدًا), ia tetap Maf’ul Muthlaq Manshub dari fi’il sepadan yang dibuang.',
        relationToOtherTopics: 'Bandingkan dengan Na’ibul Fa’il dari Masdar (Hal. 34): hanya Masdar jenis ke-2 dan ke-3 (Bayan Nau’ dan Bayan ‘Adad) yang sah menjadi Na’ibul Fa’il karena memenuhi syarat Mukhtash!',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَلَا تَمِيلُوا كُلَّ الْمَيْلِ / سُبْحَانَ اللَّهِ / فَدُكَّتَا دَكَّةً وَاحِدَةً',
        translation: 'Maka janganlah kalian condong sepenuhnya / Maha Suci Allah / Lalu keduanya dibenturkan sekali benturan.',
        focusPart: 'كُلَّ الْمَيْلِ, سُبْحَانَ اللَّهِ, dan دَكَّةً وَاحِدَةً',
        analysis: 'كُلَّ menggantikan Maf’ul Muthlaq (Na’ib ‘anil Masdar); سُبْحَانَ Maf’ul Muthlaq dari fi’il terbuang wajib (أُسَبِّحُ); دَكَّةً Maf’ul Muthlaq Bayan ‘Adad.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedah Maf’ul Muthlaq dan penggantinya:',
      steps: [
        'Cek apakah ada Masdar Manshub seakar (Lafzhi) atau semakna (Ma’nawi) dengan kata kerja kalimat.',
        'Jika bukan Masdarnya langsung, cek apakah ada كُلّ/بَعْضُ mudhaf ke masdar, sifat masdar (كَثِيرًا), atau bilangan masdar (ثَمَانِينَ جَلْدَةً) sebagai Na’ib.',
        'Tentukan fungsinya: penguat semata (Taukid), penjelas cara/sifat (Nau’), atau hitungan (‘Adad).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan jenis, fungsi, dan pengganti Maf’ul Muthlaq (Hal. 58–59):',
      tables: [
        {
          title: 'Matriks Maf’ul Muthlaq & Na’ibnya (Hal. 58–59)',
          headers: ['Aspek', 'Rincian', 'Contoh Kitab'],
          rows: [
            ['Jenis Keselarasan', 'Lafzhi vs Ma’nawi', 'تَكْلِيمًا (dari كَلَّمَ) vs قَعَدْتُ جُلُوسًا'],
            ['3 Fungsi', 'Taukid / Bayan Nau’ / Bayan ‘Adad', 'ضَرْبًا / سَيْرَ زَيْدٍ / دَكَّةً وَاحِدَةً'],
            ['Na’ib ‘anil Masdar', 'كُلّ/بَعْضُ mudhaf, sifat, bilangan, alat, isyarah', 'كُلَّ الْمَيْلِ / كَثِيرًا / ثَمَانِينَ جَلْدَةً'],
            ['Amil Wajib Buang', 'Ungkapan tasbih/takjub/doa sima’i', 'سُبْحَانَ اللَّهِ / مَعَاذَ اللَّهِ / لَبَّيْكَ'],
          ],
          takeaway: 'Maf’ul Muthlaq penegas (Taukid) tidak boleh ditasniyahkan atau dijamakkan.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap كُلَّ pada فَلَا تَمِيلُوا كُلَّ الْمَيْلِ sebagai Maf’ul Bih, atau membaca سُبْحَانَ sebagai Mubtada’',
        whyItHappens: 'Mencampur fungsi objek benda dengan pengganti masdar karena مَالَ adalah fi’il lazim (tidak butuh objek benda).',
        correctForm: 'كُلَّ = Na’ib ‘anil Maf’ul Muthlaq Manshub; سُبْحَانَ = Maf’ul Muthlaq dari fi’il terbuang wajib',
        howToAvoid: 'Cek kata setelah كُلَّ: bila berupa Masdar dari fi’il kalimatnya (الْمَيْلِ dari تَمِيلُوا), maka كُلَّ pasti Na’ib ‘anil Maf’ul Muthlaq.',
      },
    ],
    ringkasan: {
      coreRule: 'Maf’ul Muthlaq (Lafzhi atau Ma’nawi) berfungsi menaukidkan amil (tak boleh tatsniyah/jamak), menjelaskan jenis, atau menjelaskan bilangan; posisinya dapat diwakili Na’ib (كُلّ/بَعْضُ, sifat, bilangan, alat), dan sebagian masdar membuang amilnya secara wajib seperti سُبْحَانَ اللَّهِ.',
      keyTerms: ['Maf’ul Muthlaq', 'Lafzhi vs Ma’nawi', 'Taukid/Nau’/‘Adad', 'Na’ib ‘anil Masdar', 'سُبْحَانَ اللَّهِ'],
      mustRemember: [
        'قَعَدْتُ جُلُوسًا adalah contoh baku Maf’ul Muthlaq Ma’nawi (sama arti, beda akar kata).',
        'كُلَّ dalam فَلَا تَمِيلُوا كُلَّ الْمَيْلِ berstatus Na’ib ‘anil Maf’ul Muthlaq Manshub.',
      ],
      preQuizChecklist: ['Siap membedakan 3 fungsi Maf’ul Muthlaq serta mengenali Na’ib ‘anil Maf’ul Muthlaq dalam ayat dan kalimat.'],
    },
  },

  'mutammimah-maful-fihi': {
    chapterId: 'mutammimah-maful-fihi',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 59–61 (Bab al-Maf’ul Fihi: Zharf Zaman & Makan)',
    subTopics: [
      { id: 'n35-mf-takdir', title: 'Syarat Makna "في" (Zharf) & Perbedaan Seluruh Zaman vs 3 Syarat Makan', sectionKey: 'B' },
      { id: 'n35-mf-mubham', title: 'Zharf Mubham vs Mukhtash & Tiga Jenis Zharf Makan yang Boleh Manshub', sectionKey: 'C' },
      { id: 'n35-mf-tasharrif', title: 'Zharf Mutasharrif (يَوْمٌ) vs Ghair Mutasharrif (قَطُّ، عَوْضُ، عِنْدَ، بَيْنَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 59–61 menguraikan Maf’ul Fihi (Zharf Zaman / kata keterangan waktu dan Zharf Makan / kata keterangan tempat): mengapa seluruh kata waktu boleh dinashabkan secara langsung, sementara kata tempat seperti الدَّارَ atau الْمَسْجِدَ DILARANG dinashabkan tanpa huruf jar فِي kecuali tiga golongan tempat saja!',
      importance:
        'Pelajar pemula sering keliru menerjemahkan "aku shalat di masjid" menjadi صَلَّيْتُ الْمَسْجِدَ (salah!) alih-alih صَلَّيْتُ فِي الْمَسْجِدِ. Mengapa يَوْمَ الْجُمُعَةِ boleh langsung manshub sedangkan الْمَسْجِدَ wajib pakai فِي? Rahasianya ada tepat di tiga syarat Zharf Makan halaman 60!',
      disciplineRelation:
        'Melanjutkan daftar Maf’ul sekaligus merujuk kembali ke Bab Na’ibul Fa’il (Zharf Mukhtash) dan Khabar Syibhul Jumlah.',
      prerequisites: ['Membedakan nama waktu vs nama tempat serta konsep Mubtada’/Maf’ul Bih.'],
    },
    konsepDasar: {
      summary: 'Maf’ul Fihi ialah Isim penunjuk waktu atau tempat yang mengandung arti فِي ("di dalam / pada") secara wajib tanpa memunculkan huruf فِي; seluruh kata waktu (Mubham maupun Mukhtash) menerima hukum ini, sedangkan kata tempat hanya boleh langsung dinashabkan pada 3 jenis saja.',
      terms: [
        {
          termArabic: 'الظَّرْفُ الْمُبْهَمُ وَالْمُخْتَصُّ',
          termIndo: 'Zharf Mubham (Tak Berbatas) vs Mukhtash (Berbatas)',
          definition: 'Mubham tidak memiliki batas ukuran tertentu (Zaman: حِينٌ، وَقْتٌ; Makan: أَمَامَ، خَلْفَ، يَمِينَ، فَوْقَ، تَحْتَ); Mukhtash memiliki batas jelas (Zaman: يَوْمُ الْجُمُعَةِ، شَهْرُ رَمَضَانَ; Makan: الدَّارُ، الْمَسْجِدُ).',
        },
        {
          termArabic: 'الظَّرْفُ الْمُتَصَرِّفُ وَغَيْرُ الْمُتَصَرِّفِ',
          termIndo: 'Mutasharrif vs Ghair Mutasharrif',
          definition: 'Mutasharrif bisa berfungsi selain Zharf sebagai Mubtada’/Fa’il/Maf’ul (يَوْمٌ، مَكَانٌ: يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ); Ghair Mutasharrif terkunci selamanya sebagai Zharf (atau kadang Majrur oleh مِنْ) seperti قَطُّ، عَوْضُ، بَيْنَ، عِنْدَ، فَوْقَ، بَعْدَ، سَحَرًا (bila tertentu).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n35-rule-1',
        title: 'Syarat Kandung Arti فِي dan Mengapa Hanya Tiga Golongan Zharf Makan yang Boleh Manshub',
        statement: 'فَأَمَّا ظَرْفُ الزَّمَانِ فَيُقْبَلُ النَّصْبَ عَلَى الظَّرْفِيَّةِ كُلُّهُ مُبْهَمُهُ وَمُخْتَصُّهُ، وَأَمَّا ظَرْفُ الْمَكَانِ فَلَا يَقْبَلُ النَّصْبَ عَلَى الظَّرْفِيَّةِ إِلَّا ثَلَاثَةُ أَنْوَاعٍ: الْمُبْهَمُ، وَأَسْمَاءُ الْمَقَادِيرِ، وَمَا صِيغَ مِنَ الْمَصْدَرِ بِشَرْطِ اتِّحَادِ مَادَّتِهِ مَعَ عَامِلِهِ.',
        simpleExplanation: 'Perhatikan tiga aturan inti bab ini: (1) Kata waktu maupun tempat baru berstatus Zharf apabila menakdirkan makna فِي ("di dalam/pada"); jika seperti يَوْمُ الْجُمُعَةِ مُبَارَكٌ atau أَخَافُ يَوْمًا عَظِيمًا, kata يَوْم tidak bermakna "pada hari" melainkan subyek/objek itu sendiri (jadi Mubtada’/Maf’ul Bih, BUKAN Zharf!). (2) Seluruh Zharf Zaman — baik tidak berbatas (حِينًا) maupun spesifik (يَوْمَ الْخَمِيسِ، لَيْلَةً، أُسْبُوعًا) — SAH dinashabkan sebagai Zharf. (3) Sebaliknya, Zharf Makan Mukhtash (tempat berdinding/berbatas seperti الدَّارُ، الْمَسْجِدُ، السُّوقُ) DILARANG dinashabkan langsung (tak boleh جَلَسْتُ الدَّارَ — harus فِي الدَّارِ!), kecuali tiga jenis tempat: (a) 6 arah & lokasi Mubham (أَمَامَ، خَلْفَ، قُدَّامَ، وَرَاءَ، فَوْقَ، تَحْتَ، يَمِينَ، شِمَالَ، عِنْدَ، لَدَى); (b) nama jarak ukuran (سِرْتُ مِيلًا / فَرْسَخًا); dan (c) kata tempat yang satu akar huruf dengan kata kerjanya (جَلَسْتُ مَجْلِسَ زَيْدٍ / وَأَنَّا كُنَّا نَقْعُدُ مِنْهَا مَقَاعِدَ لِلسَّمْعِ — tak boleh جَلَسْتُ مَرْمَى زَيْدٍ!).',
        formingElements: [
          'Zaman (bebas): الْيَوْمَ، اللَّيْلَةَ، غُدْوَةً، بُكْرَةً، سَحَرًا، غَدًا، عَتَمَةً، صَبَاحًا، مَسَاءً، أَبَدًا، أَمَدًا، حِينًا',
          'Makan (hanya 3): (1) Arah/lokasi Mubham (أَمَامَ.. عِنْدَ), (2) Jarak/Maqadir (مِيلًا، فَرْسَخًا، بَرِيدًا), (3) Isim Makan seakar amil (قَعَدْتُ مَقْعَدَ زَيْدٍ)',
          'Ghair Mutasharrif khusus waktu lampau vs akan datang: قَطُّ (mabni dhommah, pasca nafi untuk waktu lampau: مَا فَعَلْتُهُ قَطُّ) vs عَوْضُ (untuk masa depan: لَا أَفْعَلُهُ عَوْضُ)',
        ],
        processOrReason: 'Karena kata kerja mengandung petunjuk mutlak terhadap waktu terjadinya (sehingga Zharf Zaman selalu lekat tanpa perantara), sementara tempat khusus terpisah fisiknya sehingga butuh perantara kata tempat umum atau kesatuan akar kata.',
        applicationConditions: 'Pada ungkapan seperti دَخَلْتُ الدَّارَ atau سَكَنْتُ الْبَيْتَ, الدَّارَ menjadi Manshub bukan sebagai Zharf melainkan sebagai Maf’ul Bih (atau pembuangan huruf jar secara menyimpang pada kata دَخَلَ / سَكَنَ / ذَهَبَ الشَّامَ).',
        exceptions: 'Bila Isim Makan berasal dari akar berbeda dengan kata kerjanya (seperti ذَهَبْتُ مَجْلِسَ زَيْدٍ alih-alih جَلَسْتُ مَجْلِسَ زَيْدٍ), wajib memakai فِي (ذَهَبْتُ إِلَى/فِي مَجْلِسِ زَيْدٍ).',
        relationToOtherTopics: 'Bandingkan syarat Isim Makan satu akar (مَجْلِسَ setelah جَلَسْتُ) dengan Maf’ul Muthlaq yang juga menuntut kesatuan akar kata dengan amilnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'جَلَسْتُ أَمَامَ الشَّيْخِ وَجَلَسْتُ مَجْلِسَ زَيْدٍ vs جَلَسْتُ فِي الْمَسْجِدِ / يَوْمُ الْجُمُعَةِ مُبَارَكٌ',
        translation: 'Aku duduk di depan syaikh dan duduk di tempat duduk Zaid vs Aku duduk di masjid / Hari Jumat itu diberkahi.',
        focusPart: 'أَمَامَ, مَجْلِسَ, فِي الْمَسْجِدِ, dan يَوْمُ الْجُمُعَةِ',
        analysis: 'أَمَامَ (Mubham) dan مَجْلِسَ (turunan dari جَلَسَ) sah manshub sebagai Zharf Makan; الْمَسْجِدِ tempat berbatas (Mukhtash) sehingga wajib pakai فِي; يَوْمُ pertama menjadi Mubtada’ Mutasharrif tanpa makna فِي.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi dan memakai Zharf (Maf’ul Fihi) secara tepat:',
      steps: [
        'Uji kata dengan arti "pada / di dalam" (takdir فِي): bila cocok, cek jenis waktunya atau tempatnya; bila tidak cocok (misal يَوْمُ الْجُمُعَةِ مُبَارَكٌ), i’rab sesuai jabatan kalimat biasa.',
        'Jika kata waktu (Zaman) -> langsung nashabkan (baik umum maupun spesifik).',
        'Jika kata tempat (Makan) -> cek apakah termasuk 3 jenis (Arah/Lokasi Mubham, Jarak, atau Seakar dengan Fi’il). Jika tempat berbatas biasa (الْمَسْجِدُ/الْمَدْرَسَةُ) -> wajib pakai huruf jar فِي!',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi hukum Zharf Zaman vs Zharf Makan (Hal. 59–61):',
      tables: [
        {
          title: 'Aturan Zharf Zaman vs Zharf Makan (Hal. 59–61)',
          headers: ['Jenis Zharf', 'Kategori Mubham', 'Kategori Mukhtash (Berbatas)', 'Contoh'],
          rows: [
            ['Zharf Zaman (Waktu)', 'SAH Manshub langsung', 'SAH Manshub langsung', 'سَافَرْتُ يَوْمَ الْخَمِيسِ / حِينًا'],
            ['Zharf Makan (Tempat)', 'SAH Manshub langsung (+ Jarak & Seakar)', 'TIDAK SAH Manshub langsung (wajib pakai فِي)', 'جَلَسْتُ أَمَامَكَ / مَجْلِسَكَ vs فِي الدَّارِ'],
          ],
          takeaway: 'Perbedaan besar: semua Zharf Zaman boleh Manshub langsung, sedangkan Zharf Makan Mukhtash (seperti الدَّارُ، الْمَسْجِدُ) wajib didahului فِي.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'صَلَّيْتُ الْمَسْجِدَ (menashabkan tempat berbatas tanpa فِي) atau mengira يَوْمًا pada أَخَافُ يَوْمًا sebagai Zharf',
        whyItHappens: 'Menyamakan Zharf Makan berbatas dengan Zharf Zaman, serta mengira semua kata bermakna waktu otomatis menjadi Zharf.',
        correctForm: 'صَلَّيْتُ فِي الْمَسْجِدِ; sedangkan يَوْمًا pada أَخَافُ يَوْمًا ialah Maf’ul Bih (takut terhadap hari itu, bukan takut pada hari itu)',
        howToAvoid: 'Lakukan dua tes sekaligus: tes makna فِي + tes jenis tempat (apakah Mubham/Jarak/Seakar).',
      },
    ],
    ringkasan: {
      coreRule: 'Maf’ul Fihi (Zharf) wajib mengandung arti فِي; semua Zharf Zaman sah dinashabkan (Mubham/Mukhtash), sedangkan Zharf Makan hanya sah pada Mubham (6 arah dkk), ukuran jarak, dan kata tempat turunan seakar dengan fi’ilnya.',
      keyTerms: ['Maf’ul Fihi', 'Zharf Zaman', 'Zharf Makan', 'Mubham vs Mukhtash', 'Mutasharrif', 'قَطُّ vs عَوْضُ'],
      mustRemember: [
        'Kata tempat berbatas seperti الدَّارُ dan الْمَسْجِدُ tidak boleh menjadi Zharf Manshub tanpa huruf jar فِي.',
        'قَطُّ khusus pasca nafi untuk masa lampau; عَوْضُ khusus pasca nafi untuk masa depan.',
      ],
      preQuizChecklist: ['Siap membedakan kapan kata waktu/tempat berstatus Zharf vs non-Zharf dan syarat 3 Zharf Makan.'],
    },
  },

  'mutammimah-maful-min-ajlih': {
    chapterId: 'mutammimah-maful-min-ajlih',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 61 (Bab al-Maf’ul min Ajlih: 5 Syarat Wajib)',
    subTopics: [
      { id: 'n36-ma-5syarat', title: 'Lima Syarat Sahnya Maf’ul Min Ajlih (Masdar Qalbiy, Waktu, Pelaku)', sectionKey: 'B' },
      { id: 'n36-ma-hilang', title: 'Akibat Bila Hilang Salah Satu Syarat: Wajib Jar dengan Lam / Min', sectionKey: 'C' },
      { id: 'n36-ma-analisis', title: 'Tiga Kondisi Bentuk Lafaznya (Bebas Al & Idhafah, Mudhaf, Ber-Al)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 61 membahas Maf’ul Min Ajlih (disebut pula Maf’ul li-Ajlih / Maf’ul Lahu — kata benda penjelas motif/alasan perbuatan), merinci 5 syarat ketatnya serta bagaimana solusinya apabila salah satu syarat tidak terpenuhi.',
      importance:
        'Mengapa Al-Qur’an berkata حَذَرَ الْمَوْتِ ("karena takut mati" — manshub) dan خَشْيَةَ إِمْلَاقٍ ("karena takut miskin" — manshub), tetapi bahasa Arab mengatakan جِئْتُكَ لِلسَّمْنِ ("aku datang untuk mentega" — pakai Lam) dan سَافَرْتُ لِلْقِرَاءَةِ غَدًا? Karena seluruh syarat di halaman 61 ini!',
      disciplineRelation:
        'Melengkapi lima jenis Maf’ul sebelum memasuki Maf’ul Ma’ah (Hal. 61–62).',
      prerequisites: ['Mengenal Masdar Qalbiy (perbuatan batin/hati) vs Isim ‘Ain (benda fisik) dan huruf jar Lam Ta’lil.'],
    },
    konsepDasar: {
      summary: 'Maf’ul Min Ajlih ialah Isim Manshub yang menjelaskan sebab terjadinya fi’il dan WAJIB memenuhi 5 syarat bersamaan: berupa (1) Masdar, (2) Qalbiy (motif hati/batin), (3) satu waktu dengan fi’ilnya, (4) satu pelaku dengan fi’ilnya, dan (5) menjadi sebab/alasan fi’il tersebut.',
      terms: [
        {
          termArabic: 'الْمَصْدَرُ الْقَلْبِيُّ',
          termIndo: 'Masdar Qalbiy (Motif Batin/Hati)',
          definition: 'Masdar yang berasal dari perbuatan batin atau dorongan kejiwaan (seperti خَوْفًا، حَذَرًا، خَشْيَةً، إِجْلَالًا، طَمَعًا، حُبًّا، ابْتِغَاءَ), bukan perbuatan fisik anggota badan (seperti قِرَاءَةً atau قَتْلًا) dan bukan benda konkret (السَّمْنُ، الْمَاءُ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n36-rule-1',
        title: 'Lima Syarat Mutlak Maf’ul Min Ajlih & Konsekuensi Gugurnya Syarat',
        statement: 'وَيُشْتَرَطُ فِيهِ أَنْ يَكُونَ مَصْدَرًا قَلْبِيًّا مُتَّحِدًا مَعَ عَامِلِهِ فِي الزَّمَانِ وَالْفَاعِلِ مُعَلِّلًا لَهُ، فَإِنْ فُقِدَ شَرْطٌ مِنْ ذَلِكَ جُرَّ بِالْحَرْفِ.',
        simpleExplanation: 'Bila kelima syarat terpenuhi (seperti قُمْتُ إِجْلَالًا لِعَمْرٍو: إِجْلَالًا adalah Masdar dari gerakan hati "memuliakan", terjadi di saat yang sama dengan berdiri, pelakunya sama-sama saya, dan menjadi alasannya), maka BOLEH dibaca Nashab sebagai Maf’ul Min Ajlih (atau di-jar-kan dengan huruf jar sebab). Namun bila SALAH SATU SAJA gugur: (1) Bukan Masdar seperti benda fisik -> wajib pakai huruf jar (جِئْتُكَ لِلسَّمْنِ وَالْعَسَلِ — tak boleh جِئْتُكَ سَمْنًا!); (2) Bukan Masdar Qalbiy melainkan fisik -> wajib pakai huruf jar (جِئْتُ لِلْقِرَاءَةِ); (3) Beda waktunya -> wajib pakai huruf jar (سَافَرْتُ الْيَوْمَ لِلْعِلْمِ غَدًا); (4) Beda pelakunya -> wajib pakai huruf jar (أَحْبَبْتُكَ لِإِكْرَامِكَ إِيَّايَ — mencintai adalah saya, memuliakan adalah engkau!).',
        formingElements: [
          '1. Berupa Masdar (bukan isim jamid/benda fisik)',
          '2. Bersifat Qalbiy / motif batin (حَذَرًا، خَشْيَةً، طَمَعًا، حَيَاءً، إِيمَانًا وَاحْتِسَابًا)',
          '3. Menjadi penyebab (‘Illat) fi’ilnya',
          '4. Satu waktu dengan fi’ilnya',
          '5. Satu pelaku (Fa’il) dengan fi’ilnya',
        ],
        processOrReason: 'Karena alasan non-batin, beda waktu, atau beda pelaku tidak menyatu secara internal dalam niat pelaku saat melakukan pekerjaan, sehingga butuh penghubung lahiriah berupa huruf jar (Lam, Min, Fi, Ba’).',
        applicationConditions: 'Saat seluruh 5 syarat terpenuhi, pemakaiannya terbagi 3 kondisi: (a) Tanpa Al & tanpa Idhafah -> paling sering Nashab (إِجْلَالًا); (b) Mudhaf -> seimbang boleh Nashab atau Jar (خَشْيَةَ إِمْلَاقٍ / لِخَشْيَةِ إِمْلَاقٍ); (c) Ber-Al -> paling sering Jar dengan Lam (لِلْخَوْفِ / لِلْحَذَرِ).',
        relationToOtherTopics: 'Bila kata alasan di-jar-kan dengan Lam (جِئْتُكَ لِلسَّمْنِ), ia bukan Maf’ul Min Ajlih secara lafaz melainkan Jar-Majrur yang bermakna Ta’lil.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ حَذَرَ الْمَوْتِ / وَيُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا',
        translation: 'Mereka menyumbat telinganya karena takut mati / Dan Dia memperlihatkan kilat kepadamu sebagai ketakutan dan harapan.',
        focusPart: 'حَذَرَ الْمَوْتِ, خَوْفًا, وَطَمَعًا',
        analysis: 'Ketiganya memenuhi seluruh 5 syarat (Masdar Qalbiy, satu waktu, satu pelaku, dan menjadi sebab) sehingga sah Manshub sebagai Maf’ul Min Ajlih.',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur menguji kelayakan Maf’ul Min Ajlih:',
      steps: [
        'Uji dengan pertanyaan "Mengapa/atas alasan apa pekerjaan dilakukan?".',
        'Periksa 5 syarat: Masdar? Motif hati (Qalbiy)? Satu waktu? Satu pelaku? Sebab terjadinya perbuatan?',
        'Bila ke-5 terpenuhi -> boleh Manshub; bila ada 1 syarat gugur -> wajib pakai huruf jar (Lam / Min / Fi / Ba’).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 5 Syarat dan 3 Kondisi Maf’ul Min Ajlih (Hal. 61):',
      tables: [
        {
          title: 'Uji Lima Syarat & Kasus Gugurnya Syarat (Hal. 61)',
          headers: ['Syarat yang Diuji', 'Jika Terpenuhi (Manshub)', 'Jika Gugur (Wajib Huruf Jar)'],
          rows: [
            ['Masdar', 'قُمْتُ إِجْلَالًا', 'جِئْتُكَ لِلسَّمْنِ (bukan masdar)'],
            ['Qalbiy (Batin)', 'حَذَرَ الْمَوْتِ / خَشْيَةَ إِمْلَاقٍ', 'جِئْتُكَ لِلْقِرَاءَةِ (masdar fisik)'],
            ['Satu Waktu', 'سَافَرْتُ طَلَبًا لِلْعِلْمِ', 'تَأَهَّبْتُ الْيَوْمَ لِلسَّفَرِ غَدًا (beda waktu)'],
            ['Satu Pelaku', 'فَعَلْتُ ذَلِكَ ابْتِغَاءَ مَرْضَاتِكَ', 'أَحْبَبْتُكَ لِإِكْرَامِكَ إِيَّايَ (beda pelaku)'],
          ],
          takeaway: 'Gugurnya satu saja dari 5 syarat otomatis membatalkan kebolehan Nashab langsung dan mewajibkan huruf jar.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'سَافَرْتُ الْمَدِينَةَ زِيَارَةً بِدُونِ شَرْطٍ atau جِئْتُكَ قِرَاءَةً لِلْكِتَابِ',
        whyItHappens: 'Memakai masdar fisik (قِرَاءَةً = membaca, bukan motif batin) atau beda waktu/pelaku sebagai Maf’ul Min Ajlih manshub.',
        correctForm: 'جِئْتُكَ لِقِرَاءَةِ الْكِتَابِ (wajib pakai huruf jar Lam)',
        howToAvoid: 'Uji apakah Masdarnya merupakan perasaan/niat batin (خَوْفًا، طَمَعًا، إِجْلَالًا، ابْتِغَاءً) dan pelakunya sama dengan fi’il utama.',
      },
    ],
    ringkasan: {
      coreRule: 'Maf’ul Min Ajlih ialah Masdar Qalbiy yang menjadi sebab fi’il serta satu waktu dan satu pelaku dengannya; gugurnya satu syarat saja mewajibkan penggunaan huruf jar sebab (Lam/Min/Fi).',
      keyTerms: ['Maf’ul Min Ajlih', 'Masdar Qalbiy', '5 Syarat Wajib', 'Lam Ta’lil'],
      mustRemember: [
        'Contoh Al-Qur’an baku: حَذَرَ الْمَوْتِ dan خَشْيَةَ إِمْلَاقٍ.',
        'Jika bukan Masdar Qalbiy, beda waktu, atau beda pelaku, wajib dijarkan dengan huruf jar.',
      ],
      preQuizChecklist: ['Siap mengecek 5 syarat Maf’ul Min Ajlih dan membedakannya dari Maf’ul Muthlaq serta Jar-Majrur Ta’lil.'],
    },
  },
};

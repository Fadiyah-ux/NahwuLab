import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_2B: Record<string, ChapterLearningModule> = {
  'mutammimah-mubtada-khabar': {
    chapterId: 'mutammimah-mubtada-khabar',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 35–38 (Bab al-Mubtada’ wa al-Khabar)',
    subTopics: [
      { id: 'n21-mk-dua-jenis', title: 'Mubtada’ Ber-Khabar vs Mubtada’ Ber-Fa’il Sadda Masaddal Khabar', sectionKey: 'B' },
      { id: 'n21-mk-nakirah', title: 'Syarat Pembolehan Mubtada’ Nakirah (Musawwighat) & Jenis Khabar', sectionKey: 'C' },
      { id: 'n21-mk-pembuangan', title: 'Kaidah Pembuangan Wajib Khabar Pasca لَوْلَا / Sumpah & Ta’addud Khabar', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 35–38 membedah tiang Jumlah Ismiyyah: Mubtada’ (termasuk Mubtada’ shifat pasca nafi/istifham yang hanya butuh Fa’il penutup khabar seperti أَقَائِمٌ الزَّيْدَانِ) serta pembagian Khabar Mufrad dan Ghair Mufrad.',
      importance:
        'Memahami syarat Nakirah menjadi Mubtada’ (seperti dalam ayat سَلَامٌ عَلَيْكُمْ atau لَعَبْدٌ مُؤْمِنٌ خَيْرٌ), mengenali Khabar Jumlah beserta Rabithnya, serta wajibnya membuang khabar setelah لَوْلَا (لَوْلَا أَنْتُمْ لَكُنَّا مُؤْمِنِينَ) sangat mendasar bagi analisis kalimat Arab.',
      disciplineRelation:
        'Menjadi sasaran langsung seluruh Bab Nawasikh pada 6 bab sesudahnya (Kaana, Huruf Laisa, Muqarabah, Inna, Laa Jins, dan Zhanna).',
      prerequisites: ['Menguasai Bab Nakirah-Ma’rifah dan perbedaan Jumlah Ismiyyah vs Fi’liyyah.'],
    },
    konsepDasar: {
      summary: 'Mubtada’ ialah Isim Marfu’ bebas amil lafaz (baik punya Khabar maupun Washf pasca Nafi/Istifham yang ber-Fa’il Sadda Masaddal Khabar); sedangkan Khabar terbagi Mufrad dan Ghair Mufrad (Ismiyyah, Fi’liyyah, Zharf, Jar-Majrur).',
      terms: [
        {
          termArabic: 'مُبْتَدَأٌ لَهُ خَبَرٌ وَمُبْتَدَأٌ لَهُ فَاعِلٌ سَدَّ مَسَدَّ الْخَبَرِ',
          termIndo: 'Dua Jenis Mubtada’ Resmi Kitab',
          definition: 'Jenis ke-1: butuh Khabar (زَيْدٌ قَائِمٌ); Jenis ke-2: Isim Washf (Isim Fa’il/Maf’ul) yang didahului Nafi atau Istifham sehingga mengambil Fa’il/Na’ibul Fa’il pengganti Khabar (أَقَائِمٌ الزَّيْدَانِ / مَا قَائِمٌ الزَّيْدُونَ).',
        },
        {
          termArabic: 'مُسَوِّغَاتُ الِابْتِدَاءِ بِالنَّكِرَةِ',
          termIndo: 'Pemboleh Mubtada’ Berupa Nakirah',
          definition: 'Asalnya Mubtada’ wajib Ma’rifah, namun boleh Nakirah bila memberi faedah: (1) Khabar Zharf/Jar-Majrur dikedepankan (فِي الدَّارِ رَجُلٌ), (2) didahului Nafi/Istifham (هَلْ رَجُلٌ فِي الدَّارِ), (3) disifati/di-idhafahkan (لَعَبْدٌ مُؤْمِنٌ خَيْرٌ / خَمْسُ صَلَوَاتٍ كَتَبَهُنَّ اللَّهُ), atau (4) bermakna doa (سَلَامٌ عَلَيْكُمْ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n21-rule-1',
        title: 'Syarat Khabar Jumlah (Rabith), Penakdiran Khabar Syibhul Jumlah, & Pembuangan Wajib',
        statement: 'وَالْخَبَرُ إِمَّا مُفْرَدٌ وَإِمَّا غَيْرُ مُفْرَدٍ... وَالْجُمْلَةُ لَا بُدَّ فِيهَا مِنْ رَابِطٍ يَرْبِطُهَا بِالْمُبْتَدَأِ، وَقَدْ يُحْذَفُ الْخَبَرُ وُجُوبًا بَعْدَ لَوْلَا وَنَحْوِهَا.',
        simpleExplanation: 'Khabar Ghair Mufrad mencakup: (1) Jumlah Ismiyyah (زَيْدٌ جَارِيَتُهُ ذَاهِبَةٌ), (2) Jumlah Fi’liyyah (زَيْدٌ قَامَ أَبُوهُ), (3) Zharf (زَيْدٌ عِنْدَكَ), dan (4) Jar-Majrur (زَيْدٌ فِي الدَّارِ). Pada Jumlah wajib ada pengikat (Rabith—biasanya Dhamir kembali ke Mubtada’); sedangkan pada Zharf/Jar-Majrur yang bermakna khusus terkait kata kerja umum كَائِنٌ/مُسْتَقِرٌّ. Khabar WAJIB dibuang (tidak boleh diucapkan) pada tempat utama antara lain setelah لَوْلَا (لَوْلَا زَيْدٌ لَأَكْرَمْتُكَ -> asalnya لَوْلَا زَيْدٌ مَوْجُودٌ) dan sesudah sumpah tegas (لَعَمْرُكَ -> لَعَمْرُكَ قَسَمِي) serta setelah وَاوُ الْمُصَاحَبَةِ (كُلُّ رَجُلٍ وَضَيْعَتُهُ -> مُقْتَرِنَانِ).',
        formingElements: [
          '4 bentuk Khabar Ghair Mufrad: Jumlah Ismiyyah, Jumlah Fi’liyyah, Zharf, Jar-Majrur',
          'Khabar boleh berbilang untuk satu Mubtada’ (Ta’addud Khabar): وَهُوَ الْغَفُورُ الْوَدُودُ ذُو الْعَرْشِ الْمَجِيدُ',
          'Wajib Khabar di depan (Taqdim al-Khabar): bila Mubtada’ Nakirah murni (فِي الدَّارِ رَجُلٌ), Khabar Istifham (أَيْنَ زَيْدٌ), atau Mubtada’ punya dhamir merujuk ke Khabar (عَلَى قُلُوبٍ أَقْفَالُهَا)',
        ],
        processOrReason: 'Jika Mubtada’ mengandung dhamir yang merujuk ke Khabar (فِي الدَّارِ صَاحِبُهَا), Khabar wajib didahulukan agar dhamir merujuk kepada kata yang disebut lebih dulu.',
        applicationConditions: 'Untuk Zharf Zaman, hanya sah menjadi Khabar bagi Mubtada’ bermakna kejadian (الْقِتَالُ يَوْمَ الْجُمُعَةِ), bukan zat (tidak boleh زَيْدٌ الْيَوْمَ kecuali ditakwil).',
        relationToOtherTopics: 'Jenis Rabith dan pembagian Mufrad/Jumlah pada Khabar identik dengan kaidah pada Bab Na’at dan Hal.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَقَائِمٌ الزَّيْدَانِ / فِي الدَّارِ رَجُلٌ / لَوْلَا أَنْتُمْ لَكُنَّا مُؤْمِنِينَ',
        translation: 'Apakah dua Zaid itu berdiri? / Di dalam rumah ada seorang lelaki / Kalau bukan karena kalian (ada), sungguh kami telah beriman.',
        focusPart: 'أَقَائِمٌ الزَّيْدَانِ, فِي الدَّارِ رَجُلٌ, dan لَوْلَا أَنْتُمْ',
        analysis: 'قَائِمٌ Mubtada’ bertumpu Istifham dengan Fa’il الزَّيْدَانِ (tanda Alif) Sadda Masaddal Khabar; فِي الدَّارِ Khabar Muqaddam untuk Mubtada’ Nakirah رَجُلٌ; pasca لَوْلَا khabar مَوْجُودُونَ wajib dibuang.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai struktur Mubtada’ dan Khabar:',
      steps: [
        'Cek apakah Isim pertama di awal kalimat adalah Washf pasca Nafi/Istifham (أَقَائِمٌ الزَّيْدَانِ) atau Mubtada’ biasa.',
        'Jika Mubtada’ biasa, identifikasi jenis Khabarnya (Mufrad, Jumlah + Rabith, atau Syibhul Jumlah).',
        'Periksa urutan bila Mubtada’ Nakirah atau setelah لَوْلَا (khabar wajib dibuang).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Klasifikasi Mubtada’ & Khabar (Hal. 35–38):',
      tables: [
        {
          title: 'Matriks Jenis Mubtada’ & Khabar (Hal. 35–38)',
          headers: ['Unsur', 'Jenis / Kondisi', 'Contoh'],
          rows: [
            ['Mubtada’', 'Punya Khabar vs Fa’il Sadda Masaddal Khabar', 'زَيْدٌ قَائِمٌ vs أَقَائِمٌ الزَّيْدَانِ'],
            ['Khabar Mufrad', 'Satu kata (termasuk tatsniyah/jamak bukan jumlah)', 'الزَّيْدَانِ قَائِمَانِ'],
            ['Khabar Jumlah', 'Ismiyyah / Fi’liyyah (wajib ada Rabith)', 'زَيْدٌ قَامَ أَبُوهُ'],
            ['Khabar Syibhul Jumlah & Hadzf Wajib', 'Zharf / Jar-Majrur; buang pasca لَوْلَا', 'زَيْدٌ فِي الدَّارِ / لَوْلَا أَنْتُمْ'],
          ],
          takeaway: 'Istilah Khabar Mufrad di bab ini berarti "bukan Jumlah dan bukan Syibhul Jumlah"—jadi قَائِمَانِ tetap disebut Khabar Mufrad.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyebut قَائِمَانِ pada الزَّيْدَانِ قَائِمَانِ sebagai Khabar ghair mufrad, atau memunculkan مَوْجُودُونَ setelah لَوْلَا',
        whyItHappens: 'Tertukar antara arti Mufrad di bab I’rab ("tunggal 1 orang") dengan arti Mufrad di bab Khabar ("bukan kalimat").',
        correctForm: 'قَائِمَانِ tetap Khabar Mufrad; dan setelah لَوْلَا khabar مَوْجُودٌ wajib dihapus',
        howToAvoid: 'Pahami definisi Mufrad sesuai konteks babnya: di Bab Khabar/Na’at/Hal, Mufrad artinya non-Jumlah.',
      },
    ],
    ringkasan: {
      coreRule: 'Mubtada’ (punya Khabar atau ber-Fa’il Sadda Masaddal Khabar) umumnya Ma’rifah kecuali dengan Musawwighat; Khabar terbagi Mufrad dan Ghair Mufrad (Jumlah + Rabith atau Syibhul Jumlah), dan wajib dibuang setelah لَوْلَا.',
      keyTerms: ['Fa’il Sadda Masaddal Khabar', 'Musawwighat Nakirah', 'Khabar Mufrad', 'Rabith', 'Hadzf Wajib pasca لَوْلَا'],
      mustRemember: [
        'Khabar Mufrad artinya bukan Jumlah/Syibhul Jumlah, meskipun berjumlah dua atau banyak (قَائِمَانِ/قَائِمُونَ).',
        'Setelah لَوْلَا, khabar yang bermakna keberadaan umum (مَوْجُودٌ) wajib dibuang.',
      ],
      preQuizChecklist: ['Siap membedakan Mubtada’ biasa vs Sadda Masaddal Khabar serta mengurai jenis Khabar.'],
    },
  },

  'mutammimah-awamil-nawasikh': {
    chapterId: 'mutammimah-awamil-nawasikh',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 38–39 (Bab al-‘Awamil ad-Dakhilah ‘ala al-Mubtada’ wa al-Khabar)',
    subTopics: [
      { id: 'n22-nawasikh-3kubu', title: 'Tiga Kubu Utama Pengubah Mubtada’-Khabar (Nawasikh)', sectionKey: 'B' },
      { id: 'n22-nawasikh-arah', title: 'Perbandingan Arah Perubahan I’rab: Rafa’-Nashab vs Nashab-Rafa’ vs Nashab-Nashab', sectionKey: 'C' },
      { id: 'n22-nawasikh-identifikasi', title: 'Identifikasi Kubu Nawasikh pada Kalimat Dasar', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 38–39 merupakan bab pengantar strategis yang memetakan seluruh Amil Nawasikh (perangkat pengubah hukum Mubtada’ dan Khabar) ke dalam tiga kubu utama sebelum membahasnya satu per satu.',
      importance:
        'Mengelompokkan Nawasikh sejak awal dalam peta 3 kubu membuat pelajar tidak pernah bingung saat membedakan kapan dua kata setelah amil dibaca Rafa’-Nashab (كَانَ), Nashab-Rafa’ (إِنَّ), atau Nashab-Nashab (ظَنَّ).',
      disciplineRelation:
        'Berfungsi sebagai peta induk langsung bagi 6 bab berikutnya: Kaana (Hal. 39–41), Huruf Laisa (Hal. 41–42), Af’al Muqarabah (Hal. 42–44), Inna (Hal. 44–47), Laa Jins (Hal. 47–50), dan Zhanna (Hal. 50–53).',
      prerequisites: ['Menguasai hukum asal Mubtada’ Marfu’ dan Khabar Marfu’.'],
    },
    konsepDasar: {
      summary: 'Amil yang masuk mengubah hukum Mubtada’ & Khabar (Nawasikh al-Ibtida’) terbagi tepat menjadi 3 bagian: (1) Merafa’kan Mubtada’ & Menashabkan Khabar, (2) Menashabkan Mubtada’ & Merafa’kan Khabar, dan (3) Menashabkan kedua-duanya sekaligus.',
      terms: [
        {
          termArabic: 'نَوَاسِخُ الِابْتِدَاءِ',
          termIndo: 'Nawasikh (Penghapus Hukum Mubtada’-Khabar)',
          definition: 'Kata kerja atau huruf yang memasuki Jumlah Ismiyyah sehingga menghapus status awal keduanya dan menisbatkan keduanya kepada dirinya sebagai Isim & Khabar atau dua Maf’ul.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n22-rule-1',
        title: 'Pemetaan Tiga Golongan Besar Amil Nawasikh dalam Mutammimah',
        statement: 'الْعَوَامِلُ الدَّاخِلَةُ عَلَى الْمُبْتَدَأِ وَالْخَبَرِ ثَلَاثَةُ أَقْسَامٍ: مَا يَرْفَعُ الْمُبْتَدَأَ وَيَنْصِبُ الْخَبَرَ، وَمَا يَنْصِبُ الْمُبْتَدَأَ وَيَرْفَعُ الْخَبَرَ، وَمَا يَنْصِبُهُمَا جَمِيعًا.',
        simpleExplanation: 'Bila sebelum ada amil Anda punya زَيْدٌ قَائِمٌ (Rafa’-Rafa’), maka: (1) Kubu Kaana, Huruf Laisa (مَا/لَا/لَاتَ/إِنْ), dan Af’alul Muqarabah mengubahnya menjadi Rafa’ (Isimnya) + Nashab/Mahal Nashab (Khabarnya); (2) Kubu Inna dan Laa Linafyil Jins mengubahnya menjadi Nashab/Mahal Nashab (Isimnya) + Rafa’ (Khabarnya); (3) Kubu Zhanna mengubah keduanya menjadi Maf’ul Awwal Manshub + Maf’ul Tsani Manshub (ظَنَنْتُ زَيْدًا قَائِمًا).',
        formingElements: [
          'Kubu 1 (Rafa’ -> Nashab): Kaana (13 fi’il), Huruf Laisa (4 huruf), Af’alul Muqarabah (khabarnya mudhari’)',
          'Kubu 2 (Nashab -> Rafa’): Inna (6 huruf), Laa Linafyil Jins',
          'Kubu 3 (Nashab -> Nashab): Zhanna wa akhawatuha',
        ],
        processOrReason: 'Karena Kubu 1 bertipe fi’il lazim/naqish sehingga hanya menashabkan predikatnya; Kubu 2 huruf beramal menyerupai fi’il terbalik; Kubu 3 fi’il muta’addi ganda (butuh dua objek sekaligus).',
        applicationConditions: 'Setiap kubu memiliki rincian syarat khusus yang akan diuraikan terpisah di enam bab berikutnya.',
        relationToOtherTopics: 'Mengulang dan memperjelas alasan pembagian 10 Marfu’at pada Hal. 30–31.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'زَيْدٌ قَائِمٌ -> كَانَ زَيْدٌ قَائِمًا / إِنَّ زَيْدًا قَائِمٌ / ظَنَنْتُ زَيْدًا قَائِمًا',
        translation: 'Zaid berdiri -> Zaid dahulu berdiri / Sesungguhnya Zaid berdiri / Aku menyangka Zaid berdiri.',
        focusPart: 'Perubahan harakat زَيْدٌ dan قَائِمٌ di tiga kubu',
        analysis: 'Dari Rafa’-Rafa’ berubah ke Rafa’-Nashab (كَانَ), Nashab-Rafa’ (إِنَّ), dan Nashab-Nashab (ظَنَنْتُ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat membaca kalimat ber-Nawasikh:',
      steps: [
        'Tentukan jenis Nasikh di awal kalimat (Kubu 1, 2, atau 3).',
        'Terapkan pola harakat: 1 = R-N, 2 = N-R, 3 = N-N.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta 3 Kubu Nawasikh (Hal. 38–39):',
      tables: [
        {
          title: 'Tiga Kubu Nawasikh al-Ibtida’ (Hal. 38–39)',
          headers: ['Kubu', 'Anggota', 'Perubahan I’rab', 'Contoh'],
          rows: [
            ['1 (Rafa’-Nashab)', 'Kaana, Huruf Laisa, Af’al Muqarabah', 'Isim Marfu’, Khabar Manshub', 'كَانَ زَيْدٌ قَائِمًا / مَا هَذَا بَشَرًا'],
            ['2 (Nashab-Rafa’)', 'Inna wa akhawatuha, Laa Linafyil Jins', 'Isim Manshub/Mabni, Khabar Marfu’', 'إِنَّ زَيْدًا قَائِمٌ / لَا رَجُلَ قَائِمٌ'],
            ['3 (Nashab-Nashab)', 'Zhanna wa akhawatuha', 'Maf’ul Awwal & Tsani Manshub', 'ظَنَنْتُ زَيْدًا قَائِمًا'],
          ],
          takeaway: 'Menguasai peta 3 kubu ini menjadi kompas utama membaca seluruh Bab Nawasikh Hal. 39–53.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'إِنَّ زَيْدٌ قَائِمًا atau ظَنَنْتُ زَيْدًا قَائِمٌ',
        whyItHappens: 'Tertukar arah amal antara Kubu 1, 2, dan 3.',
        correctForm: 'إِنَّ زَيْدًا قَائِمٌ dan ظَنَنْتُ زَيْدًا قَائِمًا',
        howToAvoid: 'Uji dengan tiga rumus: Kaana (R-N), Inna (N-R), Zhanna (N-N).',
      },
    ],
    ringkasan: {
      coreRule: 'Nawasikh terbagi menjadi 3 kubu: perafa’ isim & penashab khabar (Kaana dkk), penashab isim & perafa’ khabar (Inna & Laa Jins), dan penashab keduanya (Zhanna dkk).',
      keyTerms: ['Nawasikh', 'Kubu Kaana', 'Kubu Inna', 'Kubu Zhanna'],
      mustRemember: [
        'Tiga pola Nawasikh dari dasar زَيْدٌ قَائِمٌ: كَانَ زَيْدٌ قَائِمًا, إِنَّ زَيْدًا قَائِمٌ, ظَنَنْتُ زَيْدًا قَائِمًا.',
      ],
      preQuizChecklist: ['Siap mengelompokkan setiap amil Nawasikh ke dalam 3 kubu amalnya.'],
    },
  },

  'mutammimah-kana': {
    chapterId: 'mutammimah-kana',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 39–41 (Bab Kaana wa Akhawatuha: 13 Fi’il & Keistimewaannya)',
    subTopics: [
      { id: 'n23-kana-13', title: 'Tiga Belas Fi’il Saudara Kaana & Pembagian Syarat Amalnya (8 + 4 + 1)', sectionKey: 'B' },
      { id: 'n23-kana-tashrif', title: 'Mutasharrif vs Jamid (لَيْسَ، دَامَ) serta Kaana Tammah vs Naqishah', sectionKey: 'C' },
      { id: 'n23-kana-khas', title: 'Keistimewaan Kaana: Za’idah, Tengah Khabar, & Hadzf Nun (لَمْ أَكُ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 39–41 menguraikan 13 Fi’il Naqish (Kaana wa akhawatuha) beserta pembagian syaratnya, penggunaan bentuk Mudhari’/Amr/Masdarnya, fungsi Tammah yang cukup dengan Fa’il (فَسُبْحَانَ اللَّهِ حِينَ تُمْسُونَ), serta hukum pembuangan Nun Mudhari’ pada لَمْ يَكُ.',
      importance:
        'Ayat-ayat seperti وَكَانَ اللَّهُ غَفُورًا رَحِيمًا, مَا دُمْتُ حَيًّا, لَنْ نَبْرَحَ عَلَيْهِ عَاكِفِينَ, dan وَلَمْ أَكُ بَغِيًّا seluruhnya bertumpu pada penguasaan bab Kaana ini.',
      disciplineRelation:
        'Membuka seri 6 bab Nawasikh sebelum Huruf Laisa (Hal. 41–42) dan Af’alul Muqarabah (Hal. 42–44).',
      prerequisites: ['Memahami peta Kubu 1 Nawasikh (Rafa’ Isim – Nashab Khabar).'],
    },
    konsepDasar: {
      summary: 'Kaana dan 12 saudaranya merafa’kan Isim dan menashabkan Khabar; terdiri atas 8 fi’il tanpa syarat, 4 fi’il bersyarat Nafi/Nahyi/Doa, dan 1 fi’il bersyarat مَا Mashdariyyah Zharfiyyah (دَامَ).',
      terms: [
        {
          termArabic: 'الْأَفْعَالُ النَّاقِصَةُ (١٣ فِعْلًا)',
          termIndo: 'Tiga Belas Fi’il Saudara Kaana',
          definition: '8 tanpa syarat (كَانَ، أَمْسَى، أَصْبَحَ، أَضْحَى، ظَلَّ، بَاتَ، صَارَ، لَيْسَ), 4 bersyarat didahului Nafi/Syibh Nafi (زَالَ، بَرِحَ، فَتِئَ، انْفَكَّ), dan 1 bersyarat مَا Mashdariyyah (مَا دَامَ).',
        },
        {
          termArabic: 'كَانَ التَّامَّةُ وَالنَّاقِصَةُ',
          termIndo: 'Kaana Tammah vs Naqishah',
          definition: 'Naqishah butuh Isim marfu’ dan Khabar manshub; sedangkan Tammah bermakna "terjadi/berada/masuk waktu" sehingga cukup mengambil Fa’il saja tanpa Khabar (وَإِنْ كَانَ ذُو عُسْرَةٍ = jika ada orang berkesulitan).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n23-rule-1',
        title: 'Pembagian Tashrif dan Keistimewaan Khusus Lafaz Kaana',
        statement: 'وَهَذِهِ الْأَفْعَالُ إِمَّا أَنْ تَتَصَرَّفَ تَصَرُّفًا تَامًّا... أَوْ نَاقِصًا (زَالَ وَأَخَوَاتُهَا)... أَوْ لَا تَتَصَرَّفُ (لَيْسَ وَدَامَ)؛ وَتَخْتَصُّ كَانَ بِحَذْفِ النُّونِ فِي الْمُضَارِعِ الْمَجْزُومِ بِشُرُوطٍ.',
        simpleExplanation: 'Seluruh bentuk tasrif fi’il (Mudhari’, Amr, Isim Fa’il, Masdar) beramal sama seperti Madhi-nya (تَكُونُوا قَوَّامِينَ، كُونُوا حِجَارَةً). Hanya saja: (1) 7 fi’il pertama bertasrif penuh; (2) 4 fi’il kelompok زَالَ bertasrif kurang (hanya Madhi, Mudhari’, Isim Fa’il — tidak punya Amr & Masdar); (3) لَيْسَ dan دَامَ Naqishah berstatus Jamid. Selain itu, khabar kelompok ini boleh mendahului Isimnya (كَانَ حَقًّا عَلَيْنَا نَصْرُ الْمُؤْمِنِينَ) atau mendahului amilnya (kecuali pasca مَا dan لَيْسَ). Khusus kata كَانَ boleh: ditambah sebagai Za’idah penegas di tengah kalimat (مَا كَانَ أَحْسَنَ زَيْدًا), dan dibuang Nun-nya saat Mudhari’ Majzum dengan Sukun (لَمْ يَكُ / وَلَمْ أَكُ بَغِيًّا) bila sesudahnya bukan sukun dan bukan dhamir muttashil.',
        formingElements: [
          'Boleh Tammah semua kecuali 3: فَتِئَ، زَالَ (yang mudhari’nya يَزَالُ bukan يَزُولُ), dan لَيْسَ — ketiga ini selalu Naqishah!',
          'Syarat Hadzf Nun pada يَكُنْ -> يَكُ: Mudhari’ Majzum Sukun + tidak bertemu huruf sukun sesudahnya + tidak bersambung Dhamir Muttashil',
        ],
        processOrReason: 'Karena banyaknya pemakaian kata يَكُنْ dalam ucapan Arab, meringankannya menjadi يَكُ saat syarat terpenuhi menjadi ciri kefasihan baku Al-Qur’an.',
        applicationConditions: 'Ingat bahwa نَفِي pada لَنْ نَبْرَحَ maupun لَا يَزَالُونَ terhitung syarat sah bagi kelompok زَالَ.',
        exceptions: 'Bila huruf sesudah لَمْ يَكُنْ berharakat sukun (لَمْ يَكُنِ الَّذِينَ كَفَرُوا) atau bertemu dhamir nashab muttashil (إِنْ يَكُنْهُ), maka Nun TIDAK boleh dibuang.',
        relationToOtherTopics: 'Bandingkan dengan Bab Zhanna yang dapat mendahulukan khabar maupun maf’ul.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَإِنْ كَانَ ذُو عُسْرَةٍ / وَلَمْ أَكُ بَغِيًّا / مَا دُمْتُ حَيًّا',
        translation: 'Dan jika ada orang yang berkesulitan / Dan aku bukanlah seorang pezina / Selama aku hidup.',
        focusPart: 'كَانَ ذُو عُسْرَةٍ, لَمْ أَكُ, dan مَا دُمْتُ حَيًّا',
        analysis: 'كَانَ pertama berstatus Tammah (ذُو Fa’ilnya marfu’ Wawu); أَكُ dibuang Nun-nya karena majzum sukun & bebas dhamir/sukun; حَيًّا Khabar دَامَ manshub.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedah kalimat berunsur Kaana wa akhawatuha:',
      steps: [
        'Cek apakah fi’il berfungsi Tammah (bermakna "terjadi/berada/masuk waktu" tanpa butuh predikat sifat) atau Naqishah.',
        'Bila Naqishah, cari Isim Marfu’ (bisa tersembunyi/mustatir atau berada di belakang khabar) dan Khabar Manshub (atau Jumlah/Syibhul Jumlah mahal Nashab).',
        'Khusus زَالَ/بَرِحَ/فَتِئَ/انْفَكَّ pastikan didahului nafi/nahyi/doa; khusus دَامَ pastikan didahului مَا Mashdariyyah.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Klasifikasi 13 Fi’il Saudara Kaana (Hal. 39–41):',
      tables: [
        {
          title: 'Tiga Kelompok Saudara Kaana (Hal. 39–41)',
          headers: ['Kelompok', 'Daftar Fi’il', 'Tashrif & Status Tammah'],
          rows: [
            ['1 (8 Fi’il tanpa syarat)', 'كَانَ، أَمْسَى، أَصْبَحَ، أَضْحَى، ظَلَّ، بَاتَ، صَارَ، لَيْسَ', '7 pertama Mutasharrif & boleh Tammah; لَيْسَ Jamid & selalu Naqishah'],
            ['2 (4 Fi’il + Nafi/Nahyi)', 'زَالَ، بَرِحَ، فَتِئَ، انْفَكَّ', 'Tashrif Naqish (tanpa Amr/Masdar); زَالَ/فَتِئَ selalu Naqishah'],
            ['3 (1 Fi’il + مَا)', 'مَا دَامَ', 'Jamid saat bermakna "selama"; tidak butuh khabar di luar makna naqish'],
          ],
          takeaway: 'Tiga fi’il tidak pernah menjadi Tammah: لَيْسَ, فَتِئَ, dan زَالَ (yang mudhari’nya يَزَالُ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memaksa mencari khabar pada وَإِنْ كَانَ ذُو عُسْرَةٍ, atau membuang Nun pada لَمْ يَكُنِ الَّذِينَ',
        whyItHappens: 'Menganggap كَانَ selalu Naqishah dan melupakan larangan buang Nun saat bertemu sukun sesudahnya.',
        correctForm: 'كَانَ ذُو عُسْرَةٍ = Kaana Tammah (ذُو Fa’il); لَمْ يَكُنِ الَّذِينَ tetap mengekalkan Nun',
        howToAvoid: 'Uji makna: bila cukup diterjemahkan "ada/terjadi/berada di waktu pagi", berarti Tammah!',
      },
    ],
    ringkasan: {
      coreRule: 'Tiga belas fi’il Kaana wa akhawatuha merafa’kan Isim dan menashabkan Khabar (8 tanpa syarat, 4 bersyarat nafi, 1 bersyarat مَا); sebagian bisa menjadi Tammah (cukup Fa’il), dan Mudhari’ يَكُنْ majzum boleh membuang Nun (لَمْ يَكُ).',
      keyTerms: ['13 Fi’il Kaana', 'Kaana Tammah vs Naqishah', 'Jamid (لَيْسَ/دَامَ)', 'Hadzf Nun يَكُ'],
      mustRemember: [
        'Tiga yang tak pernah Tammah: لَيْسَ, فَتِئَ, dan زَالَ (يَزَالُ).',
        'Nun pada يَكُنْ dibuang hanya saat majzum sukun tanpa sukun sesudah maupun dhamir muttashil.',
      ],
      preQuizChecklist: ['Siap membedakan Kaana Tammah vs Naqishah serta mengidentifikasi Isim & Khabar dari 13 fi’il tersebut.'],
    },
  },

  'mutammimah-huruf-laisa': {
    chapterId: 'mutammimah-huruf-laisa',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 41–42 (Fashl: Al-Huruf al-Musyabbahah bi Laisa — مَا، لَا، لَاتَ، إِنْ)',
    subTopics: [
      { id: 'n24-laisa-4', title: 'Empat Huruf Penyerupa Laisa (مَا، لَا، لَاتَ، إِنْ) dan Syarat Umumnya', sectionKey: 'B' },
      { id: 'n24-laisa-hijaz', title: 'Dialek Hijaz vs Bani Tamim pada مَا serta Analisis مَا هَذَا بَشَرًا vs وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ', sectionKey: 'C' },
      { id: 'n24-laisa-lata', title: 'Syarat Khusus لَا (Nakirah) dan لَاتَ (Isim Zaman + Buang Salah Satu Unsur)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 41–42 membahas empat huruf nafi yang beramal seperti لَيْسَ (merafa’kan Isim & menashabkan Khabar): مَا (Hijaziyyah), لَا, لَاتَ, dan إِنْ (Nafiyah).',
      importance:
        'Mengapa Al-Qur’an membaca مَا هَذَا بَشَرًا (Manshub) pada Surat Yusuf, namun membaca وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ (Marfu’) pada Ali ‘Imran dan وَلَاتَ حِينَ مَنَاصٍ pada Shad? Seluruh jawabannya dijabarkan secara presisi di halaman 41–42 ini!',
      disciplineRelation:
        'Melengkapi Kubu 1 Nawasikh tepat setelah Bab Kaana (Hal. 39–41) dan sebelum Af’alul Muqarabah (Hal. 42–44).',
      prerequisites: ['Menguasai amal لَيْسَ (merafa’kan Isim dan menashabkan Khabar) serta konsep Khabar & Istitsna’.'],
    },
    konsepDasar: {
      summary: 'Keempat huruf (مَا، لَا، لَاتَ، إِنْ) hanya boleh beramal seperti لَيْسَ apabila seluruh syarat ketat masing-masing terpenuhi; bila satu syarat saja gugur (seperti kemasukan إِلَّا atau khabar mendahului isim), maka amalnya batal dan kata kembali menjadi Mubtada’-Khabar biasa.',
      terms: [
        {
          termArabic: 'مَا الْحِجَازِيَّةُ وَبَنُو تَمِيمٍ',
          termIndo: 'مَا Hijaziyyah vs Bani Tamim',
          definition: 'Penduduk Hijaz mengamalkan مَا seperti لَيْسَ bila memenuhi 3 syarat (مَا هَذَا بَشَرًا); sedangkan Bani Tamim selalu mengabaikannya (Muhmalah) sehingga membaca مَا هَذَا بَشَرٌ walaupun memenuhi semua syarat.',
        },
        {
          termArabic: 'شَرْطُ لَاتَ',
          termIndo: 'Syarat Khusus Huruf لَاتَ',
          definition: 'Khusus masuk pada kata penunjuk WAKTU (الْحِينُ، السَّاعَةُ، الْأَوَانُ) DAN wajib membuang salah satu dari Isim atau Khabarnya (umumnya membuang Isimnya, sehingga menyisakan Khabar Manshub seperti وَلَاتَ حِينَ مَنَاصٍ = وَلَيْسَ الْحِينُ حِينَ مَنَاصٍ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n24-rule-1',
        title: 'Syarat Khusus Empat Huruf Musyabbahah bi Laisa & Pembatal Amalnya',
        statement: 'فَأَمَّا مَا فَتَعْمَلُ بِثَلَاثَةِ شُرُوطٍ: أَلَّا يُزَادَ بَعْدَهَا إِنْ، وَأَلَّا يَنْتَقِضَ النَّفْيُ بِإِلَّا، وَأَلَّا يَتَقَدَّمَ خَبَرُهَا عَلَى اسْمِهَا.',
        simpleExplanation: 'Keempat huruf ini lebih lemah daripada fi’il لَيْسَ karena hanya berstatus huruf, sehingga mudah batal amalnya. (1) Huruf مَا butuh 3 syarat Hijaz: tidak disisipi إِنْ za’idah (مَا إِنْ زَيْدٌ قَائِمٌ -> batal!), tidak dibatalkan nafi-nya oleh إِلَّا (وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ -> batal!), dan khabarnya tidak mendahului isimnya (مَا قَائِمٌ زَيْدٌ -> batal!). (2) Huruf لَا butuh 3 syarat di atas PLUS Isim dan Khabarnya wajib sama-sama NAKIRAH (لَا رَجُلٌ أَفْضَلَ مِنْكَ; bila ma’rifah batal dan wajib diulang لَا زَيْدٌ فِي الدَّارِ وَلَا عَمْرٌو). (3) Huruf لَاتَ khusus lafaz waktu dan wajib dibuang salah satu unsurnya. (4) Huruf إِنْ Nafiyah beramal menurut ahli Aliyah dengan 3 syarat (إِنْ أَحَدٌ خَيْرًا مِنْ أَحَدٍ إِلَّا بِالْعَافِيَةِ).',
        formingElements: [
          'مَا (3 syarat): tanpa إِنْ za’idah, tanpa إِلَّا, urutan Isim dulu lalu Khabar',
          'لَا (4 syarat): 3 syarat مَا + Isim & Khabar sama-sama NAKIRAH',
          'لَاتَ (2 syarat): kata bermakna waktu + wajib buang salah satu (umumnya Isimnya)',
          'إِنْ (3 syarat): sama seperti syarat مَا menurut dialek ahli Aliyah',
        ],
        processOrReason: 'Karena huruf yang beramal berdasarkan kemiripan semata jauh lebih lemah daripada amil asli, ia kehilangan dayanya begitu struktur kalimat menyimpang dari urutan baku.',
        applicationConditions: 'Bila Khabar مَا berupa Jar-Majrur atau Zharf lalu didahulukan di depan Isim, maka amal مَا juga tetap batal.',
        exceptions: 'Pada syair Arab kuno atau sebagian qira’ah, Khabar لَاتَ terkadang disebut marfu’ bila Isimnya yang dipertahankan; namun yang paling fasih dan sesuai mushaf Al-Qur’an (وَلَاتَ حِينَ مَنَاصٍ) ialah membuang Isim dan menashabkan Khabarnya.',
        relationToOtherTopics: 'Bedakan antara لَا yang beramal seperti لَيْسَ (Isimnya marfu’ tanpa tanwin atau bertanwin, Khabarnya manshub: لَا رَجُلٌ قَائِمًا) dengan لَا Linafyil Jins yang beramal seperti إِنَّ (Isimnya mabni fathah, Khabarnya marfu’: لَا رَجُلَ قَائِمٌ) di Hal. 47!',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَا هَذَا بَشَرًا vs وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ',
        translation: 'Bukanlah orang ini manusia biasa vs Dan Muhammad tidak lain hanyalah seorang rasul.',
        focusPart: 'بَشَرًا (Manshub) vs رَسُولٌ (Marfu’)',
        analysis: 'Pada Surat Yusuf seluruh 3 syarat مَا Hijaziyyah terpenuhi sehingga بَشَرًا Manshub; pada Ali ‘Imran nafi dibatalkan oleh إِلَّا sehingga amal مَا batal dan رَسُولٌ kembali Marfu’ sebagai Khabar Mubtada’.',
      },
      {
        arabic: 'وَلَاتَ حِينَ مَنَاصٍ / تَعَزَّ فَلَا شَيْءٌ عَلَى الْأَرْضِ بَاقِيًا',
        translation: 'Padahal (waktu itu) bukanlah saat untuk melepaskan diri / Bersabarlah karena tiada sesuatu pun di bumi yang kekal.',
        focusPart: 'حِينَ dan شَيْءٌ ... بَاقِيًا',
        analysis: 'حِينَ Khabar لَاتَ Manshub (Isimnya الْحِينُ dibuang wajib); pada syair kedua شَيْءٌ Isim لَا (nakirah marfu’) dan بَاقِيًا Khabarnya (nakirah manshub).',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur memeriksa huruf penyerupa Laisa:',
      steps: [
        'Identifikasi huruf nafi: مَا, لَا, لَاتَ, atau إِنْ.',
        'Periksa syarat pembatalnya (apakah ada إِلَّا, apakah Khabar didahulukan, apakah ada إِنْ za’idah).',
        'Khusus لَا: pastikan Isim dan Khabar sama-sama Nakirah dan bedakan dengan لَا Linafyil Jins; khusus لَاتَ: pastikan bermakna waktu.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 4 Huruf Musyabbahah bi Laisa (Hal. 41–42):',
      tables: [
        {
          title: 'Syarat Empat Huruf Musyabbahah bi Laisa (Hal. 41–42)',
          headers: ['Huruf', 'Syarat Wajib', 'Contoh Sah Beramal', 'Contoh Batal Amal'],
          rows: [
            ['مَا', 'Tak ada إِنْ za’idah, tak ada إِلَّا, Khabar tak di depan', 'مَا هَذَا بَشَرًا', 'وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ'],
            ['لَا', '3 syarat مَا + Isim & Khabar harus Nakirah', 'فَلَا شَيْءٌ... بَاقِيًا', 'لَا زَيْدٌ قَائِمًا (batal krn ma’rifah)'],
            ['لَاتَ', 'Khusus kata waktu + buang Isim/Khabar', 'وَلَاتَ حِينَ مَنَاصٍ', 'Jika masuk ke selain kata waktu'],
            ['إِنْ', '3 syarat مَا (dialek ahli Aliyah)', 'إِنْ أَحَدٌ خَيْرًا مِنْ أَحَدٍ', 'إِنْ زَيْدٌ إِلَّا قَائِمٌ'],
          ],
          takeaway: 'Satu saja syarat gugur membuat huruf-huruf ini langsung menjadi Muhmalah (tidak menashabkan khabar).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menashabkan رَسُولٌ pada وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ, atau tertukar antara لَا bi-ma’na Laisa (لَا رَجُلٌ قَائِمًا) dan لَا Jins (لَا رَجُلَ قَائِمٌ)',
        whyItHappens: 'Melupakan pembatalan amal oleh إِلَّا dan mencampur dua jenis لَا yang berlawanan arah amalnya.',
        correctForm: 'وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ (marfu’); لَا penyerupa Laisa menashabkan khabar nakirah, sedangkan لَا Jins merafa’kan khabar',
        howToAvoid: 'Cek langsung keberadaan إِلَّا dan perhatikan apakah harakat kata sesudah لَا itu Rafa’ (Laisa) atau Fathah (Inna/Jins).',
      },
    ],
    ringkasan: {
      coreRule: 'Empat huruf (مَا، لَا، لَاتَ، إِنْ) beramal seperti لَيْسَ hanya jika syarat ketat masing-masing terpenuhi: bebas إِنْ za’idah, bebas إِلَّا, dan Khabar di belakang (plus Nakirah untuk لَا, serta lafaz waktu terbuang satu unsur untuk لَاتَ).',
      keyTerms: ['مَا Hijaziyyah', 'Bani Tamim', 'لَا Penyerupa Laisa', 'لَاتَ Zaman', 'إِنْ Nafiyah'],
      mustRemember: [
        'Ayat مَا هَذَا بَشَرًا memenuhi 3 syarat Hijaziyyah; ayat وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ batal karena adanya إِلَّا.',
        'Pada وَلَاتَ حِينَ مَنَاصٍ, Isimnya dibuang (الْحِينُ) sedangkan حِينَ berstatus Khabar لَاتَ Manshub.',
      ],
      preQuizChecklist: ['Siap membedakan kapan مَا/لَا/لَاتَ/إِنْ beramal menashabkan Khabar dan kapan batal amalnya.'],
    },
  },

  'mutammimah-afal-muqarabah': {
    chapterId: 'mutammimah-afal-muqarabah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 42–44 (Bab Af’al al-Muqarabah: Muqarabah, Raja’, & Syuru’)',
    subTopics: [
      { id: 'n25-muqarabah-3jenis', title: 'Tiga Kelompok Makna: Muqarabah (كَادَ), Raja’ (عَسَى), & Syuru’ (طَفِقَ)', sectionKey: 'B' },
      { id: 'n25-muqarabah-syarat', title: 'Syarat Mutlak Khabar Berupa Fi’il Mudhari’ & Hampir Jamidnya Kelompok Ini', sectionKey: 'C' },
      { id: 'n25-muqarabah-an', title: 'Empat Hukum Kemunculan أَنْ pada Khabar (Wajib, Sering, Jarang, Terlarang)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 42–44 merinci kelompok ketiga dari Kubu 1 Nawasikh: Af’alul Muqarabah wa ar-Raja’ wa asy-Syuru’ (kata kerja hampir, harapan, dan mulai melakukan), lengkap dengan syarat khusus bentuk Khabar dan empat tingkat hukum menyertakan huruf أَنْ.',
      importance:
        'Dalam membaca Al-Qur’an dan nash klasik, Anda sering menemukan وَطَفِقَا يَخْصِفَانِ (tanpa أَنْ), فَذَبَحُوهَا وَمَا كَادُوا يَفْعَلُونَ (tanpa أَنْ), عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ (dengan أَنْ), atau أَخَذَ زَيْدٌ يَقْرَأُ ("mulai membaca" — bukan "mengambil"!). Bab ini membedah seluruh kaidahnya secara tuntas.',
      disciplineRelation:
        'Menyempurnakan Kubu 1 Nawasikh sebelum berpindah ke Kubu 2 (Inna di Hal. 44–47).',
      prerequisites: ['Menguasai Bab Kaana serta Fi’il Mudhari’ Manshub dengan أَنْ.'],
    },
    konsepDasar: {
      summary: 'Af’alul Muqarabah beramal persis seperti Kaana (merafa’kan Isim, menashabkan Khabar secara mahal), dengan syarat mutlak bahwa Khabarnya WAJIB berupa Jumlah Fi’liyyah Fi’il Mudhari’ (bukan Isim mufrad biasa).',
      terms: [
        {
          termArabic: 'أَفْعَالُ الْمُقَارَبَةِ وَالرَّجَاءِ وَالشُّرُوعِ',
          termIndo: 'Tiga Sub-Jenis Af’alul Muqarabah',
          definition: '1. Muqarabah ("hampir": كَادَ، كَرَبَ، أَوْشَكَ); 2. Raja’ ("semoga/berharap": عَسَى، حَرَى، اخْلَوْلَقَ); 3. Syuru’ ("mulai": طَفِقَ، عَلِقَ، أَنْشَأَ، أَخَذَ، جَعَلَ، شَرَعَ).',
        },
        {
          termArabic: 'اقْتِرَانُ الْخَبَرِ بِأَنْ',
          termIndo: 'Hukum Menyertakan أَنْ pada Khabar Mudhari’',
          definition: 'Empat derajat ketentuan kitab: Wajib (حَرَى، اخْلَوْلَقَ), Sering/Ghalib (عَسَى، أَوْشَكَ), Jarang (كَادَ، كَرَبَ), dan Terlarang Mutlak (semua Fi’il Syuru’).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n25-rule-1',
        title: 'Mengapa Fi’il Syuru’ Dilarang Memakai أَنْ dan Perbedaan عَسَى Naqishah vs Tammah',
        statement: 'وَخَبَرُهَا لَا يَكُونُ إِلَّا فِعْلًا مُضَارِعًا... وَيَجِبُ اقْتِرَانُهُ بِأَنْ مَعَ حَرَى وَاخْلَوْلَقَ، وَيَغْلِبُ مَعَ عَسَى وَأَوْشَكَ، وَيَقِلُّ مَعَ كَادَ وَكَرَبَ، وَيَمْتَنِعُ مَعَ أَفْعَالِ الشُّرُوعِ.',
        simpleExplanation: 'Alasan kaidah empat tingkat pemakaian أَنْ sangat indah secara makna: huruf أَنْ membawa makna masa depan (istiqbal), padahal Af’al asy-Syuru’ (mulai melakukan, seperti طَفِقَ / شَرَعَ) menyatakan pekerjaan SUDAH MULAI terjadi SEKARANG (hal)—kontradiksi waktu inilah yang membuat أَنْ haram masuk pada khabar Fi’il Syuru’ (وَطَفِقَا يَخْصِفَانِ bukan أَنْ يَخْصِفَا!). Sebaliknya, Raja’ (حَرَى/اخْلَوْلَقَ/عَسَى) berorientasi masa depan sehingga cocok bahkan wajib/sering memakai أَنْ. Catatan penting kitab: عَسَى، اخْلَوْلَقَ، dan أَوْشَكَ juga boleh dipakai secara TAMMAH bila langsung diikuti أَنْ + Fi’il Mudhari’ (tanpa isim sebelumnya, seperti وَعَسَى أَنْ تَكْرَهُوا شَيْئًا -> Mashdar Mu’awwal langsung menjadi Fa’il!).',
        formingElements: [
          '1. Wajib pakai أَنْ: حَرَى، اخْلَوْلَقَ (حَرَى زَيْدٌ أَنْ يَقُومَ)',
          '2. Sering pakai أَنْ: عَسَى، أَوْشَكَ (عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ)',
          '3. Jarang pakai أَنْ (sering tanpa أَنْ): كَادَ، كَرَبَ (وَمَا كَادُوا يَفْعَلُونَ)',
          '4. DILARANG pakai أَنْ: seluruh Af’al Syuru’ (طَفِقَ، جَعَلَ، أَخَذَ، أَنْشَأَ، عَلِقَ)',
        ],
        processOrReason: 'Karena benturan waktu antara makna sekarang/langsung pada Syuru’ dengan makna masa depan pada أَنْ Mashdariyyah.',
        applicationConditions: 'Kata-kata Syuru’ seperti أَخَذَ dan جَعَلَ baru terhitung Af’alul Muqarabah bila artinya "mulai" dan khabarnya Fi’il Mudhari’; bila artinya "mengambil/menjadikan" dengan objek benda, itu bukan bagian bab ini.',
        exceptions: 'Seluruh kelompok ini berstatus Jamid (hanya bentuk Madhi), KECUALI كَادَ dan أَوْشَكَ yang memiliki Mudhari’ (يَكَادُ، يُوشِكُ — seperti يَكَادُ سَنَا بَرْقِهِ).',
        relationToOtherTopics: 'Bila tidak ada isim terpisah sebelum أَنْ + Mudhari’ pada عَسَى (عَسَى أَنْ يَقُومَ), maka عَسَى bertindak sebagai Fi’il Tamm yang fa’ilnya berupa Mashdar Mu’awwal.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَمَا كَادُوا يَفْعَلُونَ / وَطَفِقَا يَخْصِفَانِ / عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ',
        translation: 'Dan hampir-hampir mereka tidak melakukannya / Dan mulailah keduanya menutupi (diri) / Semoga Tuhanmu merahmatimu.',
        focusPart: 'يَفْعَلُونَ (tanpa أَنْ), يَخْصِفَانِ (tanpa أَنْ wajib), dan أَنْ يَرْحَمَكُمْ (pakai أَنْ ghalib)',
        analysis: 'Ketiganya ber-Isim Dhamir/Zhahir (Wawu, Alif, رَبُّكُمْ) dan ber-Khabar Jumlah Fi’liyyah Mudhari’ bermahal Nashab dengan aturan أَنْ sesuai kelompoknya.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menganalisis Af’alul Muqarabah:',
      steps: [
        'Kenali apakah kata termasuk Muqarabah, Raja’, atau Syuru’ (pastikan bermakna hampir/harapan/mulai, bukan arti leksikal biasa).',
        'Temukan Isim Marfu’nya (atau cek apakah عَسَى/أَوْشَكَ langsung diikuti أَنْ + Fi’il sebagai Tammah).',
        'Verifikasi Khabar wajib berupa Jumlah Fi’liyyah Mudhari’ dan cek hukum pemakaian أَنْ (wajib, sering, jarang, atau terlarang).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 4 Hukum Kemunculan أَنْ pada Af’alul Muqarabah (Hal. 42–44):',
      tables: [
        {
          title: 'Hukum Pemakaian أَنْ pada Khabar Af’alul Muqarabah (Hal. 42–44)',
          headers: ['Kelompok Fi’il', 'Anggota', 'Hukum أَنْ', 'Contoh Kitab / Al-Qur’an'],
          rows: [
            ['Raja’ (Wajib)', 'حَرَى، اخْلَوْلَقَ', 'WAJIB ada أَنْ', 'حَرَى زَيْدٌ أَنْ يَقُومَ'],
            ['Raja’ & Muqarabah (Ghalib)', 'عَسَى، أَوْشَكَ', 'SERING ada أَنْ', 'عَسَى رَبُّكُمْ أَنْ يَرْحَمَكُمْ'],
            ['Muqarabah (Qalil)', 'كَادَ، كَرَبَ', 'JARANG ada أَنْ (lebih sering tanpa)', 'وَمَا كَادُوا يَفْعَلُونَ'],
            ['Syuru’ (Terlarang)', 'طَفِقَ، عَلِقَ، أَنْشَأَ، أَخَذَ، جَعَلَ', 'DILARANG ada أَنْ', 'وَطَفِقَا يَخْصِفَانِ'],
          ],
          takeaway: 'Hanya كَادَ dan أَوْشَكَ yang memiliki bentuk Fi’il Mudhari’ (يَكَادُ/يُوشِكُ); anggota lainnya Jamid.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'شَرَعَ الطَّالِبُ أَنْ يَقْرَأَ (memakai أَنْ setelah fi’il syuru’) atau memakai khabar Isim Mufrad (كَادَ زَيْدٌ قَائِمًا)',
        whyItHappens: 'Menganggap semua saudara كَادَ bebas memakai أَنْ dan bebas memakai khabar isim seperti كَانَ.',
        correctForm: 'شَرَعَ الطَّالِبُ يَقْرَأُ dan كَادَ زَيْدٌ يَقُومُ',
        howToAvoid: 'Ingat dua larangan mutlak: Khabar wajib Mudhari’ (bukan Isim); Fi’il Syuru’ terlarang memakai أَنْ.',
      },
    ],
    ringkasan: {
      coreRule: 'Af’alul Muqarabah (Muqarabah, Raja’, Syuru’) beramal seperti Kaana namun Khabarnya wajib berupa Fi’il Mudhari’, dengan 4 hukum pemakaian أَنْ: wajib (حَرَى/اخْلَوْلَقَ), sering (عَسَى/أَوْشَكَ), jarang (كَادَ/كَرَبَ), dan terlarang (Syuru’).',
      keyTerms: ['Muqarabah', 'Raja’', 'Syuru’', 'Khabar Mudhari’', 'Hukum أَنْ'],
      mustRemember: [
        'Fi’il Syuru’ (طَفِقَ، أَخَذَ، جَعَلَ، شَرَعَ) dilarang keras menyertakan أَنْ.',
        'Hanya كَادَ (يَكَادُ) dan أَوْشَكَ (يُوشِكُ) yang bertashrif ke Mudhari’.',
      ],
      preQuizChecklist: ['Siap membedakan 3 jenis makna serta 4 tingkat hukum kemunculan أَنْ pada Af’alul Muqarabah.'],
    },
  },

  'mutammimah-inna': {
    chapterId: 'mutammimah-inna',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 44–47 (Bab Inna wa Akhawatuha: 6 Huruf, Hamzah, Lam, & Takhfif)',
    subTopics: [
      { id: 'n26-inna-6', title: 'Enam Huruf Inna wa Akhawatuha & Makna Masing-masing', sectionKey: 'B' },
      { id: 'n26-inna-hamzah', title: 'Kasrah Hamzah إِنَّ vs Fathah أَنَّ (Ta’wil Mashdar) & Lam Muzahlaqah', sectionKey: 'C' },
      { id: 'n26-inna-kaffah', title: 'Pengaruh مَا Kaffah (إِنَّمَا kecuali لَيْتَمَا) & Hukum Takhfif (إِنْ، أَنْ، كَأَنْ، لَكِنْ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 44–47 membahas lengkap Kubu 2 Nawasikh (penashab Isim, perafa’ Khabar): 6 huruf Inna wa akhawatuha, kaidah membaca Hamzah kasrah إِنَّ vs fathah أَنَّ, hukum Lam Taukid (Lam Muzahlaqah), pembatalan amal oleh مَا Kaffah, serta perubahan amal ketika huruf diringankan tasydidnya (Takhfif).',
      importance:
        'Kesalahan paling klasik saat membaca kitab gundul ialah keliru mengharakati Hamzah menjadi إِنَّ atau أَنَّ setelah قَالَ، حَيْثُ، أَلَا، maupun sesudah kata kerja, serta keliru membaca kalimat sesudah إِنَّمَا atau إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظٌ. Semua terjawab tuntas dalam bab ini!',
      disciplineRelation:
        'Menghubungkan Bab Nawasikh dengan Bab Laa Linafyil Jins (Hal. 47–50) serta Bab Fa’il/Maf’ul ketika أَنَّ membentuk Mashdar Mu’awwal.',
      prerequisites: ['Menguasai peta Kubu 2 Nawasikh (Nashab Isim – Rafa’ Khabar).'],
    },
    konsepDasar: {
      summary: 'Enam huruf Inna wa akhawatuha (إِنَّ، أَنَّ، كَأَنَّ، لَكِنَّ، لَيْتَ، لَعَلَّ) menashabkan Mubtada’ dan merafa’kan Khabar; Hamzah dibaca kasrah (إِنَّ) bila tidak dapat ditakwil Mashdar dan dibaca fathah (أَنَّ) bila wajib ditakwil Mashdar.',
      terms: [
        {
          termArabic: 'إِنَّ (مَكْسُورَةُ الْهَمْزَةِ) وَأَنَّ (مَفْتُوحَةُ الْهَمْزَةِ)',
          termIndo: 'Kaidah Kasrah vs Fathah Hamzah Inna',
          definition: 'إِنَّ (kasrah) dipakai bila kalimatnya berdiri mandiri tanpa butuh ditakwil satu kata benda (di awal kalam, sesudah قَالَ/حَيْثُ/أَلَا, jawab qasam, shilah maushul); أَنَّ (fathah) dipakai bila seluruhnya wajib ditakwil menjadi Mashdar sebagai Fa’il, Na’ibul Fa’il, Maf’ul, Mubtada’, atau Majrur (بَلَغَنِي أَنَّكَ قَائِمٌ = قِيَامُكَ).',
        },
        {
          termArabic: 'اللَّامُ الْمُزَحْلَقَةُ وَمَا الْكَافَّةُ',
          termIndo: 'Lam Muzahlaqah & Maa Kaffah',
          definition: 'Lam berfathah (لَـ) penegas yang digeser ke Khabar إِنَّ (atau Isimnya bila diakhirkan) khusus hanya bersama إِنَّ kasrah (إِنَّ رَبِّي لَسَمِيعُ الدُّعَاءِ); sedangkan مَا Kaffah membatalkan amal semua huruf (إِنَّمَا اللَّهُ إِلَهٌ وَاحِدٌ) kecuali لَيْتَمَا yang masih boleh beramal atau batal.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n26-rule-1',
        title: 'Kapan Boleh Dua Wajah Hamzah serta Dampak Takhfif (إِنْ، أَنْ، كَأَنْ، لَكِنْ)',
        statement: 'وَتُفْتَحُ هَمْزَةُ إِنَّ إِذَا أَمْكَنَ سَدُّهَا وَسَدُّ مَعْمُولَيْهَا مَسَدَّ مَفْرَدٍ (مَصْدَرٍ)، وَتُكْسَرُ إِذَا لَمْ يُمْكِنْ، وَقَدْ يَجُوزُ الْأَمْرَانِ... وَتَتَّصِلُ مَا الْكَافَّةُ بِهَا فَتَكُفُّهَا عَنِ الْعَمَلِ إِلَّا لَيْتَ.',
        simpleExplanation: 'Aturan Hamzah sangat jernih: bila tempatnya bisa diisi oleh sebuah kata tunggal (Mashdar), baca fathah أَنَّ (أَوَلَمْ يَكْفِهِمْ أَنَّا أَنْزَلْنَا -> إِنْزَالُنَا); bila berupa kalimat lengkap sesudah kata kerja berkata (قَالَ إِنِّي عَبْدُ اللَّهِ), di awal kalimat (إِنَّا أَنْزَلْنَاهُ), sesudah صِلَةُ الْمَوْصُولِ (وَآتَيْنَاهُ مِنَ الْكُنُوزِ مَا إِنَّ مَفَاتِحَهُ...), sesudah قَسَمْ, atau sesudah حَيْثُ/إِذْ, wajib baca kasrah إِنَّ! Bila masuk setelah إِذَا الفُجَائِيَّةِ (خَرَجْتُ فَإِذَا إِنَّ/أَنَّ زَيْدًا) atau jawab sumpah tanpa Lam (حَلَفْتُ إِنَّ/أَنَّ زَيْدًا) boleh keduanya. Adapun bila tasydidnya diringankan (Takhfif): (1) إِنْ boleh tetap beramal (jarang) atau batal & wajib muncul Lam Fariqah di khabarnya (إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظٌ); (2) أَنْ tetap beramal dengan Isim berupa Dhamir Sya’n tersembunyi (وَآخِرُ دَعْوَاهُمْ أَنِ الْحَمْدُ لِلَّهِ); (3) كَأَنْ tetap beramal dengan Isim tersembunyi; (4) لَكِنْ batal total amalnya dan jadi huruf athaf/istidrak biasa (وَلَكِنَّهُمْ -> وَلَكِنْ كَانُوا هُمُ الظَّالِمِينَ).',
        formingElements: [
          '6 Huruf & Maknanya: إِنَّ/أَنَّ (Taukid), كَأَنَّ (Tasybih), لَكِنَّ (Istidrak), لَيْتَ (Tamanni/hal sulit), لَعَلَّ (Tarajji/Isyfaq)',
          'Larangan mendahulukan Khabar Inna kecuali Zharf/Jar-Majrur (إِنَّ لَدَيْنَا أَنْكَالًا / إِنَّ فِي ذَلِكَ لَعِبْرَةً)',
          'Aturan ‘Athaf pada Isim Inna sesudah Khabar: boleh Nashab ikut lafaz atau Rafa’ ikut mahal awal Mubtada’ (إِنَّ زَيْدًا قَائِمٌ وَعَمْرًا / وَعَمْرٌو)',
        ],
        processOrReason: 'Mengapa Lam Taukid digeser dari depan إِنَّ ke khabar (dinamai Muzahlaqah = tergeser)? Karena bangsa Arab membenci pertemuan dua alat taukid secara berurutan (لَإِنَّ زَيْدًا قَائِمٌ), lalu digeser menjadi إِنَّ زَيْدًا لَقَائِمٌ.',
        applicationConditions: 'Lam Muzahlaqah hanya sah bersama إِنَّ berkasrah Hamzah—tidak pernah masuk ke أَنَّ, لَكِنَّ, maupun saudaranya yang lain.',
        exceptions: 'Khusus pada لَيْتَمَا, bila ditempeli مَا boleh di-nashabkan (لَيْتَمَا زَيْدًا قَائِمٌ) maupun di-rafa’kan (لَيْتَمَا زَيْدٌ قَائِمٌ) karena لَيْتَ tetap khas masuk ke Isim saja.',
        relationToOtherTopics: 'Bila kata kerja berupa Fi’il sebelum khabar أَنْ mukhaffafah bukan Fi’il Jamid atau Doa, maka wajib disisipi pemisah قَدْ/سَـ/سَوْفَ/نفي (عَلِمَ أَنْ سَيَكُونُ مِنْكُمْ مَرْضَى).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'قَالَ إِنِّي عَبْدُ اللَّهِ vs وَمِنْ آيَاتِهِ أَنَّكَ تَرَى الْأَرْضَ خَاشِعَةً / إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ',
        translation: 'Ia berkata sesungguhnya aku hamba Allah vs Dan di antara tanda-tanda-Nya ialah bahwa engkau melihat bumi kering / Sesungguhnya orang mukmin itu bersaudara.',
        focusPart: 'إِنِّي (Kasrah) vs أَنَّكَ (Fathah) & إِنَّمَا (Kaffah)',
        analysis: 'إِنِّي berkasrah karena jatuh sesudah kata قَالَ (hikayah kalam); أَنَّكَ berfathah karena bersama kalimatnya membentuk Mashdar Mu’awwal sebagai Mubtada’ Mu’akhkhar (رُؤْيَتُكَ); pada إِنَّمَا, huruf مَا Kaffah membatalkan amal إِنَّ sehingga الْمُؤْمِنُونَ Mubtada’ Marfu’ Wawu.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah tepat membaca kalimat bermuatan Inna dan saudaranya:',
      steps: [
        'Cek apakah masih bertasydid dan bebas مَا Kaffah -> bila ya, cari Isim Manshub dan Khabar Marfu’ (boleh Khabar Zharf/Jar-Majrur di depan).',
        'Untuk menentukan إِنَّ vs أَنَّ: coba ganti satu frasa tersebut dengan kata tunggal "hal itu/kejadian itu" -> jika bisa menjadi Fa’il/Maf’ul/Mubtada’/Majrur, baca fathah أَنَّ; jika berupa ucapan setelah قَالَ atau awal kalimat mandiri, baca kasrah إِنَّ.',
        'Jika melihat إِنَّمَا atau لَكِنْ (tanpa tasydid), hentikan amal menashabkan Isim (kecuali boleh dua wajah di لَيْتَمَا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 6 Huruf, Kaidah Hamzah, dan Takhfif (Hal. 44–47):',
      tables: [
        {
          title: 'Hukum Kasrah-Fathah Hamzah, Kaffah, & Takhfif (Hal. 44–47)',
          headers: ['Aspek', 'Aturan Kitab', 'Contoh'],
          rows: [
            ['Wajib Kasrah (إِنَّ)', 'Awal kalam, pasca قَالَ، حَيْثُ، أَلَا, shilah, atau ada Lam Muzahlaqah', 'قَالَ إِنِّي عَبْدُ اللَّهِ / وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ'],
            ['Wajib Fathah (أَنَّ)', 'Dapat ditakwil Mashdar (Fa’il/Maf’ul/Mubtada’/Majrur)', 'أَوَلَمْ يَكْفِهِمْ أَنَّا أَنْزَلْنَا'],
            ['مَا Kaffah', 'Membatalkan amal semua huruf KECUALI لَيْتَمَا (boleh dua)', 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ'],
            ['Takhfif (تخفيف النون)', 'لَكِنْ batal total; أَنْ & كَأَنْ tetap beramal (dhamir sya’n); إِنْ jarang beramal', 'وَلَكِنْ كَانُوا / أَنِ الْحَمْدُ لِلَّهِ'],
          ],
          takeaway: 'Adanya Lam Muzahlaqah di Khabar (seperti وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ) memastikan Hamzah wajib dibaca kasrah (إِنَّكَ), bukan fathah!',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Membaca أَنَّكَ pada وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ, atau membaca إِنَّمَا زَيْدًا قَائِمٌ',
        whyItHappens: 'Mengira setiap setelah يَعْلَمُ selalu أَنَّ (lupa adanya Lam Muzahlaqah di belakang) dan lupa fungsi مَا Kaffah.',
        correctForm: 'وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ (kasrah karena ada Lam) dan إِنَّمَا زَيْدٌ قَائِمٌ (marfu’ karena مَا Kaffah)',
        howToAvoid: 'Cek apakah Khabarnya ditempeli Lam berfathah لَـ -> bila ada, Hamzah PASTI kasrah إِنَّ.',
      },
    ],
    ringkasan: {
      coreRule: 'Enam huruf Inna menashabkan Isim dan merafa’kan Khabar; kasrah-fathah Hamzahnya ditentukan oleh bisa-tidaknya ditakwil Mashdar (plus Lam Muzahlaqah mewajibkan kasrah), مَا Kaffah membatalkan amalnya kecuali لَيْتَمَا, dan Takhfif mengubah daya amal masing-masing.',
      keyTerms: ['6 Huruf Inna', 'Kasrah vs Fathah Hamzah', 'Lam Muzahlaqah', 'Maa Kaffah', 'Takhfif'],
      mustRemember: [
        'Bila ada Lam Muzahlaqah di khabar (لَرَسُولُهُ), maka Hamzah di depannya WAJIB kasrah (إِنَّكَ).',
        'Saat مَا Kaffah masuk ke إِنَّمَا, amal batal total; berbeda dengan لَيْتَمَا yang boleh tetap beramal.',
      ],
      preQuizChecklist: ['Siap membedakan kasrah vs fathah Hamzah Inna serta efek مَا Kaffah dan Takhfif.'],
    },
  },

  'mutammimah-la-jins': {
    chapterId: 'mutammimah-la-jins',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 47–50 (Bab Laa allati li Nafyi al-Jins)',
    subTopics: [
      { id: 'n27-laa-4syarat', title: 'Empat Syarat Wajib Beramalnya Laa Linafyil Jins seperti Inna', sectionKey: 'B' },
      { id: 'n27-laa-3isim', title: 'Tiga Bentuk Isim Laa: Mufrad (Mabni), Mudhaf, & Syabih bil-Mudhaf (Manshub)', sectionKey: 'C' },
      { id: 'n27-laa-ulang', title: 'Lima Wajah I’rab pada Pengulangan Laa (لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 47–50 menguraikan secara mendalam Laa Linafyil Jins (لَا penafian menyeluruh tanpa tersisa satu pun jenis), meliputi 4 syarat kerjanya, perbedaan i’rab Isim Laa (Mabni vs Mu’rab Manshub), hingga analisis 5 wajah bacaan kalimat dzikir masyhur لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
      importance:
        'Setiap pembukaan kitab dan wirid harian memuat susunan Laa Linafyil Jins: لَا إِلَهَ إِلَّا اللَّهُ، ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ. Bab ini menjelaskan alasan mengapa رَيْبَ dan إِلَهَ berfathah tunggal tanpa tanwin dan ke mana perginya Khabar pada لَا إِلَهَ إِلَّا اللَّهُ!',
      disciplineRelation:
        'Melengkapi Kubu 2 Nawasikh tepat sesudah Bab Inna (Hal. 44–47) serta berkontras langsung dengan لَا Penyerupa Laisa (Hal. 41–42).',
      prerequisites: ['Menguasai amal Inna dan definisi Mudhaf vs Syabih bil-Mudhaf serta Isim Nakirah.'],
    },
    konsepDasar: {
      summary: 'Laa Linafyil Jins beramal seperti Inna (menashabkan Isim dan merafa’kan Khabar) jika memenuhi 4 syarat; Isimnya berstatus Manshub Mu’rab bila Mudhaf/Syabih bil-Mudhaf dan berstatus MABNI atas tanda nashabnya bila Mufrad (satu kata non-idhafah).',
      terms: [
        {
          termArabic: 'الْمُفْرَدُ فِي بَابِ لَا (مَا لَيْسَ مُضَافًا وَلَا شَبِيهًا بِالْمُضَافِ)',
          termIndo: 'Definisi Mufrad Khusus di Bab Laa',
          definition: 'Setiap kata yang bukan Mudhaf dan bukan Syabih bil-Mudhaf—mencakup tunggal (لَا رَجُلَ), dua (لَا رَجُلَيْنِ), Jamak Mudzakkar Salim (لَا مُسْلِمِينَ), maupun Jamak Muannats Salim (لَا مُسْلِمَاتِ / لَا مُسْلِمَاتَ). Semuanya MABNI atas tanda nashabnya!',
        },
        {
          termArabic: 'الشَّبِيهُ بِالْمُضَافِ',
          termIndo: 'Syabih bil-Mudhaf (Menyerupai Mudhaf)',
          definition: 'Kata yang masih menggantung butuh pelengkap makna sesudahnya (berupa ma’mul atau jar-majrur), sehingga tetap bertanwin dan dibaca Manshub Mu’rab (لَا طَالِعًا جَبَلًا حَاضِرٌ / لَا قَبِيحًا فِعْلُهُ مَمْدُوحٌ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n27-rule-1',
        title: 'Empat Syarat Laa, Hukum 3 Kondisi Isim Laa, dan Lima Wajah Bacaan لَا حَوْلَ وَلَا قُوَّةَ',
        statement: 'لَا النَّافِيَةُ لِلْجِنْسِ تَعْمَلُ عَمَلَ إِنَّ بِأَرْبَعَةِ شُرُوطٍ... فَاسْمُهَا إِمَّا مُفْرَدٌ فَيُبْنَى عَلَى مَا يُنْصَبُ بِهِ، وَإِمَّا مُضَافٌ أَوْ شَبِيهٌ بِهِ فَيُنْصَبُ.',
        simpleExplanation: 'Keempat syarat wajib Laa Linafyil Jins: (1) bermakna menafikan seluruh jenis; (2) Isim dan Khabar sama-sama NAKIRAH; (3) tidak terpisah antara لَا dan Isimnya oleh khabar (bila terpisah batal & wajib ulang: لَا فِيهَا غَوْلٌ وَلَا هُمْ عَنْهَا يُنْزَفُونَ); (4) tidak didahului huruf jar (bila didahului huruf jar seperti بِلَا زَادٍ maka menjadi isim majrur biasa). Bila keempat syarat terpenuhi, cek Isimnya: jika Mudhaf (لَا صَاحِبَ عِلْمٍ مَمْقُوتٌ) atau Syabih bil-Mudhaf (لَا طَالِعًا جَبَلًا) -> Mu’rab Manshub; jika Mufrad (bukan keduanya) -> MABNI atas fathah (لَا رَجُلَ), Ya’ (لَا رَجُلَيْنِ / لَا مُسْلِمِينَ), atau Kasrah/Fathah (لَا مُسْلِمَاتِ). Bila لَا diulang setelah Isim Mufrad seperti لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ, sah dibaca 5 wajah i’rab!',
        formingElements: [
          '3 Bentuk Isim Laa: Mufrad (Mabni tanpa tanwin: لَا رَجُلَ), Mudhaf (Manshub tanpa tanwin: لَا غُلَامَ سَفَرٍ), Syabih bil-Mudhaf (Manshub bertanwin: لَا طَالِعًا جَبَلًا)',
          '5 Wajah Bacaan لَا حَوْلَ وَلَا قُوَّةَ: (1) Fathah-Fathah (حَوْلَ.. قُوَّةَ), (2) Fathah-Nashab tanwin (حَوْلَ.. قُوَّةً), (3) Fathah-Rafa’ (حَوْلَ.. قُوَّةٌ), (4) Rafa’-Rafa’ (حَوْلٌ.. قُوَّةٌ), (5) Rafa’-Fathah (حَوْلٌ.. قُوَّةَ)',
          'Khabar Laa sering dibuang bila sudah dimengerti konteks (لَا بَأْسَ = عَلَيْكَ; لَا إِلَهَ إِلَّا اللَّهُ = مَوْجُودٌ بِحَقٍّ)',
        ],
        processOrReason: 'Karena Isim Laa Mufrad menyimpan makna huruf jar "Min" istighraqiyyah (لَا مِنْ رَجُلٍ) maka ia diperlakukan Mabni atas tanda nashabnya agar berbeda dengan Mudhaf/Syabih bil-Mudhaf.',
        applicationConditions: 'Jika Isim pertama ber-Rafa’ (لَا حَوْلٌ...), maka dilarang menashabkan dengan tanwin yang kedua (jadi ada 5 wajah sah, bukan 6).',
        exceptions: 'Pada Jamak Muannats Salim sebagai Isim Laa Mufrad (seperti لَا مُسْلِمَاتِ), ia Mabni dengan Kasrah (mengikuti tanda nashab aslinya) dan sebagian ulama membolehkan Mabni Fathah (لَا مُسْلِمَاتَ).',
        relationToOtherTopics: 'Na’at Mufrad yang langsung menempel Isim Laa Mufrad (لَا رَجُلَ ظَرِيفَ/ظَرِيفًا/ظَرِيفٌ) memiliki 3 wajah (Mabni fathah, Manshub ikut mahal, Rafa’ ikut mahal awal Mubtada’).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ / لَا صَاحِبَ عِلْمٍ مَمْقُوتٌ / لَا فِيهَا غَوْلٌ',
        translation: 'Kitab ini tidak ada keraguan di dalamnya / Tidak ada pemilik ilmu yang dibenci / Tidak ada di dalamnya sesuatu yang memabukkan.',
        focusPart: 'لَا رَيْبَ (Mabni), لَا صَاحِبَ عِلْمٍ (Mudhaf Manshub), dan لَا فِيهَا غَوْلٌ (batal karena terpisah)',
        analysis: 'رَيْبَ Isim Laa Mufrad mabni fathah mahal nashab; صَاحِبَ Mudhaf manshub fathah zhahir; pada لَا فِيهَا غَوْلٌ amalnya batal sehingga غَوْلٌ Mubtada’ Mu’akhkhar Marfu’ dan لَا wajib diulang.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai susunan ber-Laa Linafyil Jins:',
      steps: [
        'Cek 4 syarat: nakirah, bersambung langsung (tanpa pemisah khabar), dan bebas huruf jar.',
        'Jika terpisah atau ma’rifah -> batal (tetap Marfu’ & wajib ulang لَا).',
        'Jika memenuhi 4 syarat -> pisahkan jenis Isim Laa: Mufrad (Mabni atas tanda nashab, tanpa tanwin) vs Mudhaf (Manshub tanpa tanwin) vs Syabih bil-Mudhaf (Manshub bertanwin).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Tiga Bentuk Isim Laa Linafyil Jins & 5 Wajah Pengulangan (Hal. 47–50):',
      tables: [
        {
          title: 'Matriks Tiga Bentuk Isim Laa Linafyil Jins (Hal. 47–50)',
          headers: ['Bentuk Isim Laa', 'Hukum I’rab', 'Tanwin?', 'Contoh Kitab'],
          rows: [
            ['Mufrad (bukan Mudhaf & Syabihnya)', 'MABNI atas tanda nashabnya (fathah/Ya’/kasrah)', 'TIDAK bertanwin', 'لَا رَجُلَ، لَا رَجُلَيْنِ، لَا مُسْلِمِينَ'],
            ['Mudhaf', 'MU’RAB Manshub', 'TIDAK bertanwin', 'لَا غُلَامَ سَفَرٍ حَاضِرٌ'],
            ['Syabih bil-Mudhaf', 'MU’RAB Manshub', 'BERTANWIN (atau ada Nun)', 'لَا طَالِعًا جَبَلًا حَاضِرٌ'],
          ],
          takeaway: 'Perbedaan tampilan cepat antara Mudhaf (لَا طَالِبَ عِلْمٍ) dan Syabih bil-Mudhaf (لَا طَالِبًا عِلْمًا) terletak pada muncul tidaknya tanwin dan kedudukan kata sesudahnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyebut رَجُلَ pada لَا رَجُلَ قَائِمٌ sebagai "Manshub", atau mengira رَجُلَيْنِ tidak termasuk Mufrad di Bab Laa',
        whyItHappens: 'Tertukar antara definisi Mufrad ("1 orang") dengan definisi Mufrad khusus di Bab Laa & Munada ("non-Mudhaf/Syabih").',
        correctForm: 'رَجُلَ dan رَجُلَيْنِ keduanya berhukum MABNI atas tanda nashabnya fi mahalli nashab',
        howToAvoid: 'Gunakan definisi khusus Bab Laa/Munada: Mufrad = bukan Mudhaf & bukan Syabih bil-Mudhaf.',
      },
    ],
    ringkasan: {
      coreRule: 'Laa Linafyil Jins beramal seperti Inna bila Nakirah dan langsung bersambung tanpa huruf jar; Isimnya Mu’rab Manshub saat Mudhaf/Syabih bil-Mudhaf dan Mabni atas tanda nashab saat Mufrad, serta membolehkan 5 wajah saat pengulangan.',
      keyTerms: ['Laa Linafyil Jins', 'Mufrad Mabni', 'Mudhaf', 'Syabih bil-Mudhaf', '5 Wajah لَا حَوْلَ وَلَا قُوَّةَ'],
      mustRemember: [
        'Bila terpisah antara لَا dan Isimnya (لَا فِيهَا غَوْلٌ), amalnya batal dan wajib diulang.',
        'Mufrad di bab ini mencakup tunggal, tatsniyah, dan jamak yang bukan idhafah — semuanya Mabni.',
      ],
      preQuizChecklist: ['Siap membedakan Isim Laa Mufrad, Mudhaf, dan Syabih bil-Mudhaf serta 5 wajah pengulangan Laa.'],
    },
  },

  'mutammimah-zhanna': {
    chapterId: 'mutammimah-zhanna',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 50–53 (Bab Zhanna wa Akhawatuha: Qulub, Tahwil, Ilgha’, & Ta’liq)',
    subTopics: [
      { id: 'n28-zhanna-jenis', title: 'Af’alul Qulub (Rujhan vs Yaqin) & Af’alut Tahwil (صَيَّرَ، جَعَلَ)', sectionKey: 'B' },
      { id: 'n28-zhanna-ilgha', title: 'Hukum Ilgha’ (Pembatalan Amal saat di Tengah/Akhir Kalimat)', sectionKey: 'C' },
      { id: 'n28-zhanna-taliq', title: 'Hukum Ta’liq (Terhalang Huruf Bersadar Kalam seperti Lam Ibtida’ & Istifham)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 50–53 membahas Kubu 3 Nawasikh (penashab dua unsur sekaligus menjadi Maf’ul Awwal & Maf’ul Tsani): kelompok Af’alul Qulub (sangkaan dan keyakinan hati) serta Af’alut Tahwil (perubahan keadaan), bersama dua hukum khas yang hanya dimiliki Af’alul Qulub: Ilgha’ dan Ta’liq.',
      importance:
        'Tanpa mengenal Ilgha’ dan Ta’liq, Anda akan kebingungan mengapa ayat Al-Qur’an berkata لَتَعْلَمُنَّ أَيُّنَا أَشَدُّ عَذَابًا (pakai Dhommah أَيُّنَا setelah تَعْلَمُنَّ!), bukan menashabkannya. Bab penutup Marfu’at/Nawasikh ini meluruskan seluruh logika amil ganda tersebut!',
      disciplineRelation:
        'Menjadi transisi sempurna dari bab Marfu’at/Nawasikh (Hal. 30–53) menuju Bab Manshubat (Hal. 54 dst.).',
      prerequisites: ['Menguasai peta Kubu 3 Nawasikh (Nashab-Nashab) dan pengenalan huruf Istifham/Nafi/Lam Ibtida’.'],
    },
    konsepDasar: {
      summary: 'Zhanna wa akhawatuha menashabkan Mubtada’ & Khabar sebagai dua Maf’ul; terdiri atas Af’alul Qulub (Rujhan & Yaqin) serta Af’alut Tahwil, dengan kekhususan Af’alul Qulub yang Mutasharrif boleh terkena Ilgha’ dan wajib terkena Ta’liq.',
      terms: [
        {
          termArabic: 'أَفْعَالُ الْقُلُوبِ وَأَفْعَالُ التَّحْوِيلِ',
          termIndo: 'Af’alul Qulub vs Af’alut Tahwil',
          definition: 'Qulub mencakup Rujhan/dugaan (ظَنَنْتُ، حَسِبْتُ، خِلْتُ، زَعَمْتُ) dan Yaqin/yakin (رَأَيْتُ، عَلِمْتُ، وَجَدْتُ، دَرَيْتُ، تَعَلَّمْ = ketahuilah); Tahwil bermakna "menjadikan/mengubah" (صَيَّرَ، جَعَلَ، اتَّخَذَ، تَرَكَ، رَدَّ).',
        },
        {
          termArabic: 'الْإِلْغَاءُ وَالتَّعْلِيقُ',
          termIndo: 'Ilgha’ (Pembatalan Boleh) vs Ta’liq (Penghalangan Wajib)',
          definition: 'Ilgha’ ialah membebaskan amal fi’il secara lafaz & makna ketika terletak di TENGAH (زَيْدٌ ظَنَنْتُ قَائِمٌ) atau di AKHIR kalimat (زَيْدٌ قَائِمٌ ظَنَنْتُ); Ta’liq ialah menonaktifkan amal secara lafaz saja (tetap beramal secara mahal pada satu kalimat!) karena terhalang alat bersadar kalam seperti Lam Ibtida’/Qasam, Istifham, atau Nafi.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n28-rule-1',
        title: 'Membedakan Ilgha’ vs Ta’liq dan Alat Penghalang Wajib pada Ta’liq',
        statement: 'وَتَخْتَصُّ أَفْعَالُ الْقُلُوبِ الْمُتَصَرِّفَةُ بِالْإِلْغَاءِ وَالتَّعْلِيقِ... فَالْإِلْغَاءُ إِبْطَالُ الْعَمَلِ لَفْظًا وَمَحَلًّا لِتَوَسُّطِهَا أَوْ تَأَخُّرِهَا، وَالتَّعْلِيقُ إِبْطَالُ الْعَمَلِ لَفْظًا لَا مَحَلًّا لِمُعْتَرِضٍ لَهُ صَدْرُ الْكَلَامِ.',
        simpleExplanation: 'Perhatikan empat hal penting ini: (1) Ilgha’ dan Ta’liq HANYA berlaku untuk Af’alul Qulub yang Mutasharrif (tidak berlaku untuk Af’alut Tahwil seperti صَيَّرَ dan tidak untuk Jamid seperti تَعَلَّمْ/هَبْ); (2) Ilgha’ hukumnya JAIZ (boleh mengamalkan tetap, boleh membatalkan) ketika fi’il terletak di tengah atau di akhir (di tengah seimbang, di akhir lebih utama dibatalkan; di awal tak pernah di-ilgha’-kan!); (3) Ta’liq hukumnya WAJIB kapan pun sebelum dua maf’ulnya ada penghalang bersadar kalam (Lam Ibtida’ seperti عَلِمْتُ لَزَيْدٌ قَائِمٌ, Istifham seperti لَتَعْلَمُنَّ أَيُّنَا أَشَدُّ, مَا/لَا/إِنْ Nafiyah); dan (4) meskipun batal secara lafaz pada Ta’liq, seluruh jumlah sesudahnya ber-MAHAL NASHAB menduduki posisi dua Maf’ul sekaligus (terbukti bisa di-athaf-i dengan kalimat manshub: وَمَا أَدْرِي أَقَرِيبٌ أَمْ بَعِيدٌ).',
        formingElements: [
          'Penghalang Ta’liq utama: Lam Ibtida’ (لَـ), Lam Qasam, مَا/لَا/إِنْ Nafiyah, Kata Tanya / Istifham (أَ، هَلْ، أَيُّ، مَنْ، كَيْفَ)',
          'Ragam makna رَأَى: Bila melihat dengan mata kepala (بصرية) hanya 1 maf’ul (رَأَيْتُ زَيْدًا); bila melihat dengan ilmu/hati (قلبية) butuh 2 maf’ul (إِنَّهُمْ يَرَوْنَهُ بَعِيدًا وَنَرَاهُ قَرِيبًا)',
        ],
        processOrReason: 'Alat bersadar kalam seperti kata tanya dan Lam Ibtida’ berhak berada di pucuk kalimat sehingga memutus jalur pengaruh lafaz amil di depannya, meski maknanya tetap menyambung secara mahal.',
        applicationConditions: 'Kata تَعَلَّمْ (bentuk Amr Jamid bermakna "ketahuilah!") tidak menerima Ilgha’ maupun Ta’liq, selalu menashabkan dua maf’ul.',
        exceptions: 'Bila ظَنَّ bermakna "menuduh" (اِتَّهَمَ) seperti وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ, atau عَلِمَ bermakna "mengenal" (عَرَفَ: وَاللَّهُ أَخْرَجَكُمْ مِنْ بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا), hanya butuh SATU maf’ul saja.',
        relationToOtherTopics: 'Bentuk pembebasan dan penundaan amal pada bab ini merupakan pintu keluar dari bab Marfu’at sebelum masuk daftar 15 Manshubat di Hal. 54.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'لَقَدْ عَلِمْتَ مَا هَؤُلَاءِ يَنْطِقُونَ / وَلَتَعْلَمُنَّ أَيُّنَا أَشَدُّ عَذَابًا / وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا',
        translation: 'Sungguh engkau telah tahu bahwa mereka tidak berbicara / Dan sungguh kamu akan tahu siapa di antara kita yang lebih pedih siksanya / Dan Allah mengambil Ibrahim sebagai kekasih.',
        focusPart: 'عَلِمْتَ مَا..., تَعْلَمُنَّ أَيُّنَا..., dan اتَّخَذَ إِبْرَاهِيمَ خَلِيلًا',
        analysis: 'Ayat ke-1 & ke-2 adalah contoh otentik TA’LIQ oleh مَا Nafiyah dan أَيُّ Istifham sehingga kalimat sesudahnya tetap Marfu’ secara lafaz namun ber-Mahal Nashab menempati posisi dua maf’ul; ayat ke-3 contoh Af’alut Tahwil dengan dua maf’ul zhahir.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan i’rab dua objek setelah Zhanna wa akhawatuha:',
      steps: [
        'Pastikan arti fi’ilnya memang membutuhkan dua maf’ul (sangkaan/yakin hati atau mengubah, bukan sekadar melihat fisik atau mengenal).',
        'Cek posisi fi’il: bila di tengah/akhir tanpa penghalang -> boleh Ilgha’ (dua kata jadi Mubtada’-Khabar Marfu’); bila ada penghalang Lam Ibtida’/Istifham/Nafi -> wajib Ta’liq (jumlah bermahal Nashab).',
        'Jika di awal tanpa penghalang -> nashabkan kedua maf’ulnya (Maf’ul Awwal & Maf’ul Tsani).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi Ilgha’ vs Ta’liq dan jenis Zhanna (Hal. 50–53):',
      tables: [
        {
          title: 'Perbandingan Tegas Ilgha’ vs Ta’liq (Hal. 50–53)',
          headers: ['Aspek', 'Ilgha’ (الْإِلْغَاءُ)', 'Ta’liq (التَّعْلِيقُ)'],
          rows: [
            ['Definisi', 'Batal beramal secara lafaz DAN mahal', 'Batal secara lafaz SAJA (tetap beramal secara mahal)'],
            ['Penyebab', 'Fi’il berada di TENGAH atau AKHIR kalimat', 'Ada penghalang bersadar kalam (Lam, Istifham, Nafi)'],
            ['Hukum', 'JAIZ (boleh diamalkan, boleh dibatalkan)', 'WAJIB (harus dibatalkan lafaznya)'],
            ['Cakupan Fi’il', 'Khusus Af’alul Qulub Mutasharrif', 'Khusus Af’alul Qulub Mutasharrif (bukan Tahwil/Jamid)'],
            ['Contoh Kitab', 'زَيْدٌ ظَنَنْتُ قَائِمٌ / زَيْدٌ قَائِمٌ ظَنَنْتُ', 'لَتَعْلَمُنَّ أَيُّنَا أَشَدُّ / عَلِمْتُ لَزَيْدٌ قَائِمٌ'],
          ],
          takeaway: 'Perbedaan paling mendasar: pada Ilgha’ kalimat kembali 100% menjadi Mubtada’-Khabar, sedangkan pada Ta’liq kalimat sesudahnya tetap menduduki mahal Nashab sebagai pengganti dua maf’ul.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memaksa menashabkan setelah Istifham/Lam (عَلِمْتُ أَيَّنَا أَشَدًّا) atau mengira Ta’liq sama dengan Ilgha’',
        whyItHappens: 'Melupakan sifat kata bersadar kalam (shadarah) dan menyamakan batalnya amal lafaz dengan batalnya amal mahal.',
        correctForm: 'عَلِمْتُ أَيُّنَا أَشَدُّ (Ta’liq wajib; mahal nashab tetap ada)',
        howToAvoid: 'Begitu melihat لَـ Ibtida’, kata tanya (أَيُّ/هَلْ/أَ), atau نفي tepat setelah fi’il Qulub -> langsung terapkan Ta’liq (biarkan kalimat sesudahnya utuh marfu’).',
      },
    ],
    ringkasan: {
      coreRule: 'Zhanna wa akhawatuha (Af’alul Qulub Rujhan/Yaqin & Af’alut Tahwil) menashabkan dua maf’ul; khusus Af’alul Qulub Mutasharrif boleh terkena Ilgha’ (batal total di tengah/akhir) dan wajib terkena Ta’liq (batal lafaz bermahal nashab saat terhalang kata bersadar kalam).',
      keyTerms: ['Af’alul Qulub', 'Af’alut Tahwil', 'Ilgha’', 'Ta’liq', 'Kata Bersadar Kalam'],
      mustRemember: [
        'Ilgha’ = batal lafaz + mahal (hukumnya Jaiz di tengah/akhir); Ta’liq = batal lafaz saja (hukumnya Wajib bila ada Lam/Istifham/Nafi).',
        'Af’alut Tahwil (صَيَّرَ، اتَّخَذَ) tidak mengenal Ilgha’ maupun Ta’liq.',
      ],
      preQuizChecklist: ['Siap membedakan Qulub vs Tahwil serta Ilgha’ vs Ta’liq pada contoh ayat dan kalimat.'],
    },
  },
};

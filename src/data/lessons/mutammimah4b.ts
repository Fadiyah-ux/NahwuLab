import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_4B: Record<string, ChapterLearningModule> = {
  'mutammimah-asma-amilah': {
    chapterId: 'mutammimah-asma-amilah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 89–92 (Bab al-Asma’ al-‘Amilah ‘Amal al-Fi’l: 7 Isim Beramal)',
    subTopics: [
      { id: 'n51-asma-7', title: 'Tujuh Golongan Isim yang Beramal seperti Fi’il (Masdar hingga Isim Fi’il)', sectionKey: 'B' },
      { id: 'n51-asma-fail', title: 'Syarat Khusus Isim Fa’il, Shighah Mubalaghah, & Isim Maf’ul (Ber-Al vs Tanpa Al)', sectionKey: 'C' },
      { id: 'n51-asma-tafdhil', title: 'Shifah Musyabbahah, Mas’alah al-Kuhl pada Isim Tafdhil, & Tiga Jenis Isim Fi’il', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 89–92 membahas tujuh jenis Isim yang sanggup beramal merafa’kan Fa’il atau menashabkan Maf’ul persis seperti Fi’il: Masdar, Isim Fa’il, Shighah Mubalaghah, Isim Maf’ul, Shifah Musyabbahah, Isim Tafdhil, dan Isim Fi’il.',
      importance:
        'Tanpa menguasai syarat amal 7 Isim ini, pembaca kitab akan bingung mengapa كَلْبُهُمْ بَاسِطٌ ذِرَاعَيْهِ menashabkan ذِرَاعَيْهِ (karena بَاسِطٌ bertanwin + bermakna hal/ber-mubtada’), mengapa أَفَعَّالٌ lantas menashabkan objek, dan mengapa Isim Tafdhil seperti أَحْسَنَ hampir tidak pernah mengangkat Isim Zhahir kecuali dalam Mas’alah al-Kuhl!',
      disciplineRelation:
        'Merangkai bab Fa’il, Musyabbah bil-Maf’ul (Hal. 62), serta Idhafah Lafzhiyyah (Hal. 73) menjadi satu kerangka utuh.',
      prerequisites: ['Mengenal bentuk Isim Fa’il, Isim Maf’ul, Shifah Musyabbahah, dan Masdar (Amtsilah Bab 1–6 & 45–52).'],
    },
    konsepDasar: {
      summary: 'Tujuh jenis Isim dapat beramal seperti Fi’ilnya: (1) Masdar & Isim Masdar, (2) Isim Fa’il, (3) Shighah Mubalaghah, (4) Isim Maf’ul, (5) Shifah Musyabbahah, (6) Isim Tafdhil, dan (7) Isim Fi’il (Amr/Madhi/Mudhari’).',
      terms: [
        {
          termArabic: 'مَسْأَلَةُ الْكُحْلِ فِي اسْمِ التَّفْضِيلِ',
          termIndo: 'Mas’alah al-Kuhl pada Isim Tafdhil',
          definition: 'Satu-satunya keadaan Isim Tafdhil merafa’kan Isim Zhahir secara qiyasi ialah bila ia jatuh sesudah Nafi/Nahyi/Istifham serta menjadi sifat bagi kata yang bermakna lebih tinggi daripada dirinya dalam perbandingan dua sisi: مَا رَأَيْتُ رَجُلًا أَحْسَنَ فِي عَيْنِهِ الْكُحْلُ مِنْهُ فِي عَيْنِ زَيْدٍ.',
        },
        {
          termArabic: 'أَسْمَاءُ الْأَفْعَالِ (أَمْرٌ، مَاضٍ، مُضَارِعٌ)',
          termIndo: 'Isim Fi’il (Pengganti Kata Kerja yang Mabni)',
          definition: 'Kata benda bermakna fi’il namun tak menerima tanda fi’il: Amr (صَهْ = diamlah, آمِينَ = kabulkan, حَيَّهَلَ = marilah, رُوَيْدَ), Madhi (هَيْهَاتَ = jauh sekali, شَتَّانَ = amat berbeda, سُرْعَانَ), dan Mudhari’ (أُفٍّ = aku bosan/kesal, وَيْ = aku heran).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n51-rule-1',
        title: 'Syarat Amal Isim Fa’il/Maf’ul (Al vs Tanpa Al), Masdar, & Isim Fi’il',
        statement: 'اسْمُ الْفَاعِلِ يَعْمَلُ عَمَلَ فِعْلِهِ مُطْلَقًا إِنْ كَانَ بِأَلْ، وَبِشَرْطَيْنِ إِنْ تَجَرَّدَ مِنْهَا: أَنْ يَكُونَ لِلْحَالِ أَوِ الِاسْتِقْبَالِ، وَأَنْ يَعْتَمِدَ عَلَى شَيْءٍ قَبْلَهُ.',
        simpleExplanation: 'Cermati syarat amal tiap golongan: (1) Masdar beramal bila sah diganti أَنْ + Fi’il (وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ = أَنْ يَدْفَعَ اللَّهُ النَّاسَ). (2) Isim Fa’il, Shighah Mubalaghah (فَعَّالٌ، مِفْعَالٌ، فَعُولٌ، فَعِيلٌ، فَعِلٌ), & Isim Maf’ul (mengangkat Na’ibul Fa’il): bila BER-AL (الضَّارِبُ زَيْدًا أَمْسِ/الْآنَ/غَدًا) beramal MUTLAK di segala waktu (karena ال-nya adalah Maushulah!); bila TANPA AL, wajib 2 syarat: (a) bermakna sedang atau akan datang (bukan lampau!), dan (b) bertumpu (I’timad) pada Mubtada’, Man’ut, Shahibul Hal, Nafi, atau Istifham (وَكَلْبُهُمْ بَاسِطٌ ذِرَاعَيْهِ). (3) Isim Tafdhil pada umumnya hanya mengangkat Dhamir Mustatir dan TIDAK menashabkan Maf’ul Bih, kecuali mengangkat Isim Zhahir dalam Mas’alah al-Kuhl. (4) Isim Fi’il selalu Mabni, tak pernah didahului ma’mulnya (tak boleh زَيْدًا عَلَيْكَ), dan menashabkan jika bermakna muta’addi (عَلَيْكُمْ أَنْفُسَكُمْ).',
        formingElements: [
          'Syarat Isim Fa’il/Maf’ul tanpa Al: (1) Waktu Hal/Istiqbal (bukan Madhi) + (2) I’timad pada Nafi, Istifham, Mubtada’, Man’ut, atau Shahibul Hal',
          '5 Wazan Shighah Mubalaghah: فَعَّالٌ، مِفْعَالٌ، فَعُولٌ، فَعِيلٌ، فَعِلٌ',
          'Ma’mul Shifah Musyabbahah: 3 i’rab (Rafa’ Fa’il, Nashab Tamyiz/Musyabbah, Jar Idhafah)',
          'Isim Fi’il Amr Qiyasi berwazan فَعَالِ (نَزَالِ = turunlah, تَرَاكِ = tinggalkanlah)',
        ],
        processOrReason: 'Karena Isim Fa’il menyerupai Fi’il Mudhari’ baik dalam jumlah huruf maupun harakat-sukunnya (ضَارِبٌ / يَضْرِبُ), ia mewarisi hak amal kata kerja terutama saat bermakna hal/istiqbal.',
        applicationConditions: 'Jika Isim Fa’il tanpa Al bermakna waktu lampau (هَذَا ضَارِبُ زَيْدٍ أَمْسِ), maka dilarang menashabkan (tak boleh ضَارِبٌ زَيْدًا أَمْسِ), dan wajib di-idhafahkan!',
        relationToOtherTopics: 'Untuk kata seperti عِنْدَكَ، لَدَيْكَ، دُونَكَ، عَلَيْكَ، إِلَيْكَ bila bermakna perintah ("ambillah/tetapilah/menjauhlah"), semuanya disebut Isim Fi’il Manqul dari Zharf atau Jar-Majrur.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ / وَكَلْبُهُمْ بَاسِطٌ ذِرَاعَيْهِ / يَا أَيُّهَا الَّذِينَ آمَنُوا عَلَيْكُمْ أَنْفُسَكُمْ / صَهْ',
        translation: 'Seandainya Allah tidak menolak (keganasan) sebagian manusia / Dan anjing mereka membentangkan kedua kakinya / Wahai orang beriman jagalah diri kalian / Diamlah!',
        focusPart: 'دَفْعُ اللَّهِ النَّاسَ, بَاسِطٌ ذِرَاعَيْهِ, عَلَيْكُمْ أَنْفُسَكُمْ, dan صَهْ',
        analysis: 'دَفْعُ Masdar mudhaf ke Fa’ilnya (اللَّهِ) menashabkan النَّاسَ; بَاسِطٌ Isim Fa’il tanpa Al bertumpu Mubtada’ (كَلْبُهُمْ) bermakna hal menashabkan ذِرَاعَيْهِ (Ya’); عَلَيْكُمْ Isim Fi’il Amr (اِلْزَمُوا) menashabkan أَنْفُسَكُمْ; صَهْ Isim Fi’il Amr Lazim.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah memeriksa apakah sebuah Isim sanggup beramal seperti Fi’il:',
      steps: [
        'Identifikasi golongannya di antara 7 Asma’ ‘Amilah (Masdar, Isim Fa’il, Mubalaghah, Isim Maf’ul, Shifah Musyabbahah, Tafdhil, Isim Fi’il).',
        'Khusus Isim Fa’il/Mubalaghah/Maf’ul: jika ber-Al -> beramal mutlak; jika tanpa Al -> uji apakah hal/istiqbal DAN bertumpu (I’timad) pada Nafi/Istifham/Mubtada’/Maushuf/Shahibul Hal.',
        'Khusus Isim Fi’il -> terjemahkan makna fi’ilnya (Amr/Madhi/Mudhari’) dan pastikan objek berada sesudahnya.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 7 Asma’ ‘Amilah & Syarat Utamanya (Hal. 89–92):',
      tables: [
        {
          title: 'Daftar Tujuh Isim Beramal seperti Fi’il (Hal. 89–92)',
          headers: ['No', 'Jenis Isim', 'Syarat Utama Amal', 'Contoh Kitab'],
          rows: [
            ['1', 'Masdar (& Isim Masdar)', 'Dapat ditempati أَنْ + Fi’il / مَا + Fi’il', 'وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ'],
            ['2–4', 'Isim Fa’il, Mubalaghah, Isim Maf’ul', 'Ber-Al: mutlak; Tanpa Al: Hal/Istiqbal + I’timad', 'وَكَلْبُهُمْ بَاسِطٌ ذِرَاعَيْهِ / الْمَعْمُورُ دَارُهُ'],
            ['5', 'Shifah Musyabbahah', 'Mengangkat Fa’il, menashab Tamyiz/Musyabbah, meng-jar Idhafah', 'زَيْدٌ حَسَنٌ وَجْهُهُ / الْوَجْهَ'],
            ['6', 'Isim Tafdhil', 'Umumnya Dhamir Mustatir; Zhahir khusus di Mas’alah al-Kuhl', 'مَا رَأَيْتُ رَجُلًا أَحْسَنَ فِي عَيْنِهِ الْكُحْلُ...'],
            ['7', 'Isim Fi’il', 'Mabni; objek tak boleh mendahuluinya', 'عَلَيْكُمْ أَنْفُسَكُمْ / هَيْهَاتَ / أُفٍّ'],
          ],
          takeaway: 'Perbedaan antara صَهْ (ber-tanwin = "diamlah dari pembicaraan apa saja") dan صَهْ tanpa tanwin ("diamlah dari pembicaraan ini").',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'زَيْدٌ ضَارِبٌ عَمْرًا أَمْسِ (menashabkan objek dengan waktu lampau tanpa Al) atau mengira عَلَيْكُمْ selalu bermakna "atas kalian"',
        whyItHappens: 'Melupakan syarat waktu hal/istiqbal bagi Isim Fa’il tanpa Al dan mengabaikan fungsi Isim Fi’il Amr Manqul.',
        correctForm: 'زَيْدٌ ضَارِبُ عَمْرٍو أَمْسِ (Idhafah); عَلَيْكُمْ أَنْفُسَكُمْ ("jagalah diri kalian!")',
        howToAvoid: 'Cek keberadaan kata keterangan lampau (أَمْسِ) pada Isim Fa’il tanpa Al, dan uji makna "tetapilah/jagalah" pada عَلَيْكَ bila diikuti kata benda Manshub.',
      },
    ],
    ringkasan: {
      coreRule: 'Tujuh golongan Isim (Masdar, Isim Fa’il, Mubalaghah, Isim Maf’ul, Shifah Musyabbahah, Isim Tafdhil, Isim Fi’il) dapat beramal seperti Fi’il sesuai syarat masing-masing; Isim Fa’il/Maf’ul tanpa Al wajib hal/istiqbal dan bertumpu (I’timad).',
      keyTerms: ['7 Asma’ ‘Amilah', 'Syarat Hal/Istiqbal & I’timad', 'Shighah Mubalaghah', 'Mas’alah al-Kuhl', 'Isim Fi’il'],
      mustRemember: [
        'Isim Fa’il ber-Al beramal di segala waktu; tanpa Al wajib Hal/Istiqbal + I’timad.',
        'Isim Tafdhil merafa’kan Isim Zhahir secara qiyasi hanya dalam Mas’alah al-Kuhl.',
      ],
      preQuizChecklist: ['Siap menerapkan syarat amal ke-7 jenis Isim ‘Amilah dalam ayat dan teks klasik.'],
    },
  },

  'mutammimah-tanazu': {
    chapterId: 'mutammimah-tanazu',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 92–93 (Bab at-Tanazu’ fi al-‘Amal: Perebutan Dua Amil)',
    subTopics: [
      { id: 'n52-tanazu-definisi', title: 'Rukun Tanazu’: Dua Amil Mutaqaddim Berebut Satu Ma’mul Muta’akhkhar', sectionKey: 'B' },
      { id: 'n52-tanazu-madzhab', title: 'Pilihan Madzhab Bashrah (Amil #2) vs Kufah (Amil #1) & Penanganan Amil Terkalahkan', sectionKey: 'C' },
      { id: 'n52-tanazu-syarat', title: 'Aturan Wajib Dhamir pada Marfu’ vs Pembuangan/Pengakhiran pada Manshub (آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 92–93 membahas Bab Tanazu’ (kontestasi amal): ketika dua kata kerja atau sifat berada di depan lalu mengarah kepada SATU Isim di belakang (seperti ضَرَبَنِي وَضَرَبْتُ زَيْدًا atau آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا).',
      importance:
        'Struktur Tanazu’ hadir langsung dalam kisah Dzulqarnain di Surat Al-Kahfi (آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا) dan Surat Al-Haqqah (هَاؤُمُ اقْرَءُوا كِتَابِيَهْ). Mengetahui amil mana yang berhak memegang Ma’mul tampak serta bagaimana amil kedua diselesaikan dengan Dhamir mencegah kekeliruan i’rab ganda.',
      disciplineRelation:
        'Terkait erat dengan Bab Fa’il & Maf’ul Bih karena satu kata benda mustahil memiliki dua amil secara bersamaan.',
      prerequisites: ['Menguasai konsep Fa’il, Maf’ul Bih, dan perbedaan Dhamir Marfu’ vs Manshub.'],
    },
    konsepDasar: {
      summary: 'Tanazu’ terjadi ketika dua (atau lebih) Amil di depan sama-sama menuntut SATU Ma’mul di belakang; salah satunya ditetapkan mengamalkan Ma’mul zhahir itu (Bashrah memilih Amil #2 karena paling dekat; Kufah memilih Amil #1 karena lebih dulu), sementara amil lainnya mengambil Dhamir pengganti.',
      terms: [
        {
          termArabic: 'التَّنَازُعُ فِي الْعَمَلِ',
          termIndo: 'Tanazu’ (Perebutan Satu Ma’mul oleh Dua Amil)',
          definition: 'Dua kata kerja/sifat mutasharrif yang mendahului satu Isim di belakang dan keduanya menuntut hak amal (misal keduanya butuh Fa’il, keduanya butuh Maf’ul, atau satu butuh Fa’il dan satunya butuh Maf’ul).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n52-rule-1',
        title: 'Perlakuan Dhamir bagi Amil yang Ditinggalkan: Marfu’ (Wajib Tampak) vs Manshub (Dibuang/Ditunda)',
        statement: 'اخْتَارَ الْبَصْرِيُّونَ إِعْمَالَ الثَّانِي لِقُرْبِهِ، وَالْكُوفِيُّونَ إِعْمَالَ الْأَوَّلِ لِسَبْقِهِ؛ فَإِنْ أَعْمَلْتَ الثَّانِيَ أَضْمَرْتَ فِي الْأَوَّلِ إِنِ احْتَاجَ إِلَى مَرْفُوعٍ.',
        simpleExplanation: 'Bila Anda berjumpa dua amil memperebutkan satu kata benda (contoh: قَامَ وَقَعَدَ أَخَوَاكَ atau ضَرَبْتُ وَضَرَبَنِي زَيْدٌ): (1) Menurut ulama Bashrah (terkuat), amalkan yang PALING DEKAT (Amil #2); menurut Kufah, amalkan yang PALING DULU (Amil #1). (2) Untuk amil yang kalah (tidak kebagian kata benda zhahirnya): jika ia butuh subjek/MARFU’ (Fa’il/Na’ibul Fa’il), Anda WAJIB memunculkan Dhamir Marfu’ padanya sesuai bilangan kata benda di belakang (قَامَا وَقَعَدَ أَخَوَاكَ — tak boleh قَامَ وَقَعَدَ أَخَوَاكَ menurut Bashrah bila yang dipilih #2, kecuali pada Kufah di mana Amil #1 tetap tunggal قَامَ وَقَعَدَا أَخَوَاكَ!). (3) Sebaliknya, jika amil yang kalah hanya butuh objek/MANSHUB (Maf’ul Bih), Dhamirnya BOLEH DIBUANG apabila amil ke-2 yang menang agar tidak memunculkan dhamir sebelum penyebutan kata bendanya (ضَرَبَنِي وَضَرَبْتُ زَيْدًا -> Amil #1 menang; atau آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا -> أُفْرِغْ menang atas قِطْرًا, sedangkan آتُونِي membuang objek keduanya!).',
        formingElements: [
          'Amil #2 menang (Bashrah): jika Amil #1 butuh Marfu’ -> tampakkan Dhamir (يُحْسِنَانِ وَيُسِيءُ ابْنَاكَ); jika Amil #1 butuh Manshub -> buang Dhamirnya (آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا)',
          'Amil #1 menang (Kufah): jika Amil #2 butuh Marfu’ atau Manshub -> tampakkan Dhamirnya karena kata benda di depan dhamir (ضَرَبَنِي وَضَرَبْتُهُ زَيْدًا)',
        ],
        processOrReason: 'Karena Isim tunggal tidak boleh dijabat dua amil sekaligus, dan membuang Fa’il dalam bahasa Arab tidak pernah diizinkan (berbeda dengan Maf’ul Bih sebagai pelengkap/fadhlah yang sah dibuang saat tidak di-mubalaghah-kan).',
        applicationConditions: 'Tanazu’ TIDAK terjadi bila Isimnya diletakkan di depan (زَيْدٌ قَامَ وَقَعَدَ), maupun antara huruf/fi’il jamid.',
        relationToOtherTopics: 'Bila salah satu amil butuh Khabar Nawasikh seperti كَانَ (khabar tidak boleh dibuang sembarangan), ada penanganan dhamir mutakallim khusus seperti dijelaskan dalam syarah lanjutan.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا / هَاؤُمُ اقْرَءُوا كِتَابِيَهْ',
        translation: 'Berikanlah kepadaku (untuk) kutuangkan di atasnya tembaga cair / Ambillah, bacalah kitabku.',
        focusPart: 'آتُونِي أُفْرِغْ ... قِطْرًا dan هَاؤُمُ اقْرَءُوا كِتَابِيَهْ',
        analysis: 'Keduanya contoh otentik Al-Qur’an atas pilihan Bashrah (Amil #2 menang): أُفْرِغْ dan اقْرَءُوا menashabkan قِطْرًا dan كِتَابِيَهْ secara langsung, sementara Amil #1 (آتُونِي dan هَاؤُمُ) membuang dhamir Maf’ulnya.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai struktur Tanazu’:',
      steps: [
        'Pastikan dua Amil berada di depan dan satu Ma’mul berada di belakang keduanya.',
        'Perhatikan tanda i’rab Ma’mul zhahirnya: jika cocok dengan tuntutan Amil #2 (pilihan Bashrah) -> Amil #2-lah yang mengamalkannya; jika cocok dengan Amil #1 (pilihan Kufah) -> Amil #1-lah yang mengamalkannya.',
        'Periksa amil yang tidak memegang Ma’mul zhahir: bila butuh Fa’il -> tampakkan Dhamir Marfu’; bila butuh Maf’ul di Amil #1 -> boleh dibuang.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi Pilihan Bashrah vs Kufah dalam Tanazu’ (Hal. 92–93):',
      tables: [
        {
          title: 'Madzhab Bashrah vs Kufah pada Bab Tanazu’ (Hal. 92–93)',
          headers: ['Aspek', 'Madzhab Bashrah (Terpilih)', 'Madzhab Kufah'],
          rows: [
            ['Amil Pemenang Ma’mul Zhahir', 'Amil #2 (karena paling dekat)', 'Amil #1 (karena lebih dahulu disebut)'],
            ['Contoh Marfu’ untuk 2 Orang', 'قَامَا وَقَعَدَ أَخَوَاكَ', 'قَامَ وَقَعَدَا أَخَوَاكَ'],
            ['Bila Amil Terkalahkan Butuh Manshub', 'Dibuang pada Amil #1 (آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا)', 'Ditampakkan pada Amil #2 (ضَرَبْتُ وَضَرَبَنِي زَيْدًا)'],
          ],
          takeaway: 'Ayat-ayat Al-Qur’an seperti آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا dan هَاؤُمُ اقْرَءُوا كِتَابِيَهْ mengikuti kaidah Bashrah.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap satu Ma’mul zhahir di-i’rab oleh dua amil sekaligus, atau menampakkan dhamir manshub di Amil #1 sebelum isim zhahir disebut',
        whyItHappens: 'Melanggar asas satu ma’mul hanya satu amil serta keutamaan membuang maf’ul pada amil #1.',
        correctForm: 'Pilih satu amil saja (Bashrah memilih #2); jika amil #1 butuh Maf’ul maka dhamirnya dibuang (آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا)',
        howToAvoid: 'Cek kecocokan harakat akhir kata benda (Rafa’/Nashab) dengan tuntutan Amil #2 vs Amil #1.',
      },
    ],
    ringkasan: {
      coreRule: 'Tanazu’ terjadi ketika dua Amil di depan memperebutkan satu Ma’mul di belakang; Bashrah mengutamakan Amil #2 dan Kufah memilih Amil #1, sementara amil lain wajib mengambil dhamir bila butuh Marfu’ dan boleh membuang dhamir Manshub bila berada di depan.',
      keyTerms: ['Tanazu’', 'Bashrah (Amil #2)', 'Kufah (Amil #1)', 'آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا'],
      mustRemember: [
        'Contoh Al-Qur’an Tanazu’ pilihan Bashrah: آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا & هَاؤُمُ اقْرَءُوا كِتَابِيَهْ.',
      ],
      preQuizChecklist: ['Siap menentukan pemenang amal (Bashrah vs Kufah) dan perlakuan dhamir pada struktur Tanazu’.'],
    },
  },

  'mutammimah-taajjub': {
    chapterId: 'mutammimah-taajjub',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 93–94 (Bab at-Ta’ajjub: Shighah مَا أَفْعَلَهُ & أَفْعِلْ بِهِ + 7 Syarat)',
    subTopics: [
      { id: 'n53-taajjub-2pola', title: 'Dua Shighah Qiyasi Ta’ajjub: مَا أَفْعَلَ زَيْدًا & أَفْعِلْ بِزَيْدٍ serta I’rabnya', sectionKey: 'B' },
      { id: 'n53-taajjub-7syarat', title: 'Tujuh Syarat Kata Kerja yang Boleh Dibentuk ke Shighah Ta’ajjub Langsung', sectionKey: 'C' },
      { id: 'n53-taajjub-bantu', title: 'Solusi Bila Tidak Memenuhi Syarat: Memakai أَشَدَّ/أَكْثَرَ + Masdar', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 93–94 menguraikan Bab Ta’ajjub (ungkapan kekaguman): dua pola baku qiyasi (مَا أَفْعَلَهُ dan أَفْعِلْ بِهِ) beserta rincian i’rab masing-masing unsur — termasuk rahasia huruf Ba’ za’idah pada أَفْعِلْ بِهِ — dan tujuh syarat kata kerja untuk membentuknya secara langsung.',
      importance:
        'Dalam Al-Qur’an kita menjumpai ayat قُتِلَ الْإِنْسَانُ مَا أَكْفَرَهُ ("Betapa kufurnya dia!"), أَسْمِعْ بِهِمْ وَأَبْصِرْ ("Alangkah tajam pendengaran dan penglihatan mereka!"), dan فَمَا أَصْبَرَهُمْ عَلَى النَّارِ. Bab ini memberi kunci penuh untuk meng-i’rabnya dan menjelaskan mengapa kata seperti انْطَلَقَ, حَمِرَ, atau مَاتَ harus memakai kata bantu أَشَدَّ.',
      disciplineRelation:
        'Tujuh syarat pembentukan Ta’ajjub ini hampir identik dengan tujuh syarat pembentukan Isim Tafdhil (أَفْعَلُ التَّفْضِيلِ).',
      prerequisites: ['Mengenal Fi’il Tsulatsi, Mutasharrif, Tam, Mabni lil-Ma’lum, serta konsep Mubtada’-Khabar & Fa’il.'],
    },
    konsepDasar: {
      summary: 'Ta’ajjub qiyasi memiliki tepat dua shighah jamid: (1) مَا أَفْعَلَهُ (مَا Mubtada’ + Fi’il Madhi Jamid + Maf’ul Bih Manshub), dan (2) أَفْعِلْ بِهِ (Fi’il Madhi berwazan Amr + Ba’ Jar Za’idah + Fa’il Majrur lafaz mahal Rafa’); dan hanya dapat dibentuk langsung dari kata kerja yang memenuhi 7 syarat sekaligus.',
      terms: [
        {
          termArabic: 'مَا أَحْسَنَ زَيْدًا وَأَحْسِنْ بِزَيْدٍ',
          termIndo: 'Dua Shighah Qiyasi Ta’ajjub',
          definition: 'Pola ke-1 (مَا أَحْسَنَ زَيْدًا): مَا Ta’ajjubiyyah = Mubtada’; أَحْسَنَ = Fi’il Madhi Jamid (fa’ilnya mustatir wajib kembali ke مَا); زَيْدًا = Maf’ul Bih Manshub. Pola ke-2 (أَحْسِنْ بِزَيْدٍ): أَحْسِنْ = Fi’il Madhi datang berwazan Amr; بِـ = Huruf Jar Za’idah; زَيْدٍ = Fa’il Majrur secara lafaz bermahal Rafa’.',
        },
        {
          termArabic: 'الشُّرُوطُ السَّبْعَةُ لِلتَّعَجُّبِ الْمُبَاشِرِ',
          termIndo: 'Tujuh Syarat Pembentukan Langsung',
          definition: 'Kata kerja harus: (1) Tsulatsi (3 huruf asli), (2) Mutasharrif (bukan jamid seperti نِعْمَ/لَيْسَ), (3) Tam (bukan naqish seperti كَانَ menurut ashah), (4) Mutsbat/Positif (bukan manfi), (5) Mabni lil-Ma’lum (aktif), (6) Qabil lit-Tafadhul (bisa bertingkat, bukan مَاتَ/فَنِيَ), dan (7) Shifah Musyabbahahnya TIDAK berpola أَفْعَلُ/فَعْلَاءُ (warna/cacat fisik seperti حَمِرَ/عَوِرَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n53-rule-1',
        title: 'Cara Mengatasi Kata yang Gugur Syarat (أَشَدَّ + Masdar) serta Larangan Tasrif/Pemisahan',
        statement: 'وَيُشْتَرَطُ فِيهِمَا أَنْ يُصَاغَا مِنْ فِعْلٍ ثُلَاثِيٍّ مُتَصَرِّفٍ تَامٍّ مُثْبَتٍ مَبْنِيٍّ لِلْمَعْلُومِ قَابِلٍ لِلتَّفَاضُلِ غَيْرِ دَالٍّ عَلَى لَوْنٍ أَوْ عَيْبٍ، فَإِنْ فُقِدَ بَعْضُ الشُّرُوطِ تُوُصِّلَ إِلَيْهِ بِأَشَدَّ وَنَحْوِهِ.',
        simpleExplanation: 'Bila kata kerja melebihi 3 huruf (انْطَلَقَ، اسْتَخْرَجَ), menunjukkan warna/cacat fisik (حَمِرَ، عَوِرَ), atau Fi’il Naqish (كَانَ), Anda DILARANG membuat pola langsung مَا أَحْمَرَهُ atau مَا أَخْرَجَهُ! Solusinya ialah menggunakan kata bantu yang sudah memenuhi 7 syarat (seperti مَا أَشَدَّ / مَا أَحْسَنَ / أَشْدِدْ بِـ) diikuti Masdar Sharih dari kata tersebut dalam posisi Manshub (مَا أَشَدَّ انْطِلَاقَهُ / مَا أَشَدَّ حُمْرَتَهُ / أَشْدِدْ بِانْطِلَاقِهِ). Jika kata kerjanya Manfi atau Majhul, memakai Masdar Mu’awwal (مَا أَحْسَنَ أَلَّا يَخُونَ / مَا أَقْبَحَ أَنْ يُضْرَبَ). Adapun Fi’il Jamid (لَيْسَ، عَسَى) dan yang tak bertingkat mutlak (مَاتَ، فَنِيَ) tidak dapat dibentuk ta’ajjub sama sekali! Selain itu, Fi’il Ta’ajjub tidak boleh disisipi pemisah selain Zharf/Jar-Majrur yang terkait dengannya dan tidak boleh didahului ma’mulnya.',
        formingElements: [
          'I’rab Pola 1: مَا (Nakirah Tamah Mubtada’) + أَحْسَنَ (Fi’il Madhi + Mustatir) + زَيْدًا (Maf’ul Bih) — jumlah menjadi Khabar مَا',
          'I’rab Pola 2: أَحْسِنْ (Madhi berwazan Amr) + بِـ (Jar Za’idah wajib!) + زَيْدٍ (Fa’il Majrur Lafaz Mahal Rafa’)',
          'Pengganti syarat gugur: Lebih 3 huruf / Warna-Cacat / Naqish -> pakai مَا أَشَدَّ + Masdar Sharih; Manfi / Majhul -> pakai مَا أَشَدَّ + Masdar Mu’awwal',
        ],
        processOrReason: 'Karena kata kerja warna/cacat sudah mempunyai pola baku أَفْعَلُ untuk sifatnya (أَحْمَرُ، أَعْوَرُ), memakainya langsung untuk Ta’ajjub menimbulkan kerancuan bentuk.',
        applicationConditions: 'Huruf Ba’ pada pola kedua (أَسْمِعْ بِهِمْ / أَحْسِنْ بِزَيْدٍ) wajib ada apabila Fa’ilnya Isim Zhahir atau Dhamir; hanya gugur sebelum أَنْ + Fi’il.',
        relationToOtherTopics: 'Ketujuh syarat ini berlaku persis sama untuk pembentukan Isim Tafdhil (أَفْعَلُ التَّفْضِيلِ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَمَا أَصْبَرَهُمْ عَلَى النَّارِ / أَسْمِعْ بِهِمْ وَأَبْصِرْ / مَا أَشَدَّ حُمْرَةَ الْوَرْدِ',
        translation: 'Maka alangkah sabarnya mereka menghadapi neraka / Alangkah tajam pendengaran dan penglihatan mereka / Alangkah merahnya mawar itu.',
        focusPart: 'مَا أَصْبَرَهُمْ, أَسْمِعْ بِهِمْ, dan مَا أَشَدَّ حُمْرَةَ',
        analysis: 'أَصْبَرَهُمْ (pola 1 dari صَبَرَ yang penuh 7 syarat: هُمْ Maf’ul Bih); أَسْمِعْ بِهِمْ (pola 2: بِـ za’idah dan هِمْ Fa’il mahal Rafa’); حُمْرَةَ memakai perantara أَشَدَّ karena warna.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menyusun dan meng-i’rab kalimat Ta’ajjub:',
      steps: [
        'Uji 7 syarat pada kata kerja: Tsulatsi? Mutasharrif? Tam? Positif? Ma’lum? Bisa bertingkat? Bukan warna/cacat berpola أَفْعَلُ/فَعْلَاءُ?',
        'Jika lolos semua -> langsung bentuk مَا أَفْعَلَهُ (objek Manshub) atau أَفْعِلْ بِهِ (Fa’il didahului Ba’ Za’idah).',
        'Jika gugur pada jumlah huruf/warna/naqish/manfi/majhul -> pakai perantara مَا أَشَدَّ / أَشْدِدْ بِـ + Masdar; jika Jamid atau tidak bertingkat -> tak ada Ta’ajjubnya.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi 2 Shighah Ta’ajjub & 7 Syaratnya (Hal. 93–94):',
      tables: [
        {
          title: 'Dua Shighah Qiyasi Ta’ajjub & Pengganti Syarat Gugur (Hal. 93–94)',
          headers: ['Aspek', 'Pola 1: مَا أَفْعَلَهُ', 'Pola 2: أَفْعِلْ بِهِ'],
          rows: [
            ['Status Kata Kerja', 'Fi’il Madhi Jamid', 'Fi’il Madhi berwazan Amr'],
            ['Status Objek/Pelaku', 'Maf’ul Bih Manshub (زَيْدًا)', 'Fa’il Majrur Ba’ Za’idah Mahal Rafa’ (بِزَيْدٍ)'],
            ['Contoh Langsung (7 Syarat Penuh)', 'مَا أَحْسَنَ زَيْدًا / قُتِلَ الْإِنْسَانُ مَا أَكْفَرَهُ', 'أَحْسِنْ بِزَيْدٍ / أَسْمِعْ بِهِمْ'],
            ['Bila >3 huruf / Warna / Cacat', 'مَا أَشَدَّ انْطِلَاقَهُ / مَا أَشَدَّ حُمْرَتَهُ', 'أَشْدِدْ بِانْطِلَاقِهِ / أَشْدِدْ بِحُمْرَتِهِ'],
          ],
          takeaway: 'Ba’ pada أَحْسِنْ بِزَيْدٍ adalah huruf jar tambahan (Za’idah) yang tidak boleh dibuang di depan isim zhahir/dhamir; sehingga زَيْدٍ tetap Fa’il mahal Rafa’.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مَا أَحْمَرَ الْوَرْدَ (langsung untuk warna) atau مَا أَمْوَتَهُ (untuk kata tak bertingkat), atau meng-i’rab بِزَيْدٍ sebagai Jar-Majrur muta’alliq biasa',
        whyItHappens: 'Melupakan syarat warna/cacat & qabiliyyat tafadhul serta tidak mengetahui status Ba’ Za’idah.',
        correctForm: 'مَا أَشَدَّ حُمْرَةَ الْوَرْدِ; kata مَاتَ tidak punya Ta’ajjub; dan زَيْدٍ pada أَحْسِنْ بِزَيْدٍ adalah Fa’il Majrur lafaz mahal Rafa’',
        howToAvoid: 'Jalankan saringan 7 syarat sebelum memakai pola مَا أَفْعَلَهُ / أَفْعِلْ بِهِ secara langsung.',
      },
    ],
    ringkasan: {
      coreRule: 'Ta’ajjub qiyasi memiliki dua shighah (مَا أَفْعَلَهُ dan أَفْعِلْ بِهِ) dengan 7 syarat wajib bagi kata kerjanya (Tsulatsi, Mutasharrif, Tam, Positif, Ma’lum, Bertingkat, bukan warna/cacat أَفْعَلُ/فَعْلَاءُ); jika gagal syarat jumlah huruf/warna/naqish/manfi/majhul dibantu dengan أَشَدَّ + Masdar.',
      keyTerms: ['مَا أَفْعَلَهُ', 'أَفْعِلْ بِهِ', 'Ba’ Za’idah', '7 Syarat Ta’ajjub', 'أَشَدَّ + Masdar'],
      mustRemember: [
        'Pada أَحْسِنْ بِزَيْدٍ, بِـ ialah Ba’ Za’idah dan زَيْدٍ berstatus Fa’il Majrur lafaz mahal Rafa’.',
        'Kata kerja warna/cacat & >3 huruf dibentuk lewat perantara مَا أَشَدَّ + Masdar.',
      ],
      preQuizChecklist: ['Siap meng-i’rab kedua shighah Ta’ajjub dan menyaring 7 syarat pembentukannya.'],
    },
  },

  'mutammimah-adad': {
    chapterId: 'mutammimah-adad',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 94–95 (Bab al-‘Adad: Hukum Gender & Tamyiz Ma’dud 1–1000)',
    subTopics: [
      { id: 'n54-adad-gender', title: 'Tiga Hukum Gender Bilangan: 1–2 Selaras, 3–9 Berkebalikan, & 10 Ganda', sectionKey: 'B' },
      { id: 'n54-adad-tamyiz', title: 'Empat Hukum Tamyiz Ma’dud (1–2, 3–10 Jamak Majrur, 11–99 Mufrad Manshub, 100/1000 Mufrad Majrur)', sectionKey: 'C' },
      { id: 'n54-adad-irab', title: 'Hukum Bina’ Fathah 11–19 kecuali 12 (اثْنَا عَشَرَ) & Bentuk Urutan (فَاعِلٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 94–95 menguraikan secara sistematis tata bahasa angka Arab (Bab al-‘Adad): aturan penyesuaian dan pembalikan jenis kelamin (Mudzakkar-Muannats) angka 1 hingga 1000, bentuk jamak/tunggal serta harakat benda yang dihitung (Ma’dud/Tamyiz), hingga cara i’rab angka belasan.',
      importance:
        'Kesalahan menyusun angka seperti menulis ثَلَاثَةُ أَيَّامٍ vs ثَلَاثُ لَيَالٍ, membaca سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ dalam Surat Al-Haqqah, membaca أَحَدَ عَشَرَ كَوْكَبًا (kedua suku mabni fathah), dan membedakan اثْنَتَا عَشْرَةَ عَيْنًا (tatsniyah pada bagian 2) sering menjebak pembelajar. Bab ini menyusun seluruh rumusnya dalam satu kerangka jernih.',
      disciplineRelation:
        'Melengkapi pembahasan Tamyiz Dzat untuk angka 11–99 di Hal. 64 dan diterapkan di hampir setiap kitab fikih/hadis.',
      prerequisites: ['Menentukan gender tunggal sebuah kata benda Arab (penting: uji bentuk MUFRAD-nya!).'],
    },
    konsepDasar: {
      summary: 'Aturan angka Arab berdiri di atas dua sumbu utama: (1) Hukum Gender (‘Adad vs Mufrad Ma’dud): 1–2 selalu selaras, 3–9 selalu berlawanan, dan 10 berlawanan saat tunggal namun selaras saat digabung (11–19); (2) Hukum I’rab & Bilangan Ma’dud: 3–10 Jamak Majrur, 11–99 Mufrad Manshub, dan 100/1000 Mufrad Majrur.',
      terms: [
        {
          termArabic: 'الْعَدَدُ وَالْمَعْدُودُ (حُكْمُ التَّذْكِيرِ وَالتَّأْنِيثِ)',
          termIndo: 'Keselarasan vs Pembalikan Gender ‘Adad & Ma’dud',
          definition: 'Patokan gender SELALU melihat bentuk MUFRAD benda yang dihitung! Angka 1–2 (وَاحِدٌ/اثْنَانِ) selaras; angka 3–9 (ثَلَاثَةٌ.. تِسْعَةٌ) SELALU berkebalikan dengan mufrad benda (memakai ة untuk benda mudzakkar dan tanpa ة untuk benda muannats) baik tunggal, belasan, maupun gabungan puluhan; angka 10 berkebalikan saat sendirian (عَشَرَةُ رِجَالٍ / عَشْرُ نِسَاءٍ) dan selaras saat belasan (أَحَدَ عَشَرَ كَوْكَبًا / إِحْدَى عَشْرَةَ امْرَأَةً).',
        },
        {
          termArabic: 'إِعْرَابُ الْأَعْدَادِ الْمُرَكَّبَةِ (١١–١٩)',
          termIndo: 'Mabni Fathah Juz’ain pada 11–19 kecuali 12',
          definition: 'Angka 11 serta 13–19 kedua bagiannya Mabni atas Fathah di semua posisi i’rab (أَحَدَ عَشَرَ، ثَلَاثَةَ عَشَرَ); khusus angka 12 (اثْنَا عَشَرَ / اثْنَتَا عَشْرَةَ), bagian pertamanya Mu’rab Alif/Ya’ seperti Tatsniyah sementara bagian keduanya (عَشَرَ/عَشْرَةَ) Mabni Fathah.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n54-rule-1',
        title: 'Rumus Cepat Menentukan Gender dan Bentuk Tamyiz Semua Rentang Angka 1–1000',
        statement: 'فَالْوَاحِدُ وَالِاثْنَانِ يُطَابِقَانِ الْمَعْدُودَ، وَالثَّلَاثَةُ إِلَى التِّسْعَةِ تُخَالِفُهُ، وَالْعَشَرَةُ إِنْ أُفْرِدَتْ خَالَفَتْ وَإِنْ رُكِّبَتْ طَابَقَتْ؛ وَتَمْيِيزُ الثَّلَاثَةِ إِلَى الْعَشَرَةِ مَجْرُورٌ مَجْمُوعٌ، وَأَحَدَ عَشَرَ إِلَى تِسْعَةٍ وَتِسْعِينَ مَنْصُوبٌ مُفْرَدٌ، وَالْمِائَةِ وَالْأَلْفِ مَجْرُورٌ مُفْرَدٌ.',
        simpleExplanation: 'Tiga kunci emas agar tidak pernah salah menghitung dalam bahasa Arab: (1) SELALU kembalikan kata benda jamak ke bentuk MUFRAD-nya dulu sebelum menentukan gender angka 3–10! Contoh: سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ — mufrad لَيَالٍ adalah لَيْلَةٌ (Muannats), sehingga angka 7 membuang Ta’ (سَبْعَ); sedangkan mufrad أَيَّامٍ adalah يَوْمٌ (Mudzakkar), sehingga angka 8 WAJIB memakai Ta’ (ثَمَانِيَةَ)! (2) Jangan membalik angka puluhan (عِشْرُونَ.. تِسْعُونَ) maupun مِائَةٌ dan أَلْفٌ—bentuknya tetap sama baik untuk benda laki-laki maupun perempuan! (3) Untuk menyatakan urutan ("yang kedua, ketiga, keempat..."), pakai pola فَاعِلٌ (الثَّانِي، الثَّالِثُ، الرَّابِعُ — sampai الْعَاشِرُ) dan hukumnya SELALU selaras dengan gendernya seperti Na’at biasa (الْبَابُ الرَّابِعُ / الصَّفْحَةُ السَّابِعَةُ).',
        formingElements: [
          'Gender 1–2 & urutan فَاعِلٌ: SELARAS (رَجُلٌ وَاحِدٌ، امْرَأَتَانِ اثْنَتَانِ، الْبَابُ الثَّالِثُ)',
          'Gender 3–9: BERKEBALIKAN mutlak di segala posisi (ثَلَاثَةُ رِجَالٍ / ثَلَاثُ نِسَاءٍ / ثَلَاثَةَ عَشَرَ رَجُلًا / ثَلَاثَ عَشْرَةَ امْرَأَةً)',
          'Gender 10: Sendiri = BERKEBALIKAN (عَشَرَةُ رِجَالٍ / عَشْرُ إِمَاءٍ); Belasan = SELARAS (أَحَدَ عَشَرَ كَوْكَبًا / إِحْدَى عَشْرَةَ نَافِذَةً)',
          'Tamyiz: 3–10 = Jamak Majrur (عَشَرَةُ رِجَالٍ); 11–99 = Mufrad Manshub (تِسْعٌ وَتِسْعُونَ نَعْجَةً); 100 & 1000 = Mufrad Majrur (مِائَةُ جَلْدَةٍ / أَلْفُ شَهْرٍ)',
        ],
        processOrReason: 'Karena bilangan 3–10 berbentuk kata benda jamak secara makna, pembalikan Ta’ Ta’nits dengan Mufrad Ma’dud berfungsi membedakan satuan dengan sifat biasa; sementara pada 100/1000 bentuk Ma’dud cukup tunggal karena bilangan besarnya sudah menyatakan banyak.',
        applicationConditions: 'Catatan pada huruf Syin kata عَشْرَةَ: untuk Muannats umumnya disukunkan (عَشْرُ/عَشْرَةَ) dan untuk Mudzakkar difathahkan (عَشَرَةُ/عَشَرَ).',
        exceptions: 'Pada 100 kata ثَلَاثُمِائَةٍ.. تِسْعُمِائَةٍ, kata مِائَةٌ tetap Mufrad Majrur alih-alih dijamakkan (bukan مِئِينَ kecuali jarang di syair).',
        relationToOtherTopics: 'Untuk kata kerja urutan ke-11 s.d. 19 seperti الْحَادِيَ عَشَرَ / الثَّانِيَ عَشَرَ, kedua bagian tetap Mabni Fathah.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'سَخَّرَهَا عَلَيْهِمْ سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ / إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا / تِسْعٌ وَتِسْعُونَ نَعْجَةً / لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ',
        translation: 'Tujuh malam dan delapan hari / Sebelas bintang / Sembilan puluh sembilan ekor kambing betina / Seribu bulan.',
        focusPart: 'سَبْعَ لَيَالٍ, ثَمَانِيَةَ أَيَّامٍ, أَحَدَ عَشَرَ كَوْكَبًا, تِسْعٌ وَتِسْعُونَ نَعْجَةً, أَلْفِ شَهْرٍ',
        analysis: 'Terlihat seluruh kaidah baku: 7–8 (Jamak Majrur + berlawanan dengan mufrad لَيْلَةٌ/يَوْمٌ), 11 (Mabni fathah dua suku + selaras kaukab + Mufrad Manshub), 99 (9 lawan + Mufrad Manshub), 1000 (Mufrad Majrur).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menyusun angka Arab 1–1000 tanpa salah:',
      steps: [
        'Tentukan bentuk MUFRAD dan gender (Mudzakkar/Muannats) benda yang dihitung.',
        'Pilih bentuk Tamyiz berdasarkan rentang angka: 3–10 = Jamak Majrur; 11–99 = Mufrad Manshub; 100/1000 = Mufrad Majrur.',
        'Atur ة pada angka: 1–2 selaras; 3–9 selalu lawan mufradnya; 10 sendiri lawan, 10 belasan selaras (dan Mabni Fathah 11, 13–19; khusus 12 suku pertamanya Mu’rab Tatsniyah).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Tabel Induk Angka Arab 1–1000 (Hal. 94–95):',
      tables: [
        {
          title: 'Matriks Aturan Gender & Tamyiz Ma’dud (Hal. 94–95)',
          headers: ['Rentang Angka', 'Hukum Gender (vs Mufrad Benda)', 'Bentuk & I’rab Ma’dud', 'Contoh Ayat / Kitab'],
          rows: [
            ['1–2', 'Selaras (مذكر=مذكر, مؤنث=مؤنث)', 'Umumnya cukup benda itu sendiri (+ Na’at)', 'إِلَهٌ وَاحِدٌ / اثْنَانِ'],
            ['3–9', 'BERKEBALIKAN (مخالف)', '3–10: Jamak Majrur', 'سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ'],
            ['10', 'Tunggal: Berlawanan; Belasan: Selaras', 'Tunggal (10): Jamak Majrur; Belasan: Mufrad Manshub', 'عَشَرَةُ رِجَالٍ / أَحَدَ عَشَرَ كَوْكَبًا'],
            ['11–19', 'Satuan ikut aturan (1–2 selaras, 3–9 lawan); 10 selaras', 'Mufrad Manshub (angka mabni fathah kecuali 12)', 'اثْنَتَا عَشْرَةَ عَيْنًا'],
            ['20–99', 'Puluhan (عِشْرُونَ..تِسْعُونَ) netral gender', 'Mufrad Manshub', 'تِسْعٌ وَتِسْعُونَ نَعْجَةً'],
            ['100, 1000+', 'مِائَةٌ & أَلْفٌ netral gender', 'Mufrad Majrur', 'مِائَةُ جَلْدَةٍ / أَلْفُ شَهْرٍ'],
          ],
          takeaway: 'Cek gender angka 3–9 SELALU berdasarkan bentuk MUFRAD kata bendanya (misal أَيَّام -> يَوْم = mudzakkar -> ثَمَانِيَةَ أَيَّامٍ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'ثَمَانِيَ أَيَّامٍ (mengira أَيَّام muannats), atau membaca اثْنَتَيْ عَشْرَةٍ (men-jar-kan عَشْرَةَ), atau أَحَدَ عَشَرَ كَوَاكِبَ',
        whyItHappens: 'Menilai gender dari bentuk jamaknya langsung (jamak taksir sering berhukum muannats), lupa 10 belasan mabni fathah, dan lupa Ma’dud 11–99 wajib Mufrad Manshub.',
        correctForm: 'ثَمَانِيَةَ أَيَّامٍ; اثْنَتَا/اثْنَتَيْ عَشْرَةَ; أَحَدَ عَشَرَ كَوْكَبًا',
        howToAvoid: 'Kembalikan jamak ke mufrad untuk cek gender, lalu terapkan tabel rentang Tamyiz 3–10 / 11–99 / 100–1000.',
      },
    ],
    ringkasan: {
      coreRule: 'Angka 1–2 & wazan فَاعِلٌ selaras gender, 3–9 berlawanan dengan mufrad bendanya, dan 10 berlawanan saat tunggal namun selaras saat belasan; Tamyiz 3–10 berbentuk Jamak Majrur, 11–99 Mufrad Manshub, dan 100/1000 Mufrad Majrur.',
      keyTerms: ['‘Adad & Ma’dud', 'Pembalikan 3–9', '10 Tunggal vs Belasan', '12 (اثْنَا عَشَرَ)', 'Rentang Tamyiz'],
      mustRemember: [
        'Gender angka 3–9 mengacu pada bentuk MUFRAD ma’dudnya (يَوْمٌ -> ثَمَانِيَةَ أَيَّامٍ; لَيْلَةٌ -> سَبْعَ لَيَالٍ).',
        'Rentang 11–19 mabni atas fathah di kedua sukunya kecuali angka 12 yang suku pertamanya Mu’rab Tatsniyah.',
      ],
      preQuizChecklist: ['Siap menentukan gender dan bentuk Tamyiz untuk angka 1–1000 beserta angka urutan.'],
    },
  },

  'mutammimah-waqf': {
    chapterId: 'mutammimah-waqf',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 95–96 (Bab al-Waqf: Cara Menghentikan Bacaan Akhir Kata)',
    subTopics: [
      { id: 'n55-waqf-dasar', title: 'Tiga Cara Umum Waqf: Sukun Mahdh, Raum, dan Isymam', sectionKey: 'B' },
      { id: 'n55-waqf-tanwin', title: 'Waqf pada Kata Bertanwin (Fathatain -> Alif vs Dhommatain/Kasratain -> Sukun)', sectionKey: 'C' },
      { id: 'n55-waqf-manqush', title: 'Waqf pada Ta’ Ta’nits (رَحْمَهْ vs الْمُسْلِمَاتْ) serta Isim Manqush (الْقَاضِي vs قَاضٍ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 95–96 merupakan bab keilmuan kaidah terakhir di kitab Mutammimah sebelum Indeks (Fihris): Bab al-Waqf — kaidah resmi cara memberhentikan suara di ujung kata Arab secara fasih sesuai jenis harakat akhir, tanwin, huruf ‘illat, serta Ta’ Ta’nits.',
      importance:
        'Kaidah Waqf menghubungkan ilmu Nahwu dengan ilmu Tajwid & Qira’ah Al-Qur’an: mengapa kata ber-tanwin fathah (عَلِيمًا حَكِيمًا) dihentikan dengan Alif panjang (Mad ‘Iwadh: حَكِيمَا) sedangkan tanwin dhommah/kasrah disukunkan; kapan Ta’ Ta’nits diucapkan Ha’ sukun (رَحْمَهْ) vs tetap Ta’ (الْمُسْلِمَاتْ); serta kapan Ya’ pada Manqush tetap ditulis/dibaca saat berhenti (الْقَاضِيْ vs قَاضٍ)!',
      disciplineRelation:
        'Menutup seluruh uraian kaidah Nahwu Imam Al-Haththab (Hal. 4–96) sebelum halaman Fihris (Hal. 97–99).',
      prerequisites: ['Mengenal Isim Manqush, Maqshur, Ta’ Marbuthah vs Ta’ Maftuhah, serta perbedaan tanwin Rafa’/Jar vs Nashab.'],
    },
    konsepDasar: {
      summary: 'Pada dasarnya berhenti (Waqf) dilakukan dengan mematikan huruf terakhir (Sukun Mahdh); terdapat variasi Raum/Isymam pada harakat tertentu serta aturan khusus pada Tanwin Nashab (Alif), Ta’ Ta’nits Mufrad (Ha’ sukun), dan Isim Manqush.',
      terms: [
        {
          termArabic: 'السُّكُونُ الْمَحْضُ وَالرَّوْمُ وَالْإِشْمَامُ',
          termIndo: 'Sukun Mahdh, Raum, dan Isymam',
          definition: 'Sukun Mahdh ialah mematikan akhir kata murni tanpa suara/isyarat harakat; Raum ialah melafalkan sebagian kecil suara dhommah/kasrah dengan lirih; Isymam ialah memonyongkan dua bibir isyarat dhommah setelah mensukunkan huruf (tanpa suara) — keduanya TIDAK masuk pada fathah.',
        },
        {
          termArabic: 'تَاءُ التَّأْنِيثِ الْمُرْبُوطَةُ وَالْمَبْسُوطَةُ',
          termIndo: 'Waqf pada Ta’ Ta’nits Mufrad vs Jamak',
          definition: 'Ta’ Marbuthah pada kata tunggal (رَحْمَةٌ، شَجَرَةٌ) dibaca menjadi HA’ sukun saat Waqf (رَحْمَهْ، شَجَرَهْ); sedangkan Ta’ pada Jamak Muannats Salim (الْمُسْلِمَاتُ) dan Fi’il (قَامَتْ) tetap dibaca TA’ sukun.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n55-rule-1',
        title: 'Aturan Waqf pada Tanwin, Ta’ Ta’nits, dan Isim Manqush (Ber-Al vs Tanpa Al)',
        statement: 'يُوقَفُ عَلَى الْمُنَوَّنِ الْمَنْصُوبِ بِالْأَلِفِ، وَعَلَى الْمَرْفُوعِ وَالْمَجْرُورِ بِحَذْفِ التَّنْوِينِ وَالسُّكُونِ... وَيُوقَفُ عَلَى تَاءِ التَّأْنِيثِ السَّاكِنَةِ فِي الِاسْمِ الْمُفْرَدِ بِالْهَاءِ.',
        simpleExplanation: 'Empat kaidah Waqf yang selalu dijumpai dalam membaca Al-Qur’an & kitab kuning: (1) Kata bertanwin Nashab (ضَرَبْتُ زَيْدًا / غَفُورًا رَحِيمًا) bila dihentikan, tanwinnya diganti ALIF panjang (رَحِيمَا); adapun kata bertanwin Rafa’ atau Jar (جَاءَ زَيْدٌ / بِزَيْدٍ), tanwinnya dibuang dan huruf terakhir disukunkan (زَيْدْ). (2) Kata Maqshur bertanwin seperti هُدًى / عَصًا saat berhenti menetapkan Alifnya baik rafa’, nashab, maupun jar (هُدَى). (3) Isim Manqush yang ber-Al atau Mudhaf menetapkan Ya’-nya saat Waqf di segala keadaan (هَذَا الْقَاضِيْ / مَرَرْتُ بِالْقَاضِيْ); sedangkan bila tidak ber-Al dan tidak Mudhaf saat Rafa’ & Jar (هَذَا قَاضٍ / مَرَرْتُ بِقَاضٍ), pendapat paling masyhur membuang Ya’ sekaligus tanwin lalu berhenti di huruf sebelum Ya’ yang disukunkan (قَاضْ — boleh juga menetapkan Ya’), namun saat Nashab (رَأَيْتُ قَاضِيًا) wajib menetapkan Ya’ + Alif (قَاضِيَا)! (4) Ta’ Ta’nits pada Isim Mufrad berubah menjadi Ha’ (رَحْمَهْ) saat Waqf (kecuali beberapa lafaz mushaf Utsmani seperti رَحْمَتُ اللّٰهِ), sedangkan pada Jamak Muannats (مُسْلِمَاتٌ) dan huruf/fi’il (لَاتَ، قَامَتْ) tetap Ta’.',
        formingElements: [
          'Tanwin Nashab -> Alif (عَلِيمَا); Tanwin Rafa’/Jar -> Sukun (عَلِيمْ)',
          'Ta’ Ta’nits Isim Mufrad (ة) -> Ha’ sukun (شَجَرَهْ); Jamak Muannats (ات) & Fi’il -> Ta’ sukun (الْمُسْلِمَاتْ)',
          'Isim Manqush ber-Al (الْقَاضِي) -> tetap Ya’ sukun; tanpa Al saat Rafa’/Jar (قَاضٍ) -> masyhur berhenti dengan sukun Dhad (قَاضْ); saat Nashab (قَاضِيًا) -> berhenti dengan Alif (قَاضِيَا)',
          'Bentuk Mudhari’ Majzum/Amr yang tersisa 1 huruf seperti رَهْ / قِهْ -> wajib disambung Ha’ Saktah (سَكْتٍ)',
        ],
        processOrReason: 'Mengapa Tanwin Nashab diganti Alif bukan dibuang? Karena Fathah bertanwin sangat sepadan dan mudah meluncur ke bunyi Alif panjang (Mad ‘Iwadh), berbeda dengan Dhommah dan Kasrah yang terasa berat.',
        applicationConditions: 'Ingat bahwa Raum (bunyi lirih harakat) hanya masuk ke Dhommah dan Kasrah, dan Isymam (monyong bibir tanpa suara) hanya masuk ke Dhommah saja—tidak ada Raum/Isymam pada Fathah murni.',
        relationToOtherTopics: 'Kata berakhiran Ya’/Wawu pada Bab I’rab Taqdiri (Hal. 16) dan Mudhari’ Majzum Hadzf ‘Illat (Hal. 12) mengikuti aturan penulisan Ya’ dan Ha’ Saktah di bab ini.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا -> حَكِيمَا / رَحْمَةٌ -> رَحْمَهْ / هَذَا قَاضٍ -> قَاضْ / رَأَيْتُ قَاضِيًا -> قَاضِيَا',
        translation: 'Sesungguhnya Allah Maha Mengetahui lagi Maha Bijaksana / Rahmat / Ini seorang hakim / Aku melihat seorang hakim.',
        focusPart: 'حَكِيمَا, رَحْمَهْ, قَاضْ, قَاضِيَا',
        analysis: 'حَكِيمًا waqf mengganti tanwin nashab dengan Alif; رَحْمَةٌ waqf mengganti Ta’ Marbuthah dengan Ha’ sukun; قَاضٍ (rafa’ tanpa Al) masyhur berhenti dengan membuang Ya’ (قَاضْ); قَاضِيًا (nashab) menetapkan Ya’ dan mengganti tanwin dengan Alif.',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur menentukan cara Waqf yang fasih di akhir kata:',
      steps: [
        'Cek apakah kata berakhir Ta’ Ta’nits Mufrad (ة) -> ganti dengan Ha’ sukun (selain kata jamak ات / fi’il).',
        'Cek apakah berakhir Tanwin Fathah (selain ة) -> ganti dengan Alif panjang; bila Tanwin Dhommah/Kasrah -> buang tanwin dan sukunkan huruf terakhir.',
        'Jika kata merupakan Isim Manqush -> cek apakah ber-Al (tetap Ya’ di rafa’/jar) atau tanpa Al (buang Ya’ di rafa’/jar menurut masyhur; pakai Ya’+Alif di nashab).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan Kaidah Waqf Resmi Kitab (Hal. 95–96):',
      tables: [
        {
          title: 'Aturan Baku Waqf Berdasarkan Akhir Kata (Hal. 95–96)',
          headers: ['Kondisi Akhir Kata', 'Cara Berhenti (Waqf)', 'Contoh Tulis & Baca Waqf'],
          rows: [
            ['Tanwin Fathah (selain ة)', 'Ganti tanwin dengan Alif (Mad ‘Iwadh)', 'زَيْدًا -> زَيْدَا / حَكِيمًا -> حَكِيمَا'],
            ['Tanwin Dhommah / Kasrah', 'Buang tanwin, sukunkan huruf akhir (+ boleh Raum/Isymam)', 'زَيْدٌ / بِزَيْدٍ -> زَيْدْ'],
            ['Ta’ Ta’nits Isim Mufrad (ة)', 'Ubah Ta’ menjadi Ha’ sukun', 'رَحْمَةٌ / رَحْمَةً -> رَحْمَهْ'],
            ['Ta’ Jamak Muannats (ات) & Fi’il', 'Tetap Ta’ sukun (tak jadi Ha’)', 'الْمُسْلِمَاتُ -> الْمُسْلِمَاتْ'],
            ['Isim Manqush (Tanpa Al vs Ber-Al)', 'Ber-Al: tetap Ya’; Tanpa Al Rafa’/Jar: buang Ya’ (masyhur); Nashab: Ya’+Alif', 'الْقَاضِيْ / قَاضْ / قَاضِيَا'],
          ],
          takeaway: 'Isymam hanya berlaku pada harakat Dhommah (isyarat bibir tanpa suara); Fathah tidak menerima Raum maupun Isymam.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Berhenti pada رَحْمَةً dengan Alif (رَحْمَتَا), atau berhenti pada الْمُسْلِمَاتِ dengan Ha’ (الْمُسْلِمَاهْ), atau menyisipkan Isymam pada Fathah',
        whyItHappens: 'Menyamakan Ta’ Marbuthah bertanwin fathah dengan kata tak ber-Ta’, serta menyamakan Ta’ Jamak dengan Ta’ Mufrad.',
        correctForm: 'رَحْمَةً berhenti menjadi رَحْمَهْ; الْمُسْلِمَاتِ berhenti menjadi الْمُسْلِمَاتْ; Isymam khusus Dhommah',
        howToAvoid: 'Urutkan cek akhiran kata: bila berakhir ة -> selalu Ha’ saat Waqf tanpa menambah Alif; bila jamak ات -> selalu Ta’.',
      },
    ],
    ringkasan: {
      coreRule: 'Waqf pada dasarnya dengan Sukun Mahdh (ditambah variasi Raum untuk dhommah/kasrah dan Isymam khusus dhommah); Tanwin Nashab diganti Alif, Tanwin Rafa’/Jar disukunkan, Ta’ Ta’nits Mufrad berubah menjadi Ha’, dan Jamak Muannats tetap Ta’.',
      keyTerms: ['Sukun Mahdh', 'Raum', 'Isymam', 'Waqf Tanwin Nashab', 'Ta’ Marbuthah vs Jamak', 'Manqush Waqf'],
      mustRemember: [
        'Ta’ Marbuthah (رَحْمَةً) selalu berhenti dengan Ha’ (رَحْمَهْ), bukan رَحْمَتَا; sedangkan Jamak Muannats (الْمُسْلِمَاتُ) tetap Ta’.',
        'Isymam khusus untuk Dhommah; Fathah tidak pernah menerima Raum atau Isymam.',
      ],
      preQuizChecklist: ['Siap menentukan cara Waqf yang tepat pada kata bertanwin, Ta’ Ta’nits, dan Isim Manqush.'],
    },
  },

  'mutammimah-fihris': {
    chapterId: 'mutammimah-fihris',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 97–99 (Fihris / Daftar Isi Kitab Mutammimah al-Ajurumiyyah)',
    subTopics: [
      { id: 'm-fihris-peta', title: 'Peta Keseluruhan 55 Bab Kaidah Mutammimah (Hal. 4–96)', sectionKey: 'A' },
      { id: 'm-fihris-urutan', title: 'Sistematika Kitab: Kalam, I’rab, Ma’rifah, Marfu’at, Manshubat, Makhfudhat, Af’al, & Tawabi’', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 97–99 PDF memuat Fihris (Daftar Isi resmi) yang merangkum keseluruhan struktur bab dan halaman cetakan kitab Mutammimah al-Ajurumiyyah dari awal hingga akhir (99 halaman utuh).',
      importance:
        'Membantu penuntut ilmu meninjau keterhubungan antarbagian kitab — dari pondasi Kalam & I’rab, Nakirah-Ma’rifah, 10 Marfu’at, 15 Manshubat, 3 Makhfudhat, hingga Af’al, Tawabi’, dan bab penutup seperti ‘Adad dan Waqf.',
      disciplineRelation:
        'Bagian indeks kitab ini berstatus non-kaidah (daftar isi cetakan asli halaman 97–99), sehingga tidak memiliki soal kuis di halaman Latihan & Kuis.',
      prerequisites: ['Telah menelusuri daftar bab pada sidebar Pustaka Kitab.'],
    },
    konsepDasar: {
      summary: 'Fihris merupakan peta rujukan halaman cetakan kitab yang menghimpun judul seluruh bab kaidah Nahwu Imam Al-Haththab beserta nomor halaman aslinya.',
      terms: [
        {
          termArabic: 'فِهْرِسُ الْمُتَمِّمَةِ',
          termIndo: 'Fihris Mutammimah',
          definition: 'Indeks resmi di halaman akhir kitab (Hal. 97–99) yang memudahkan pembaca melacak bab yang hendak dimuraja’ah.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'فِهْرِسُ مَوْضُوعَاتِ مُتَمِّمَةِ الْآجُرُّومِيَّةِ',
        translation: 'Daftar isi pokok-pokok bahasan Mutammimah al-Ajurumiyyah.',
        focusPart: 'Bagian indeks cetak halaman 97–99',
        analysis: 'Menunjukkan susunan sistematis kitab mulai Bab Al-Kalam hingga Bab Al-Waqf.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara memanfaatkan halaman Fihris untuk muraja’ah:',
      steps: [
        'Gunakan Fihris di halaman 97–99 sebagai peta cepat bila ingin mencari satu bab spesifik dalam edisi cetak lengkap.',
        'Untuk melatih penguasaan kaidah secara interaktif, buka 55 bab kaidah Mutammimah (Bab 4–58) di tab Latihan & Kuis.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian indeks kitab (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Bab 59 memuat Fihris resmi kitab Mutammimah halaman 97–99 (non-kaidah; tanpa kuis).',
      keyTerms: ['Fihris Mutammimah', 'Peta 55 Bab Kaidah', 'Muraja’ah'],
      mustRemember: ['Bab indeks ini berstatus non-kaidah dan tidak memiliki soal kuis.'],
      preQuizChecklist: ['Bab indeks akhir kitab (non-kaidah).'],
    },
  },
};

import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_2A: Record<string, ChapterLearningModule> = {
  'mutammimah-alam': {
    chapterId: 'mutammimah-alam',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 24–25 (Bab al-‘Alam: Isim, Kunyah, Laqab, & ‘Alam Jinsi)',
    subTopics: [
      { id: 'n13-alam-jenis', title: '‘Alam Syakhshi vs ‘Alam Jinsi (أُسَامَةُ، ثُعَالَةُ)', sectionKey: 'B' },
      { id: 'n13-alam-tri', title: 'Isim, Kunyah (أَبُو/أُمُّ), & Laqab serta Urutan Penulisannya', sectionKey: 'C' },
      { id: 'n13-alam-irab', title: 'Hukum I’rab Gabungan Isim + Laqab (سَعِيدُ كُرْزٍ vs سَعِيدٌ كُرْزٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 24–25 membahas Ma’rifah ke-2 setelah Dhamir, yaitu ‘Alam (nama diri yang menunjuk entitas secara langsung), meliputi Isim, Kunyah, dan Laqab serta ‘Alam Syakhshi dan ‘Alam Jinsi.',
      importance:
        'Menguasai kaidah urutan Isim–Laqab serta i’rab gandengannya mencegah kesalahan harakat pada nama tokoh majemuk seperti سَعِيدُ كُرْزٍ dan عَبْدُ اللَّهِ زَيْنُ الْعَابِدِينَ.',
      disciplineRelation:
        'Terhubung erat dengan Bab Ghair Munsharif (Hal. 17–20), Badal/‘Athaf Bayan (Hal. 83–88), dan Idhafah (Hal. 72–73).',
      prerequisites: ['Mengetahui posisi ‘Alam sebagai Ma’rifah ke-2 di Bab Nakirah-Ma’rifah.'],
    },
    konsepDasar: {
      summary: '‘Alam menunjuk entitas tertentu tanpa penunjuk luar; terbagi dari segi bentuk menjadi Mufrad dan Murakkab (Idhafi/Mazji/Isnadi), dan dari segi makna/status menjadi Isim, Kunyah, dan Laqab.',
      terms: [
        {
          termArabic: 'الِاسْمُ وَالْكُنْيَةُ وَاللَّقَبُ',
          termIndo: 'Isim, Kunyah, dan Laqab',
          definition: 'Isim ialah nama asli (زَيْدٌ); Kunyah ialah julukan berawalan أَبٌ/أُمٌّ/ابْنٌ/بِنْتٌ (أَبُو بَكْرٍ); Laqab ialah gelar pujian atau celaan (زَيْنُ الْعَابِدِينَ، أَنْفُ النَّاقَةِ).',
        },
        {
          termArabic: 'الْعَلَمُ الشَّخْصِيُّ وَالْعَلَمُ الْجِنْسِيُّ',
          termIndo: '‘Alam Syakhshi vs ‘Alam Jinsi',
          definition: '‘Alam Syakhshi menunjuk satu individu spesifik (زَيْدٌ، مَكَّةُ), sedangkan ‘Alam Jinsi adalah nama diri bagi jenis hewan/benda yang berhukum Ma’rifah secara lafaz (أُسَامَةُ untuk singa, ثُعَالَةُ untuk rubah).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n13-rule-1',
        title: 'Urutan Wajib Isim–Laqab dan Hukum I’rab Idhafah vs Ittiba’',
        statement: 'وَإِذَا اجْتَمَعَ الِاسْمُ وَاللَّقَبُ وَجَبَ تَأْخِيرُ اللَّقَبِ، وَإِنْ كَانَا مُفْرَدَيْنِ فَالْأَصَحُّ الْإِضَافَةُ، وَإِلَّا فَالْإِتْبَاعُ.',
        simpleExplanation: 'Bila Isim bertemu Laqab, Laqab WAJIB diletakkan di belakang Isim. Bila keduanya satu kata (mufrad) seperti سَعِيدٌ dan كُرْزٌ, pendapat ashah mewajibkan Idhafah (سَعِيدُ كُرْزٍ); bila salah satu atau keduanya Murakkab (seperti عَبْدُ اللَّهِ زَيْنُ الْعَابِدِينَ), wajib Ittiba’ (Badal/‘Athaf Bayan) atau Qath’.',
        formingElements: [
          'Bentuk: Mufrad (زَيْدٌ), Idhafi (عَبْدُ اللَّهِ), Mazji (بَعْلَبَكُّ / سِيبَوَيْهِ), Isnadi (تَأَبَّطَ شَرًّا)',
          'Urutan Baku: Isim + Laqab; sedangkan Kunyah bebas di depan atau belakang Isim/Laqab',
        ],
        processOrReason: 'Laqab berfungsi menjelaskan nama asli seperti kedudukan sifat sesudah maushuf.',
        applicationConditions: 'Idhafah hanya berlaku jika keduanya Mufrad; bila salah satunya Murakkab, i’rab kata kedua mengikuti kata pertama.',
        exceptions: 'Boleh mendahulukan Laqab bila jauh lebih masyhur daripada nama aslinya, seperti الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ.',
        relationToOtherTopics: 'Murakkab Mazji berakhiran وَيْهِ (سِيبَوَيْهِ) mabni kasrah; Murakkab Isnadi ber-i’rab Hikayah.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'جَاءَ سَعِيدُ كُرْزٍ vs جَاءَ عَبْدُ اللَّهِ زَيْنُ الْعَابِدِينَ',
        translation: 'Datang Sa’id Kurz vs datang Abdullah Zainul Abidin.',
        focusPart: 'سَعِيدُ كُرْزٍ (Idhafah) vs عَبْدُ اللَّهِ زَيْنُ الْعَابِدِينَ (Ittiba’)',
        analysis: 'سَعِيدُ كُرْزٍ keduanya mufrad sehingga di-idhafahkan; عَبْدُ اللَّهِ dan زَيْنُ الْعَابِدِينَ keduanya murakkab sehingga wajib Ittiba’ (marfu’).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi jenis dan i’rab ‘Alam:',
      steps: [
        'Bedakan antara Isim, Kunyah (أَبُو/أُمُّ), dan Laqab (gelar).',
        'Pastikan Laqab diletakkan sesudah Isim.',
        'Jika Isim dan Laqab sama-sama satu kata -> boleh Idhafah (سَعِيدُ كُرْزٍ); jika ada yang Murakkab -> wajib Ittiba’.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Klasifikasi tiga aspek ‘Alam (Hal. 24–25):',
      tables: [
        {
          title: 'Klasifikasi Lengkap Al-‘Alam (Hal. 24–25)',
          headers: ['Aspek', 'Pembagian', 'Contoh', 'Hukum Utama'],
          rows: [
            ['Fungsi', 'Isim / Kunyah / Laqab', 'زَيْدٌ / أَبُو بَكْرٍ / أَنْفُ النَّاقَةِ', 'Laqab wajib di belakang Isim'],
            ['Struktur', 'Mufrad / Idhafi / Mazji / Isnadi', 'زَيْدٌ / عَبْدُ اللَّهِ / بَعْلَبَكُّ / تَأَبَّطَ شَرًّا', 'سِيبَوَيْهِ mabni kasrah; بَعْلَبَكُّ Ghair Munsharif'],
            ['Cakupan', 'Syakhshi vs Jinsi', 'زَيْدٌ vs أُسَامَةُ / ثُعَالَةُ', '‘Alam Jinsi berlaku hukum ma’rifah secara lafaz'],
          ],
          takeaway: '‘Alam Jinsi menolak ال secara lafaz dan sah menjadi Mubtada’ maupun Shahibul Hal.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'زَيْنُ الْعَابِدِينَ عَلِيٌّ atau عَبْدُ اللَّهِ أَنْفِ النَّاقَةِ (idhafah pada murakkab)',
        whyItHappens: 'Tertukar antara aturan Kunyah–Isim dan Isim–Laqab serta menerapkan idhafah pada nama majemuk.',
        correctForm: 'عَلِيٌّ زَيْنُ الْعَابِدِينَ dan عَبْدُ اللَّهِ أَنْفُ النَّاقَةِ (ittiba’)',
        howToAvoid: 'Cek jumlah kata masing-masing sebelum memilih Idhafah vs Ittiba’.',
      },
    ],
    ringkasan: {
      coreRule: '‘Alam terbagi Syakhshi/Jinsi dan Isim/Kunyah/Laqab; Laqab wajib di belakang Isim dan jika keduanya Mufrad maka ashah di-idhafahkan.',
      keyTerms: ['‘Alam Syakhshi', '‘Alam Jinsi', 'Isim-Kunyah-Laqab', 'Murakkab Mazji', 'Murakkab Isnadi'],
      mustRemember: [
        'Pada سَعِيدُ كُرْزٍ (sama-sama mufrad) di-idhafahkan; pada murakkab wajib Ittiba’.',
        'أُسَامَةُ dan ثُعَالَةُ termasuk ‘Alam Jinsi.',
      ],
      preQuizChecklist: ['Siap membedakan Isim, Kunyah, Laqab serta aturan urutan dan i’rab gabungannya.'],
    },
  },

  'mutammimah-isyarah': {
    chapterId: 'mutammimah-isyarah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 25–26 (Bab Ism al-Isyarah: Dekat, Tengah, & Jauh)',
    subTopics: [
      { id: 'n14-isyarah-lafaz', title: 'Lafaz Pokok Isim Isyarah (Mufrad, Tatsniyah, Jamak, & Tempat)', sectionKey: 'B' },
      { id: 'n14-isyarah-jarak', title: 'Penggunaan هَاءُ التَّنْبِيهِ, كَافُ الْخِطَابِ, & لَامُ الْبُعْدِ', sectionKey: 'C' },
      { id: 'n14-isyarah-irab', title: 'Status Mabni (Mufrad/Jamak) vs Mu’rab Alif/Ya’ (Tatsniyah)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 25–26 menguraikan Ma’rifah ke-3: Isim Isyarah (kata tunjuk untuk orang, benda, serta tempat pada jarak dekat, menengah, dan jauh).',
      importance:
        'Membedakan bentuk Mabni (هَذَا، هَذِهِ، أُولَئِكَ، ثَمَّ) dari bentuk Mu’rab Tatsniyah (هَذَانِ/هَذَيْنِ) serta mengetahui bahwa كَ pada ذَلِكَ hanyalah Huruf Khithab menghindarkan pelajar dari kesalahan analisis Mudhaf Ilaih.',
      disciplineRelation:
        'Berlanjut langsung ke Bab Isim Maushul (Hal. 26–29) dan Bab Badal (untuk susunan seperti ذَلِكَ الْكِتَابُ).',
      prerequisites: ['Menguasai tanda Rafa’/Nashab/Jar Tatsniyah dan konsep Mabni.'],
    },
    konsepDasar: {
      summary: 'Isim Isyarah menunjuk objek melalui isyarat indrawi atau maknawi; bentuk Mufrad, Jamak, dan Tempatnya Mabni, sedangkan bentuk Tatsniyahnya Mu’rab dengan Alif dan Ya’.',
      terms: [
        {
          termArabic: 'ذَا / ذِي (ذِهِ، تِي) / ذَانِ / تَانِ / أُولَاءِ',
          termIndo: 'Lafaz Pokok Isim Isyarah',
          definition: 'ذَا (tunggal lk.), ذِي/ذِهِ/تِي/تِهِ (tunggal pr.), ذَانِ/تَانِ (dua), أُولَاءِ (jamak berakal/non-akal).',
        },
        {
          termArabic: 'هُنَا / هُنَاكَ / هُنَالِكَ / ثَمَّ',
          termIndo: 'Isim Isyarah Tempat',
          definition: 'هُنَا/هَهُنَا untuk tempat dekat, هُنَاكَ untuk menengah, dan هُنَالِكَ/هَنَّا/ثَمَّ (fathah Tsa’) untuk tempat jauh.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n14-rule-1',
        title: 'Imbuhan Penunjuk Jarak & Larangan Gabung هَا + لَ',
        statement: 'فَلِلْقَرِيبِ الْمُجَرَّدُ أَوِ الْمَقْرُونُ بِهَا التَّنْبِيهِ، وَلِلْبَعِيدِ الْمَقْرُونُ بِالْكَافِ وَحْدَهَا أَوْ مَعَ اللَّامِ.',
        simpleExplanation: 'Jarak dekat memakai bentuk dasar atau diawali هَا (هَذَا); jarak menengah memakai كَافُ الْخِطَابِ (ذَاكَ / هَذَاكَ); jarak jauh menambah لَامُ الْبُعْدِ sebelum Kaf (ذَلِكَ، تِلْكَ). Namun dilarang menggabungkan هَا di depan dengan لَ di belakang (tidak boleh هَذَلِكَ) dan dilarang memasukkan لَ pada Tatsniyah dan أُولَاءِ.',
        formingElements: [
          'هَا Tanbih (awal) = huruf peringatan',
          'كَ Khithab (akhir) = huruf khithab (bukan dhamir mudhaf ilaih)',
          'لَ Bu’d (sebelum كَ) = penegas jarak jauh pada tunggal (ذَلِكَ، تِلْكَ)',
        ],
        processOrReason: 'Isim Isyarah bermakna isyarat yang menyerupai makna huruf sehingga asalnya Mabni, kecuali Tatsniyah yang tetap di-i’rab Alif/Ya’.',
        applicationConditions: 'Bedakan ثَمَّ (fathah = di sana, Isim Isyarah tempat jauh) dengan ثُمَّ (dhommah = kemudian, Huruf ‘Athaf).',
        exceptions: 'Pada أُولَئِكَ, Hamzah sebelum Kaf bukanlah Lam Bu’d; tetap mabni kasrah di akhir.',
        relationToOtherTopics: 'Kata ber-Al tepat setelah Isim Isyarah seperti هَذَا الرَّجُلُ sering di-i’rab sebagai Badal Muthabiq.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'هَذَانِ خَصْمَانِ / ذَلِكَ الْكِتَابُ / وَأَزْلَفْنَا ثَمَّ الْآخَرِينَ',
        translation: 'Inilah dua golongan yang bertengkar / Kitab itu / dan di sanalah Kami dekatkan golongan lain.',
        focusPart: 'هَذَانِ، ذَلِكَ، ثَمَّ',
        analysis: 'هَذَانِ Mubtada’ marfu’ tanda Alif; ذَلِكَ mabni fathah mahal Rafa’; ثَمَّ mabni fathah mahal Nashab Zharf Makan.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara menganalisis Isim Isyarah:',
      steps: [
        'Pisahkan imbuhan هَا (dekat), لَ (jauh), dan كَ (khithab) dari inti isyarah.',
        'Cek apakah Tatsniyah (هَذَانِ/هَذَيْنِ) -> Mu’rab Alif/Ya’; selain itu -> Mabni fi mahalli.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan bentuk Isim Isyarah (Hal. 25–26):',
      tables: [
        {
          title: 'Tabel Isim Isyarah Benda & Tempat (Hal. 25–26)',
          headers: ['Bentuk', 'Dekat', 'Menengah / Jauh', 'Hukum I’rab'],
          rows: [
            ['Tunggal Mudzakkar/Muannats', 'هَذَا / هَذِهِ', 'ذَاكَ، ذَلِكَ / تِلْكَ', 'Mabni'],
            ['Tatsniyah', 'هَذَانِ / هَاتَانِ', 'ذَانِكَ / تَانِكَ', 'Mu’rab Alif (Rafa’) / Ya’ (Nashab & Jar)'],
            ['Jamak', 'أُولَاءِ / هَؤُلَاءِ', 'أُولَئِكَ', 'Mabni kasrah'],
            ['Tempat', 'هُنَا / هَهُنَا', 'هُنَاكَ / هُنَالِكَ / ثَمَّ', 'Mabni mahal Nashab Zharf Makan'],
          ],
          takeaway: 'Huruf كَ pada ذَلِكَ adalah Huruf Khithab tanpa kedudukan i’rab.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menjadikan كَ pada ذَلِكَ sebagai Mudhaf Ilaih atau tertukar antara ثَمَّ dan ثُمَّ',
        whyItHappens: 'Menyamakan Huruf Khithab dengan Dhamir Mutakallim/Mukhathab.',
        correctForm: 'كَ adalah Huruf Khithab (tidak bermahal); tempat jauh ialah ثَمَّ (fathah)',
        howToAvoid: 'Perhatikan harakat Tsa’ dan pastikan apakah kata tetap Ma’rifah sebelum ada كَ.',
      },
    ],
    ringkasan: {
      coreRule: 'Isim Isyarah (termasuk هُنَا/ثَمَّ) seluruhnya Mabni kecuali bentuk Tatsniyahnya (ذَانِ/ذَيْنِ, تَانِ/تَيْنِ) yang Mu’rab dengan Alif dan Ya’.',
      keyTerms: ['هَاءُ التَّنْبِيهِ', 'كَافُ الْخِطَابِ', 'لَامُ الْبُعْدِ', 'Tatsniyah Isyarah', 'ثَمَّ'],
      mustRemember: [
        'Jangan gabungkan هَا Tanbih dan لَامُ الْبُعْدِ bersamaan.',
        'ثَمَّ (fathah) = di sana; ثُمَّ (dhommah) = kemudian.',
      ],
      preQuizChecklist: ['Siap membedakan bentuk dekat/jauh dan Mabni vs Mu’rab Tatsniyah pada Isim Isyarah.'],
    },
  },

  'mutammimah-maushul': {
    chapterId: 'mutammimah-maushul',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 26–29 (Bab al-Ism al-Maushul: Khash, Musytarak, Shilah, & ‘A’id)',
    subTopics: [
      { id: 'n15-maushul-khash', title: 'Isim Maushul Khash (الَّذِي..اللَّاتِي) vs 6 Musytarak', sectionKey: 'B' },
      { id: 'n15-maushul-shilah', title: 'Syarat Shilah Maushul (Jumlah Khabariyyah & Syibhul Jumlah)', sectionKey: 'C' },
      { id: 'n15-maushul-aid', title: 'Kaidah Dhamir ‘A’id & Pembuangannya saat Manshub/Majrur', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 26–29 membahas Ma’rifah ke-4: Isim Maushul (Khash dan 6 Musytarak) beserta kalimat penjelas (Shilah) dan Dhamir pengikatnya (‘A’id).',
      importance:
        'Mengetahui bahwa Shilah tidak bermahal i’rab, wajib berupa kalimat berita, dan sering membuang Dhamir ‘A’id yang menjadi Maf’ul (seperti ذَلِكَ الَّذِي يُبَشِّرُ اللَّهُ عِبَادَهُ) mencegah kebingungan saat membedah ayat Al-Qur’an.',
      disciplineRelation:
        'Terkait langsung dengan Na’at bagi kata ber-Al, Al Maushulah pada Isim Fa’il/Maf’ul, serta daftar Jumlah tanpa mahal i’rab.',
      prerequisites: ['Membedakan Jumlah Khabariyyah dari Jumlah Thalabiyyah/Insya’iyyah serta Syibhul Jumlah.'],
    },
    konsepDasar: {
      summary: 'Isim Maushul memerlukan Shilah (kalimat berita atau Zharf/Jar-Majrur) yang memuat Dhamir ‘A’id; terbagi menjadi 8 Maushul Khash dan 6 Maushul Musytarak.',
      terms: [
        {
          termArabic: 'الْمَوْصُولُ الْخَاصُّ وَالْمُشْتَرَكُ',
          termIndo: 'Maushul Khash vs Musytarak',
          definition: 'Khash (الَّذِي، الَّتِي، اللَّذَانِ، اللَّتَانِ، الَّذِينَ، الْأُلَى، اللَّاتِي/اللَّائِي) spesifik gender/bilangan; Musytarak (مَنْ، مَا، أَيٌّ، أَلْـ، ذُو Tha’iyyah، ذَا) satu bentuk untuk semua.',
        },
        {
          termArabic: 'الصِّلَةُ وَالْعَائِدُ',
          termIndo: 'Shilah & Dhamir ‘A’id',
          definition: 'Shilah ialah Jumlah Khabariyyah atau Syibhul Jumlah penuh setelah Maushul; ‘A’id ialah dhamir di dalam Shilah yang merujuk kembali ke Isim Maushul.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n15-rule-1',
        title: 'Enam Maushul Musytarak, Syarat Shilah, & Hukum Pembuangan ‘A’id',
        statement: 'وَيَحْتَاجُ كُلٌّ مِنَ الْمَوْصُولَاتِ إِلَى صِلَةٍ وَعَائِدٍ، فَالصِّلَةُ إِمَّا جُمْلَةٌ خَبَرِيَّةٌ مَعْلُومَةٌ خَالِيَةٌ مِنْ مَعْنَى التَّعَجُّبِ، أَوْ شِبْهُ جُمْلَةٍ.',
        simpleExplanation: 'Enam Musytarak ialah مَنْ, مَا, أَيٌّ (satu-satunya yang Mu’rab kecuali jika Mudhaf & Shadr Shilahnya dibuang seperti أَيُّهُمْ أَشَدُّ), أَلْـ (masuk ke Isim Fa’il/Maf’ul seperti الضَّارِبُ), ذُو Tha’iyyah (bermakna الَّذِي), dan ذَا setelah مَنْ/مَا istifham. Shilah wajib berupa kalimat berita (bukan perintah/takjub) atau Zharf/Jar-Majrur bermakna penuh. ‘A’id boleh dibuang terutama ketika menjadi Maf’ul Bih manshub atau majrur dengan huruf jar yang sama.',
        formingElements: [
          'Khash: seluruhnya Mabni kecuali Tatsniyah (اللَّذَانِ/اللَّذَيْنِ، اللَّتَانِ/اللَّتَيْنِ)',
          'Musytarak: مَنْ، مَا، أَيٌّ (Mu’rab kecuali Mudhaf + Shadr Shilah dibuang)، أَلْـ (pada shifat)، ذُو (Thayyi’)، ذَا (pasca مَنْ/مَا)',
        ],
        processOrReason: 'Karena Isim Maushul masih samar tanpa Shilah yang maklum, maka Shilah tidak boleh berupa jumlah thalabiyyah yang belum terjadi.',
        applicationConditions: 'Shilah berupa Zharf/Jar-Majrur (الَّذِي فِي الدَّارِ) menyimpan takdir fi’il اسْتَقَرَّ sehingga tidak perlu menampilkan dhamir tambahan.',
        exceptions: 'أَيٌّ Maushulah menjadi Mabni Dhommah hanya bila terkumpul dua syarat: diidhafahkan DAN pangkal Shilahnya (Mubtada’) dibuang (ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيعَةٍ أَيُّهُمْ أَشَدُّ).',
        relationToOtherTopics: 'Shilah Maushul tidak memiliki mahal i’rab.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'ذَلِكَ الَّذِي يُبَشِّرُ اللَّهُ عِبَادَهُ / جَاءَنِي الْقَائِمُ',
        translation: 'Itulah yang Allah gembirakan kepada hamba-hamba-Nya / datanglah orang yang berdiri.',
        focusPart: 'Pembuangan ‘A’id & أَلْ Maushulah',
        analysis: '‘A’id manshub/majrur (بِهِ/هُ) dibuang dari Shilah يُبَشِّرُ اللَّهُ عِبَادَهُ; pada الْقَائِمُ, أَلْ bermakna الَّذِي (Al Maushulah).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai struktur Isim Maushul:',
      steps: [
        'Tentukan jenis Maushul (Khash atau salah satu dari 6 Musytarak).',
        'Tentukan batas Shilah dan pastikan berupa Jumlah Khabariyyah atau Syibhul Jumlah penuh.',
        'Lacak Dhamir ‘A’id di dalam Shilah (atau identifikasi pembuangannya bila posisi Maf’ul).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan Maushul Khash vs Musytarak (Hal. 26–29):',
      tables: [
        {
          title: 'Daftar Maushul Khash & Musytarak (Hal. 26–29)',
          headers: ['Kelompok', 'Lafaz', 'Hukum I’rab'],
          rows: [
            ['Khash (Tunggal/Jamak)', 'الَّذِي، الَّتِي، الَّذِينَ، الْأُلَى، اللَّاتِي، اللَّائِي', 'Mabni (الَّذِينَ tetap Ya’)'],
            ['Khash (Tatsniyah)', 'اللَّذَانِ/اللَّذَيْنِ، اللَّتَانِ/اللَّتَيْنِ', 'Mu’rab Alif/Ya’'],
            ['Musytarak (Mabni)', 'مَنْ، مَا، أَلْـ (Shifat)، ذُو (Thayyi’)، ذَا', 'Mabni'],
            ['Musytarak (Mu’rab)', 'أَيٌّ', 'Mu’rab (Mabni Dhommah jika Mudhaf + buang Shadr Shilah)'],
          ],
          takeaway: 'أَلْ Maushulah khusus masuk pada Shifat Sharihah (Isim Fa’il/Maf’ul), bukan Isim Jamid.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai jumlah perintah sebagai Shilah atau memberi mahal i’rab pada Shilah Maushul',
        whyItHappens: 'Menyamakan Shilah dengan Na’at/Khabar.',
        correctForm: 'Shilah wajib Jumlah Khabariyyah dan tidak bermahal i’rab',
        howToAvoid: 'Bedakan mahal Isim Maushul (punya i’rab) dengan Shilahnya (tanpa mahal i’rab).',
      },
    ],
    ringkasan: {
      coreRule: 'Isim Maushul (Khash & 6 Musytarak) butuh Shilah Khabariyyah/Syibhul Jumlah dan Dhamir ‘A’id yang dapat dibuang saat posisi Maf’ul.',
      keyTerms: ['Maushul Khash', 'Maushul Musytarak', 'Shilah', 'Dhamir ‘A’id', 'أَلْ Maushulah'],
      mustRemember: [
        'Hanya أَيٌّ dari 6 Musytarak yang Mu’rab (kecuali Mudhaf + buang Shadr Shilah).',
        'Shilah Maushul tidak memiliki mahal i’rab.',
      ],
      preQuizChecklist: ['Siap mengenali seluruh Maushul Khash/Musytarak serta melacak Shilah dan ‘A’id-nya.'],
    },
  },

  'mutammimah-muarraf-al': {
    chapterId: 'mutammimah-muarraf-al',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 29–30 (Bab al-Mu’arraf bi Adat at-Ta’rif)',
    subTopics: [
      { id: 'n16-al-ahdiyyah', title: 'Alif-Lam ‘Ahdiyyah: Dzikri, Dzihni, & Hudhuri', sectionKey: 'B' },
      { id: 'n16-al-jinsiyyah', title: 'Alif-Lam Jinsiyyah: Mahiyyah, Istighraq Afrad, & Khasha’ish', sectionKey: 'C' },
      { id: 'n16-al-zaidah', title: 'Alif-Lam Za’idah (الْحَارِثُ) & Dialek Himyar (أَمْـ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 29–30 menguraikan Ma’rifah ke-5: kata benda ber-Alif-Lam Ta’rif yang dibagi menjadi ‘Ahdiyyah (3 macam) dan Jinsiyyah (3 macam), serta Al Za’idah dan dialek Himyar.',
      importance:
        'Membedakan apakah ال bermakna spesifik (‘Ahd) atau menyeluruh (Istighraq) amat menentukan ketepatan tafsir ayat Al-Qur’an dan pemahaman hukum fikih.',
      disciplineRelation:
        'Melengkapi pembagian Al Maushulah (Hal. 28) dan sifat ber-Al di Bab Na’at.',
      prerequisites: ['Memahami definisi Nakirah yang menerima الـ.'],
    },
    konsepDasar: {
      summary: 'Al Ta’rif terdiri atas ‘Ahdiyyah (Dzikri, Dzihni, Hudhuri) untuk menunjuk entitas dikenal dan Jinsiyyah (Mahiyyah, Istighraq Afrad, Istighraq Khasha’ish) untuk jenis; di luar itu ada Al Za’idah dan dialek Himyar (أَمْـ).',
      terms: [
        {
          termArabic: 'أَلْ الْعَهْدِيَّةُ (ذِكْرِيٌّ، ذِهْنِيٌّ، حُضُورِيٌّ)',
          termIndo: 'Al ‘Ahdiyyah (3 Macam)',
          definition: 'Dzikri (disebut sebelumnya: فَعَصَى فِرْعَوْنُ الرَّسُولَ), Dzihni (diketahui di benak: إِذْ هُمَا فِي الْغَارِ), dan Hudhuri (hadir sekarang: الْيَوْمَ أَكْمَلْتُ).',
        },
        {
          termArabic: 'أَلْ الْجِنْسِيَّةُ (مَاهِيَّةٌ، اسْتِغْرَاقُ الْأَفْرَادِ، الْخَصَائِصِ)',
          termIndo: 'Al Jinsiyyah (3 Macam)',
          definition: 'Mahiyyah (hakikat: مِنَ الْمَاءِ), Istighraq Afrad (semua individu, uji ganti كُلّ secara hakiki: خُلِقَ الْإِنْسَانُ ضَعِيفًا), dan Istighraq Khasha’ish (kesempurnaan sifat: أَنْتَ الرَّجُلُ عِلْمًا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n16-rule-1',
        title: 'Membedakan 6 Makna Al Ta’rif, Al Za’idah, dan Dialek أَمْـ',
        statement: 'أَلْ الْمُعَرِّفَةُ إِمَّا لِلْعَهْدِ وَإِمَّا لِلْجِنْسِ، وَقَدْ تُزَادُ فَلَا تُفِيدُ تَعْرِيفًا، وَفِي لُغَةِ حِمْيَرَ تُبْدَلُ لَامُهَا مِيمًا.',
        simpleExplanation: 'Gunakan uji konteks: bila merujuk sesuatu yang baru disebut/dikenal/hadir -> ‘Ahdiyyah; bila menunjuk jenis secara utuh/hakikat -> Jinsiyyah (uji ganti كُلّ untuk Istighraq Afrad). Adapun pada nama orang (الْحَارِثُ) bersifat Za’idah, dan suku Himyar mengganti Lam menjadi Mim (أَمْبِرِّ أَمْصِيَامُ).',
        formingElements: [
          '‘Ahd: Dzikri, Dzihni, Hudhuri',
          'Jins: Mahiyyah, Istighraq Afrad, Istighraq Khasha’ish',
          'Non-Ta’rif: Al Za’idah (الْحَارِثُ) & dialek Himyar (أَمْـ)',
        ],
        processOrReason: 'Konteks penyebutan awal, pengetahuan pendengar, dan kehadiran indrawi menentukan cakupan rujukan kata benda ber-Al.',
        applicationConditions: 'Istighraq Afrad diuji dengan sahnya menyematkan kata كُلّ secara nyata.',
        exceptions: 'Pada Al Maushulah (الضَّارِبُ), makna ال adalah "yang" (Isim), bukan Al Ta’rif (Harf).',
        relationToOtherTopics: 'Berhubungan erat dengan hukum Isim ber-Al dalam Bab Na’at dan Mudhaf.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَعَصَى فِرْعَوْنُ الرَّسُولَ / لَيْسَ مِنَ امْبِرِّ امْصِيَامُ فِي امْسَفَرِ',
        translation: 'Maka Fir’aun mendurhakai Rasul itu / Bukan termasuk kebaikan berpuasa dalam safar.',
        focusPart: 'الرَّسُولَ dan امْبِرِّ امْصِيَامُ امْسَفَرِ',
        analysis: 'الرَّسُولَ = ‘Ahd Dzikri (merujuk رَسُولًا sebelumnya); امْبِرِّ = dialek Himyar mengganti Lam Ta’rif menjadi Mim.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan makna Alif-Lam:',
      steps: [
        'Pastikan bukan Al Maushulah atau Al Za’idah.',
        'Cek apakah merujuk satu objek spesifik (‘Ahd) atau keseluruhan jenis/hakikat (Jins).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan jenis Alif-Lam (Hal. 29–30):',
      tables: [
        {
          title: 'Matriks Al Ta’rif & Al Za’idah (Hal. 29–30)',
          headers: ['Kategori', 'Sub-Jenis', 'Contoh'],
          rows: [
            ['‘Ahdiyyah', 'Dzikri / Dzihni / Hudhuri', 'الرَّسُولَ / الْغَارِ / الْيَوْمَ'],
            ['Jinsiyyah', 'Mahiyyah / Istighraq Afrad / Khasha’ish', 'الْمَاءِ / الْإِنْسَانُ / الرَّجُلُ'],
            ['Lainnya', 'Al Za’idah / Dialek Himyar', 'الْحَارِثُ / امْبِرِّ'],
          ],
          takeaway: 'Uji kata كُلّ membedakan Istighraq Afrad secara tegas dari makna jenis lainnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyamakan seluruh ال bermakna "itu" atau menganggap ال pada الْحَارِثُ yang memakrifahkannya',
        whyItHappens: 'Mengabaikan konteks Istighraq/Mahiyyah dan Al Za’idah pada nama diri.',
        correctForm: 'Sesuaikan makna ال dengan konteks (‘Ahd vs Jins); الْحَارِثُ sudah Ma’rifah sebagai ‘Alam',
        howToAvoid: 'Periksa penyebutan nakirah sebelumnya serta uji penggantian dengan كُلّ.',
      },
    ],
    ringkasan: {
      coreRule: 'Al Ta’rif terbagi ‘Ahdiyyah (3) dan Jinsiyyah (3), sementara Al pada nama seperti الْحَارِثُ bersifat Za’idah dan dialek Himyar melafalkannya أَمْـ.',
      keyTerms: ['‘Ahd Dzikri', '‘Ahd Dzihni', '‘Ahd Hudhuri', 'Mahiyyah', 'Istighraq', 'Al Za’idah', 'Himyar'],
      mustRemember: [
        'Uji Istighraq Afrad adalah sahnya diganti kata كُلّ secara hakiki.',
        'Contoh dialek Himyar di kitab: لَيْسَ مِنَ امْبِرِّ امْصِيَامُ فِي امْسَفَرِ.',
      ],
      preQuizChecklist: ['Siap membedakan 6 makna Al Ta’rif dan Al Za’idah.'],
    },
  },

  'mutammimah-fashl-mudhaf': {
    chapterId: 'mutammimah-fashl-mudhaf',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 30 (Fashl: Al-Mudhaf ila Wahid min al-Ma’arif al-Khams)',
    subTopics: [
      { id: 'n17-mudhaf-5', title: 'Mudhaf kepada Salah Satu dari Lima Golongan Ma’rifah', sectionKey: 'B' },
      { id: 'n17-mudhaf-derajat', title: 'Derajat Mudhaf ke Dhamir Setingkat ‘Alam Menurut Pendapat Ashah', sectionKey: 'C' },
      { id: 'n17-mudhaf-takhshish', title: 'Mudhaf ke Nakirah (Takhshish) vs Idhafah Lafzhiyyah', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 30 menjelaskan Ma’rifah ke-6: kata benda yang di-idhafahkan kepada salah satu dari 5 golongan Ma’rifah sebelumnya beserta tingkat kekuatannya.',
      importance:
        'Banyak frasa penting seperti غُلَامُ زَيْدٍ، كِتَابُكَ، dan بَيْتُ اللَّهِ berstatus Ma’rifah karena Mudhaf Ilaihnya; mengetahui derajatnya krusial untuk hukum Na’at dan Mubtada’.',
      disciplineRelation:
        'Menghubungkan Bab Nakirah-Ma’rifah dengan Bab Idhafah (Hal. 72–73) dan Bab Na’at (Hal. 79–82).',
      prerequisites: ['Menguasai urutan kekuatan 5 Ma’rifah sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Mudhaf kepada salah satu dari 5 Ma’rifah mewarisi derajat Ma’rifah Mudhaf Ilaihnya, KECUALI Mudhaf ke Dhamir yang menurut pendapat ashah setara dengan ‘Alam (peringkat ke-2).',
      terms: [
        {
          termArabic: 'الْمُضَافُ إِلَى مَعْرِفَةٍ',
          termIndo: 'Mudhaf kepada Ma’rifah',
          definition: 'Lima contoh baku kitab: غُلَامِي (ke Dhamir), غُلَامُ زَيْدٍ (ke ‘Alam), غُلَامُ هَذَا (ke Isyarah), غُلَامُ الَّذِي قَامَ (ke Maushul), dan غُلَامُ الرَّجُلِ (ke ber-Al).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n17-rule-1',
        title: 'Derajat Kema’rifahan Mudhaf dan Pengecualiannya',
        statement: 'وَهُوَ فِي رُتْبَةِ مَا أُضِيفَ إِلَيْهِ إِلَّا الْمُضَافَ إِلَى الْمُضْمَرِ فَفِي رُتْبَةِ الْعَلَمِ عَلَى الْأَصَحِّ.',
        simpleExplanation: 'Mudhaf kepada Dhamir (غُلَامِي / صَاحِبُكَ) setara derajatnya dengan ‘Alam agar sah menjadi Na’at bagi ‘Alam (مَرَرْتُ بِزَيْدٍ صَاحِبِكَ). Adapun Mudhaf kepada Nakirah (غُلَامُ رَجُلٍ) tetap berstatus Nakirah (hanya Takhshish), demikian pula Idhafah Lafzhiyyah (ضَارِبُ زَيْدٍ).',
        formingElements: ['5 pasangan Mudhaf ke Ma’rifah', 'Mudhaf ke Nakirah -> tetap Nakirah (Takhshish)'],
        processOrReason: 'Karena kata bersandar ke Dhamir masih dapat disematkan sebagai Na’at bagi nama diri (‘Alam).',
        applicationConditions: 'Berlaku hanya pada Idhafah Maknawiyah sejati.',
        relationToOtherTopics: 'Dirinci lebih jauh di Bab Makhfudh bil-Idhafah (Hal. 72–73).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَرَرْتُ بِزَيْدٍ صَاحِبِكَ vs جَاءَنِي غُلَامُ رَجُلٍ',
        translation: 'Aku bertemu Zaid temanmu vs datang pembantu seorang lelaki.',
        focusPart: 'صَاحِبِكَ vs غُلَامُ رَجُلٍ',
        analysis: 'صَاحِبِكَ Ma’rifah setara ‘Alam (sah jadi Na’at bagi زَيْدٍ); غُلَامُ رَجُلٍ tetap Nakirah karena disandarkan ke Nakirah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengecek status kema’rifahan Mudhaf:',
      steps: [
        'Pastikan termasuk Idhafah Maknawiyah.',
        'Periksa Mudhaf Ilaihnya: jika Ma’rifah -> ikut derajatnya (kecuali Dhamir = setara ‘Alam); jika Nakirah -> tetap Nakirah.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Tabel derajat Mudhaf (Hal. 30):',
      tables: [
        {
          title: 'Derajat Ma’rifah pada Susunan Idhafah (Hal. 30)',
          headers: ['Bentuk', 'Contoh', 'Status & Derajat'],
          rows: [
            ['Mudhaf ke Dhamir', 'غُلَامِي', 'Ma’rifah setara ‘Alam (pendapat ashah)'],
            ['Mudhaf ke ‘Alam/Isyarah/Maushul/ber-Al', 'غُلَامُ زَيْدٍ / هَذَا / الَّذِي / الرَّجُلِ', 'Ma’rifah setingkat Mudhaf Ilaihnya'],
            ['Mudhaf ke Nakirah', 'غُلَامُ رَجُلٍ', 'Nakirah (Takhshish)'],
          ],
          takeaway: 'Mudhaf mewarisi status Ma’rifah hanya dari Mudhaf Ilaihnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap غُلَامُ رَجُلٍ sudah Ma’rifah atau menempatkan غُلَامِي lebih kuat dari ‘Alam',
        whyItHappens: 'Melupakan syarat Mudhaf Ilaih dan hukum khusus Mudhaf ke Dhamir.',
        correctForm: 'غُلَامُ رَجُلٍ tetap Nakirah; غُلَامِي setara ‘Alam menurut ashah',
        howToAvoid: 'Cek selalu status Mudhaf Ilaih di akhir frasa.',
      },
    ],
    ringkasan: {
      coreRule: 'Mudhaf kepada salah satu dari 5 Ma’rifah derajatnya mengikuti Mudhaf Ilaihnya, kecuali Mudhaf kepada Dhamir yang setara ‘Alam.',
      keyTerms: ['Mudhaf ke Ma’rifah', 'Mudhaf ke Dhamir', 'Takhshish', 'Idhafah Maknawiyah'],
      mustRemember: [
        'Contoh baku kitab: غُلَامِي، غُلَامُ زَيْدٍ، غُلَامُ هَذَا، غُلَامُ الَّذِي قَامَ، غُلَامُ الرَّجُلِ.',
      ],
      preQuizChecklist: ['Siap menilai status Ma’rifah/Nakirah dan peringkat kekuatan susunan Idhafah.'],
    },
  },

  'mutammimah-marfuat': {
    chapterId: 'mutammimah-marfuat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 30–31 (Bab Marfu’at al-Asma’: 10 Jenis Isim Marfu’)',
    subTopics: [
      { id: 'n18-marfu-10', title: 'Sepuluh Jenis Isim Marfu’ Mutammimah (vs 7 di Ajurumiyyah)', sectionKey: 'B' },
      { id: 'n18-marfu-pembagian', title: 'Pengelompokan: ‘Umdah, Nawasikh, & Tawabi’', sectionKey: 'C' },
      { id: 'n18-marfu-analisis', title: 'Pemetaan Jabatan Marfu’ pada Kalimat Arab', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 30–31 membuka bab Marfu’at al-Asma’ dengan merinci 10 golongan kata benda yang wajib dibaca Rafa’ dalam kitab Mutammimah.',
      importance:
        'Menghafal daftar 10 Marfu’at mempermudah identifikasi kapan Isim berharakat Dhommah, Wawu, atau Alif dibanding 15 Manshubat dan 3 Makhfudhat.',
      disciplineRelation:
        'Menjadi kerangka bahasan seluruh bab Marfu’at mulai Fa’il (Hal. 31) sampai Zhanna (Hal. 53).',
      prerequisites: ['Menguasai seluruh tanda I’rab Rafa’.'],
    },
    konsepDasar: {
      summary: 'Sepuluh Isim Marfu’ terdiri atas 4 pokok kalimat (Fa’il, Na’ibul Fa’il, Mubtada’, Khabar), 5 hasil amil Nawasikh (Isim Kaana, Isim Huruf Laisa, Isim Af’al Muqarabah, Khabar Inna, Khabar Laa Jins), dan 1 golongan Tawabi’.',
      terms: [
        {
          termArabic: 'الْمَرْفُوعَاتُ الْعَشَرَةُ',
          termIndo: 'Sepuluh Isim Marfu’ Mutammimah',
          definition: 'Fa’il, Na’ibul Fa’il, Mubtada’, Khabar, Isim Kaana, Isim Huruf Laisa (مَا/لَا/لَاتَ/إِنْ), Isim Af’al Muqarabah (كَادَ/عَسَى), Khabar Inna, Khabar Laa Linafyil Jins, dan Tawabi’ lil-Marfu’.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n18-rule-1',
        title: 'Mengapa Mutammimah Memecah 10 Marfu’at Dibanding 7 di Ajurumiyyah',
        statement: 'الْمَرْفُوعَاتُ عَشَرَةٌ: الْفَاعِلُ، وَنَائِبُ الْفَاعِلِ، وَالْمُبْتَدَأُ، وَالْخَبَرُ، وَاسْمُ كَانَ، وَاسْمُ الْحُرُوفِ الْمُشَبَّهَةِ بِلَيْسَ، وَاسْمُ أَفْعَالِ الْمُقَارَبَةِ، وَخَبَرُ إِنَّ، وَخَبَرُ لَا الَّتِي لِنَفْيِ الْجِنْسِ، وَالتَّابِعُ لِلْمَرْفُوعِ.',
        simpleExplanation: 'Mutammimah memisahkan Huruf Laisa (مَا/لَا/لَاتَ/إِنْ), Af’alul Muqarabah (كَادَ/عَسَى), dan Khabar Laa Jins sebagai item mandiri karena masing-masing punya syarat khusus di luar Kaana dan Inna.',
        formingElements: ['4 Pokok kalimat (‘Umdah)', '3 Nawasikh Rafa’ Isim', '2 Nawasikh Rafa’ Khabar', '1 Tawabi’ (Na’at, ‘Athaf, Taukid, Badal)'],
        processOrReason: 'Isim berstatus Marfu’ saat menjadi tiang utama kalimat sebelum dimasuki pengubah.',
        applicationConditions: 'Tawabi’ mengikuti kata yang diikuti (jika marfu’ maka ikut marfu’).',
        relationToOtherTopics: 'Bandingkan dengan 15 Manshubat (Hal. 54) dan 3 Makhfudhat (Hal. 69).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'قَامَ زَيْدٌ الْعَاقِلُ / إِنَّ زَيْدًا قَائِمٌ / مَا هَذَا بَشَرًا',
        translation: 'Zaid yang berakal berdiri / Sesungguhnya Zaid berdiri / Bukanlah ini manusia.',
        focusPart: 'زَيْدٌ، الْعَاقِلُ، قَائِمٌ، هَذَا',
        analysis: 'Fa’il, Na’at marfu’, Khabar Inna, dan Isim مَا Hijaziyyah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi penyebab Rafa’ suatu Isim:',
      steps: [
        'Cek apakah setelah Fi’il Ma’lum (Fa’il) atau Majhul (Na’ibul Fa’il).',
        'Cek apakah Mubtada’/Khabar atau terkena Nawasikh.',
        'Cek apakah menjadi pengikut (Tawabi’) kata marfu’ sebelumnya.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Daftar 10 Isim Marfu’ (Hal. 30–31):',
      tables: [
        {
          title: 'Daftar Resmi 10 Isim Marfu’ (Hal. 30–31)',
          headers: ['Kelompok', 'Jabatan Marfu’', 'Contoh'],
          rows: [
            ['Inti Kalimat', 'Fa’il, Na’ibul Fa’il, Mubtada’, Khabar', 'قَامَ زَيْدٌ، ضُرِبَ زَيْدٌ، زَيْدٌ قَائِمٌ'],
            ['Nawasikh Isim Marfu’', 'Isim Kaana, Huruf Laisa, Muqarabah', 'كَانَ زَيْدٌ، مَا هَذَا، كَادَ زَيْدٌ'],
            ['Nawasikh Khabar Marfu’', 'Khabar Inna & Khabar Laa Jins', 'إِنَّ زَيْدًا قَائِمٌ، لَا رَجُلَ قَائِمٌ'],
            ['Pengikut', 'Tawabi’ (Na’at, ‘Athaf, Taukid, Badal)', 'زَيْدٌ الْعَاقِلُ'],
          ],
          takeaway: 'Khabar Kaana/Laisa/Muqarabah justru Manshub, sedangkan Isim Inna/Laa Jins justru Manshub/Mabni.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Tertukar antara Khabar Kaana (Manshub) dan Khabar Inna (Marfu’)',
        whyItHappens: 'Mencampuradukkan arah amal dua kelompok Nawasikh.',
        correctForm: 'كَانَ زَيْدٌ قَائِمًا (Khabar Kaana Manshub) vs إِنَّ زَيْدًا قَائِمٌ (Khabar Inna Marfu’)',
        howToAvoid: 'Hafalkan: Kaana = Rafa’-Nashab; Inna = Nashab-Rafa’.',
      },
    ],
    ringkasan: {
      coreRule: 'Mutammimah menetapkan 10 Isim Marfu’: Fa’il, Na’ibul Fa’il, Mubtada’, Khabar, Isim Kaana/Huruf Laisa/Muqarabah, Khabar Inna/Laa Jins, serta Tawabi’ lil-Marfu’.',
      keyTerms: ['10 Marfu’at', '‘Umdah', 'Nawasikh', 'Huruf Laisa', 'Af’alul Muqarabah'],
      mustRemember: [
        'Tiga rincian tambahan di Mutammimah: Huruf Laisa, Af’alul Muqarabah, dan Khabar Laa Jins.',
      ],
      preQuizChecklist: ['Siap membedakan ke-10 jabatan Marfu’ dalam teks kitab.'],
    },
  },

  'mutammimah-fail': {
    chapterId: 'mutammimah-fail',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 31–33 (Bab al-Fa’il: Hukum Fi’il Tunggal, Ta’nits, & Urutan)',
    subTopics: [
      { id: 'n19-fail-definisi', title: 'Fa’il Zhahir, Dhamir, & Mashdar Mu’awwal', sectionKey: 'B' },
      { id: 'n19-fail-tunggal', title: 'Fi’il Tetap Tunggal sebelum Fa’il Zhahir & Ta’nits Wajib vs Jaiz', sectionKey: 'C' },
      { id: 'n19-fail-urutan', title: 'Kaidah Urutan Wajib Fa’il Dulu vs Wajib Maf’ul Dulu', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 31–33 merinci hukum Fa’il: bentuk Zhahir/Dhamir, kewajiban Fi’il tetap tunggal, kaidah wajib-jaiz Ta’ Ta’nits, serta urutan wajib antara Fa’il dan Maf’ul.',
      importance:
        'Menghindari kesalahan menjamakkan Fi’il sebelum Fa’il Zhahir (قَامَ الزَّيْدُونَ bukan قَامُوا الزَّيْدُونَ) serta mengenali Maf’ul Muqaddam seperti وَإِذِ ابْتَلَى إِبْرَاهِيمَ رَبُّهُ.',
      disciplineRelation:
        'Berlanjut ke Bab Na’ibul Fa’il (Hal. 33–35) dan Maf’ul Bih (Hal. 54–55).',
      prerequisites: ['Menguasai Bab Dhamir dan tanda Rafa’.'],
    },
    konsepDasar: {
      summary: 'Fa’il ialah Isim Marfu’ sesudah Fi’il Ma’lum yang disandarkan kepadanya; Fi’il tetap tunggal meski Fa’il Zhahirnya dua/jamak, wajib Ta’nits di dua kondisi, dan bisa didahului Maf’ul dalam kondisi tertentu.',
      terms: [
        {
          termArabic: 'الْفَاعِلُ الظَّاهِرُ وَالْمُضْمَرُ',
          termIndo: 'Fa’il Zhahir vs Dhamir',
          definition: 'Zhahir tampak lafaznya (قَامَ زَيْدٌ); Dhamir sebanyak 12 bentuk muttashil/mustatir (ضَرَبْتُ، قَامَ).',
        },
        {
          termArabic: 'تَجْرِيدُ الْفِعْلِ',
          termIndo: 'Fi’il Tetap Tunggal',
          definition: 'Fi’il di depan Fa’il Zhahir selalu berbentuk tunggal tanpa tanda Tatsniyah/Jamak (قَامَ الزَّيْدَانِ، قَامَ الزَّيْدُونَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n19-rule-1',
        title: 'Wajib-Jaiz Ta’nits Fi’il serta Urutan Fa’il–Maf’ul',
        statement: 'تَجِبُ تَاءُ التَّأْنِيثِ فِي مَوْضِعَيْنِ... وَقَدْ يَجِبُ تَقْدِيمُ الْفَاعِلِ أَوْ تَأْخِيرُهُ.',
        simpleExplanation: 'Ta’ Ta’nits WAJIB pada dua kondisi: (1) Fa’il Dhamir Mustatir merujuk Muannats (الشَّمْسُ طَلَعَتْ), (2) Fa’il Zhahir Muannats Hakiki bersambung langsung (قَامَتْ هِنْدٌ). Boleh (Jaiz) bila terpisah non-إِلَّا, Muannats Majazi zhahir (طَلَعَ/طَلَعَتِ الشَّمْسُ), atau Jamak Taksir. Urutan WAJIB Fa’il dulu bila harakat samar (ضَرَبَ مُوسَى عِيسَى); sebaliknya WAJIB Maf’ul dulu bila Fa’il ber-dhamir rujuk ke Maf’ul (وَإِذِ ابْتَلَى إِبْرَاهِيمَ رَبُّهُ) atau Fa’il dibatasi إِلَّا/إِنَّمَا (إِنَّمَا يَخْشَى اللَّهَ... الْعُلَمَاءُ).',
        formingElements: ['Wajib Ta’nits (2 kondisi)', 'Jaiz Ta’nits (3 kondisi)', 'Wajib Fa’il dulu (4 kondisi) vs Wajib Maf’ul dulu (2 kondisi utama)'],
        processOrReason: 'Dhamir tidak boleh merujuk kepada kata yang disebut sesudahnya secara lafaz sekaligus kedudukan.',
        applicationConditions: 'Jika dibatasi إِلَّا pada Muannats Hakiki (مَا قَامَ إِلَّا هِنْدٌ), pendapat terpilih melarang Ta’ Ta’nits.',
        relationToOtherTopics: 'Berlaku sama persis pada Na’ibul Fa’il (Hal. 33–35).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَإِذِ ابْتَلَى إِبْرَاهِيمَ رَبُّهُ / إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ',
        translation: 'Ketika Tuhannya menguji Ibrahim / Sesungguhnya yang takut kepada Allah hanyalah para ulama.',
        focusPart: 'إِبْرَاهِيمَ رَبُّهُ dan اللَّهَ... الْعُلَمَاءُ',
        analysis: 'Maf’ul Bih (إِبْرَاهِيمَ / اللَّهَ) wajib didahulukan sebelum Fa’il (رَبُّهُ / الْعُلَمَاءُ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan Fa’il pada teks kitab:',
      steps: [
        'Pastikan Fi’il berbentuk Ma’lum, lalu cari Isim Marfu’ sesudahnya (jangan tertukar bila Maf’ul didahulukan).',
        'Periksa Fi’il tetap tunggal sebelum Fa’il Zhahir serta hukum Ta’nitsnya.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan hukum Ta’nits dan Urutan Fa’il–Maf’ul (Hal. 31–33):',
      tables: [
        {
          title: 'Hukum Ta’nits & Urutan Fa’il–Maf’ul (Hal. 31–33)',
          headers: ['Aspek', 'Hukum', 'Contoh'],
          rows: [
            ['Ta’nits Fi’il', 'Wajib vs Jaiz', 'قَامَتْ هِنْدٌ، الشَّمْسُ طَلَعَتْ (wajib) vs طَلَعَ الشَّمْسُ (jaiz)'],
            ['Urutan', 'Wajib Fa’il dulu vs Wajib Maf’ul dulu', 'ضَرَبَ مُوسَى عِيسَى vs ابْتَلَى إِبْرَاهِيمَ رَبُّهُ'],
          ],
          takeaway: 'Selalu dahulukan pemeriksaan tanda Rafa’ dibanding posisi urutan kata.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'قَامُوا الزَّيْدُونَ atau mengira إِبْرَاهِيمَ sebagai Fa’il pada وَإِذِ ابْتَلَى إِبْرَاهِيمَ رَبُّهُ',
        whyItHappens: 'Menjamakkan fi’il sebelum fa’il zhahir dan mengabaikan tanda harakat i’rab.',
        correctForm: 'قَامَ الزَّيْدُونَ; dan رَبُّهُ (dhommah) ialah Fa’ilnya',
        howToAvoid: 'Cek tanda Rafa’ pada akhir kata sebelum menetapkan siapa pelakunya.',
      },
    ],
    ringkasan: {
      coreRule: 'Fa’il ialah Isim Marfu’ setelah Fi’il Ma’lum; Fi’il tetap tunggal bagi Fa’il Zhahir, Ta’nits wajib di 2 kondisi, dan Maf’ul wajib didahulukan pada kasus dhamir rujuk maupun pembatasan Fa’il.',
      keyTerms: ['Fa’il Zhahir', 'Tajrid Fi’il', 'Ta’nits Wajib/Jaiz', 'Taqdim Maf’ul'],
      mustRemember: [
        'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ: اللَّهَ Maf’ul Muqaddam, الْعُلَمَاءُ Fa’il Mu’akhkhar.',
      ],
      preQuizChecklist: ['Siap membedakan Fa’il vs Maf’ul dan menentukan wajib-jaiz Ta’nits.'],
    },
  },

  'mutammimah-naibul-fail': {
    chapterId: 'mutammimah-naibul-fail',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 33–35 (Bab an-Na’ib ‘anil Fa’il: Cara Majhul & 4 Pengganti)',
    subTopics: [
      { id: 'n20-naib-bentuk', title: 'Cara Mengubah Fi’il ke Majhul (Madhi, Mudhari’, & Ajwaf قِيلَ)', sectionKey: 'B' },
      { id: 'n20-naib-4', title: 'Empat Calon Pengganti Fa’il & Prioritas Utama Maf’ul Bih', sectionKey: 'C' },
      { id: 'n20-naib-syarat', title: 'Syarat Mukhtash bagi Masdar & Zharf sebagai Na’ibul Fa’il', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 33–35 menerangkan Bab Na’ibul Fa’il (pengganti Fa’il dalam kalimat pasif / Mabni lil-Majhul), mencakup perubahan vokal Fi’il serta 4 hal yang bisa menggantikan Fa’il.',
      importance:
        'Mengenali pola Majhul (ضُرِبَ، تُعُلِّمَ، اُسْتُخْرِجَ، قِيلَ، يُضْرَبُ) mencegah kekeliruan fatal membaca aktif menjadi pasif atau sebaliknya pada kitab gundul.',
      disciplineRelation:
        'Melanjutkan Bab Fa’il (Hal. 31–33) dan terkait dengan Bab Maf’ul Muthlaq, Zharf, serta Jar-Majrur.',
      prerequisites: ['Menguasai Bab Fa’il dan membedakan Fi’il Lazim vs Muta’addi.'],
    },
    konsepDasar: {
      summary: 'Saat Fa’il dibuang, Fi’il diubah ke bentuk Majhul (Madhi: dhommah awal + kasrah pra-akhir; Mudhari’: dhommah awal + fathah pra-akhir) lalu diganti Maf’ul Bih, Masdar mukhtash, Zharf mukhtash, atau Jar-Majrur.',
      terms: [
        {
          termArabic: 'نَائِبُ الْفَاعِلِ',
          termIndo: 'Na’ibul Fa’il',
          definition: 'Isim Marfu’ (atau Jar-Majrur mahal Rafa’) yang menggantikan posisi Fa’il yang dibuang setelah Fi’il diubah menjadi Majhul.',
        },
        {
          termArabic: 'صِيغَةُ الْمَجْهُولِ',
          termIndo: 'Bentuk Fi’il Majhul',
          definition: 'Madhi: ضُرِبَ، تُعُلِّمَ، اُسْتُخْرِجَ، قِيلَ/بِيعَ; Mudhari’: يُضْرَبُ، يُسْتَخْرَجُ، يُقَالُ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n20-rule-1',
        title: 'Prioritas Maf’ul Bih & Syarat Mukhtash bagi Masdar dan Zharf',
        statement: 'يَنُوبُ عَنِ الْفَاعِلِ الْمَفْعُولُ بِهِ أَوِ الْمَصْدَرُ أَوِ الظَّرْفُ أَوِ الْجَارُّ وَالْمَجْرُورُ، وَلَا يَنُوبُ غَيْرُ الْمَفْعُولِ بِهِ مَعَ وُجُودِهِ.',
        simpleExplanation: 'Bila Maf’ul Bih hadir di kalimat, dialah satu-satunya yang berhak menjadi Na’ibul Fa’il; Masdar (نُفِخَ نَفْخَةٌ وَاحِدَةٌ), Zharf (صِيمَ رَمَضَانُ), dan Jar-Majrur (سِيرَ بِزَيْدٍ) hanya menggantikan Fa’il saat tidak ada Maf’ul Bih, dengan syarat Masdar & Zharf harus Mukhtash (khusus/terdefinisi).',
        formingElements: [
          'Majhul Madhi awal Ta’: dhommah ke-1 & ke-2 (تُعُلِّمَ); awal Hamzah Washal: dhommah ke-1 & ke-3 (اُسْتُخْرِجَ)',
          '4 Pengganti: Maf’ul Bih (#1), Masdar mukhtash, Zharf mukhtash, Jar-Majrur',
        ],
        processOrReason: 'Masdar/Zharf mubham sudah tersirat maknanya di dalam Fi’il sehingga tidak memberi faedah bila tanpa pengkhususan.',
        applicationConditions: 'Bila fi’il mempunyai dua Maf’ul (أَعْطَى زَيْدٌ عَمْرًا دِرْهَمًا), Maf’ul #1 menjadi Na’ibul Fa’il (عَمْرٌو) sedangkan Maf’ul #2 tetap manshub.',
        relationToOtherTopics: 'Hukum tunggalnya Fi’il dan Ta’nits pada Bab Fa’il berlaku sama bagi Na’ibul Fa’il.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَإِذَا نُفِخَ فِي الصُّورِ نَفْخَةٌ وَاحِدَةٌ / صِيمَ رَمَضَانُ',
        translation: 'Maka apabila sangkakala ditiup sekali tiup / bulan Ramadhan telah dipuasai.',
        focusPart: 'نَفْخَةٌ وَاحِدَةٌ dan رَمَضَانُ',
        analysis: 'Keduanya Fi’il Majhul tanpa Maf’ul Bih sehingga Masdar mukhtash (نَفْخَةٌ وَاحِدَةٌ) dan Zharf mukhtash (رَمَضَانُ) menjadi Na’ibul Fa’il Marfu’.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedah kalimat ber-Fi’il Majhul:',
      steps: [
        'Identifikasi pola Majhul (ضُرِبَ/تُعُلِّمَ/اُسْتُخْرِجَ/قِيلَ/يُضْرَبُ).',
        'Pilih Maf’ul Bih terlebih dahulu; jika tidak ada, periksa Masdar mukhtash, Zharf mukhtash, atau Jar-Majrur.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks bentuk Majhul & 4 pengganti Fa’il (Hal. 33–35):',
      tables: [
        {
          title: 'Bentuk Majhul & Pengganti Fa’il (Hal. 33–35)',
          headers: ['Kategori', 'Aturan', 'Contoh'],
          rows: [
            ['Madhi Biasa / Mazid Ta’ / Hamzah Washal', 'ضُرِبَ / تُعُلِّمَ / اُسْتُخْرِجَ', 'أُكْرِمَ زَيْدٌ'],
            ['Madhi Ajwaf & Mudhari’', 'قِيلَ، بِيعَ / يُضْرَبُ، يُقَالُ', 'قِيلَ الْحَقُّ'],
            ['4 Calon Pengganti', 'Maf’ul Bih (#1), Masdar/Zharf mukhtash, Jar-Majrur', 'سِيرَ بِزَيْدٍ / صِيمَ رَمَضَانُ'],
          ],
          takeaway: 'Masdar dan Zharf wajib Mukhtash saat naik menjadi Na’ibul Fa’il.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'تَعُلِّمَ (lupa dhommah huruf ke-2) atau menaikkan Zharf padahal ada Maf’ul Bih',
        whyItHappens: 'Melupakan kaidah tambahan dhommah Ta’/Hamzah Washal serta prioritas Maf’ul Bih.',
        correctForm: 'تُعُلِّمَ / اُسْتُخْرِجَ dan wajib mendahulukan Maf’ul Bih sebagai Na’ibul Fa’il bila hadir',
        howToAvoid: 'Cek keberadaan Maf’ul Bih lebih dulu sebelum melirik Masdar/Zharf/Jar-Majrur.',
      },
    ],
    ringkasan: {
      coreRule: 'Na’ibul Fa’il menggantikan Fa’il yang dibuang setelah Fi’il diubah ke Majhul; urutannya mengutamakan Maf’ul Bih lalu Masdar mukhtash, Zharf mukhtash, atau Jar-Majrur.',
      keyTerms: ['Na’ibul Fa’il', 'Majhul', 'تُعُلِّمَ / اُسْتُخْرِجَ', 'قِيلَ / بِيعَ', 'Mukhtash'],
      mustRemember: [
        'Madhi awal Ta’ mendhommahkan huruf ke-1 & ke-2; awal Hamzah Washal mendhommahkan ke-1 & ke-3.',
      ],
      preQuizChecklist: ['Siap mengubah Fi’il ke Majhul dan menentukan Na’ibul Fa’il dari 4 unsur yang sah.'],
    },
  },
};

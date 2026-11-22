import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_2A: Record<string, ChapterLearningModule> = {
  'amtsilah-mazid-1': {
    chapterId: 'amtsilah-mazid-1',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 8–9 (Tsulatsi Mazid 1 Huruf Bab 1: فَعَّلَ)',
    subTopics: [
      { id: 'm1a-ziyadah-tasydid', title: 'Penambahan Tasydid ‘Ain (فَعَّلَ - يُفَعِّلُ)', sectionKey: 'B' },
      { id: 'm1a-lima-faedah', title: 'Lima Faedah Makna Wazan فَعَّلَ', sectionKey: 'C' },
      { id: 'm1a-empat-masdar', title: 'Empat Pola Masdar (تَفْعِيلًا–تِفْعَالًا)', sectionKey: 'C' },
      { id: 'm1a-13-mauzun', title: 'Tiga Belas Mauzun Lintas Bina’ (فَرَّحَ–هَنَّأَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Pertama Tsulatsi Mazid satu huruf (halaman 8–9) membahas wazan فَعَّلَ - يُفَعِّلُ dengan menggandakan (mentasydidkan) ‘Ain fi’il. Mulai bab ini hingga Ruba’i Mazid, kitab selalu mencantumkan daftar faedah makna (pergeseran arti) di atas tabel mauzun.',
      importance:
        'Wazan فَعَّلَ adalah salah satu wazan paling produktif dalam bahasa Arab modern dan klasik untuk mengubah kata sifat/intransitif menjadi transitif (menggembirakan: فَرَّحَ) atau menunjukkan intensitas berulang (memotong-motong: قَطَّعَ).',
      disciplineRelation:
        'Masdar baku wazan ini (تَفْعِيلٌ / تَفْعِلَةٌ) sangat sering dijumpai sebagai istilah keilmuan Islam seperti تَرْبِيَةٌ, تَزْكِيَةٌ, dan تَعْلِيمٌ.',
      prerequisites: ['Menguasai konsep tiga huruf asal (Tsulatsi) dan pola dhommah mudhara’ah 4 huruf.'],
    },
    konsepDasar: {
      summary: 'Kata kerja 3 huruf asal ditambah satu huruf sejenis pada ‘Ain fi’il menjadi 4 huruf (فَعَّلَ), sehingga huruf mudhara’ahnya didhommahkan.',
      terms: [
        {
          termArabic: 'التَّضْعِيفُ فِي الْعَيْنِ',
          termIndo: 'Tasydid ‘Ain Fi’il',
          definition: 'Penggandaan huruf tengah (dari فَعَلَ menjadi فَعَّلَ), seperti فَرِحَ (gembira) menjadi فَرَّحَ (menggembirakan).',
        },
        {
          termArabic: 'التَّعْدِيَةُ وَالتَّكْثِيرُ',
          termIndo: 'Ta’diyah & Taktsir',
          definition: 'Dua fungsi terpenting wazan فَعَّلَ: membuat kata kerja butuh objek (Ta’diyah) dan menyatakan perbuatan berulang-ulang/banyak (Taktsir).',
        },
        {
          termArabic: 'مَصْدَرُ تَفْعِلَةٍ',
          termIndo: 'Masdar Ta’ marbuthah pada Naqish/Mahmuz Lam',
          definition: 'Pada kata berakhiran huruf ‘illat atau hamzah seperti زَكَّى dan هَنَّأَ, masdar standar kitab memakai pola تَفْعِلَةً (تَزْكِيَةً، تَهْنِئَةً).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm1a-rule-1',
        title: 'Lima Faedah Makna Resmi Kitab pada Wazan فَعَّلَ',
        statement: '١- التَّعْدِيَةُ (فَرَّحَ زَيْدٌ عَمْرًا)، ٢- التَّكْثِيرُ (قَطَّعَ الْحَبْلَ)، ٣- نِسْبَةُ الْمَفْعُولِ (كَفَّرَ)، ٤- سَلْبُ أَصْلِ الْفِعْلِ (قَشَّرَ)، ٥- اتِّخَاذُ الْفِعْلِ مِنَ الِاسْمِ (خَيَّمَ).',
        simpleExplanation: 'Penambahan tasydid pada ‘Ain fi’il mengubah makna akar kata ke lima arah resmi sebagaimana dirinci pada bagian atas halaman 8 kitab.',
        formingElements: [
          '1. Ta’diyah: membuat objek (فَرَّحَ = menggembirakan)',
          '2. Taktsir: memperbanyak/berkali-kali (قَطَّعَ = memotong-motong)',
          '3. Nisbah: menuduh/menisbahkan (كَفَّرَ = menuduh kafir)',
          '4. Salbu: menghilangkan kulit/sifat (قَشَّرَ = mengupas kulit)',
          '5. Ittikhadz: membuat/memasang dari kata benda (خَيَّمَ = mendirikan kemah dari خَيْمَةٌ)',
        ],
        processOrReason: 'Karena kata kerja kini berjumlah 4 huruf (ف-ع-ع-ل), mudhara’ahnya mengikuti aturan 4 huruf (يُفَرِّحُ), Isim Fa’il مُفَرِّحٌ, Isim Maf’ul/Zaman/Makan/Masdar Mim مُفَرَّحٌ, dan Amr فَرِّحْ tanpa Hamzah.',
        applicationConditions: 'Untuk menguji faedah makna suatu kata, bandingkan arti bentuk mazidnya dengan bentuk mujarrad atau kata benda dasarnya.',
        exceptions: 'Empat pola masdar (تَفْعِيلًا، تَفْعِلَةً، تَفْعَالًا، تِفْعَالًا) paling dominan terpakai تَفْعِيلًا pada shahih/ajwaf dan تَفْعِلَةً pada naqish/mahmuz lam (تَزْكِيَةً، تَهْنِئَةً).',
        relationToOtherTopics: 'Bentuk pasif/refleksif (muthawa’ah) dari فَعَّلَ dibentuk oleh wazan تَفَعَّلَ (seperti كَسَّرَ -> تَكَسَّرَ pada Hal. 12).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَرَّحَ يُفَرِّحُ تَفْرِيحًا وَتَفْرِحَةً وَتَفْرَاحًا وَتِفْرَاحًا وَمُفَرَّحًا فَهُوَ مُفَرِّحٌ وَذَاكَ مُفَرَّحٌ، فَرِّحْ لَا تُفَرِّحْ مُفَرَّحٌ مُفَرَّحٌ',
        translation: 'Telah menggembirakan – sedang menggembirakan – pengembiraan – yang menggembirakan – yang digembirakan – gembirakanlah.',
        focusPart: 'تَفْرِيحًا — مُفَرِّحٌ vs مُفَرَّحٌ',
        analysis: 'Dari akar فَرِحَ (gembira) yang lazim, tasydid Ra’ menjadikannya transitif (Ta’diyah). Perhatikan empat variasi masdarnya di kitab.',
      },
      {
        arabic: 'زَكَّى يُزَكِّي تَزْكِيَةً فَهُوَ مُزَكٍّ وَذَاكَ مُزَكًّى، زَكِّ لَا تُزَكِّ مُزَكًّى',
        translation: 'Telah menyucikan – sedang menyucikan – penyucian – penyuci – yang disucikan – sucikanlah.',
        focusPart: 'زَكَّى -> تَزْكِيَةً -> مُزَكٍّ -> زَكِّ',
        analysis: 'Pada Naqish, masdarnya menggunakan تَفْعِلَةً (تَزْكِيَةً), Isim Fa’ilnya menjadi Manqush (مُزَكٍّ), dan Amr membuang huruf ‘illat (زَكِّ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk dan menganalisis wazan فَعَّلَ:',
      steps: [
        'Gandakan ‘Ain fi’il dengan tasydid (فَعَّلَ).',
        'Dhommahkan huruf mudhara’ah dan kasrahkan ‘Ain bertasydid di Mudhari’ (يُفَرِّحُ).',
        'Pilih pola masdar تَفْعِيلًا untuk kata shahih/ajwaf/mitsal, atau تَفْعِلَةً untuk kata naqish/mahmuz lam.',
        'Bedakan Isim Fa’il (kasrah ‘Ain: مُفَرِّحٌ) dengan Isim Maf’ul/Zaman/Makan (fathah ‘Ain: مُفَرَّحٌ).',
        'Identifikasi makna tambahan berdasarkan konteks kalimat (Ta’diyah, Taktsir, Nisbah, Salbu, atau Ittikhadz).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras 3 Bab Tsulatsi Mazid 1 Huruf (Hal. 8–11):',
      tables: [
        {
          title: 'Perbandingan Bab 1, Bab 2, dan Bab 3 Tsulatsi Mazid 1 Huruf',
          headers: ['Bab', 'Wazan', 'Huruf Ziyadah', 'Masdar Utama', 'Makna Dominan'],
          rows: [
            ['Bab 1', 'فَعَّلَ يُفَعِّلُ', 'Tasydid ‘Ain fi’il', 'تَفْعِيلًا / تَفْعِلَةً', 'Ta’diyah & Taktsir'],
            ['Bab 2', 'فَاعَلَ يُفَاعِلُ', 'Alif setelah Fa’', 'مُفَاعَلَةً / فِعَالًا', 'Musyarakah (saling)'],
            ['Bab 3', 'أَفْعَلَ يُفْعِلُ', 'Hamzah Qatha’ awal', 'إِفْعَالًا', 'Ta’diyah & Dukhul'],
          ],
          takeaway: 'Ketiga wazan sama-sama mendhommahkan huruf mudhara’ah (يُـ), namun huruf ziyadah dan pola masdarnya sangat khas.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'تَزْكِيًا sebagai masdar زَكَّى',
        whyItHappens: 'Memaksa pola تَفْعِيلًا pada fi’il Naqish tanpa menggantinya dengan Ta’ marbuthah.',
        correctForm: 'تَزْكِيَةً (wazan تَفْعِلَةً)',
        howToAvoid: 'Naqish pada wazan فَعَّلَ (seperti زَكَّى، وَلَّى، لَقَّى) selalu memakai تَفْعِلَةً (تَزْكِيَةً، تَوْلِيَةً، تَلْقِيَةً).',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 1 Huruf Bab 1 berwazan فَعَّلَ يُفَعِّلُ تَفْعِيلًا, menambah tasydid ‘Ain dengan 5 faedah makna (Ta’diyah, Taktsir, Nisbah, Salbu, Ittikhadz), dan mencakup 13 mauzun lintas bina’.',
      keyTerms: ['فَعَّلَ يُفَعِّلُ', 'تَفْعِيلًا / تَفْعِلَةً', 'Ta’diyah', 'Taktsir', 'Nisbah', 'Salbu', 'Ittikhadz'],
      mustRemember: [
        'Contoh kalimat salbu di kitab: قَشَّرَ زَيْدٌ الرُّمَّانَ (mengupas kulit delima).',
        'Contoh ittikhadz di kitab: خَيَّمَ الْقَوْمُ (kaum itu berkemah).',
      ],
      preQuizChecklist: [
        'Hafal 5 faedah makna فَعَّلَ beserta contoh resmi kitab.',
        'Mampu membentuk masdar yang tepat untuk shahih vs naqish.',
      ],
    },
  },

  'amtsilah-mazid-1-faala': {
    chapterId: 'amtsilah-mazid-1-faala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 9–10 (Tsulatsi Mazid 1 Huruf Bab 2: فَاعَلَ)',
    subTopics: [
      { id: 'm1b-ziyadah-alif', title: 'Tambahan Alif setelah Fa’ Fi’il (فَاعَلَ)', sectionKey: 'B' },
      { id: 'm1b-empat-faedah', title: 'Empat Faedah Makna Wazan فَاعَلَ', sectionKey: 'C' },
      { id: 'm1b-tiga-masdar', title: 'Tiga Pola Masdar (مُفَاعَلَةً، فِعَالًا، فِيعَالًا)', sectionKey: 'C' },
      { id: 'm1b-mahmuz-mad', title: 'Penggabungan Alif dengan Hamzah (آخَذَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kedua Tsulatsi Mazid satu huruf (halaman 9–10) berwazan فَاعَلَ - يُفَاعِلُ dengan menambahkan Alif tepat sesudah Fa’ fi’il. Makna utamanya adalah Musyarakah (perbuatan timbal balik antara dua pihak).',
      importance:
        'Menguasai wazan ini mencegah kebingungan membedakan bentuk aktif مُقَاتِلٌ (yang memerangi), pasif مُقَاتَلٌ (yang diperangi), serta bentuk masdarnya مُقَاتَلَةً.',
      disciplineRelation:
        'Bentuk muthawa’ah (penerimaan/timbal balik jamak) dari فَاعَلَ berlanjut pada wazan تَفَاعَلَ (Hal. 11–12).',
      prerequisites: ['Menguasai Bab 1 Tsulatsi Mazid dan mengenal pembagian Fa’-‘Ain-Lam.'],
    },
    konsepDasar: {
      summary: 'Penambahan Alif setelah Fa’ fi’il menjadikan madhi berpola فَاعَلَ dengan tiga masdar utama (مُفَاعَلَةً، فِعَالًا، فِيعَالًا) dan empat faedah makna.',
      terms: [
        {
          termArabic: 'الْمُشَارَكَةُ بَيْنَ اثْنَيْنِ',
          termIndo: 'Musyarakah Bainatsnain',
          definition: 'Keterlibatan dua pihak yang saling melakukan perbuatan terhadap satu sama lain, seperti ضَارَبَ زَيْدٌ عَمْرًا (Zaid dan Amr saling pukul, namun Zaid sebagai pelaku awal).',
        },
        {
          termArabic: 'مُفَاعَلَةً / فِعَالًا',
          termIndo: 'Dua Masdar Paling Populer',
          definition: 'Masdar baku seperti مُقَاتَلَةً dan قِتَالًا (dan dalam wazan kitab juga tercatat فِيعَالًا seperti قِيتَالًا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm1b-rule-1',
        title: 'Empat Faedah Makna Resmi Kitab pada Wazan فَاعَلَ',
        statement: '١- الْمُشَارَكَةُ بَيْنَ اثْنَيْنِ (ضَارَبَ زَيْدٌ عَمْرًا)، ٢- مَعْنَى فَعَّلَ لِلتَّكْثِيرِ (ضَاعَفَ اللَّهُ)، ٣- مَعْنَى أَفْعَلَ لِلتَّعْدِيَةِ (عَافَاكَ اللَّهُ)، ٤- مَعْنَى فَعَلَ الْمُجَرَّدِ (سَافَرَ، قَاتَلَهُ اللَّهُ، بَارَكَ اللَّهُ فِيكَ).',
        simpleExplanation: 'Selain makna saling (Musyarakah), wazan فَاعَلَ juga dipakai untuk makna melipatgandakan, mendoakan/membuat jadi sehat, dan makna dasar seperti سَافَرَ (bepergian).',
        formingElements: [
          'Ziyadah: Alif setelah Fa’ fi’il',
          'Mudhari’: يُفَاعِلُ (dhommah mudhara’ah, kasrah ‘Ain)',
          '3 Masdar: مُفَاعَلَةً، فِعَالًا، فِيعَالًا',
          'Isim Fa’il: مُفَاعِلٌ | Maf’ul/Zaman/Makan: مُفَاعَلٌ',
        ],
        processOrReason: 'Dalam Musyarakah antara dua pihak, satu pihak ditempatkan sebagai Fa’il dan pihak lainnya sebagai Maf’ul Bih, misalnya قَاتَلَ dan ضَارَبَ.',
        applicationConditions: 'Pada Mahmuz Fa’ (أَخَذَ), pertemuan Hamzah dengan Alif ziyadah ditulis sebagai Alif Mad (آخَذَ يُؤَاخِذُ).',
        exceptions: 'Tidak semua kata berwazan فَاعَلَ bermakna saling; contohnya سَافَرَ dan بَارَكَ tidak berarti saling bepergian atau saling memberkati.',
        relationToOtherTopics: 'Berbeda dengan تَفَاعَلَ yang menuntut dua pihak sama-sama menjadi subjek (تَضَارَبَ زَيْدٌ وَعَمْرٌو).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'قَاتَلَ يُقَاتِلُ مُقَاتَلَةً وَقِتَالًا وَقِيتَالًا فَهُوَ مُقَاتِلٌ وَذَاكَ مُقَاتَلٌ، قَاتِلْ لَا تُقَاتِلْ مُقَاتَلٌ مُقَاتَلٌ',
        translation: 'Telah memerangi – sedang memerangi – peperangan – yang memerangi – yang diperangi – perangilah.',
        focusPart: 'مُقَاتَلَةً (masdar) vs مُقَاتِلٌ (fa’il) vs مُقَاتَلٌ (maf’ul/zaman)',
        analysis: 'Perhatikan tanda akhiran Ta’ marbuthah pada مُقَاتَلَةً membedakannya sebagai Masdar, sedangkan kasrah Ta’ membedakan Isim Fa’il dari Isim Maf’ul.',
      },
      {
        arabic: 'آخَذَ يُؤَاخِذُ مُؤَاخَذَةً فَهُوَ مُؤَاخِذٌ وَذَاكَ مُؤَاخَذٌ، آخِذْ',
        translation: 'Telah menghukum / menyalahkan – sedang menghukum – penghukuman – yang menghukum.',
        focusPart: 'آخَذَ -> يُؤَاخِذُ (Hamzah kembali terlihat sesudah dhommah)',
        analysis: 'Pada Madhi dan Amr, Alif dan Hamzah bergabung menjadi Mad (آ), namun di Mudhari’ Hamzah berubah menjadi Wawu bertulisan (ؤ) karena didahului dhommah يُـ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi dan membentuk wazan فَاعَلَ:',
      steps: [
        'Sisipkan Alif tepat setelah huruf pertama (Fa’ fi’il).',
        'Gunakan Alif Mad (آ) apabila Fa’ fi’il berupa Hamzah (آخَذَ).',
        'Dhommahkan huruf mudhara’ah dan pertahankan kasrah sebelum akhir (يُقَاتِلُ).',
        'Kenali perannya dalam kalimat: apakah bermakna saling (ضَارَبَ), taktsir (ضَاعَفَ), ta’diyah (عَافَى), atau mujarrad (سَافَرَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan cara pengungkapan Musyarakah pada فَاعَلَ vs تَفَاعَلَ:',
      tables: [
        {
          title: 'Kontras فَاعَلَ (1 Huruf) dan تَفَاعَلَ (2 Huruf)',
          headers: ['Aspek', 'فَاعَلَ (Bab 2 Mazid 1)', 'تَفَاعَلَ (Bab 1 Mazid 2)'],
          rows: [
            ['Struktur Pelaku', 'Satu Fa’il + satu Maf’ul (ضَارَبَ زَيْدٌ عَمْرًا)', 'Keduanya menjadi Fa’il/Ma’thuf (تَضَارَبَ زَيْدٌ وَعَمْرٌو)'],
            ['Status Transivitas', 'Umumnya Muta’addi', 'Umumnya Lazim'],
            ['Masdar Utama', 'مُفَاعَلَةً / فِعَالًا', 'تَفَاعُلًا (dhommah sebelum akhir)'],
          ],
          takeaway: 'Keduanya sering berpasangan: pihak pertama memulai (فَاعَلَ), lalu menjadi tindakan berbalas bersama (تَفَاعَلَ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مُقَاتَلًا sebagai Isim Fa’il atau mengira سَافَرَ bermakna saling',
        whyItHappens: 'Tertukar harakat kasrah/fathah sebelum akhir serta menyamaratakan semua kata فَاعَلَ ke makna Musyarakah.',
        correctForm: 'مُقَاتِلٌ (fa’il) dan سَافَرَ bermakna Mujarrad (bepergian)',
        howToAvoid: 'Pahami empat faedah resmi di halaman 9 kitab: سَافَرَ، قَاتَلَهُ اللَّهُ، dan بَارَكَ termasuk kelompok makna Mujarrad.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 1 Huruf Bab 2 berwazan فَاعَلَ يُفَاعِلُ مُفَاعَلَةً dengan tambahan Alif setelah Fa’ dan memiliki 4 faedah: Musyarakah, makna فَعَّلَ (taktsir), makna أَفْعَلَ (ta’diyah), dan makna فَعَلَ Mujarrad.',
      keyTerms: ['فَاعَلَ يُفَاعِلُ', 'مُفَاعَلَةً / فِعَالًا', 'Musyarakah', 'ضَاعَفَ', 'عَافَاكَ اللَّهُ', 'سَافَرَ', 'آخَذَ'],
      mustRemember: [
        'Tiga belas mauzun tercantum di halaman 9–10 dari قَاتَلَ hingga نَاسَأَ.',
        'Mahmuz Fa’ آخَذَ menulis Hamzah di mudhari’ di atas Wawu: يُؤَاخِذُ.',
      ],
      preQuizChecklist: [
        'Hafal 4 faedah makna فَاعَلَ beserta contoh kitabnya.',
        'Mampu membedakan bentuk masdar مُفَاعَلَةً dari isim fa’il مُفَاعِلٌ.',
      ],
    },
  },

  'amtsilah-mazid-1-afala': {
    chapterId: 'amtsilah-mazid-1-afala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 10–11 (Tsulatsi Mazid 1 Huruf Bab 3: أَفْعَلَ)',
    subTopics: [
      { id: 'm1c-hamzah-qatha', title: 'Hamzah Qatha’ di Madhi & Amr vs Peluluhan di Mudhari’', sectionKey: 'C' },
      { id: 'm1c-sepuluh-faedah', title: 'Sepuluh Faedah Makna Wazan أَفْعَلَ', sectionKey: 'C' },
      { id: 'm1c-ijab-mutal', title: 'I’lal Masdar Ajwaf & Naqish (إِجَابَةً / إِعْطَاءً)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Ketiga Tsulatsi Mazid satu huruf (halaman 10–11) berwazan أَفْعَلَ - يُفْعِلُ إِفْعَالًا dengan menambah Hamzah Qatha’ berharakat fathah di awal fi’il madhi. Bab ini memiliki daftar faedah makna terbanyak di seluruh kitab (10 faedah).',
      importance:
        'Pelajar harus menguasai keunikan Hamzah Qatha’ pada أَكْرِمْ (tetap terbaca di tengah kalimat, berbeda dari Hamzah Washal اُنْصُرْ) dan mengapa Hamzah itu dibuang pada يُكْرِمُ.',
      disciplineRelation:
        'Menjadi pasangan utama wazan فَعَّلَ dalam mengubah kata kerja lazim menjadi muta’addi (membuat transitif), dan berpasangan dengan اِسْتَفْعَلَ pada beberapa muthawa’ah (أَرَاحَ فَاسْتَرَاحَ).',
      prerequisites: ['Memahami perbedaan Hamzah Qatha’ dan Hamzah Washal serta pola fi’il 4 huruf.'],
    },
    konsepDasar: {
      summary: 'Hamzah Qatha’ di awal أَفْعَلَ adalah huruf tambahan pengubah makna yang muncul di madhi, masdar, dan amr, namun sengaja dibuang pada fi’il mudhari’ dan isim turunan ber-Mim.',
      terms: [
        {
          termArabic: 'هَمْزَةُ الْقَطْعِ',
          termIndo: 'Hamzah Qatha’',
          definition: 'Hamzah asli/tambahan yang selalu diucapkan baik di awal maupun di tengah kalimat (أَكْرَمَ، إِكْرَامًا، أَكْرِمْ).',
          distinction: 'Berbeda dengan Hamzah Washal pada اُنْصُرْ/اِجْتَمَعَ yang luruh jika didahului kata lain.',
        },
        {
          termArabic: 'إِفْعَالًا / إِجَابَةً',
          termIndo: 'Masdar Bab أَفْعَلَ',
          definition: 'Pada shahih berpola إِفْعَالًا (إِكْرَامًا), sedangkan pada Ajwaf (أَجَابَ) Alif mad diganti Ta’ marbuthah di akhir menjadi إِجَابَةً.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm1c-rule-1',
        title: 'Hukum Pembuangan Hamzah Qatha’ di Mudhari’ & Sepuluh Faedah Kitab',
        statement: 'أَفْعَلَ يُفْعِلُ إِفْعَالًا وَمُفْعَلًا فَهُوَ مُفْعِلٌ وَذَاكَ مُفْعَلٌ، أَفْعِلْ لَا تُفْعِلْ مُفْعَلٌ مُفْعَلٌ.',
        simpleExplanation: 'Bila tidak dibuang, bentuk mutakallim mudhari’ akan berbunyi *أُؤَكْرِمُ (dua hamzah berurutan yang berat), maka Hamzah Qatha’ dibuang dari seluruh fi’il mudhari’ dan isim ber-Mim, lalu dikembalikan pada Fi’il Amr (أَكْرِمْ).',
        formingElements: [
          '1. Ta’diyah (أَكْرَمْتُ زَيْدًا)',
          '2. Dukhul/Memasuki waktu/tempat (أَمْسَى الْمُسَافِرُ)',
          '3. Qashdul Makan/Menuju tempat (أَحْجَزَ / أَعْرَقَ)',
          '4. Wujud/Memiliki buah/hasil (أَثْمَرَ الطَّلْعُ)',
          '5. Mubalaghah (أَشْغَلْتُ عَمْرًا)',
          '6. Wijdan/Mendapati bersifat (أَعْظَمْتُهُ)',
          '7. Shairurah/Menjadi (أَقْفَرَ الْبَلَدُ)',
          '8. Ta’ridh/Menawarkan jual (أَبَاعَ الثَّوْبَ)',
          '9. Salbu/Hilang/Pergi (أَشْفَى الْمَرِيضُ)',
          '10. Hainunah/Tiba masa (أَحْصَدَ الزَّرْعُ)',
        ],
        processOrReason: 'Karena huruf mudhara’ah-nya didhommah (يُكْرِمُ) sedangkan Tsulatsi Mujarrad Bab 1–6 tidak pernah mendhommahkan huruf mudhara’ah, pendengar tetap tahu bahwa يُكْرِمُ berasal dari أَكْرَمَ bukan كَرُمَ.',
        applicationConditions: 'Setiap Fi’il Amr wazan أَفْعَلَ memakai Hamzah Qatha’ berharakat Fathah (أَكْرِمْ، أَمِدَّ، أَجِبْ) — ini adalah satu-satunya Fi’il Amr yang Hamzah awalnya berharakat fathah.',
        exceptions: 'Pada Mahmuz Fa’ آمَنَ (asalnya أَأْمَنَ), dua hamzah berubah jadi Mad (آ), dan di mudhari’ يُؤْمِنُ serta masdar إِيمَانًا hamzah sukun setelah kasrah berubah jadi Ya’.',
        relationToOtherTopics: 'Muthawa’ah أَفْعَلَ kadang memakai اِنْفَعَلَ (أَزْعَجَ فَانْزَعَجَ) dan اِسْتَفْعَلَ (أَرَاحَ فَاسْتَرَاحَ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَكْرَمَ يُكْرِمُ إِكْرَامًا وَمُكْرَمًا فَهُوَ مُكْرِمٌ وَذَاكَ مُكْرَمٌ، أَكْرِمْ لَا تُكْرِمْ مُكْرَمٌ مُكْرَمٌ',
        translation: 'Telah memuliakan – sedang memuliakan – pemuliaan – yang memuliakan – yang dimuliakan – muliakanlah.',
        focusPart: 'يُكْرِمُ (tanpa hamzah) vs أَكْرِمْ (hamzah qatha’ fathah)',
        analysis: 'Huruf pertama pada يُكْرِمُ adalah Ya’ mudhara’ah dhommah, sedangkan Hamzah muncul kembali dengan fathah tegas pada أَكْرِمْ.',
      },
      {
        arabic: 'أَجَابَ يُجِيبُ إِجَابَةً فَهُوَ مُجِيبٌ وَذَاكَ مُجَابٌ، أَجِبْ لَا تُجِبْ مُجَابٌ',
        translation: 'Telah menjawab – sedang menjawab – jawaban – penjawab – yang dijawab – jawablah.',
        focusPart: 'إِجَابَةً — أَجِبْ',
        analysis: 'Asal masdarnya إِجْوَابًا lalu harakat Wawu dipindah dan diganti Alif, kemudian salah satu Alif dibuang dan diganti Ta’ di akhir menjadi إِجَابَةً.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif wazan أَفْعَلَ beserta mauzun mu’talnya:',
      steps: [
        'Tambahkan Hamzah Qatha’ fathah di awal fi’il (أَفْعَلَ).',
        'Buang Hamzah tersebut pada mudhari’ dan dhommahkan huruf mudhara’ah (يُكْرِمُ).',
        'Kembalikan Hamzah Qatha’ fathah pada Fi’il Amr (أَكْرِمْ، أَجِبْ، أَعْطِ).',
        'Untuk Masdar: gunakan إِفْعَالًا, kecuali pada Ajwaf berakhiran تَةٌ (إِجَابَةً) dan Naqish berakhiran Hamzah (إِعْطَاءً).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Membedakan Hamzah Qatha’ أَفْعَلَ dari Hamzah Washal pada fi’il lain:',
      tables: [
        {
          title: 'Perbandingan Hamzah di Awal Fi’il Amr',
          headers: ['Sumber Wazan', 'Jenis Hamzah', 'Harakat di Awal', 'Jika Didahului وَ (dan)'],
          rows: [
            ['Tsulatsi Bab 1 & 5 (اُنْصُرْ)', 'Hamzah Washal', 'Dhommah', 'وَانْصُرْ (Hamzah gugur di bacaan)'],
            ['Tsulatsi Bab 2–4 & 6 (اِضْرِبْ)', 'Hamzah Washal', 'Kasrah', 'وَاضْرِبْ (Hamzah gugur di bacaan)'],
            ['Mazid 2 & 3 Huruf (اِجْتَمِعْ)', 'Hamzah Washal', 'Kasrah', 'وَاجْتَمِعْ (Hamzah gugur di bacaan)'],
            ['Mazid 1 Huruf أَفْعَلَ (أَكْرِمْ)', 'Hamzah Qatha’', 'Fathah', 'وَأَكْرِمْ (Tetap diucapkan jelas)'],
          ],
          takeaway: 'Satu-satunya Fi’il Amr dengan Hamzah berharakat fathah di depan adalah wazan أَفْعَلَ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يُؤَكْرِمُ atau اِكْرِمْ (memakai Hamzah Washal kasrah)',
        whyItHappens: 'Mempertahankan Hamzah di mudhari’ atau menyamakan Hamzah Amr dengan Bab Tsulatsi Mujarrad.',
        correctForm: 'يُكْرِمُ — أَكْرِمْ (Hamzah Qatha’ fathah)',
        howToAvoid: 'Hafalkan kaidah bahwa Hamzah أَفْعَلَ hilang di يُكْرِمُ lalu kembali dengan fathah tegas di أَكْرِمْ.',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 1 Huruf Bab 3 berwazan أَفْعَلَ يُفْعِلُ إِفْعَالًا dengan 10 faedah makna di kitab, memakai Hamzah Qatha’ fathah di madhi & amr (أَكْرِمْ) dan membuangnya di mudhari’ (يُكْرِمُ).',
      keyTerms: ['Hamzah Qatha’', 'أَفْعَلَ يُفْعِلُ', 'إِفْعَالًا', '10 Faedah Makna', 'أَجَابَ -> إِجَابَةً', 'آمَنَ -> إِيمَانًا'],
      mustRemember: [
        'Tiga belas mauzun terdapat di Hal. 10–11 termasuk أَمَدَّ، أَوْعَدَ، أَجَابَ، أَعْطَى، آمَنَ.',
        'Makna Salbu unik pada contoh kitab: أَشْفَى الْمَرِيضُ (hilang kesembuhannya / mendekati ajal) & أَقْفَرَ (menjadi tandus).',
      ],
      preQuizChecklist: [
        'Mampu menyebutkan 10 faedah makna wazan أَفْعَلَ dari halaman 10 kitab.',
        'Memahami alasan harakat fathah dan status Qatha’ pada أَكْرِمْ.',
      ],
    },
  },

  'amtsilah-mazid-2': {
    chapterId: 'amtsilah-mazid-2',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 11–12 (Tsulatsi Mazid 2 Huruf Bab 1: تَفَاعَلَ)',
    subTopics: [
      { id: 'm2a-dua-huruf', title: 'Tambahan Ta’ Awal & Alif (تَفَاعَلَ - يَتَفَاعَلُ)', sectionKey: 'B' },
      { id: 'm2a-lima-faedah', title: 'Lima Faedah Makna Wazan تَفَاعَلَ', sectionKey: 'C' },
      { id: 'm2a-fathah-mudhari', title: 'Ciri Fathah Sebelum Akhir di Mudhari’ & Dhommah di Masdar', sectionKey: 'C' },
      { id: 'm2a-naqish-kasrah', title: 'Kasrah Sebelum Akhir pada Masdar Naqish (تَلَاقِيًا)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Pertama Tsulatsi Mazid dua huruf (halaman 11–12) berwazan تَفَاعَلَ - يَتَفَاعَلُ تَفَاعُلًا dengan menambah Ta’ di awal kata dan Alif setelah Fa’ fi’il. Mulai kelompok 5 huruf (khumasi), huruf mudhara’ah kembali berharakat fathah (يَتَبَاعَدُ).',
      importance:
        'Pelajar perlu mencermati perbedaan mencolok wazan ini dengan kelompok 4 huruf: huruf sebelum akhir di Mudhari’ tetap berharakat fathah (يَتَبَاعَدُ), sedangkan di Masdar berharakat dhommah (تَبَاعُدًا).',
      disciplineRelation:
        'Berkaitan erat dengan فَاعَلَ sebagai bentuk muthawa’ahnya (بَاعَدْتُهُ فَتَبَاعَدَ) dan wazan تَفَعَّلَ dalam keluarga awalan Ta’.',
      prerequisites: ['Menguasai wazan فَاعَلَ dan memahami perubahan jumlah huruf menjadi 5 huruf.'],
    },
    konsepDasar: {
      summary: 'Setiap fi’il yang madhi-nya diawali Ta’ tambahan (تَفَاعَلَ dan تَفَعَّلَ) mempertahankan harakat fathah sebelum akhir pada Mudhari’ dan memakai dhommah sebelum akhir pada Masdar.',
      terms: [
        {
          termArabic: 'تَفَاعَلَ يَتَفَاعَلُ تَفَاعُلًا',
          termIndo: 'Wazan Bab 1 Mazid 2 Huruf',
          definition: 'Pola lima huruf hasil penambahan Ta’ di awal dan Alif setelah Fa’ fi’il.',
        },
        {
          termArabic: 'إِظْهَارُ مَا لَيْسَ فِي الْوَاقِعِ',
          termIndo: 'Berpura-pura (Tazhahur)',
          definition: 'Salah satu faedah khas wazan تَفَاعَلَ yaitu menampakkan kondisi yang sebenarnya tidak ada, seperti تَمَارَضَ زَيْدٌ (Zaid berpura-pura sakit).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm2a-rule-1',
        title: 'Lima Faedah Makna Kitab & Kaidah Harakat تَفَاعَلَ',
        statement: '١- الْمُشَارَكَةُ بَيْنَ اثْنَيْنِ فَأَكْثَرَ (تَصَالَحَ الْقَوْمُ)، ٢- إِظْهَارُ مَا لَيْسَ فِي الْوَاقِعِ (تَمَارَضَ)، ٣- الْوُقُوعُ تَدْرِيجًا (تَوَارَدَ)، ٤- تَأْدِيَةُ مَعْنَى الْمُجَرَّدِ (تَعَالَى وَتَسَامَى)، ٥- مُطَاوَعَةُ فَاعَلَ (بَاعَدْتُهُ فَتَبَاعَدَ).',
        simpleExplanation: 'Berbeda dengan فَاعَلَ yang melibatkan dua pihak sebagai pelaku-objek, تَفَاعَلَ membuat para pelaku berdiri sejajar dan juga dipakai untuk makna pura-pura atau bertahap.',
        formingElements: [
          'Ziyadah: Ta’ awal + Alif setelah Fa’',
          'Mudhari’: يَتَفَاعَلُ (huruf mudhara’ah fathah & ‘Ain tetap fathah)',
          'Masdar: تَفَاعُلًا (‘Ain didhommah)',
          'Isim Fa’il: مُتَبَاعِدٌ (kasrah ‘Ain) vs Maf’ul: مُتَبَاعَدٌ (fathah ‘Ain)',
        ],
        processOrReason: 'Pada fi’il berawalan Ta’ tidak ada penambahan Alif di Masdar sehingga Masdarnya memakai dhommah pada huruf keempat (تَبَاعُدًا) agar berbeda lafadz dari Madhi-nya (تَبَاعَدَ).',
        applicationConditions: 'Pada Naqish seperti تَعَاطَى dan تَلَاقَى, dhommah masdar diganti kasrah agar sesuai dengan huruf Ya’ di akhir: تَعَاطِيًا، تَلَاقِيًا.',
        exceptions: 'Pada bentuk Mudha’af seperti تَمَاسَّ (asal تَمَاسَسَ), dua Sin langsung diidghamkan meski didahului Alif sukun.',
        relationToOtherTopics: 'Berpasangan dengan Bab 2 Mazid 2 Huruf (تَفَعَّلَ) dalam kesamaan aturan fathah mudhari’ dan dhommah masdar.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'تَبَاعَدَ يَتَبَاعَدُ تَبَاعُدًا وَمُتَبَاعَدًا فَهُوَ مُتَبَاعِدٌ وَذَاكَ مُتَبَاعَدٌ، تَبَاعَدْ لَا تَتَبَاعَدْ',
        translation: 'Telah saling menjauh – sedang saling menjauh – keadaan saling menjauh – yang menjauh – menjauhlah.',
        focusPart: 'تَبَاعَدَ (madhi/amr) vs تَبَاعُدًا (masdar) vs يَتَبَاعَدُ (mudhari’)',
        analysis: 'Harakat fathah pada ‘Ain dipertahankan di Madhi, Mudhari’, dan Amr; hanya di Masdar berubah menjadi dhommah (تَبَاعُدًا) dan di Isim Fa’il menjadi kasrah (مُتَبَاعِدٌ).',
      },
      {
        arabic: 'تَلَاقَى يَتَلَاقَى تَلَاقِيًا فَهُوَ مُتَلَاقٍ، تَلَاقَ لَا تَتَلَاقَ',
        translation: 'Saling bertemu – sedang saling bertemu – pertemuan – yang bertemu – bertemulah.',
        focusPart: 'تَلَاقِيًا (kasrah Qaf) — مُتَلَاقٍ (Manqush)',
        analysis: 'Dhommah asli pada تَلَاقُيًا diganti kasrah menjadi تَلَاقِيًا agar lisan tidak berat berpindah dari dhommah ke Ya’.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif kata kerja wazan تَفَاعَلَ:',
      steps: [
        'Tambahkan Ta’ di awal dan Alif setelah huruf pertama (Fa’).',
        'Pertahankan harakat fathah pada ‘Ain saat Mudhari’ (يَتَبَاعَدُ) dan Amr (تَبَاعَدْ).',
        'Dhommahkan ‘Ain untuk Masdar shahih/ajwaf/mitsal (تَبَاعُدًا), atau kasrahkan pada Naqish (تَلَاقِيًا).',
        'Gunakan مُتَـ berharakat kasrah ‘Ain untuk Isim Fa’il (مُتَبَاعِدٌ) dan fathah ‘Ain untuk Maf’ul/Zaman/Makan (مُتَبَاعَدٌ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 5 Bab Tsulatsi Mazid 2 Huruf (Hal. 11–15):',
      tables: [
        {
          title: 'Peta 5 Wazan Tsulatsi Mazid 2 Huruf',
          headers: ['Bab', 'Wazan', 'Huruf Ziyadah', 'Masdar', 'Ciri Mudhari’'],
          rows: [
            ['Bab 1', 'تَفَاعَلَ', 'Ta’ awal + Alif setelah Fa’', 'تَفَاعُلًا', 'يَتَفَاعَلُ (fathah ‘Ain)'],
            ['Bab 2', 'تَفَعَّلَ', 'Ta’ awal + tasydid ‘Ain', 'تَفَعُّلًا', 'يَتَفَعَّلُ (fathah ‘Ain)'],
            ['Bab 3', 'اِفْتَعَلَ', 'Hamzah Washal + Ta’ setelah Fa’', 'اِفْتِعَالًا', 'يَفْتَعِلُ (kasrah ‘Ain)'],
            ['Bab 4', 'اِنْفَعَلَ', 'Hamzah Washal + Nun awal', 'اِنْفِعَالًا', 'يَنْفَعِلُ (kasrah ‘Ain)'],
            ['Bab 5', 'اِفْعَلَّ', 'Hamzah Washal + tasydid Lam', 'اِفْعِلَالًا', 'يَفْعَلُّ (idgham akhir)'],
          ],
          takeaway: 'Dua bab berawalan Ta’ (Bab 1–2) tidak memakai Hamzah di Amr dan men-fathah-kan ‘Ain di Mudhari’.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَتَبَاعِدُ (kasrah ‘Ain di mudhari’) atau تَبَاعَدًا (fathah ‘Ain di masdar)',
        whyItHappens: 'Menyamakan harakat mudhari’ wazan 5 huruf berawalan Ta’ dengan wazan 4 huruf (يُقَاتِلُ).',
        correctForm: 'يَتَبَاعَدُ (mudhari’) — تَبَاعُدًا (masdar)',
        howToAvoid: 'Hafalkan pasangan kontras: di Mudhari’ fathah (يَتَبَاعَدُ), di Masdar dhommah (تَبَاعُدًا).',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 2 Huruf Bab 1 berwazan تَفَاعَلَ يَتَفَاعَلُ تَفَاعُلًا dengan 5 faedah makna (termasuk berpura-pura seperti تَمَارَضَ), mempertahankan fathah ‘Ain di Mudhari’ dan mendhommahkannya di Masdar.',
      keyTerms: ['تَفَاعَلَ يَتَفَاعَلُ', 'تَفَاعُلًا', 'تَمَارَضَ', 'تَوَارَدَ', 'تَعَالَى', 'تَلَاقِيًا'],
      mustRemember: [
        'Bab 1 Mazid 2 Huruf memuat 13 mauzun lintas bina’ di Hal. 11–12.',
        'Pada Naqish, masdarnya dikasrahkan sebelum Ya’: تَعَاطِيًا، تَلَاقِيًا.',
      ],
      preQuizChecklist: [
        'Hafal 5 faedah makna resmi kitab untuk wazan تَفَاعَلَ.',
        'Dapat membedakan lafadz Madhi (تَبَاعَدَ) dengan Masdar (تَبَاعُدًا).',
      ],
    },
  },

  'amtsilah-mazid-2-tafaala': {
    chapterId: 'amtsilah-mazid-2-tafaala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 12–13 (Tsulatsi Mazid 2 Huruf Bab 2: تَفَعَّلَ)',
    subTopics: [
      { id: 'm2b-ta-tasydid', title: 'Tambahan Ta’ Awal & Tasydid ‘Ain (تَفَعَّلَ)', sectionKey: 'B' },
      { id: 'm2b-tujuh-faedah', title: 'Tujuh Faedah Makna Wazan تَفَعَّلَ', sectionKey: 'C' },
      { id: 'm2b-mutawaah-faala', title: 'Muthawa’ah dari فَعَّلَ (كَسَّرَهُ فَتَكَسَّرَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kedua Tsulatsi Mazid dua huruf (halaman 12–13) berwazan تَفَعَّلَ - يَتَفَعَّلُ تَفَعُّلًا dengan menambah Ta’ di awal dan menggandakan ‘Ain fi’il. Bab ini merupakan pasangan refleksif langsung dari wazan فَعَّلَ.',
      importance:
        'Memahami tujuh faedah wazan ini—khususnya Takalluf (berusaha keras menampakkan sifat seperti تَشَجَّعَ) dan Tadrij/berangsur-angsur (تَجَرَّعَ)—sangat memperkaya ketajaman menerjemahkan teks Arab.',
      disciplineRelation:
        'Berbagi hukum harakat Mudhari’ dan Masdar dengan Bab 1 (يَتَكَسَّرُ - تَكَسُّرًا), namun berbeda posisi huruf tambahannya.',
      prerequisites: ['Menguasai wazan فَعَّلَ dan wazan تَفَاعَلَ sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Penambahan Ta’ di depan pada wazan فَعَّلَ melahirkan wazan تَفَعَّلَ yang sebagian besar menunjukkan penerimaan akibat (muthawa’ah) atau usaha sungguh-sungguh (takalluf).',
      terms: [
        {
          termArabic: 'التَّكَلُّفُ',
          termIndo: 'Takalluf (Berupaya Keras)',
          definition: 'Melakukan atau berusaha memiliki sifat secara sungguh-sungguh walau terasa berat, seperti تَشَجَّعَ (memberanikan diri) dan تَصَبَّرَ.',
        },
        {
          termArabic: 'مُطَاوَعَةُ فَعَّلَ',
          termIndo: 'Muthawa’ah dari فَعَّلَ',
          definition: 'Menunjukkan hasil atau akibat langsung dari tindakan wazan فَعَّلَ, seperti كَسَّرْتُ الزُّجَاجَ فَتَكَسَّرَ (aku memecahkan kaca itu hingga pecah berkeping-keping).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm2b-rule-1',
        title: 'Tujuh Faedah Makna Kitab & Tashrif Wazan تَفَعَّلَ',
        statement: '١- مُطَاوَعَةُ فَعَّلَ (كَسَّرْتُهُ فَتَكَسَّرَ)، ٢- التَّكَلُّفُ (تَشَجَّعَ)، ٣- اتِّخَاذُ الْأَصْلِ مَفْعُولًا (تَبَنَّيْتُ)، ٤- مُجَانَبَةُ الْفِعْلِ (تَذَمَّمَ)، ٥- الصَّيْرُورَةُ (تَأَيَّمَتِ الْمَرْأَةُ)، ٦- حُصُولُ الْفِعْلِ مَرَّةً بَعْدَ أُخْرَى (تَجَرَّعَ)، ٧- الطَّلَبُ (تَعَجَّلَ).',
        simpleExplanation: 'Tujuh makna ini dirinci berurutan pada halaman 12 kitab. Dari sisi bentuk kata, semua 13 mauzunnya mempertahankan fathah ‘Ain di madhi/mudhari’/amr dan mendhommahkan ‘Ain di masdar (تَكَرُّرًا، تَعَلُّمًا).',
        formingElements: [
          'Ziyadah: Ta’ awal + tasydid ‘Ain',
          'Mudhari’: يَتَكَسَّرُ (fathah ‘Ain)',
          'Masdar: تَكَسُّرًا (dhommah ‘Ain bertasydid)',
          'Isim Fa’il: مُتَكَسِّرٌ | Maf’ul/Zaman/Makan: مُتَكَسَّرٌ',
        ],
        processOrReason: 'Karena kata kerja ini menjadi 5 huruf, huruf mudhara’ah berharakat fathah dan masdar membedakan diri dari madhi melalui dhommah pada huruf sebelum akhir.',
        applicationConditions: 'Pada Naqish seperti تَعَدَّى dan تَوَلَّى, dhommah masdar berubah menjadi kasrah: تَعَدِّيًا، تَوَلِّيًا.',
        exceptions: 'Pada Mudha’af تَكَرَّرَ (tiga Ra’ bertemu di akhir), idgham tidak dilakukan antar ‘Ain dan Lam karena adanya tasydid wazan.',
        relationToOtherTopics: 'Jangan tertukar bentuk masdarnya (تَفَعُّلًا seperti تَعَلُّمًا) dengan masdar تَفَاعُلًا (seperti تَبَاعُدًا) atau تَفْعِيلًا (seperti تَعْلِيمًا).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'تَكَسَّرَ يَتَكَسَّرُ تَكَسُّرًا وَمُتَكَسَّرًا فَهُوَ مُتَكَسِّرٌ وَذَاكَ مُتَكَسَّرٌ، تَكَسَّرْ لَا تَتَكَسَّرْ',
        translation: 'Telah pecah berkeping – sedang pecah – keadaan pecah – yang pecah – pecahlah.',
        focusPart: 'تَكَسَّرَ (madhi/amr) — تَكَسُّرًا (masdar)',
        analysis: 'Fathah dipertahankan pada Sin di Madhi, Mudhari’ (يَتَكَسَّرُ), dan Amr (تَكَسَّرْ); hanya di Masdar menjadi dhommah (تَكَسُّرًا).',
      },
      {
        arabic: 'تَوَعَّدَ يَتَوَعَّدُ تَوَعُّدًا فَهُوَ مُتَوَعِّدٌ — تَوَلَّى يَتَوَلَّى تَوَلِّيًا فَهُوَ مُتَوَلٍّ',
        translation: 'Mengancam/berjanji keras (Mitsal Wawi) dan berpaling/mengurus (Lafif Mafruq).',
        focusPart: 'تَوَعَّدَ (Wawu tetap utuh) & تَوَلَّى -> تَوَلِّيًا',
        analysis: 'Pada Mitsal تَوَعَّدَ huruf Wawu tetap ada di semua sighah karena tidak terjepit Ya’-kasrah; pada Lafif تَوَلَّى masdarnya memakai kasrah (تَوَلِّيًا).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menganalisis dan menasrif wazan تَفَعَّلَ:',
      steps: [
        'Identifikasi dua tanda tambahan: awalan تَـ dan tasydid pada ‘Ain fi’il.',
        'Jaga harakat fathah pada ‘Ain saat membentuk Mudhari’ (يَتَعَلَّمُ) dan Amr (تَعَلَّمْ).',
        'Dhommahkan ‘Ain bertasydid pada Masdar (تَعَلُّمًا), kecuali pada Naqish dikasrahkan (تَوَلِّيًا).',
        'Cermati makna kalimat untuk mengetahui apakah berupa muthawa’ah (كَسَّرَ->تَكَسَّرَ), takalluf (تَشَجَّعَ), bertahap (تَجَرَّعَ), atau menjauhi (تَذَمَّمَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras pasangan langsung antara فَعَّلَ (1 huruf) dan تَفَعَّلَ (2 huruf):',
      tables: [
        {
          title: 'Pasangan Aksi–Muthawa’ah: فَعَّلَ vs تَفَعَّلَ',
          headers: ['Aspek', 'فَعَّلَ (Mazid 1 Huruf)', 'تَفَعَّلَ (Mazid 2 Huruf)'],
          rows: [
            ['Makna Pokok', 'Mengubah objek (كَسَّرْتُ الزُّجَاجَ)', 'Menerima akibat (فَتَكَسَّرَ الزُّجَاجُ)'],
            ['Mudhara’ah', 'Dhommah (يُكَسِّرُ)', 'Fathah (يَتَكَسَّرُ)'],
            ['Harakat ‘Ain Mudhari’', 'Kasrah (يُكَسِّرُ)', 'Fathah (يَتَكَسَّرُ)'],
            ['Masdar', 'تَكْسِيرًا', 'تَكَسُّرًا'],
          ],
          takeaway: 'Menguasai pasangan فَعَّلَ -> تَفَعَّلَ sangat memudahkan membedakan masdar تَفْعِيلٌ (aktif mengajar: تَعْلِيمٌ) vs تَفَعُّلٌ (aktif belajar: تَعَلُّمٌ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَتَكَلِّمُ (kasrah Lam) untuk kata kerja تَكَلَّمَ',
        whyItHappens: 'Terpengaruh bunyi kasrah dari wazan يُفَعِّلُ (يُكَلِّمُ).',
        correctForm: 'يَتَكَلَّمُ (fathah Lam) dan تَكَلُّمًا (masdar dhommah)',
        howToAvoid: 'Begitu ada awalan Ta’ (تَكَـ), huruf sebelum akhir di Mudhari’ wajib fathah dan kasrah hanya muncul pada Isim Fa’il (مُتَكَلِّمٌ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 2 Huruf Bab 2 berwazan تَفَعَّلَ يَتَفَعَّلُ تَفَعُّلًا (13 mauzun kitab), menambah Ta’ awal & tasydid ‘Ain, dengan 7 faedah makna terutama muthawa’ah فَعَّلَ, takalluf, dan tindakan bertahap.',
      keyTerms: ['تَفَعَّلَ يَتَفَعَّلُ', 'تَفَعُّلًا', 'Takalluf', 'Muthawa’ah فَعَّلَ', 'تَشَجَّعَ', 'تَجَرَّعَ', 'تَبَنَّيْتُ'],
      mustRemember: [
        'Tujuh faedah makna resmi di Hal. 12: Muthawa’ah, Takalluf, Ittikhadz maf’ulan, Mujanabah, Shairurah, Tadrij (مَرَّةً بَعْدَ أُخْرَى), dan Thalab.',
        'Contoh khusus Mujanabah di kitab: تَذَمَّمَ زَيْدٌ (menjauhi celaan).',
      ],
      preQuizChecklist: [
        'Hafal 7 faedah makna beserta perbedaannya dengan 5 faedah تَفَاعَلَ.',
        'Mampu membedakan harakat Masdar (تَكَسُّرًا) dan Mudhari’ (يَتَكَسَّرُ).',
      ],
    },
  },

  'amtsilah-mazid-2-iftaala': {
    chapterId: 'amtsilah-mazid-2-iftaala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 13–14 (Tsulatsi Mazid 2 Huruf Bab 3: اِفْتَعَلَ)',
    subTopics: [
      { id: 'm2c-hamzah-ta', title: 'Hamzah Washal & Sisipan Ta’ Setelah Fa’ (اِفْتَعَلَ)', sectionKey: 'B' },
      { id: 'm2c-enam-faedah', title: 'Enam Faedah Makna Wazan اِفْتَعَلَ', sectionKey: 'C' },
      { id: 'm2c-ibdal-mitsal', title: 'Kaidah Ibdal Mitsal (اِوْتَصَلَ -> اِتَّصَلَ / اِتَّقَى)', sectionKey: 'C' },
      { id: 'm2c-ajwaf-ikhtara', title: 'Ajwaf Wazan اِفْتَعَلَ (اِعْتَادَ / اِخْتَارَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Ketiga Tsulatsi Mazid dua huruf (halaman 13–14) berwazan اِفْتَعَلَ - يَفْتَعِلُ افْتِعَالًا dengan menambah Hamzah Washal di awal dan menyisipkan Ta’ tepat di antara Fa’ dan ‘Ain fi’il.',
      importance:
        'Ini adalah salah satu bab terpenting dalam ilmu sharaf karena melahirkan kaidah Ibdal (penggantian huruf) paling terkenal di bahasa Arab: اِتَّصَلَ (asal اِوْتَصَلَ), اِتَّسَرَ (asal اِيْتَسَرَ), dan اِتَّقَى (asal اِوْتَقَى).',
      disciplineRelation:
        'Sangat erat dengan kaidah perubahan bunyi (I’lal & Ibdal) dan sering menguji kemampuan melacak akar kata asli tiga huruf di balik huruf تّ bertasydid.',
      prerequisites: ['Mengenal tiga huruf dasar dan membedakan Ta’ tambahan di awal vs sisipan setelah Fa’.'],
    },
    konsepDasar: {
      summary: 'Tambahan Hamzah Washal di awal (hilang saat Mudhari’) dan sisipan Ta’ setelah huruf pertama membentuk kelompok 5 huruf berpola اِفْتَعَلَ يَفْتَعِلُ.',
      terms: [
        {
          termArabic: 'التَّاءُ بَيْنَ الْفَاءِ وَالْعَيْنِ',
          termIndo: 'Sisipan Ta’ Ifti’al',
          definition: 'Huruf Ta’ yang masuk tepat di antara huruf pertama (Fa’) dan huruf kedua (‘Ain) akar kata, seperti ج-م-ع -> اِجْتَمَعَ.',
        },
        {
          termArabic: 'الْإِبْدَالُ فِي اِفْتَعَلَ',
          termIndo: 'Ibdal pada Mitsal',
          definition: 'Perubahan huruf Wawu/Ya’ pada Fa’ fi’il menjadi huruf Ta’ lalu diidghamkan ke dalam Ta’ ifti’al menjadi تّ bertasydid (اِوْتَقَى -> اِتَّقَى).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm2c-rule-1',
        title: 'Enam Faedah Makna & Ibdal Kritis pada Bab اِفْتَعَلَ',
        statement: '١- مُطَاوَعَةُ فَعَلَ (جَمَعْتُ الْإِبِلَ فَاجْتَمَعَ)، ٢- الِاتِّخَاذُ (اِخْتَبَزَ)، ٣- زِيَادَةُ الْمُبَالَغَةِ (اِكْتَسَبَ)، ٤- مَعْنَى فَعَلَ (اِجْتَذَبَ)، ٥- مَعْنَى تَفَاعَلَ (اِخْتَصَمَ)، ٦- الطَّلَبُ (اِكْتَدَّ).',
        simpleExplanation: 'Selain 6 faedah maknanya, keistimewaan besar bab ini adalah: (a) bila huruf pertamanya Wawu atau Ya’ (اِتَّصَلَ، اِتَّسَرَ، اِتَّقَى) huruf tersebut melebur menjadi تّ; (b) pada Ajwaf (اِعْتَادَ، اِخْتَارَ) Alif tidak berubah di mudhari’ maupun isim maf’ul.',
        formingElements: [
          'Ziyadah: Hamzah Washal awal + Ta’ sesudah Fa’',
          'Mudhari’: يَجْتَمِعُ (kasrah ‘Ain)',
          'Masdar: اِجْتِمَاعًا (kasrah huruf ke-3 dan Alif sebelum akhir)',
          'Ibdal Mitsal: وَصَلَ -> اِوْتَصَلَ -> اِتَّصَلَ; وَقَى -> اِتَّقَى; يَسَرَ -> اِتَّسَرَ',
        ],
        processOrReason: 'Karena Wawu/Ya’ sukun di posisi Fa’ berat bila bersanding langsung dengan Ta’ ifti’al pada seluruh tasrifnya, maka huruf ‘illat tersebut ditukar menjadi Ta’ (ت) dan langsung diidghamkan ke Ta’ ifti’al.',
        applicationConditions: 'Pada Mahmuz Fa’ اِئْتَمَنَ, kitab tidak menggantinya jadi Ta’, melainkan menulis hamzah di atas Ya’ sukun (اِئْتَمَنَ يَأْتَمِنُ اِئْتِمَانًا).',
        exceptions: 'Pada kata اِخْتَارَ (dari خَيْر) dan اِعْتَادَ (dari عَوْد), Isim Fa’il dan Isim Maf’ul terlihat sama secara lafadz yaitu مُخْتَارٌ / مُعْتَادٌ (karena Alif hasil pemindahan harakat tidak dapat menerima kasrah maupun fathah).',
        relationToOtherTopics: 'Berbeda dengan اِنْفَعَلَ yang berawalan Nun (اِنْـ) dan selalu bermakna pasif-fisik, sedangkan اِفْتَعَلَ sangat luas digunakan untuk kata kerja aktif transitif (اِكْتَسَبَ، اِتَّقَى).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِجْتَمَعَ يَجْتَمِعُ اجْتِمَاعًا وَمُجْتَمَعًا فَهُوَ مُجْتَمِعٌ وَذَاكَ مُجْتَمَعٌ، اِجْتَمِعْ لَا تَجْتَمِعْ',
        translation: 'Telah berkumpul – sedang berkumpul – perkumpulan – yang berkumpul – yang dikumpulkan – berkumpullah.',
        focusPart: 'اِجْتَمَعَ (Hamzah Washal kasrah) — يَجْتَمِعُ (kasrah ‘Ain)',
        analysis: 'Dari akar ج-م-ع disisipi Ta’ menjadi اِجْتَمَعَ; perhatikan huruf ‘Ain pada mudhari’nya berharakat kasrah (يَجْتَمِعُ).',
      },
      {
        arabic: 'اِتَّقَى يَتَّقِي اتِّقَاءً فَهُوَ مُتَّقٍ وَذَاكَ مُتَّقًى، اِتَّقِ لَا تَتَّقِ',
        translation: 'Bertakwa / menjaga diri – sedang bertakwa – ketakwaan – orang bertakwa – bertakwalah.',
        focusPart: 'اِتَّقَى (dari وَقَى) — يَتَّقِي — مُتَّقٍ',
        analysis: 'Jangan terkecoh mengira اِتَّقَى berawalan Ta’ wazan تَفَعَّلَ! Huruf تّ bertasydid adalah hasil Ibdal dari Wawu (اِوْتَقَى), sehingga mudhari’nya adalah يَتَّقِي (kasrah) bukan *يَتَتَقَّى.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengenali dan menasrif kata wazan اِفْتَعَلَ:',
      steps: [
        'Cari sisipan Ta’ pada huruf ke-2 kata (atau Ta’ bertasydid تّ setelah Hamzah Washal pada اِتَّـ).',
        'Kasrahkan huruf sebelum akhir pada Mudhari’ (يَجْتَمِعُ، يَتَّقِي) dan Amr (اِجْتَمِعْ، اِتَّقِ).',
        'Bentuk Masdar dengan pola اِفْتِعَالًا (kasrah huruf ketiga + Alif sebelum akhir: اِجْتِمَاعًا، اِتِّقَاءً).',
        'Bila melacak akar kata dari اِتَّصَلَ / اِتَّقَى di kamus, kembalikan Ta’ pertama menjadi Wawu/Ya’ (و-ص-ل / و-ق-ي).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Pembeda kritis kata bertasydid Ta’ antara اِفْتَعَلَ dan تَفَعَّلَ:',
      tables: [
        {
          title: 'Jangan Tertukar: اِتَّقَى (اِفْتَعَلَ) vs تَقَوَّى (تَفَعَّلَ)',
          headers: ['Ciri', 'اِفْتَعَلَ (Contoh: اِتَّقَى)', 'تَفَعَّلَ (Contoh: تَعَلَّمَ)'],
          rows: [
            ['Awalan Madhi', 'Hamzah Washal + Ta’ bertasydid (اِتَّـ)', 'Ta’ langsung + huruf akar (تَعَـ)'],
            ['Mudhari’', 'يَتَّقِي (kasrah sebelum akhir)', 'يَتَعَلَّمُ (fathah sebelum akhir)'],
            ['Masdar', 'اِتِّقَاءً (pola اِفْتِعَالًا)', 'تَعَلُّمًا (pola تَفَعُّلًا)'],
            ['Akar Kata اِتَّقَى', 'و - ق - ي (Wawu jadi تّ)', 'Bukan dari akar berawal ت'],
          ],
          takeaway: 'Cek bentuk masdarnya: اِتِّقَاءً memakai pola اِفْتِعَالًا dengan Hamzah Washal kasrah, bukan تَفَعُّلًا.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mencari kata اِتَّقَى atau اِتَّصَلَ di bawah huruf ت atau ا di kamus',
        whyItHappens: 'Mengira huruf ت pada اِتَّـ adalah huruf asli.',
        correctForm: 'Akar aslinya و-ق-ي (وَقَى) dan و-ص-ل (وَصَلَ)',
        howToAvoid: 'Setiap kata berpola اِتَّعَلَ pada hakikatnya adalah اِفْتَعَلَ dari akar Mitsal (awalannya Wawu/Ya’).',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 2 Huruf Bab 3 berwazan اِفْتَعَلَ يَفْتَعِلُ افْتِعَالًا dengan 6 faedah makna dan kaidah Ibdal penting pada Mitsal (اِوْتَصَلَ -> اِتَّصَلَ, اِوْتَقَى -> اِتَّقَى).',
      keyTerms: ['اِفْتَعَلَ يَفْتَعِلُ', 'اِفْتِعَالًا', 'Ibdal Mitsal', 'اِتَّصَلَ', 'اِتَّقَى', 'مُخْتَارٌ', 'اِخْتَصَمَ'],
      mustRemember: [
        'Tiga belas mauzun kitab tercantum di Hal. 13–14 dari اِجْتَمَعَ hingga اِعْتَدَى.',
        'Pada Ajwaf seperti اِخْتَارَ dan اِعْتَادَ, Isim Fa’il & Isim Maf’ul sama-sama مُخْتَارٌ / مُعْتَادٌ.',
      ],
      preQuizChecklist: [
        'Mampu menguraikan asal usul اِتَّقَى dan اِتَّصَلَ menjadi وَقَى dan وَصَلَ.',
        'Hafal 6 faedah makna resmi kitab pada Hal. 13.',
      ],
    },
  },

  'amtsilah-mazid-2-infaala': {
    chapterId: 'amtsilah-mazid-2-infaala',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 14–15 (Tsulatsi Mazid 2 Huruf Bab 4: اِنْفَعَلَ)',
    subTopics: [
      { id: 'm2d-hamzah-nun', title: 'Tambahan Hamzah Washal & Nun (اِنْفَعَلَ)', sectionKey: 'B' },
      { id: 'm2d-syarat-ilaj', title: 'Syarat Khusus ‘Ilaj wa Ta’tsir Mahsus', sectionKey: 'C' },
      { id: 'm2d-status-lazim', title: 'Sifat Mutlak Lazim & Contoh Kitab (اِنْكَسَرَ–اِنْطَفَأَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Keempat Tsulatsi Mazid dua huruf (halaman 14–15) berwazan اِنْفَعَلَ - يَنْفَعِلُ انْفِعَالًا dengan menambah Hamzah Washal dan Nun sukun di awal kata. Wazan ini sangat terfokus fungsinya sebagai tanda akibat fisik (muthawa’ah).',
      importance:
        'Di halaman 14 kitab dicantumkan satu syarat kaidah gramatikal penting yang tidak boleh dilanggar: wazan اِنْفَعَلَ tidak boleh dibentuk kecuali dari tindakan nyata yang memiliki pengaruh terindera (عِلَاجٌ وَتَأْثِيرٌ مَحْسُوسٌ).',
      disciplineRelation:
        'Seluruh kata kerja berwazan اِنْفَعَلَ selalu berstatus Lazim (intransitif) dan berpasangan sebagai akibat dari kata kerja aktif wazan فَعَلَ (atau sedikit dari أَفْعَلَ).',
      prerequisites: ['Memahami konsep fi’il Lazim vs Muta’addi serta muthawa’ah.'],
    },
    konsepDasar: {
      summary: 'Penambahan Hamzah dan Nun di depan membentuk kata kerja yang bermakna "terkena akibat/menjadi terbuka/pecah/padam" secara otomatis.',
      terms: [
        {
          termArabic: 'عِلَاجٌ وَتَأْثِيرٌ مَحْسُوسٌ',
          termIndo: 'Tindakan Fisik & Dampak Terindera',
          definition: 'Syarat pembentukan wazan اِنْفَعَلَ menurut kitab: perbuatan harus melibatkan gerak/tindakan nyata yang efeknya tampak secara indrawi (seperti pecah, putus, padam).',
        },
        {
          termArabic: 'اِنْفَعَلَ يَنْفَعِلُ انْفِعَالًا',
          termIndo: 'Wazan Bab 4 Mazid 2 Huruf',
          definition: 'Pola lima huruf berawalan اِنْـ pada Madhi, Masdar, dan Amr.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm2d-rule-1',
        title: 'Dua Faedah Muthawa’ah & Syarat Ketat Wazan اِنْفَعَلَ',
        statement: '١- لِمُطَاوَعَةِ فَعَلَ (كَسَرْتُ الزُّجَاجَ فَانْكَسَرَ)، ٢- لِمُطَاوَعَةِ أَفْعَلَ قَلِيلًا (أَزْعَجَهُ فَانْزَعَجَ). وَلَا يُبْنَى اِنْفَعَلَ إِلَّا مِمَّا فِيهِ عِلَاجٌ وَتَأْثِيرٌ مَحْسُوسٌ.',
        simpleExplanation: 'Wazan اِنْفَعَلَ menunjukkan akibat dari perbuatan orang lain (atau suatu sebab) tanpa menyebutkan pelakunya langsung, dengan syarat tindakannya nyata dan berdampak fisik (karena itu tidak dibentuk dari kata batin seperti *اِنْعَلَمَ atau *اِنْفَهِمَ).',
        formingElements: [
          'Ziyadah: Hamzah Washal + Nun sukun di depan Fa’ fi’il',
          'Mudhari’: يَنْفَعِلُ (kasrah ‘Ain)',
          'Masdar: اِنْفِعَالًا (اِنْكِسَارًا)',
          '7 Mauzun Kitab: اِنْكَسَرَ، اِنْفَضَّ، اِنْقَادَ، اِنْمَاعَ، اِنْجَلَى، اِنْبَرَى، اِنْطَفَأَ',
        ],
        processOrReason: 'Karena selalu bermakna menerima akibat (lazim), secara semantik subjek kalimat pada اِنْكَسَرَ الزُّجَاجُ (kaca itu pecah) adalah hal yang dulunya objek pada كَسَرْتُ الزُّجَاجَ.',
        applicationConditions: 'Tidak boleh dibentuk dari makna abstrak/hati tanpa dampak fisik (gunakan تَعَلَّمَ atau اِفْتَعَلَ, bukan *اِنْعَلَمَ).',
        exceptions: 'Pada tabel kitab tetap dicantumkan pola "وَذَاكَ مُنْكَسَرٌ" untuk keperluan tempat/waktu atau bentuk takwil dengan huruf jar, meski kata kerjanya lazim.',
        relationToOtherTopics: 'Berbeda dengan اِفْتَعَلَ yang huruf Ta’-nya masuk sesudah Fa’ dan bisa dipakai untuk perbuatan mental/usaha.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِنْكَسَرَ يَنْكَسِرُ انْكِسَارًا وَمُنْكَسَرًا فَهُوَ مُنْكَسِرٌ وَذَاكَ مُنْكَسَرٌ، اِنْكَسِرْ لَا تَنْكَسِرْ',
        translation: 'Telah pecah/patah – sedang pecah – keadaan pecah – yang pecah – pecahlah (lazim).',
        focusPart: 'كَسَرَ -> اِنْكَسَرَ',
        analysis: 'Dari akar ك-س-ر (tindakan memecahkan kaca yang punya dampak nyata), ditambah اِنْـ di awal sehingga kaca itu menjadi subjek (fâ’il).',
      },
      {
        arabic: 'اِنْقَادَ يَنْقَادُ انْقِيَادًا فَهُوَ مُنْقَادٌ — اِنْطَفَأَ يَنْطَفِئُ انْطِفَاءً فَهُوَ مُنْطَفِئٌ',
        translation: 'Patuh/terarah (Ajwaf) dan padam (Mahmuz Lam).',
        focusPart: 'اِنْقَادَ -> اِنْقِيَادًا (Wawu jadi Ya’)',
        analysis: 'Dari akar ق-و-د, pada madhi و berubah jadi Alif (اِنْقَادَ), sedangkan pada masdar اِنْقِوَادًا karena didahului kasrah Qaf, Wawu berubah menjadi Ya’ (اِنْقِيَادًا).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk dan mengevaluasi wazan اِنْفَعَلَ:',
      steps: [
        'Pastikan kata dasar memiliki tindakan nyata dengan efek terindera (pecah, putus, terbuka, padam, cair).',
        'Tambahkan اِنْـ di depan kata (اِنْكَسَرَ، اِنْفَتَحَ).',
        'Kasrahkan ‘Ain di Mudhari’ (يَنْكَسِرُ) dan Amr (اِنْكَسِرْ), kecuali pada Ajwaf tetap Alif (يَنْقَادُ).',
        'Pada Masdar Ajwaf seperti اِنْقَادَ, ubah Alif/Wawu setelah kasrah menjadi Ya’ (اِنْقِيَادًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan dua wazan muthawa’ah ber-Hamzah Washal: اِفْتَعَلَ vs اِنْفَعَلَ:',
      tables: [
        {
          title: 'Kontras اِفْتَعَلَ dan اِنْفَعَلَ',
          headers: ['Aspek', 'اِفْتَعَلَ (Bab 3)', 'اِنْفَعَلَ (Bab 4)'],
          rows: [
            ['Huruf Tambahan', 'Hamzah awal + Ta’ sesudah Fa’', 'Hamzah awal + Nun sebelum Fa’'],
            ['Transivitas', 'Bisa Muta’addi atau Lazim', 'Selalu Lazim'],
            ['Syarat Makna', 'Umum (fisik & batin)', 'Khusus ‘Ilaj & dampak terindera'],
            ['Muthawa’ah Umum', 'جَمَعَ -> اِجْتَمَعَ', 'كَسَرَ -> اِنْكَسَرَ'],
          ],
          takeaway: 'Nun mati sebelum akar kata pada اِنْـ selalu menandai bentuk Lazim dan bermakna tindakan berdampak fisik.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai اِنْعَلَمَ atau اِنْظَنَّ untuk menyatakan diketahui atau disangka',
        whyItHappens: 'Menyamakan اِنْفَعَلَ dengan bentuk pasif majhul (عُلِمَ) untuk kata kerja hati/akal.',
        correctForm: 'عُلِمَ (Majhul) — اِنْفَعَلَ khusus tindakan fisik berdampak nyata',
        howToAvoid: 'Ingat kaidah halaman 14: "wa la yubna infa’ala illa mimma fihi ‘ilajun wa ta’tsirun mahsusun".',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 2 Huruf Bab 4 berwazan اِنْفَعَلَ يَنْفَعِلُ انْفِعَالًا, selalu Lazim, berfaedah muthawa’ah dari فَعَلَ (dan sedikit أَفْعَلَ), dan hanya dibentuk dari perbuatan fisik yang berdampak terindera.',
      keyTerms: ['اِنْفَعَلَ يَنْفَعِلُ', 'اِنْفِعَالًا', '‘Ilaj wa Ta’tsir Mahsus', 'Selalu Lazim', 'اِنْكَسَرَ', 'اِنْقِيَادًا', 'اِنْطَفَأَ'],
      mustRemember: [
        'Tujuh mauzun resmi kitab di Hal. 14–15: اِنْكَسَرَ، اِنْفَضَّ، اِنْقَادَ، اِنْمَاعَ، اِنْجَلَى، اِنْبَرَى، اِنْطَفَأَ.',
        'Contoh muthawa’ah أَفْعَلَ yang disebut di kitab: أَزْعَجَهُ فَانْزَعَجَ.',
      ],
      preQuizChecklist: [
        'Hafal syarat pembentukan اِنْفَعَلَ (‘ilaj wa ta’tsir mahsus).',
        'Dapat menjelaskan alasan اِنْقَادَ menjadi اِنْقِيَادًا di Masdar.',
      ],
    },
  },

  'amtsilah-mazid-2-ifalla': {
    chapterId: 'amtsilah-mazid-2-ifalla',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 15 (Tsulatsi Mazid 2 Huruf Bab 5: اِفْعَلَّ)',
    subTopics: [
      { id: 'm2e-lam-tasydid', title: 'Hamzah Washal & Tasydid Lam Akhir (اِفْعَلَّ)', sectionKey: 'B' },
      { id: 'm2e-warna-cacat', title: 'Khusus Warna, Sifat Fisik & Mubalaghah', sectionKey: 'C' },
      { id: 'm2e-idgham-tujuh', title: 'Hukum Idgham & Tujuh Mauzun Warna (اِحْمَرَّ–اِسْمَرَّ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Bab Kelima sekaligus penutup kelompok Tsulatsi Mazid dua huruf (halaman 15) berwazan اِفْعَلَّ - يَفْعَلُّ افْعِلَالًا dengan menambah Hamzah Washal di awal dan menggandakan Lam fi’il di akhir.',
      importance:
        'Wazan ini khusus digunakan untuk menyatakan perubahan atau intensitas warna maupun cacat/kondisi fisik (seperti memerah, menghitam, memutih, menguning), dan kelak dibandingkan langsung dengan tingkat lebih tingginya اِفْعَالَّ pada halaman 17.',
      disciplineRelation:
        'Terhubung langsung dengan pola kata sifat warna أَفْعَلُ / فَعْلَاءُ (أَحْمَرُ / حَمْرَاءُ / أَصْفَرُ / أَبْيَضُ) yang dipelajari pada bagian Shifah Musyabbahah halaman 29.',
      prerequisites: ['Mengenal hukum idgham dua huruf mati/berharakat sama serta konsep kata kerja lazim.'],
    },
    konsepDasar: {
      summary: 'Penggandaan huruf terakhir membentuk kata kerja lazim berwarna/bercacat dengan idgham pada madhi, mudhari’, isim fa’il, dan amr.',
      terms: [
        {
          termArabic: 'الدُّخُولُ فِي الصِّفَةِ',
          termIndo: 'Masuk ke Dalam Sifat (Warna)',
          definition: 'Menunjukkan sesuatu baru masuk ke dalam warna atau kondisi tertentu, seperti اِحْمَرَّ الْبُسْرُ (kurma muda itu mulai memerah).',
        },
        {
          termArabic: 'اِفْعَلَّ يَفْعَلُّ افْعِلَالًا',
          termIndo: 'Wazan Warna 5 Huruf',
          definition: 'Hasil penambahan Hamzah Washal awal dan tasydid Lam fi’il di akhir.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'm2e-rule-1',
        title: 'Dua Faedah Warna/Mubalaghah & Penguraian Idgham di Masdar',
        statement: '١- الدُّخُولُ فِي الصِّفَةِ (اِحْمَرَّ الْبُسْرُ)، ٢- الْمُبَالَغَةُ (اِسْوَدَّ اللَّيْلُ، أَيِ اشْتَدَّ سَوَادُهُ). وَمَوْزُونُهُ: اِحْمَرَّ يَحْمَرُّ احْمِرَارًا ... فَهُوَ مُحْمَرٌّ وَذَاكَ مُحْمَرٌّ، اِحْمَرَّ لَا تَحْمَرَّ.',
        simpleExplanation: 'Seluruh 7 mauzun kitab di halaman 15 adalah nama-nama warna (merah, hitam, putih, kuning, hijau, kelabu, cokelat). Di Madhi dan Mudhari’ kedua Lam diidghamkan (اِحْمَرَّ - يَحْمَرُّ), namun di Masdar terpisah oleh Alif (اِحْمِرَارًا).',
        formingElements: [
          '7 Mauzun Kitab: اِحْمَرَّ (merah), اِسْوَدَّ (hitam), اِبْيَضَّ (putih), اِصْفَرَّ (kuning), اِخْضَرَّ (hijau), اِشْهَبَّ (kelabu), اِسْمَرَّ (cokelat)',
          'Masdar terurai: اِحْمِرَارًا (dengan Alif pemisah antar dua Ra’)',
          'Isim Fa’il & Maf’ul lafadz sama: مُحْمَرٌّ',
        ],
        processOrReason: 'Karena pada Masdar terdapat Alif pemisah sebelum akhir (اِفْعِلَالًا), syarat idgham hilang sehingga kedua Lam terbaca terpisah; sementara pada مُحْمَرٌّ, huruf sebelum akhir sama-sama tidak tampak kasrah/fathahnya akibat sukun pertama sebelum idgham.',
        applicationConditions: 'Selalu berstatus fi’il Lazim dan dilarang membentuk Ta’ajjub atau Tafdhil langsung dari warna ini (harus memakai perantara seperti مَا أَشَدَّ حُمْرَتَهُ).',
        exceptions: 'Pada Fi’il Amr اِحْمَرَّ (atau terurai اِحْمَرِرْ), boleh dibaca idgham dengan fathah akhir (اِحْمَرَّ) agar tidak bertemu dua sukun.',
        relationToOtherTopics: 'Tingkat warna lebih menyala memakai wazan 6 huruf اِفْعَالَّ (اِحْمَارَّ - اِصْفَارَّ - اِبْيَاضَّ) di halaman 17.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِحْمَرَّ يَحْمَرُّ احْمِرَارًا وَمُحْمَرًّا فَهُوَ مُحْمَرٌّ وَذَاكَ مُحْمَرٌّ، اِحْمَرَّ لَا تَحْمَرَّ مُحْمَرٌّ مُحْمَرٌّ',
        translation: 'Telah memerah – sedang memerah – kemerahan – yang memerah – memerahlah.',
        focusPart: 'اِحْمَرَّ (idgham) vs احْمِرَارًا (terurai)',
        analysis: 'Dari akar ح-م-ر ditambah Hamzah awal dan satu Ra’ di akhir: saat madhi/mudhari’/amr langsung bertasydid, namun di masdar terurai menjadi اِحْمِرَارًا.',
      },
      {
        arabic: 'اِسْوَدَّ اللَّيْلُ وَابْيَضَّتْ وُجُوهٌ',
        translation: 'Malam itu menjadi hitam pekat, dan wajah-wajah menjadi putih berseri.',
        focusPart: 'اِسْوَدَّ & اِبْيَضَّ',
        analysis: 'Perhatikan bahwa pada اِسْوَدَّ dan اِبْيَضَّ huruf Wawu dan Ya’ di tengah tidak berubah menjadi Alif karena ‘Ain fi’ilnya berharakat fathah hanya setelah sukun, lalu diikuti tasydid Lam.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk fi’il warna wazan اِفْعَلَّ:',
      steps: [
        'Ambil akar kata tiga huruf warna/sifat fisik (misal ح-م-ر، خ-ض-ر، ص-ف-ر).',
        'Tambahkan Hamzah Washal kasrah di depan dan tasydidkan huruf terakhir (اِخْضَرَّ).',
        'Pertahankan tasydid di Mudhari’ (يَخْضَرُّ), Isim Fa’il (مُخْضَرٌّ), dan Amr (اِخْضَرَّ).',
        'Uraikan huruf ganda dengan menyisipkan Alif pada Masdar (اِخْضِرَارًا).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan dua tingkat intensitas warna: اِفْعَلَّ vs اِفْعَالَّ:',
      tables: [
        {
          title: 'Kontras اِفْعَلَّ (Mazid 2) vs اِفْعَالَّ (Mazid 3)',
          headers: ['Aspek', 'اِفْعَلَّ (Hal. 15)', 'اِفْعَالَّ (Hal. 17)'],
          rows: [
            ['Jumlah Huruf', '5 huruf (ا + tasydid Lam)', '6 huruf (ا + Alif + tasydid Lam)'],
            ['Tingkatan Makna', 'Masuk sifat warna / kuat', 'Mubalaghah lebih pekat lagi'],
            ['Masdar', 'اِفْعِلَالًا (اِحْمِرَارًا)', 'اِفْعِيلَالًا (اِحْمِيرَارًا)'],
            ['Contoh Warna', 'اِحْمَرَّ، اِسْوَدَّ، اِصْفَرَّ', 'اِحْمَارَّ، اِصْفَارَّ، اِبْيَاضَّ'],
          ],
          takeaway: 'Keduanya merupakan wazan khusus warna & sifat, hanya berbeda panjang vokal sebelum akhir.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'اِحْمَرْرَ (memisahkan dua Ra’ di madhi) atau اِحْمَرَّانًا (di masdar)',
        whyItHappens: 'Salah menaruh posisi penguraian idgham.',
        correctForm: 'اِحْمَرَّ (madhi idgham) — اِحْمِرَارًا (masdar terurai dengan Alif)',
        howToAvoid: 'Idgham hanya terurai saat ada Alif pemisah di Masdar (اِحْمِرَارًا) atau saat bertemu dhamir rafa’ berharakat (اِحْمَرَرْتَ).',
      },
    ],
    ringkasan: {
      coreRule: 'Tsulatsi Mazid 2 Huruf Bab 5 berwazan اِفْعَلَّ يَفْعَلُّ افْعِلَالًا (7 mauzun warna di Hal. 15), khusus menunjukkan masuknya ke sifat warna/cacat atau intensitasnya, dengan idgham di fi’il dan terurai di Masdar.',
      keyTerms: ['اِفْعَلَّ يَفْعَلُّ', 'اِفْعِلَالًا', 'Warna & Sifat', 'اِحْمَرَّ', 'اِسْوَدَّ', 'اِبْيَضَّ', 'مُحْمَرٌّ'],
      mustRemember: [
        'Tujuh warna resmi di Hal. 15 kitab: merah, hitam, putih, kuning, hijau, kelabu, dan cokelat.',
        'Isim Fa’il dan Isim Maf’ul sama-sama berbunyi مُحْمَرٌّ.',
      ],
      preQuizChecklist: [
        'Mampu menasrif 7 kata warna dari Madhi, Mudhari’, Masdar hingga Amr.',
        'Memahami beda posisi Alif antara اِحْمَرَّ (5 huruf) dan اِحْمَارَّ (6 huruf).',
      ],
    },
  },
};

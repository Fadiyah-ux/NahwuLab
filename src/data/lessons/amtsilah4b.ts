import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_4B: Record<string, ChapterLearningModule> = {
  'amtsilah-muhimmah-sifat': {
    chapterId: 'amtsilah-muhimmah-sifat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 30–31 (Muhimmah: 17 Tashrif Shifah Musyabbahah & Doa Khatam)',
    subTopics: [
      { id: 'ls-muhimmah-makna-judul', title: 'Makna Sebenarnya Bagian "Muhimmah" di Naskah Asli (Hal. 30–31)', sectionKey: 'A' },
      { id: 'ls-muhimmah-mutal-manqush', title: 'Sifat Mu’tal Manqush (فَاءٍ، رَاءٍ، وَجٍ) & Taksir أَفْعِلَاءُ (أَقْوِيَاءُ)', sectionKey: 'C' },
      { id: 'ls-muhimmah-taksir-bab5', title: 'Ragam Jamak Taksir Sifat Bab 5 (ضِخَامٌ، شُجْعَانٌ، أُدَبَاءُ، بِطَاءٌ، وُقُرٌ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 30 hingga bagian tengah halaman 31 (halaman cetak Arab 56–58) berjudul "مُهِمَّةٌ" (Pembahasan Penting), yang merupakan kelanjutan langsung dari tabel Shifah Musyabbahah untuk kata-kata sifat dari Bab 4 dan Bab 5 yang berpola jamak taksir sangat beragam (17 kata sifat lengkap hingga doa khatam kitab).',
      importance:
        'Tanpa mempelajari bagian Muhimmah ini, pelajar akan kesulitan mengetahui jamak taksir yang tepat bagi sifat-sifat tinggi pemakaiannya seperti قَوِيٌّ (أَقْوِيَاءُ), طَوِيلٌ (طِوَالٌ), أَدِيبٌ (أُدَبَاءُ), لَئِيمٌ (لُؤَمَاءُ), بَرِيءٌ (بُرَاءُ / بَرَايَا), dan جَبَانٌ (جُبَنَاءُ).',
      disciplineRelation:
        'Banyak jamak taksir di tabel ini (أَقْوِيَاءُ، أُدَبَاءُ، وُجَهَاءُ، لُؤَمَاءُ، جُبَنَاءُ) berwazan فُعَلَاءُ / أَفْعِلَاءُ (berakhiran Alif Ta’nits Mamdudah) yang dalam ilmu Nahwu termasuk Ghair Munsharif!',
      prerequisites: ['Menguasai Bab 4 & Bab 5 Tsulatsi Mujarrad serta tabel Shifah Musyabbahah Hal. 29.'],
    },
    konsepDasar: {
      summary: 'Bagian Muhimmah melengkapi 17 kata sifat mu’tal, mahmuz, dan shahih pilihan beserta pasangan muannats dan ragam jamaknya—membuktikan bahwa jamak sifat tidak seragam dalam satu pola.',
      terms: [
        {
          termArabic: 'فُعَلَاءُ وَأَفْعِلَاءُ',
          termIndo: 'Jamak Sifat فَعِيلٌ / فَعَالٌ',
          definition: 'Dua pola jamak taksir utama tanpa tanwin pada bagian Muhimmah: فُعَلَاءُ untuk sifat Shahih/Mahmuz (أَدِيبٌ -> أُدَبَاءُ; جَبَانٌ -> جُبَنَاءُ; وَجِيهٌ -> وُجَهَاءُ; لَئِيمٌ -> لُؤَمَاءُ) dan أَفْعِلَاءُ untuk Mu’tal Ya’i bertasydid (قَوِيٌّ -> أَقْوِيَاءُ).',
        },
        {
          termArabic: 'فِيعَالٌ / فِعَالٌ (طِوَالٌ، ضِخَامٌ، بِطَاءٌ)',
          termIndo: 'Jamak Pola فِعَالٌ',
          definition: 'Pola jamak taksir bertanwin yang menghubungkan kata sifat dengan jamak perempuan sekaligus, seperti ضَخْمٌ -> ضِخَامٌ، طَوِيلٌ -> طِوَالٌ، بَطِيءٌ -> بِطَاءٌ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-muhimmah-rule-1',
        title: 'Pemetaan 17 Kata Sifat Bagian Muhimmah & Pola Jamaknya',
        statement: 'فَاءٍ، رَاءٍ، قَوِيٌّ (أَقْوِيَاءُ)، ضَخْمٌ (ضِخَامٌ)، شُجَاعٌ (شُجْعَانٌ)، طَوِيلٌ (طِوَالٌ)، رَيَّانُ (رِوَاءٌ)، أَدِيبٌ (أُدَبَاءُ)، وَجِيهٌ (وُجَهَاءُ)، لَئِيمٌ (لُؤَمَاءُ)، بَطِيءٌ (بِطَاءٌ)، بَرِيءٌ (بُرَاءُ/بَرَايَا)، جَبَانٌ (جُبَنَاءُ)، وَقُورٌ (وُقُرٌ)، وَجِلٌ (وَجِلُونَ)، وَجٍ (وَجُونَ)، مَيْمُونٌ (مَيْمُونُونَ).',
        simpleExplanation: 'Seluruh 17 sifat di halaman 30–31 mewakili mauzun-mauzun Bab 4 dan Bab 5 yang tersebar di awal kitab (حَسُنَ، ضَخُمَ، شَجُعَ، جَبُنَ، وَجُهَ، طَالَ، أَدُبَ، لَؤُمَ، بَطُؤَ، وَجِلَ، وَجِيَ، رَوِيَ، بَرِئَ، يَمُنَ). Dengan kata lain, bagian Muhimmah adalah tabel jamak lanjutan untuk kata-kata sifat dari Bab 4 dan 5 tersebut!',
        formingElements: ['Pola فُعَلَاءُ (Ghair Munsharif): أُدَبَاءُ، وُجَهَاءُ، لُؤَمَاءُ، جُبَنَاءُ، بُرَاءُ', 'Pola أَفْعِلَاءُ (Ghair Munsharif): أَقْوِيَاءُ (dari قَوِيٌّ)', 'Pola فِعَالٌ (Bertanwin): ضِخَامٌ، طِوَالٌ، رِوَاءٌ (dari رَيَّانُ)، بِطَاءٌ (dari بَطِيءٌ)', 'Pola فُعْلَانٌ: شُجْعَانٌ (dari شُجَاعٌ)', 'Pola Jamak Salim: وَجِلُونَ، وَجُونَ (dari وَجٍ)، مَيْمُونُونَ'],
        processOrReason: 'Pada Isim Manqush sifat (فَاءٍ، رَاءٍ، وَجٍ), bentuk jamak mudzakkar salimnya membuang Ya’ fi’il dan memindahkan dhommah ke huruf sebelumnya: فَاؤُونَ / رَاؤُونَ / وَجُونَ. Sedangkan untuk وَجِلٌ / مَيْمُونٌ / وَقُورٌ, bentuk jamak salim atau taksir فُعُلٌ (وُقُرٌ) langsung dipakai.',
        applicationConditions: 'Bagian ini ditutup langsung di halaman cetak Arab 58 dengan kalimat syukur khatam: "تَمَّتْ هَذِهِ الْأَمْثِلَةُ الْمُخْتَلِفَةُ بِعَوْنِ اللَّهِ الْمَلِكِ التَّوَّابِ...".',
        exceptions: 'Pada بَرِيءٌ (suci/lepas dari dosa), kitab mencatat jamak mudzakkar بُرَآءُ / بُرَاءُ dan muannats بَرَايَا (sama seperti رَيَّانُ -> رَيَّا / رِوَاءٌ).',
        relationToOtherTopics: 'Menghubungkan secara langsung daftar mauzun Bab 4 & 5 di halaman 5–7 dengan tabel tasrif sifatnya di halaman 30–31.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَدِيبٌ (أُدَبَاءُ) — وَجِيهٌ (وُجَهَاءُ) — لَئِيمٌ (لُؤَمَاءُ) — جَبَانٌ (جُبَنَاءُ)',
        translation: 'Beradab – terpandang – hina/tercela – pengecut (semuanya berjamak فُعَلَاءُ tanpa tanwin).',
        focusPart: 'Jamak فُعَلَاءُ pada sifat Bab 5',
        analysis: 'Keempat sifat tabiat dari Bab 5 ini membentuk jamak taksir berwazan فُعَلَاءُ yang dilarang bertanwin karena Alif Ta’nits Mamdudah.',
      },
      {
        arabic: 'قَوِيٌّ — قَوِيَّانِ — أَقْوِيَاءُ | رَيَّانُ — رَيَّانَانِ — رِوَاءٌ / رَيَّا',
        translation: 'Kuat (jamak أَقْوِيَاءُ) | Segar puas minum (muannats رَيَّا, jamak رِوَاءٌ).',
        focusPart: 'قَوِيٌّ -> أَقْوِيَاءُ & رَيَّانُ -> رَيَّا / رِوَاءٌ',
        analysis: 'Keduanya berasal dari Lafif Maqrun Bab 4 (قَوِيَ & رَوِيَ). Perhatikan bagaimana Ya’ ganda pada رَيَّانُ terurai menjadi Wawu + Alif pada jamaknya رِوَاءٌ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menguasai 17 tashrif sifat bagian Muhimmah:',
      steps: [
        'Kelompokkan kata berjamak فُعَلَاءُ tanpa tanwin (أُدَبَاءُ، وُجَهَاءُ، لُؤَمَاءُ، جُبَنَاءُ).',
        'Kelompokkan kata berjamak فِعَالٌ bertanwin (ضِخَامٌ، طِوَالٌ، بِطَاءٌ، رِوَاءٌ).',
        'Bedakan sifat Manqush berjamak salim (وَجٍ -> وَجُونَ؛ رَاءٍ -> رَاؤُونَ) dan sifat bertasydid أَقْوِيَاءُ.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Pengelompokan 17 sifat Muhimmah berdasarkan pola jamaknya (Hal. 30–31):',
      tables: [
        {
          title: 'Matriks Pola Jamak Bagian Muhimmah (Hal. 30–31)',
          headers: ['Pola Jamak', 'Sifat Tunggal di Kitab', 'Bentuk Jamak Resmi'],
          rows: [
            ['فُعَلَاءُ (Tanpa Tanwin)', 'أَدِيبٌ، وَجِيهٌ، لَئِيمٌ، جَبَانٌ، بَرِيءٌ', 'أُدَبَاءُ، وُجَهَاءُ، لُؤَمَاءُ، جُبَنَاءُ، بُرَاءُ'],
            ['أَفْعِلَاءُ (Tanpa Tanwin)', 'قَوِيٌّ', 'أَقْوِيَاءُ'],
            ['فِعَالٌ (Bertanwin)', 'ضَخْمٌ، طَوِيلٌ، بَطِيءٌ، رَيَّانُ', 'ضِخَامٌ، طِوَالٌ، بِطَاءٌ، رِوَاءٌ'],
            ['فُعْلَانٌ / فُعُلٌ', 'شُجَاعٌ / وَقُورٌ', 'شُجْعَانٌ / وُقُرٌ'],
            ['Jamak Mudzakkar Salim', 'فَاءٍ، رَاءٍ، وَجِلٌ، وَجٍ، مَيْمُونٌ', 'فَاؤُونَ، رَاؤُونَ، وَجِلُونَ، وَجُونَ، مَيْمُونُونَ'],
          ],
          takeaway: 'Sebagian besar sifat Bab 5 yang berpola فَعِيلٌ memiliki jamak taksir فُعَلَاءُ (kecuali yang ber-illat seperti طَوِيلٌ -> طِوَالٌ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'طَوِيلُونَ / أُدَبَاءٌ (bertanwin) / قَوِيُّونَ sebagai bentuk baku Muhimmah',
        whyItHappens: 'Menyamakan seluruh kata sifat ke dalam jamak salim atau memberi tanwin ke wazan فُعَلَاءُ.',
        correctForm: 'طِوَالٌ / أُدَبَاءُ (tanpa tanwin) / أَقْوِيَاءُ',
        howToAvoid: 'Wazan فُعَلَاءُ dan أَفْعِلَاءُ selalu Ghair Munsharif (tidak bertanwin), sedangkan طَوِيلٌ jamak bakunya adalah طِوَالٌ.',
      },
    ],
    ringkasan: {
      coreRule: 'Bagian "Muhimmah" (Hal. 30–31) menghimpun 17 tasrif sifat lanjutan (khususnya sifat Bab 4–5) berikut ragam jamak taksirnya hingga doa khatam resmi kitab.',
      keyTerms: ['Muhimmah Hal. 30–31', 'أَقْوِيَاءُ', 'طِوَالٌ', 'أُدَبَاءُ', 'لُؤَمَاءُ', 'بُرَاءُ / بَرَايَا'],
      mustRemember: [
        'Muhimmah di naskah fisik berisi 17 tabel sifat mu’tal/mahmuz/shahih, diakhiri doa khatam di hal. 31.',
        'Jamak أَدِيبٌ، وَجِيهٌ، لَئِيمٌ، جَبَانٌ berpola فُعَلَاءُ tanpa tanwin.',
      ],
      preQuizChecklist: ['Mengetahui perbedaan pola jamak فُعَلَاءُ (tanpa tanwin) dan فِعَالٌ (bertanwin) di tabel Muhimmah.'],
    },
  },

  'amtsilah-aqsam-bina': {
    chapterId: 'amtsilah-aqsam-bina',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 4–19 (Catatan Tepi Kanan Tabel Istilahi: 7 Bina’ Kata)',
    subTopics: [
      { id: 'ls-bina-tujuh', title: 'Tujuh Ragam Bina’ (Shahih hingga Mahmuz) dari Margin Kitab', sectionKey: 'B' },
      { id: 'ls-bina-mutal', title: 'Empat Bina’ Berhuruf Illat (Mitsal, Ajwaf, Naqish, Lafif)', sectionKey: 'C' },
      { id: 'ls-bina-identifikasi', title: 'Cara Mengenali Bina’ dari Tiga Huruf Asal (ف ع ل)', sectionKey: 'E' },
    ],
    pengantar: {
      topicOverview:
        'Di sepanjang tepi sebelah kanan halaman 4 sampai 19 (bagian Tashrif Istilahi), K.H. Ma’shum Ali selalu menuliskan jenis struktur huruf asal kata (اَلْبِنَاءُ) pada setiap baris mauzun—dimulai dari Shahih, Mudha’af, Mitsal, Ajwaf, Naqish, Lafif, hingga Mahmuz.',
      importance:
        'Kemampuan membedakan tujuh Bina’ pada akar 3 huruf (ف، ع، ل) adalah kunci memprediksi perubahan I’lal maupun Idgham sebelum kata ditasrif.',
      disciplineRelation:
        'Menghimpun seluruh label tepi kanan tabel halaman 4–19 ke dalam satu peta klasifikasi sistematis (Shahih vs Mu’tal, ganda vs berhamzah).',
      prerequisites: ['Mengenal huruf ‘Illat (ا، و، ي) dan konsep huruf asal 3 huruf (ف ع ل).'],
    },
    konsepDasar: {
      summary: 'Bina’ adalah pengelompokan kata kerja berdasarkan jenis huruf yang menduduki posisi Fa’, ‘Ain, dan Lam fi’il dalam bentuk aslinya (Mujarrad).',
      terms: [
        {
          termArabic: 'الْحُرُوفُ الْعِلَّةُ (و، ا، ي)',
          termIndo: 'Huruf ‘Illat',
          definition: 'Tiga huruf vokal/lemah dalam bahasa Arab: Wawu, Alif, dan Ya’. Pada akar kata asli 3 huruf hanya dikenal asal Wawu atau Ya’ (Alif pada fi’il madhi seperti صَانَ/غَزَا selalu berasal dari Wawu atau Ya’).',
        },
        {
          termArabic: 'بِنَاءُ الصَّحِيحِ وَالْمُضَاعَفِ وَالْمَهْمُوزِ',
          termIndo: 'Kelompok Non-‘Illat',
          definition: 'Shahih (bebas huruf illat, hamzah, dan huruf ganda seperti نَصَرَ), Mudha’af (‘Ain dan Lam fi’ilnya sejenis seperti مَدَّ asal مَدَدَ), dan Mahmuz (memuat Hamzah di Fa’ أَمَلَ, ‘Ain سَأَلَ, atau Lam نَشَأَ).',
        },
        {
          termArabic: 'الْمِثَالُ، الْأَجْوَفُ، النَّاقِصُ، اللَّفِيفُ',
          termIndo: 'Kelompok Berhuruf ‘Illat',
          definition: 'Mitsal (illat di Fa’ fi’il: وَعَدَ), Ajwaf (illat di ‘Ain fi’il: صَانَ), Naqish (illat di Lam fi’il: غَزَا), dan Lafif (2 huruf illat sekaligus: Mafruq terpisah seperti وَقَى; Maqrun bergandengan seperti شَوَى).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-bina-rule-1',
        title: 'Klasifikasi 7 Bina’ Lengkap Beserta Sub-Pembagiannya dari Tabel Kitab',
        statement: '١. الصَّحِيحُ؛ ٢. الْمُضَاعَفُ؛ ٣. الْمِثَالُ (وَاوِيٌّ / يَائِيٌّ)؛ ٤. الْأَجْوَفُ (وَاوِيٌّ / يَائِيٌّ)؛ ٥. النَّاقِصُ (وَاوِيٌّ / يَائِيٌّ)؛ ٦. اللَّفِيفُ (مَفْرُوقٌ / مَقْرُونٌ)؛ ٧. الْمَهْمُوزُ (الْفَاءِ / الْعَيْنِ / اللَّامِ).',
        simpleExplanation: 'Seluruh kosakata bahasa Arab tidak keluar dari tujuh struktur ini. Penentuan bina’ WAJIB dilihat pada 3 atau 4 huruf ASALNYA (setelah membuang seluruh huruf tambahan ziyadah seperti أَ، تَ، اِسْتَ). Misalnya اِسْتَجَابَ huruf tambahannya اِسْتَ, akar asalnya جَوَبَ -> berstatus Ajwaf Wawi!',
        formingElements: ['1. Shahih: نَصَرَ، ضَرَبَ، فَتَحَ، عَلِمَ، حَسُنَ، حَسِبَ', '2. Mudha’af: مَدَّ، فَرَّ، عَضَّ (tsulatsi) & قَلْقَلَ، وَسْوَسَ (ruba’i)', '3. Mitsal: وَعَدَ (Wawi) & يَسَرَ (Ya’i)', '4. Ajwaf: صَانَ (Wawi) & سَارَ (Ya’i)', '5. Naqish: غَزَا (Wawi) & سَرَى (Ya’i)', '6. Lafif: وَقَى (Mafruq) & شَوَى / رَوِيَ (Maqrun)', '7. Mahmuz: أَمَلَ (Fa’), بَئِسَ (Ain), بَرِئَ / نَشَأَ (Lam)'],
        processOrReason: 'Mengapa kata seperti رَأَى (Bab 3) dan وَأَدَ (Bab 2) dan فَاءَ (Bab 2) memiliki label gabungan? Karena satu akar kata bisa sekaligus mengandung Hamzah DAN huruf ‘illat (misal رَأَى = Mahmuz ‘Ain + Naqish Ya’i; وَأَدَ = Mitsal Wawi + Mahmuz ‘Ain; فَاءَ = Ajwaf Ya’i + Mahmuz Lam).',
        applicationConditions: 'Catatan sumber naskah: dalam PDF Amtsilah, tujuh istilah Bina’ ini tidak dituangkan sebagai bab prosa terpisah, melainkan tertulis pada catatan tepi kolom kanan di halaman 4–19 di samping tiap baris mauzun.',
        exceptions: 'Pada Ruba’i, yang disebut Mudha’af Ruba’i bukan huruf ke-2 dan ke-3 yang kembar, melainkan Fa’ sama dengan Lam pertama DAN ‘Ain sama dengan Lam kedua (زَلْزَلَ، وَسْوَسَ، قَلْقَلَ).',
        relationToOtherTopics: 'Jenis Bina’ inilah yang langsung menentukan aturan I’lal dan Idgham pada bab penunjang berikutnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'اِتَّقَى (أَصْلُهُ وَقَى) — لَفِيفٌ مَفْرُوقٌ',
        translation: 'Bertaqwa (akar katanya و-ق-ي) -> termasuk Lafif Mafruq.',
        focusPart: 'Mengupas ziyadah sebelum menilai Bina’',
        analysis: 'Jika dilihat sekilas, اِتَّقَى tidak tampak berhuruf Wawu di awal karena Wawu sudah diibdal menjadi Ta’ bertasydid. Setelah huruf tambahan (اِ dan ت) dilepas, tampak akar و-ق-ي sehingga bina’nya adalah Lafif Mafruq.',
      },
      {
        arabic: 'وَسْوَسَ — قَلْقَلَ — طَأْطَأَ (مُضَاعَفٌ رُبَاعِيٌّ)',
        translation: 'Membisikkan – menggerakkan – menundukkan.',
        focusPart: 'Mudha’af pada kata 4 huruf asli',
        analysis: 'Ciri Mudha’af Ruba’i ialah huruf ke-1 sama dengan huruf ke-3, dan huruf ke-2 sama dengan huruf ke-4 (sebagaimana tertera di margin Hal. 7).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan jenis Bina’ sebuah kata Arab secara akurat:',
      steps: [
        'Buang semua huruf tambahan (ziyadah) hingga tersisa 3 huruf asal (atau 4 huruf untuk Ruba’i).',
        'Kembalikan Alif tengah/akhir ke huruf asalnya (Wawu atau Ya’) dengan melihat bentuk Mudhari’ atau Masdarnya.',
        'Periksa jumlah & posisi huruf ‘illat: 1 huruf ‘illat = Mitsal (depan), Ajwaf (tengah), atau Naqish (belakang); 2 huruf ‘illat = Lafif Mafruq (1&3) atau Maqrun (2&3).',
        'Jika bebas huruf ‘illat: cek apakah ada dua huruf kembar (Mudha’af), atau ada huruf Hamzah (Mahmuz), atau bersih dari ketiganya (Shahih).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 7 Bina’ beserta posisi ciri di akar ف ع ل:',
      tables: [
        {
          title: 'Peta Klasifikasi 7 Bina’ Resmi Amtsilah (Margin Hal. 4–19)',
          headers: ['No', 'Nama Bina’', 'Posisi Ciri (ف ع ل)', 'Contoh Mauzun Kitab'],
          rows: [
            ['1', 'Shahih', 'ف، ع، ل huruf sehat berbeda', 'نَصَرَ، ضَرَبَ، فَتَحَ'],
            ['2', 'Mudha’af', 'ع = ل (Tsulatsi) / ف=ل١ & ع=ل٢ (Ruba’i)', 'مَدَّ، فَرَّ، عَضَّ، وَسْوَسَ'],
            ['3', 'Mitsal', 'ف = و atau ي', 'وَعَدَ، يَسَرَ، وَمِقَ'],
            ['4', 'Ajwaf', 'ع = و atau ي', 'صَانَ، سَارَ، خَافَ'],
            ['5', 'Naqish', 'ل = و atau ي', 'غَزَا، سَرَى، رَضِيَ'],
            ['6', 'Lafif', 'Mafruq (ف & ل illat) / Maqrun (ع & ل illat)', 'وَقَى / شَوَى، قَوِيَ'],
            ['7', 'Mahmuz', 'Hamzah di ف / ع / ل', 'أَمَلَ، بَئِسَ، بَرِئَ'],
          ],
          takeaway: 'Satu kata dapat merangkap lebih dari satu sifat bila memuat Hamzah sekaligus huruf ‘illat (seperti رَأَى dan وَأَدَ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menilai Bina’ sebelum mengembalikan ke akar mujarrad (mengira أَكْرَمَ adalah Mahmuz Fa’ atau اِقْتَتَلَ adalah Mudha’af)',
        whyItHappens: 'Menghitung Hamzah tambahan (أَكْرَمَ dari كَرُمَ) atau Ta’ tambahan (اِقْتَتَلَ dari قَتَلَ) sebagai huruf asal.',
        correctForm: 'أَكْرَمَ = Shahih (akar ك ر م); اِقْتَتَلَ = Shahih (akar ق ت ل)',
        howToAvoid: 'Selalu kupas semua huruf ziyadah sebelum menamai jenis Bina’.',
      },
    ],
    ringkasan: {
      coreRule: 'Tujuh Bina’ dari margin halaman 4–19 (Shahih, Mudha’af, Mitsal, Ajwaf, Naqish, Lafif, Mahmuz) ditentukan berdasarkan kondisi huruf-huruf asal kata setelah membuang huruf ziyadah.',
      keyTerms: ['Shahih', 'Mudha’af', 'Mitsal', 'Ajwaf', 'Naqish', 'Lafif Mafruq/Maqrun', 'Mahmuz'],
      mustRemember: [
        'Bina’ selalu dinilai dari akar asli (Mujarrad), bukan dari huruf tambahan.',
        'Lafif Mafruq terpisah huruf sehat di tengah (وَقَى); Maqrun berurutan di akhir (شَوَى).',
      ],
      preQuizChecklist: ['Mampu membedakan 7 bina’ termasuk pada kata berimbuhan seperti اِتَّقَى dan اِسْتَخْرَجَ.'],
    },
  },

  'amtsilah-muhimmah-ilal-idgham': {
    chapterId: 'amtsilah-muhimmah-ilal-idgham',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 4–29 (Materi Penunjang: Sintesis Kaidah I’lal & Hukum Idgham pada Tabel Kitab)',
    subTopics: [
      { id: 'ls-ilal-transparansi', title: 'Status Materi Penunjang: Sintesis Perubahan Nyata pada Tabel Kitab', sectionKey: 'A' },
      { id: 'ls-ilal-tiga-jenis', title: 'Tiga Mekanisme I’lal (Qalb, Naql, Hadzf) pada صَانَ، يَصُونُ، صُنْ، وَعَدَ', sectionKey: 'C' },
      { id: 'ls-ilal-tiga-idgham', title: 'Tiga Hukum Idgham (Wajib مَدَّ, Terurai مَدَدْتُ, Jaiz لَمْ يَمُدَّ/يَمْدُدْ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Materi penunjang ini merangkum kaidah-kaidah perubahan fonologis (I’lal dan Idgham) yang bekerja di balik layar pada puluhan tabel Tashrif Istilahi dan Lughawi di halaman 4–29 kitab Amtsilah (seperti صَوَنَ -> صَانَ, يَصْوُنُ -> يَصُونُ, صُنْ, يَعِدُ, dan مَدَّ -> مَدَدْتُ).',
      importance:
        'Keterangan transparansi akademik: Di dalam naskah cetak fisik Al-Amtsilah at-Tashrifiyyah, kaidah I’lal dan Idgham ini tidak ditulis sebagai pasal narasi tersendiri; ia dirumuskan secara sistematis dari perubahan-perubahan nyata kata dalam tabel kitab agar pelajar memahami "mengapa" bunyi kata bisa berubah.',
      disciplineRelation:
        'Menggabungkan pengetahuan 7 Bina’ dengan hasil perubahan aktual di Tashrif Lughawi (Hal. 20–26) sehingga hafalan menjadi bermakna secara logis.',
      prerequisites: ['Menguasai 7 Bina’ Kata dan contoh nyata tashrif صَانَ، بَاعَ، غَزَا، وَعَدَ، serta مَدَّ.'],
    },
    konsepDasar: {
      summary: 'I’lal adalah perubahan huruf ‘illat (mengganti, memindah harakat, atau membuang) demi meringankan pengucapan, sedangkan Idgham adalah meleburkan dua huruf yang sama menjadi satu huruf bertasydid.',
      terms: [
        {
          termArabic: 'إِعْلَالُ الْقَلْبِ وَالنَّقْلِ وَالْحَذْفِ',
          termIndo: 'Tiga Jenis I’lal Utama',
          definition: 'Qalb (mengganti huruf illat dengan huruf lain, misal صَوَنَ -> صَانَ), Naql (memindah harakat huruf illat ke huruf mati di depannya, misal يَصْوُنُ -> يَصُونُ), dan Hadzf (membuang huruf illat karena dua sukun atau posisi lemah, misal صُنْ & يَعِدُ).',
        },
        {
          termArabic: 'الْإِدْغَامُ: وَاجِبٌ، مُمْتَنِعٌ، جَائِزٌ',
          termIndo: 'Tiga Hukum Idgham Mudha’af',
          definition: 'Wajib saat dua huruf sama bertemu berharakat (مَدَّ); Mumtani’/wajib diurai saat huruf kedua wajib sukun karena dhamir mutaharrik (مَدَدْتُ / يَمْدُدْنَ); dan Jaiz (boleh lebur atau urai) saat majzum/amr mufrad (لَمْ يَمُدَّ / لَمْ يَمْدُدْ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'ls-ilal-rule-1',
        title: 'Tiga Pola I’lal Utama (Qalb, Naql, Hadzf) di Balik Tabel Kitab',
        statement: '١. الْقَلْبُ (صَوَنَ -> صَانَ)؛ ٢. النَّقْلُ (يَصْوُنُ -> يَصُونُ)؛ ٣. الْحَذْفُ (صُنْ، بِعْ، يَعِدُ، عِدْ، اُغْزُ).',
        simpleExplanation: 'Seluruh perubahan Ajwaf, Mitsal, dan Naqish di halaman 4–26 bertumpu pada tiga operasi ini: (1) Qalb: Wawu/Ya’ berharakat setelah fathah diganti Alif (صَوَنَ -> صَانَ; غَزَوَ -> غَزَا); (2) Naql: pada Mudhari’ Ajwaf (يَصْوُنُ, يَبْيِعُ, يَخْوَفُ), harakat huruf ‘illat dipindahkan ke huruf shahih sukun sebelumnya sehingga menjadi يَصُونُ, يَبِيعُ, dan يَخَافُ; (3) Hadzf: huruf illat dibuang bila bertemu sukun (صُنْ, صُنْتُ) atau pada Mitsal Wawi terjepit ya’-fathah dan kasrah (يَوْعِدُ -> يَعِدُ).',
        formingElements: ['I’lal Qalb: صَوَنَ -> صَانَ; بَيَعَ -> بَاعَ; مِوْعَادٌ -> مِيعَادٌ', 'I’lal Naql: يَصْوُنُ -> يَصُونُ; يَبْيِعُ -> يَبِيعُ; يَخْوَفُ -> يَخَافُ', 'I’lal Hadzf: صُنْ / بِعْ / خَفْ / عِدْ / قِ / اُغْزُ'],
        processOrReason: 'Pada kasus khusus Ajwaf Bab 4 (خَافَ dari خَوِفَ), di Mudhari’ terjadi dua langkah beruntun: Naql harakat fathah Wawu ke Kha’ (يَخْوَفُ -> يَخَوْفُ), lalu Qalb mengganti Wawu menjadi Alif karena ia berharakat menurut asalnya dan sekarang setelah fathah -> يَخَافُ!',
        applicationConditions: 'Aturan ini hanya berlaku bila tidak ada huruf penghalang (seperti huruf Alif atau dua huruf mati). Pada عَوِرَ (buta sebelah) dan اِسْتَوْحَشَ tidak di-i’lal agar makna tidak rancu.',
        exceptions: 'Pada Mitsal Ya’i seperti يَسَرَ يَيْسِرُ, Ya’ tidak dibuang di Mudhari’ (tetap يَيْسِرُ), melainkan hanya diubah menjadi Ya’ mad bila didahului kasrah pada Amr (اِيْسِرْ).',
        relationToOtherTopics: 'Seluruh contoh ini berasal langsung dari kata-kata mauzun halaman 4–29 (صَانَ، مَدَّ، وَعَدَ، يَسَرَ، خَافَ، غَزَا، لَا يَفْعَلَلْ).',
        sourceType: 'penjelasan-pedagogis',
      },
      {
        id: 'ls-ilal-rule-2',
        title: 'Tiga Hukum Idgham pada Kata Kerja Mudha’af (مَدَّ)',
        statement: 'وَاجِبُ الْإِدْغَامِ (مَدَّ، يَمُدُّ) — مُمْتَنِعُ الْإِدْغَامِ (مَدَدْتُ، يَمْدُدْنَ، اُمْدُدْنَ) — جَائِزُ الْإِدْغَامِ (لَمْ يَمُدَّ / لَمْ يَمْدُدْ، مُدَّ / اُمْدُدْ).',
        simpleExplanation: 'Tiga keadaan hukum peleburan dua huruf sejenis: (1) Wajib Idgham bila huruf pertama sukun atau dua-duanya hidup (مَدَدَ -> مَدَّ); (2) Wajib Terurai (Mumtani’) bila huruf kedua wajib bersukun karena bersambung dhamir mutaharrik (مَدَدْتَ) atau Nun Niswah (يَمْدُدْنَ، اُمْدُدْنَ); (3) Boleh keduanya (Jaiz) ketika huruf kedua sukun karena Jazm atau Amr (sebagaimana terlihat pada لَا يَفْعَلَلْ di halaman 26 dan مُدَّ di halaman 24).',
        formingElements: ['Wajib: Madhi 1–5 (مَدَّ..مَدَّتَا) & Mudhari’ tanpa Nun Niswah', 'Wajib Terurai: Madhi 6–14 (مَدَدْنَ..مَدَدْنَا) & Mudhari’/Amr posisi 6 & 12 (يَمْدُدْنَ / اُمْدُدْنَ)', 'Jaiz: Fi’il Mudhari’ Majzum mufrad (لَمْ يَمُدَّ / لَمْ يَمْدُدْ) & Amr mufrad (مُدَّ / اُمْدُدْ)'],
        processOrReason: 'Jika huruf kedua disukunkan secara tetap oleh dhamir subjek, syarat idgham (huruf kedua berharakat) hilang permanen; sedangkan saat jazm/amr sukunnya bersifat ‘aridhi (sementara), sehingga boleh memilih antara menguraikannya atau memberi harakat ringan agar tetap teridgham.',
        applicationConditions: 'Catatan sumber: ringkasan tiga hukum Idgham ini adalah sintesis pedagogis dari data nyata halaman 20–26 kitab Amtsilah.',
        exceptions: 'Pada bab Ilhaq seperti اِقْعَنْسَسَ (hal. 19), idgham DILARANG (mumtani’) walau dua Sin berharakat agar timbangan bunyi menyamai اِحْرَنْجَمَ.',
        relationToOtherTopics: 'Memperjelas langsung perubahan di halaman 20 (مَدَّ -> مَدَدْتَ), halaman 22 (يَمُدُّ -> يَمْدُدْنَ), halaman 24 (مُدَّ -> اُمْدُدْنَ), dan halaman 26 (لَا يَفْعَلَلْ).',
        sourceType: 'penjelasan-pedagogis',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'صَوَنَ -> صَانَ (قَلْبٌ) | يَصْوُنُ -> يَصُونُ (نَقْلٌ) | اُصْوُنْ -> صُنْ (حَذْفٌ)',
        translation: 'Tiga tahapan perubahan Ajwaf Wawi dalam satu kata kerja.',
        focusPart: 'Qalb -> Naql -> Hadzf',
        analysis: 'Satu kata kerja صَانَ memperlihatkan tiga mekanisme I’lal sekaligus sepanjang tasrif Istilahinya.',
      },
      {
        arabic: 'مَدَّ (وَاجِبٌ) — مَدَدْتُ (مُمْتَنِعٌ) — لَمْ يَمُدَّ / لَمْ يَمْدُدْ (جَائِزٌ)',
        translation: 'Ia memanjangkan – aku telah memanjangkan – dia tidak memanjangkan.',
        focusPart: 'Perbandingan tiga status Idgham',
        analysis: 'Perubahan status harakat Dal kedua menentukan apakah idgham wajib dipertahankan, wajib dipecah, atau bebas memilih.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menganalisis perubahan I’lal atau Idgham pada satu kata Arab:',
      steps: [
        'Bandingkan bentuk kata saat ini dengan timbangan aslinya (misal يَقُولُ dibandingkan dengan يَفْعُلُ = يَقْوُلُ).',
        'Kenali jenis perubahan yang terjadi: apakah huruf ‘illat berganti (Qalb), harakatnya pindah (Naql), atau hurufnya hilang (Hadzf).',
        'Untuk dua huruf kembar, cek posisi huruf kedua: apakah hidup (wajib idgham), sukun karena dhamir (wajib urai), atau sukun karena jazm/amr (jaiz).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks tiga jenis I’lal dan tiga hukum Idgham yang terjadi pada mauzun kitab Amtsilah:',
      tables: [
        {
          title: 'Ikhtisar Kaidah I’lal & Idgham (Materi Penunjang Hal. 4–29)',
          headers: ['Kaidah', 'Bentuk Asal', 'Hasil Akhir di Kitab', 'Alasan Perubahan'],
          rows: [
            ['I’lal Qalb', 'صَوَنَ / غَزَوَ / مِوْعَادٌ', 'صَانَ / غَزَا / مِيعَادٌ', 'Wawu/Ya’ berharakat pasca fathah -> Alif; Wawu sukun pasca kasrah -> Ya’'],
            ['I’lal Naql', 'يَصْوُنُ / يَبْيِعُ', 'يَصُونُ / يَبِيعُ', 'Harakat huruf illat berat sehingga dipindah ke huruf shahih sukun sebelumnya'],
            ['I’lal Hadzf', 'يَوْعِدُ / صُوْنْ / غَازِوٌ', 'يَعِدُ / صُنْ / غَازٍ', 'Menghindari pertemuan dua sukun atau beratnya posisi lemah'],
            ['Idgham Wajib / Mumtani’ / Jaiz', 'مَدَدَ / مَدَدْتُ / لَمْ يَمْدُدْ', 'مَدَّ / مَدَدْتُ / لَمْ يَمُدَّ', 'Ditentukan oleh harakat vs sukun huruf kedua & faktor jazm'],
          ],
          takeaway: 'Seluruh tabel Amtsilah tunduk secara konsisten pada empat pola dasar fonologi Arab ini.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira صَانَ tidak punya asal Wawu atau menafsirkan مَدَدْتُ sebagai dua huruf asal yang berbeda',
        whyItHappens: 'Hanya melihat bentuk permukaan tanpa merekonstruksi wazan dasarnya (فَعَلَ / فَعَلْتُ).',
        correctForm: 'صَانَ asalnya صَوَنَ (Qalb) dan مَدَدْتُ adalah Fakkul Idgham wajib dari مَدَّ',
        howToAvoid: 'Kembalikan setiap kata ke wazan فَعَلَ / يَفْعُلُ untuk melihat huruf mana yang berubah atau luruh.',
      },
    ],
    ringkasan: {
      coreRule: 'Kaidah penunjang I’lal (Qalb, Naql, Hadzf) dan tiga hukum Idgham (Wajib, Mumtani’, Jaiz) menjelaskan secara logis perubahan kata yang terjadi sepanjang tabel halaman 4–29 Amtsilah.',
      keyTerms: ['Materi Penunjang', 'I’lal Qalb', 'I’lal Naql', 'I’lal Hadzf', 'Idgham Wajib/Mumtani’/Jaiz'],
      mustRemember: [
        'Kaidah di bab ini merupakan materi penunjang yang disarikan dari perubahan nyata tabel kitab Amtsilah.',
        'Setiap I’lal dan Idgham selalu tunduk pada tiga kondisi harakat dan dua sukun.',
      ],
      preQuizChecklist: ['Dapat mengidentifikasi Qalb, Naql, Hadzf, serta tiga status Idgham pada mauzun kitab.'],
    },
  },

  'amtsilah-tadzyil': {
    chapterId: 'amtsilah-tadzyil',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 31 (Tadzyil: Biografi Pengarang K.H. Ma’shum Ali & Daftar Karya)',
    subTopics: [
      { id: 'tadzyil-bio', title: 'Pengabdian K.H. Ma’shum Ali di Madrasah Salafiyah', sectionKey: 'A' },
      { id: 'tadzyil-karya', title: 'Daftar Karya Ilmiah & Wafat Pengarang (Ramadhan 1351 H)', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Bagian Tadzyil (penutup biografis) pada halaman PDF 31 mengabadikan riwayat singkat pengarang kitab, Al-‘Allamah K.H. Muhammad Ma’shum bin Ali (wafat Ramadhan 1351 H / 1933 M), beserta kontribusinya sebagai pengawas (mufattisy) Madrasah Salafiyah dan penulis kitab-kitab falak serta sharaf.',
      importance:
        'Bagian ini berstatus non-kaidah (biografi dan catatan sejarah naskah), sehingga disajikan untuk menambah wawasan sanad keilmuan pelajar tanpa dibebani soal kuis evaluasi.',
      disciplineRelation:
        'Menghubungkan kitab Al-Amtsilah at-Tashrifiyyah dengan tradisi keilmuan Pesantren Tebuireng/Seblak Jombang.',
      prerequisites: ['Membaca naskah halaman 31 pada penampil PDF dan terjemahan matan Tadzyil.'],
    },
    konsepDasar: {
      summary: 'K.H. Ma’shum Ali tidak hanya menyusun Al-Amtsilah at-Tashrifiyyah, tetapi juga karya klasik ilmu falak dan hisab yang tetap dipelajari hingga kini.',
      terms: [
        {
          termArabic: 'بَدِيعَةُ الْمِثَالِ وَفَتْحُ الْقَدِيرِ',
          termIndo: 'Karya Lain Pengarang',
          definition: 'Kitab ilmu hisab penanggalan/hilal (Badi’atul Mitsal), ilmu ukuran/timbangan fikih (Fathul Qadir fi ‘Aja’ibil Maqadir), dan tiga kitab Ad-Durus al-Falakiyyah.',
        },
        {
          termArabic: 'رَمَضَانُ ١٣٥١ هـ',
          termIndo: 'Tahun Wafat Pengarang',
          definition: 'Bulan Ramadhan tahun 1351 Hijriah (Januari 1933 M), masa wafatnya Syaikh Ma’shum bin Ali di Jombang.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'وَبَقِيَ الْمُؤَلِّفُ كَذَلِكَ حَتَّى تُوُفِّيَ فِي رَمَضَانَ لِسَنَةِ ١٣٥١ هـ',
        translation: 'Dan pengarang terus berkhidmah demikian hingga wafat pada bulan Ramadhan tahun 1351 H.',
        focusPart: 'Penutup biografis Tadzyil',
        analysis: 'Menegaskan ketekunan pengarang dalam memajukan kurikulum Madrasah Salafiyah hingga akhir hayatnya.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara membaca bagian Tadzyil ini secara bermakna:',
      steps: [
        'Cermati daftar empat karya K.H. Ma’shum Ali yang disebutkan dalam naskah asli halaman 31.',
        'Jadikan ketekunan pengarang sebagai teladan adab menuntut ilmu sharaf.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian biografi penutup kitab (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Tadzyil (Hal. 31) memuat biografi singkat K.H. Muhammad Ma’shum bin Ali, daftar karyanya di bidang sharaf dan falak, serta catatan wafatnya pada Ramadhan 1351 H (non-kaidah; tanpa kuis).',
      keyTerms: ['K.H. Ma’shum Ali', 'Badi’atul Mitsal', 'Fathul Qadir', 'Ad-Durus al-Falakiyyah', '1351 H'],
      mustRemember: ['Bab ini berstatus non-kaidah sehingga tidak memiliki kuis evaluasi di Latihan & Kuis.'],
      preQuizChecklist: ['Bab biografi penutup (non-kaidah).'],
    },
  },

  'amtsilah-fihris': {
    chapterId: 'amtsilah-fihris',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 32–33 (Fihris Asli Kitab & Sampul Belakang)',
    subTopics: [
      { id: 'fihris-struktur', title: 'Peta Daftar Isi Asli (Istilahi, Lughawi, Muhimmah, Tadzyil)', sectionKey: 'A' },
      { id: 'fihris-catatan', title: 'Catatan Verifikasi Nomor Halaman Cetakan Asli vs PDF', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Halaman terakhir isi kitab (PDF halaman 32, diikuti sampul belakang di halaman 33) memuat Fihris atau Daftar Isi cetakan asli Maktabah Salim Nabhan Surabaya yang merangkum peta seluruh bagian Tashrif Istilahi, Tashrif Lughawi, Muhimmah, dan Tadzyil.',
      importance:
        'Berfungsi sebagai indeks verifikasi naskah (non-kaidah) agar pelajar mengetahui keterkaitan penomoran halaman cetak Arab klasik dengan nomor halaman dokumen PDF digital di SmartKib.',
      disciplineRelation:
        'Menjadi penutup keseluruhan 56 bab Al-Amtsilah at-Tashrifiyyah dalam Pustaka Kitab SmartKib.',
      prerequisites: ['Tidak ada prasyarat kaidah; dapat dibuka kapan saja sebagai daftar indeks cepat.'],
    },
    konsepDasar: {
      summary: 'Daftar Isi asli memetakan pembagian besar kitab: Tashrif Istilahi (halaman cetak Arab awal) hingga Tashrif Lughawi, Muhimmah, dan Tadzyil (halaman cetak Arab 36–59).',
      terms: [
        {
          termArabic: 'الْفِهْرِسُ الْأَصْلِيُّ',
          termIndo: 'Al-Fihris (Daftar Isi)',
          definition: 'Halaman penutup kitab klasik yang mencatat judul pokok bab beserta nomor halaman cetak aslinya.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'التَّصْرِيفُ الِاصْطِلَاحِيُّ (ص. ٢–٣) ... التَّصْرِيفُ اللُّغَوِيُّ (ص. ٣٦–٥٩) ... تَذْيِيلٌ. تَمَّتْ.',
        translation: 'Tashrif Istilahi (hal. 2–3 dst.) ... Tashrif Lughawi (hal. 36–59) ... Tadzyil. Tamat.',
        focusPart: 'Susunan Fihris asli',
        analysis: 'Menunjukkan keteraturan penyusunan kitab dari pengenalan pola wazan ke perubahan dhamir lalu sifat dan penutup.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara menggunakan Fihris:',
      steps: [
        'Bandingkan entri pada halaman 32 PDF dengan 56 daftar bab di sidebar SmartKib.',
        'Perhatikan bahwa pada cetakan fisik Fihris terdapat lompatan daftar halaman 13 ke 36, namun di isi kitab PDF halaman 8–19 seluruh bab Mazid tetap hadir utuh.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian indeks penutup kitab (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Fihris Asli (Hal. 32–33) merupakan indeks daftar isi cetakan fisik kitab (non-kaidah; tanpa kuis) sekaligus penutup ke-56 bab Pustaka Sharaf.',
      keyTerms: ['Fihris Asli', 'Salim Nabhan', 'Hal. 32–33 PDF'],
      mustRemember: ['Bab ini berstatus non-kaidah (indeks kitab) sehingga tidak diujikan dalam Latihan & Kuis.'],
      preQuizChecklist: ['Bab indeks penutup (non-kaidah).'],
    },
  },
};

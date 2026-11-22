import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_1B: Record<string, ChapterLearningModule> = {
  'mutammimah-alamat-jazm': {
    chapterId: 'mutammimah-alamat-jazm',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 11–12 (Alamat al-Jazm: Dua Tanda Jazm)',
    subTopics: [
      { id: 'n6-jazm-sukun', title: 'Sukun sebagai Tanda Pokok pada Fi’il Mudhari’ Shahih Akhir', sectionKey: 'B' },
      { id: 'n6-jazm-hadzf', title: 'Hadzf (Membuang Huruf ‘Illat & Membuang Nun Af’alul Khamsah)', sectionKey: 'C' },
      { id: 'n6-jazm-analisis', title: 'Analisis Pengaruh Jazm pada Al-Kafirun, Al-Ikhlas, & Ayat Al-Qur’an', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 11–12 menguraikan dua tanda I’rab Jazm (i’rab khusus bagi Fi’il Mudhari’ yang tidak menerima huruf jar): Sukun sebagai tanda pokok dan Hadzf (pembuangan huruf) sebagai tanda cabang.',
      importance:
        'Kesalahan membiarkan huruf ‘illat tetap tertulis pada fi’il mudhari’ majzum (seperti menulis لَمْ يَرْمِي atau لَمْ يَدْعُو) adalah kekeliruan paling sering dijumpai saat menulis Arab dan membaca ayat Al-Qur’an seperti لَمْ يَلِدْ وَلَمْ يُولَدْ maupun وَلَمْ يَخْشَ إِلَّا اللَّهَ.',
      disciplineRelation:
        'Menjadi fondasi mutlak untuk memahami Bab Jawazim (18 perangkat penjazm di Hal. 77–79) serta pembentukan Fi’il Amr yang mabni atas tanda jazm mudhari’-nya (Hal. 73–74).',
      prerequisites: ['Menguasai tiga bentuk akhir Fi’il Mudhari’: Shahih Akhir, Mu’tal Akhir, dan Af’alul Khamsah.'],
    },
    konsepDasar: {
      summary: 'I’rab Jazm hanya masuk pada Fi’il Mudhari’ dan memiliki dua tanda: Sukun (pada kata kerja berakhiran huruf shahih) dan Hadzf (membuang huruf ‘illat atau membuang Nun pada Af’alul Khamsah).',
      terms: [
        {
          termArabic: 'الْجَزْمُ بِالسُّكُونِ',
          termIndo: 'Jazm dengan Sukun',
          definition: 'Tanda pokok jazm yang berlaku pada Fi’il Mudhari’ Shahih Akhir (huruf terakhirnya bukan ا / و / ي dan tidak bersambung Alif Tatsniyah, Wawu Jamak, atau Ya’ Mukhathabah), seperti لَمْ يَضْرِبْ.',
        },
        {
          termArabic: 'الْحَذْفُ (حَذْفُ حَرْفِ الْعِلَّةِ / حَذْفُ النُّونِ)',
          termIndo: 'Jazm dengan Hadzf (Pembuangan Huruf)',
          definition: 'Tanda cabang jazm berupa pembuangan huruf ‘illat di akhir Fi’il Mu’tal (يَخْشَى -> لَمْ يَخْشَ; يَغْزُو -> لَمْ يَغْزُ; يَرْمِي -> لَمْ يَرْمِ) atau pembuangan Nun alamat rafa’ pada Af’alul Khamsah (يَفْعَلُونَ -> لَمْ يَفْعَلُوا).',
          distinction: 'Harakat fathah/dhommah/kasrah yang tersisa setelah huruf ‘illat dibuang bukan tanda i’rab, melainkan penunjuk huruf ‘illat apa yang dibuang.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n6-rule-1',
        title: 'Pembagian Dua Tanda Jazm pada Tiga Kategori Fi’il Mudhari’',
        statement: 'لِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ وَيَكُونُ عَلَامَةً لِلْجَزْمِ فِي الْفِعْلِ الْمُضَارِعِ الصَّحِيحِ الْآخِرِ، وَالْحَذْفُ وَيَكُونُ عَلَامَةً لِلْجَزْمِ فِي الْفِعْلِ الْمُضَارِعِ الْمُعْتَلِّ الْآخِرِ وَفِي الْأَفْعَالِ الَّتِي رَفْعُهَا بِثَبَاتِ النُّونِ.',
        simpleExplanation: 'Bila Fi’il Mudhari’ kemasukan ‘amil jazm (seperti لَمْ), lihat bagian akhirnya: (1) Jika huruf akhirnya shahih tanpa akhiran dhamir dua/banyak/muannats -> sukun; (2) Jika berakhir Alif/Wawu/Ya’ ‘illat -> buang huruf ‘illatnya dan biarkan harakat sebelumnya; (3) Jika termasuk lima wazan Af’alul Khamsah -> buang Nun di ujungnya.',
        formingElements: [
          'Shahih Akhir: لَمْ يَضْرِبْ، لَمْ يَلِدْ، لَمْ يُولَدْ (tanda sukun)',
          'Mu’tal Akhir: لَمْ يَخْشَ (buang Alif), لَمْ يَغْزُ (buang Wawu), لَمْ يَرْمِ (buang Ya’)',
          'Af’alul Khamsah: لَمْ يَفْعَلَا، لَمْ تَفْعَلَا، لَمْ يَفْعَلُوا، لَمْ تَفْعَلُوا، لَمْ تَفْعَلِي (buang Nun)',
        ],
        processOrReason: 'Karena Jazm bermakna pemotongan (الْقَطْعُ), maka jika kata berakhir dengan harakat maka harakatnya dipotong menjadi sukun; sedangkan bila berakhir dengan huruf lemah (‘illat) atau Nun lemah sebagai tanda rafa’, huruf itu sendirilah yang dipotong.',
        applicationConditions: 'Pada Af’alul Khamsah jamak mudzakkar (لَمْ يَفْعَلُوا), setelah membuang Nun wajib ditambahkan Alif Fariqah (pembeda) dalam penulisan baku setelah Wawu Jamak.',
        exceptions: 'Pada Mu’tal Ajwaf (huruf ‘illat di tengah, seperti يَقُولُ / يَبِيعُ / يَخَافُ) ketika dijazmkan dengan sukun (لَمْ يَقُلْ / لَمْ يَبِعْ / لَمْ يَخَفْ), tanda jazmnya tetap SUKUN atas huruf terakhirnya; huruf tengah dibuang bukan karena tanda jazm, melainkan karena pertemuan dua sukun (Iltiqa’us Sakinain).',
        relationToOtherTopics: 'Kaidah membuang huruf ‘illat atau Nun ini identik dengan kaidah pembentukan Fi’il Amr (الأَمْرُ مَبْنِيٌّ عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
        translation: 'Dia tiada beranak dan tidak pula diperanakkan, dan tidak ada seorang pun yang setara dengan Dia.',
        focusPart: 'يَلِدْ، يُولَدْ، يَكُنْ',
        analysis: 'Ketiganya Fi’il Mudhari’ Shahih Akhir majzum oleh لَمْ dengan tanda Sukun.',
      },
      {
        arabic: 'وَلَمْ يَخْشَ إِلَّا اللَّهَ / لَا تَنْسَ نَصِيبَكَ / لَمْ تَصْنَعُوا',
        translation: 'Dan dia tidak takut selain Allah / janganlah engkau lupakan bagianmu / kalian tidak membuat.',
        focusPart: 'يَخْشَ، تَنْسَ (buang Alif) dan تَصْنَعُوا (buang Nun)',
        analysis: 'Fathah di akhir يَخْشَ dan تَنْسَ hanya petunjuk adanya Alif yang dibuang sebagai tanda jazm, bukan fathah i’rab nashab.',
      },
    ],
    langkahPenerapan: {
      intro: 'Urutan mengecek tanda Jazm pada Fi’il Mudhari’ majzum:',
      steps: [
        'Pastikan kata kerja berada dalam posisi Majzum (didahului لَمْ، لَمَّا، لَامُ الْأَمْرِ، لَا النَّهْيِ, atau huruf syarat).',
        'Periksa apakah termasuk Af’alul Khamsah (تَفْعَلَانِ/يَفْعَلَانِ/تَفْعَلُونَ/يَفْعَلُونَ/تَفْعَلِينَ) -> jika ya, tanda jazmnya Hadzf Nun.',
        'Jika bukan, periksa apakah huruf terakhirnya huruf ‘illat asli (يَخْشَى، يَدْعُو، يَرْمِي) -> jika ya, tanda jazmnya Hadzf Harfil ‘Illat.',
        'Jika huruf terakhir huruf shahih -> tanda jazmnya Sukun (dan jika bertemu huruf hidup bertasyid atau sukun sesudahnya seperti لَمْ يَكُنِ الَّذِينَ, sukun digerakkan secara sementara untuk bacaan sambung).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan dua tanda Jazm beserta contoh kitab:',
      tables: [
        {
          title: 'Dua Tanda Jazm Resmi Kitab (Hal. 11–12)',
          headers: ['Tanda Jazm', 'Jenis Fi’il Mudhari’', 'Bentuk Rafa’', 'Bentuk Majzum'],
          rows: [
            ['Sukun (ـْ)', 'Shahih Akhir', 'يَضْرِبُ / يَكُونُ', 'لَمْ يَضْرِبْ / لَمْ يَكُنْ'],
            ['Hadzf Harf ‘Illat', 'Mu’tal Akhir (Alif/Wawu/Ya’)', 'يَخْشَى / يَغْزُو / يَرْمِي', 'لَمْ يَخْشَ / لَمْ يَغْزُ / لَمْ يَرْمِ'],
            ['Hadzf Nun', 'Af’alul Khamsah (5 Wazan)', 'يَفْعَلَانِ / يَفْعَلُونَ / تَفْعَلِينَ', 'لَمْ يَفْعَلَا / لَمْ يَفْعَلُوا / لَمْ تَفْعَلِي'],
          ],
          takeaway: 'Isim tidak pernah ber-I’rab Jazm sebagaimana Fi’il tidak pernah ber-I’rab Khafadh.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'لَمْ يَدْعُوْ / لَمْ يَرْمِيْ / لَمْ يَقْلْ (atau mengira tanda jazm لَمْ يَقُلْ adalah membuang huruf)',
        whyItHappens: 'Membiarkan huruf ‘illat akhir tertulis saat majzum atau keliru mengira pembuangan Wawu tengah pada يَقُلْ sebagai tanda jazm.',
        correctForm: 'لَمْ يَدْعُ / لَمْ يَرْمِ / لَمْ يَقُلْ (tanda jazmnya sukun atas Lam)',
        howToAvoid: 'Bedakan huruf ‘illat di AKHIR kata (dibuang sebagai tanda jazm) dengan huruf ‘illat di TENGAH kata (dibuang karena Iltiqa’us Sakinain sementara tanda jazmnya sukun).',
      },
    ],
    ringkasan: {
      coreRule: 'Jazm (khusus Fi’il Mudhari’) memiliki 2 tanda: Sukun untuk Shahih Akhir, dan Hadzf (membuang huruf ‘illat untuk Mu’tal Akhir serta membuang Nun untuk Af’alul Khamsah).',
      keyTerms: ['Sukun', 'Hadzf Harfil ‘Illat', 'Hadzf Nun', 'Shahih Akhir', 'Mu’tal Akhir', 'Af’alul Khamsah'],
      mustRemember: [
        'Tanda jazm لَمْ يَخْشَ adalah membuang Alif; fathah pada Syin hanya bukti Alif yang dibuang.',
        'Tanda jazm لَمْ يَقُلْ dan لَمْ يَبِعْ tetap Sukun di huruf terakhir.',
      ],
      preQuizChecklist: ['Siap membedakan tanda jazm ketiga jenis Fi’il Mudhari’ dan mengidentifikasi huruf yang dibuang.'],
    },
  },

  'mutammimah-fashl-murabat': {
    chapterId: 'mutammimah-fashl-murabat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 12–15 (Fashl: Kata-Kata Mu’rab dengan Harakat & Mu’rab dengan Huruf)',
    subTopics: [
      { id: 'n7-murabat-harakat', title: 'Empat Golongan Mu’rab dengan Harakat & 3 Pengecualiannya', sectionKey: 'B' },
      { id: 'n7-murabat-huruf', title: 'Empat Golongan Mu’rab dengan Huruf & Mulhaq-mulhaqnya', sectionKey: 'C' },
      { id: 'n7-asma-sittah-syarat', title: 'Syarat Khusus Asma’us Sittah & Hukum Lafaz هَنُكَ', sectionKey: 'C' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 12–15 merangkum seluruh pembagian kata-kata yang Mu’rab ke dalam dua kelompok besar—yang berubah memakai HARAKAT (4 jenis) dan yang berubah memakai HURUF (4 jenis)—lengkap dengan rincian mulhaq (kata yang diikutkan hukumnya) serta syarat Asma’us Sittah.',
      importance:
        'Fashl ini merupakan peta induk i’rab sebelum Anda masuk ke pembahasan kalimat lengkap. Di sini pula Mutammimah menambahkan rincian penting yang belum ada di matan Al-Ajurumiyyah, seperti mulhaq Jamak Muannats (أُولَاتُ), mulhaq Tatsniyah (اِثْنَانِ، كِلَا/كِلْتَا), mulhaq Jamak Mudzakkar (أُولُو، عِشْرُونَ، أَرَضُونَ، سِنُونَ), hingga perbandingan tiga dialek Asma’us Sittah.',
      disciplineRelation:
        'Merangkum seluruh bab tanda Rafa’, Nashab, Khafadh, dan Jazm (Hal. 7–12) menjadi satu sistem klasifikasi 4×2 yang akan diulas ulang di Tanbih Niyabah (Hal. 15–16).',
      prerequisites: ['Menguasai tanda Rafa’, Nashab, Khafadh, dan Jazm pada bab 6–9.'],
    },
    konsepDasar: {
      summary: 'Delapan kategori kata Mu’rab terbagi tepat dua kubu: empat jenis di-i’rab dengan harakat (Dhommah/Fathah/Kasrah/Sukun) beserta 3 pengecualiannya, dan empat jenis di-i’rab dengan huruf (Wawu/Alif/Ya’/Nun).',
      terms: [
        {
          termArabic: 'الْمُعْرَبُ بِالْحَرَكَاتِ',
          termIndo: 'Mu’rab dengan Harakat (4 Golongan)',
          definition: 'Isim Mufrad, Jamak Taksir, Jamak Muannats Salim, dan Fi’il Mudhari’ yang tidak bersambung akhirannya dengan sesuatu; pada dasarnya rafa’ dhommah, nashab fathah, jar kasrah, jazm sukun kecuali 3 cabang.',
        },
        {
          termArabic: 'الْمُلْحَقُ بِالتَّثْنِيَةِ وَالْجَمْعِ',
          termIndo: 'Mulhaq Tatsniyah, Jamak Mudzakkar, & Jamak Muannats',
          definition: 'Kata yang tidak memenuhi definisi tunggal+tambahan seperti bentuk aslinya namun diikutkan hukum i’rabnya: أُولَاتُ (mulhaq Jamak Muannats), اِثْنَانِ/اثْنَتَانِ & كِلَا/كِلْتَا+dhamir (mulhaq Tatsniyah), dan أُولُو/عِشْرُونَ–تِسْعُونَ/أَرَضُونَ/سِنُونَ/أَهْلُونَ/عَالَمُونَ/عِلِّيُّونَ (mulhaq Jamak Mudzakkar).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n7-rule-1',
        title: 'Empat Mu’rab bil-Harakat dan Tiga Pengecualian Cabang Kitab',
        statement: 'الْمُعْرَبَاتُ قِسْمَانِ: قِسْمٌ يُعْرَبُ بِالْحَرَكَاتِ وَهُوَ أَرْبَعَةُ أَنْوَاعٍ... وَكُلُّهَا تُرْفَعُ بِالضَّمَّةِ وَتُنْصَبُ بِالْفَتْحَةِ وَتُخْفَضُ بِالْكَسْرَةِ وَتُجْزَمُ بِالسُّكُونِ وَخَرَجَ عَنْ ذَلِكَ ثَلَاثَةُ أَشْيَاءَ.',
        simpleExplanation: 'Keempat golongan bil-harakat mengikuti pola standar, kecuali tiga tempat: (1) Jamak Muannats Salim dan mulhaqnya (أُولَاتُ، أَذْرِعَاتُ) di-nashab dengan KASRAH; (2) Isim Ghair Munsharif di-jar dengan FATHAH selama tidak ber-Al & tidak Mudhaf; (3) Fi’il Mudhari’ Mu’tal Akhir di-jazm dengan MEMBUANG HURUF ‘ILLAT.',
        formingElements: ['1. Isim Mufrad', '2. Jamak Taksir', '3. Jamak Muannats Salim (+ أُولَاتُ)', '4. Fi’il Mudhari’ bebas akhiran dhamir'],
        processOrReason: 'Jika Jamak Muannats Salim bertemu bentuk aslinya (Alif-Ta’), ia disamakan dengan saudaranya Jamak Mudzakkar Salim dalam menyatukan tanda nashab dan jar (sama-sama kasrah).',
        applicationConditions: 'Untuk كِلَا dan كِلْتَا agar menjadi mulhaq Tatsniyah (Alif/Ya’), WAJIB disandarkan kepada DHAMIR (كِلَاهُمَا، كِلَيْهِمَا); bila disandarkan ke isim zhahir (كِلَا الرَّجُلَيْنِ), i’rabnya harakat muqaddarah atas Alif seperti Isim Maqshur.',
        relationToOtherTopics: 'Menghubungkan sistem harakat ke bab I’rab Taqdiri (Hal. 16) untuk kata bertipe Alif Maqshurah.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 'n7-rule-2',
        title: 'Empat Mu’rab bil-Huruf & Syarat Lengkap Asma’us Sittah',
        statement: 'وَقِسْمٌ يُعْرَبُ بِالْحُرُوفِ وَهُوَ أَرْبَعَةُ أَنْوَاعٍ: التَّثْنِيَةُ، وَجَمْعُ الْمُذَكَّرِ السَّالِمُ، وَالْأَسْمَاءُ السِّتَّةُ، وَالْأَفْعَالُ الْخَمْسَةُ.',
        simpleExplanation: 'Keempat golongan bil-huruf mengandalkan huruf panjang atau Nun sebagai tanda i’rab: Tatsniyah (Alif / Ya’), Jamak Mudzakkar Salim (Wawu / Ya’), Asma’us Sittah (Wawu rafa’, Alif nashab, Ya’ jar), dan Af’alul Khamsah (tetap Nun rafa’, buang Nun nashab/jazm).',
        formingElements: [
          '4 syarat umum Asma’us Sittah: Mufrad (tunggal), Mukabbar (bukan tashghir seperti أُبَيّ), Mudhaf (disandarkan), ke selain Ya’ Mutakallim (بِأَبِيْ pakai harakat muqaddarah)',
          'Syarat khusus ذُو: bermakna صَاحِبٌ & disandarkan kepada isim jenis zhahir',
          'Syarat khusus فُو (فَمٌ): huruf Mim harus dibuang (فُوكَ، فَاكَ، فِيكَ)',
          'Catatan kitab pada هَنُكَ: bahasa paling fasih adalah meng-i’rabkannya dengan harakat di atas Nun pendek (هَنُكَ/هَنَكَ/هَنِكَ), bukan huruf',
        ],
        processOrReason: 'Karena huruf mad (Wawu, Alif, Ya’) sepadan secara fonetis dengan harakat dhommah, fathah, kasrah, ia dapat mewakili i’rab ketika syarat struktur terpenuhi.',
        applicationConditions: 'Bila kata أَبٌ atau أَخٌ tidak mudhaf (جَاءَ أَبٌ) atau mudhaf ke Ya’ Mutakallim (هَذَا أَبِي), atau ditashghir (أُخَيُّكَ), atau dijamakkan (آبَاؤُكُمْ), maka otomatis keluar dari Asma’us Sittah dan di-i’rab dengan harakat.',
        relationToOtherTopics: 'Dilanjutkan oleh daftar 7 bab Niyabah pada Hal. 15–16.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'جَاءَنِي كِلَاهُمَا وَرَأَيْتُ كِلَيْهِمَا vs جَاءَنِي كِلَا الرَّجُلَيْنِ وَرَأَيْتُ كِلَا الرَّجُلَيْنِ',
        translation: 'Keduanya datang kepadaku dan aku melihat keduanya vs kedua lelaki itu datang dan aku melihat keduanya.',
        focusPart: 'كِلَا dengan dhamir vs كِلَا dengan isim zhahir',
        analysis: 'Dengan dhamir (هُمَا), كِلَا menjadi mulhaq Tatsniyah (rafa’ Alif, nashab/jar Ya’). Dengan isim zhahir (الرَّجُلَيْنِ), ia tetap memakai Alif di segala kondisi dengan harakat taqdiri.',
      },
      {
        arabic: 'وَإِنْ كُنَّ أُولَاتِ حَمْلٍ / عِشْرُونَ صَابِرُونَ / جَاءَ ذُو مَالٍ',
        translation: 'Dan jika mereka itu (perempuan-perempuan yang) sedang hamil / dua puluh orang yang sabar / datanglah pemilik harta.',
        focusPart: 'أُولَاتِ، عِشْرُونَ، ذُو',
        analysis: 'أُولَاتِ mulhaq Jamak Muannats (nashab kasrah sebagai khabar كُنَّ); عِشْرُونَ mulhaq Jamak Mudzakkar (rafa’ Wawu); ذُو salah satu Asma’us Sittah bermakna صَاحِبُ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Cara mengklasifikasi kata Mu’rab menurut Fashl Hal. 12–15:',
      steps: [
        'Identifikasi apakah kata termasuk kelompok bil-harakat (Mufrad, Jamak Taksir, Jamak Muannats, Mudhari’ tunggal) atau bil-huruf (Tatsniyah, Jamak Mudzakkar, Asma’us Sittah, Af’alul Khamsah).',
        'Jika termasuk mulhaq (اِثْنَانِ، كِلَاهُمَا، عِشْرُونَ، أُولُو، أُولَاتُ), terapkan hukum kelompok induknya.',
        'Jika menjumpai أَبٌ/أَخٌ/حَمٌ/فُو/ذُو/هَنٌ, periksa terlebih dahulu 4 syarat umum + syarat khusus sebelum menerapkan Wawu/Alif/Ya’.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan komparatif 8 kategori Mu’rab pada Fashl Hal. 12–15:',
      tables: [
        {
          title: 'Dua Kubu Mu’rab: Harakat vs Huruf',
          headers: ['Kubu', '4 Jenis Kata', 'Mulhaq / Pengecualian Utama Kitab'],
          rows: [
            ['Mu’rab bil-Harakat', 'Mufrad, Jamak Taksir, Jamak Muannats, Mudhari’', '3 cabang: Jamak Muannats nashab kasrah (+ أُولَاتُ); Ghair Munsharif jar fathah; Mudhari’ Mu’tal jazm hadzf'],
            ['Mu’rab bil-Huruf', 'Tatsniyah, Jamak Mudzakkar, Asma’us Sittah, Af’alul Khamsah', 'Mulhaq Tatsniyah (اِثْنَانِ، كِلَا+dhamir); Mulhaq Jamak (أُولُو، عِشْرُونَ..، سِنُونَ، عَالَمُونَ، أَرَضُونَ); syarat Asma’us Sittah & هَنُكَ'],
          ],
          takeaway: 'Menguasai pembagian 4+4 dan mulhaq-nya mencegah kerancuan saat menganalisis angka, istilah jamak tidak beraturan, maupun kata ganti berpasangan.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'رَأَيْتُ كِلَايَ / مَرَرْتُ بِكِلَا الرَّجُلَيْنِ بِالْيَاءِ (كِلَيْ الرَّجُلَيْنِ)',
        whyItHappens: 'Menganggap كِلَا selalu memakai Ya’ saat nashab/jar meski disandarkan pada isim zhahir.',
        correctForm: 'مَرَرْتُ بِكِلَا الرَّجُلَيْنِ (tetap Alif dengan kasrah muqaddarah)',
        howToAvoid: 'Hafalkan patokan kitab: كِلَا/كِلْتَا memakai Alif/Ya’ HANYA bila mudhaf ke dhamir; bila mudhaf ke isim zhahir hukumnya seperti الْفَتَى (tetap Alif).',
      },
    ],
    ringkasan: {
      coreRule: 'Delapan golongan Mu’rab terbagi 4 bil-Harakat (3 pengecualian) dan 4 bil-Huruf beserta mulhaq Tatsniyah, Jamak Mudzakkar, Jamak Muannats, serta syarat Asma’us Sittah.',
      keyTerms: ['Mu’rab bil-Harakat', 'Mu’rab bil-Huruf', 'Mulhaq Tatsniyah', 'Mulhaq Jamak Mudzakkar', 'Syarat Asma’us Sittah'],
      mustRemember: [
        'Tiga pengecualian bil-harakat: Jamak Muannats (nashab kasrah), Ghair Munsharif (jar fathah), Mudhari’ Mu’tal (jazm hadzf).',
        'كِلَا dan كِلْتَا hanya di-i’rab seperti Tatsniyah apabila bersambung dengan dhamir.',
      ],
      preQuizChecklist: ['Mampu membedakan kapan كِلَا/أَبٌ/ذُو menggunakan tanda huruf dan kapan kembali memakai harakat.'],
    },
  },

  'mutammimah-tanbih-niyabah': {
    chapterId: 'mutammimah-tanbih-niyabah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 15–16 (Tanbih: Pembagian Alamat Pokok & Pengganti / Niyabah)',
    subTopics: [
      { id: 'n8-niyabah-14', title: 'Inventarisasi 14 Alamat I’rab: 4 Pokok + 10 Cabang (Niyabah)', sectionKey: 'B' },
      { id: 'n8-niyabah-7bab', title: 'Pemetaan Tepat 7 Bab Tempat Terjadinya Niyabah', sectionKey: 'C' },
      { id: 'n8-niyabah-audit', title: 'Audit I’rab: Memastikan Tanda Pokok vs Cabang pada Kalimat', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 15–16 menyajikan catatan evaluasi penting (Tanbih) dari Syaikh Al-Haththab: merangkum total 14 alamat i’rab menjadi 4 tanda pokok dan 10 tanda pengganti (Niyabah), serta menegaskan bahwa seluruh tanda pengganti itu hanya berkumpul dalam 7 bab saja.',
      importance:
        'Menghafal daftar 7 bab Niyabah adalah "kunci darurat" saat menganalisis kalimat (i’rab): apabila kata yang Anda hadapi TIDAK termasuk salah satu dari 7 bab ini, maka 100% tanda i’rabnya adalah tanda pokok (Dhommah/Fathah/Kasrah/Sukun)!',
      disciplineRelation:
        'Berfungsi sebagai rangkuman cek cepat (sanity check) seluruh sistem i’rab dari Hal. 7 hingga Hal. 15 sebelum memasuki pengecualian tak tampak (I’rab Taqdiri) di Hal. 16.',
      prerequisites: ['Menguasai 4 tanda Rafa’, 5 Nashab, 3 Khafadh, 2 Jazm beserta 8 jenis Mu’rab.'],
    },
    konsepDasar: {
      summary: 'Total seluruh tanda I’rab ada 14 (4 tanda pokok + 10 tanda pengganti): 3 pengganti Dhommah (Wawu, Alif, Nun), 4 pengganti Fathah (Alif, Kasrah, Ya’, Hadzf Nun), 2 pengganti Kasrah (Ya’, Fathah), dan 1 pengganti Sukun (Hadzf).',
      terms: [
        {
          termArabic: 'النِّيَابَةُ فِي الْإِعْرَابِ',
          termIndo: 'Niyabah (Tanda Pengganti)',
          definition: 'Penggunaan tanda selain tanda pokok untuk menandai I’rab Rafa’, Nashab, Khafadh, atau Jazm. Jumlah seluruhnya 10 tanda yang tersebar eksklusif pada 7 bab.',
        },
        {
          termArabic: 'الْأَبْوَابُ السَّبْعَةُ لِلنِّيَابَةِ',
          termIndo: 'Tujuh Bab Tempat Niyabah',
          definition: 'Ghair Munsharif, Jamak Muannats Salim, Fi’il Mudhari’ Mu’tal Akhir, Tatsniyah, Jamak Mudzakkar Salim, Asma’us Sittah, dan Af’alul Khamsah (3 dari kelompok harakat + 4 dari kelompok huruf).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n8-rule-1',
        title: 'Struktur 4 Pokok + 10 Cabang pada Tepat Tujuh Bab',
        statement: 'الْعَلَامَاتُ الْأَرْبَعُ عَشْرَةَ: أَرْبَعٌ أُصُولٌ وَعَشْرٌ فُرُوعٌ نَائِبَةٌ عَنْهَا... وَالنِّيَابَةُ وَاقِعَةٌ فِي سَبْعَةِ أَبْوَابٍ لَا غَيْرُ.',
        simpleExplanation: 'Dari 14 tanda i’rab (4 rafa’ + 5 nashab + 3 khafadh + 2 jazm), 4 di antaranya pokok (Dhommah, Fathah, Kasrah, Sukun) dan 10 sisanya pengganti (3 di rafa’, 4 di nashab, 2 di khafadh, 1 di jazm). Ketiganya di harakat (Ghair Munsharif, Jamak Muannats, Mudhari’ Mu’tal) hanya mengalami Niyabah pada SATU keadaan masing-masing; sedangkan keempatnya di huruf mengalami Niyabah pada semua atau sebagian besar keadaannya.',
        formingElements: [
          '3 Pengganti Dhommah (Rafa’): Wawu, Alif, Tsubutun Nun',
          '4 Pengganti Fathah (Nashab): Alif, Kasrah, Ya’, Hadzfun Nun',
          '2 Pengganti Kasrah (Khafadh): Ya’, Fathah',
          '1 Pengganti Sukun (Jazm): Hadzf (Huruf ‘Illat & Nun)',
        ],
        processOrReason: 'Mengelompokkan seluruh niyabah ke dalam 7 bab membuat pelajar langsung tahu di mana letak penyimpangan dari tanda standar tanpa harus menebak-nebak pada ribuan kosakata lain.',
        applicationConditions: 'Ingat bahwa sebagian dari 7 bab itu hanya memakai niyabah di satu keadaan saja: Jamak Muannats hanya di Nashab (Kasrah), Ghair Munsharif hanya di Jar (Fathah), dan Mudhari’ Mu’tal hanya di Jazm (Hadzf)—keadaan lainnya kembali memakai tanda pokok!',
        relationToOtherTopics: 'Jika di luar 7 bab tersebut harakat tidak tampak di akhir kata, penyebabnya bukan Niyabah melainkan I’rab Taqdiri (Hal. 16).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'رَأَيْتُ الْمُسْلِمَاتِ وَالْمُسْلِمِينَ وَأَخَاكَ فِي مَسَاجِدَ',
        translation: 'Aku melihat kaum muslimat, kaum muslimin, dan saudaramu di beberapa masjid.',
        focusPart: 'Empat wakil Niyabah dalam satu kalimat',
        analysis: 'الْمُسْلِمَاتِ (Bab 2: Kasrah ganti Fathah), الْمُسْلِمِينَ (Bab 5: Ya’ ganti Fathah), أَخَاكَ (Bab 6: Alif ganti Fathah), مَسَاجِدَ (Bab 1: Fathah ganti Kasrah).',
      },
    ],
    langkahPenerapan: {
      intro: 'Audit cepat untuk menentukan apakah sebuah kata memakai tanda pokok atau tanda Niyabah:',
      steps: [
        'Tentukan kedudukan I’rab kata (Rafa’, Nashab, Khafadh, atau Jazm).',
        'Cocokkan kata ke dalam daftar 7 Bab Niyabah.',
        'Jika TIDAK cocok satu pun (misal Isim Mufrad Munsharif, Jamak Taksir Munsharif, Mudhari’ Shahih tunggal) -> pasti memakai tanda pokok (Dhommah/Fathah/Kasrah/Sukun).',
        'Jika cocok salah satu dari 7 Bab -> cek apakah i’rab kata saat ini berada pada posisi Niyabah bab tersebut atau kembali ke tanda pokok.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta lengkap 7 Bab Niyabah di halaman 15–16 Mutammimah:',
      tables: [
        {
          title: 'Matriks Peta 7 Bab Niyabah (Hal. 15–16)',
          headers: ['No', 'Nama Bab', 'Posisi Memakai Niyabah', 'Posisi Memakai Tanda Pokok'],
          rows: [
            ['1', 'Isim Ghair Munsharif', 'Khafadh/Jar (Fathah)', 'Rafa’ (Dhommah), Nashab (Fathah)'],
            ['2', 'Jamak Muannats Salim', 'Nashab (Kasrah)', 'Rafa’ (Dhommah), Jar (Kasrah)'],
            ['3', 'Fi’il Mudhari’ Mu’tal Akhir', 'Jazm (Hadzf ‘Illat)', 'Rafa’ & Nashab (Harakat Zhahir/Muqaddar)'],
            ['4', 'Tatsniyah (& Mulhaq)', 'Semua: Rafa’ (Alif), Nashab/Jar (Ya’)', '—'],
            ['5', 'Jamak Mudzakkar Salim (& Mulhaq)', 'Semua: Rafa’ (Wawu), Nashab/Jar (Ya’)', '—'],
            ['6', 'Asma’us Sittah', 'Semua: Rafa’ (Wawu), Nashab (Alif), Jar (Ya’)', '—'],
            ['7', 'Af’alul Khamsah', 'Semua: Rafa’ (Tsubut Nun), Nashab/Jazm (Hadzf Nun)', '—'],
          ],
          takeaway: 'Tiga bab pertama mengalami Niyabah parsial (masing-masing 1 posisi); empat bab terakhir mengalami Niyabah total.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira Alif pada الْفَتَى adalah tanda Rafa’ seperti Tatsniyah, atau mengira Jamak Taksir بِالرِّجَالِ termasuk bab Niyabah',
        whyItHappens: 'Tidak memeriksa syarat masing-masing bab dalam daftar 7 Bab Niyabah.',
        correctForm: 'الْفَتَى adalah Isim Mufrad (tanda rafa’nya Dhommah Muqaddarah, bukan Alif), dan الرِّجَالِ di-jar dengan Kasrah pokok',
        howToAvoid: 'Gunakan saringan 7 Bab Niyabah sebelum menyimpulkan adanya tanda huruf.',
      },
    ],
    ringkasan: {
      coreRule: 'Dari 14 tanda I’rab, 4 merupakan tanda pokok dan 10 merupakan tanda pengganti (Niyabah) yang seluruhnya hanya terjadi di 7 bab tertentu.',
      keyTerms: ['14 Alamat I’rab', '4 Tanda Pokok', '10 Tanda Niyabah', '7 Bab Niyabah'],
      mustRemember: [
        'Tanda pengganti Fathah ada 4 (terbanyak): Alif, Kasrah, Ya’, dan Hadzfun Nun.',
        'Hanya 7 bab yang keluar dari tanda pokok; selain itu memakai Dhommah/Fathah/Kasrah/Sukun.',
      ],
      preQuizChecklist: ['Mampu memetakan 10 tanda Niyabah ke dalam 7 bab tempat berlakunya tanpa tertukar.'],
    },
  },

  'mutammimah-irab-taqdiri': {
    chapterId: 'mutammimah-irab-taqdiri',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 16 (I’rab Taqdiri: Maqshur, Manqush, Mudhaf ke Ya’ Mutakallim, & Mudhari’ Mu’tal)',
    subTopics: [
      { id: 'n9-taqdir-sebab', title: 'Tiga Sebab I’rab Taqdiri: Ta’adzdzur, Tsiqal, & Isytighal', sectionKey: 'B' },
      { id: 'n9-taqdir-isim', title: 'Perbedaan Maqshur, Manqush, & Mudhaf ke Ya’ Mutakallim', sectionKey: 'C' },
      { id: 'n9-taqdir-mudhari', title: 'Hukum Harakat Zhahir vs Muqaddar pada Mudhari’ Mu’tal', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 16 menerangkan I’rab Taqdiri (pengiraan harakat yang tidak bisa dilafalkan di akhir kata) pada empat jenis kata: Isim Maqshur, Isim Manqush, Isim yang di-idhafahkan kepada Ya’ Mutakallim, dan Fi’il Mudhari’ Mu’tal Akhir.',
      importance:
        'Tanpa menguasai I’rab Taqdiri, pelajar akan mengira kata seperti الْفَتَى، الْقَاضِي، غُلَامِي، يَخْشَى itu mabni karena bunyi akhirnya tampak diam saat rafa’ atau jar. Padahal semuanya tetap Mu’rab dengan harakat yang dikira-kirakan sesuai sebab fonologis masing-masing.',
      disciplineRelation:
        'Menghubungkan tanda i’rab harakat (Hal. 12–13) dengan analisis Al-Maqshur/Al-Manqush dan seluruh Bab Marfu’at/Manshubat/Makhfudhat.',
      prerequisites: ['Menguasai 4 tanda pokok i’rab serta 3 huruf ‘illat (ا، و، ي).'],
    },
    konsepDasar: {
      summary: 'I’rab Taqdiri muncul karena tiga faktor penahan harakat: Ta’adzdzur (mustahil diucapkan di atas Alif), Tsiqal (berat diucapkan di atas Wawu/Ya’), dan Isytighalul Mahall (huruf akhir sibuk dengan harakat penyesuaian sebelum Ya’ Mutakallim).',
      terms: [
        {
          termArabic: 'الْمَقْصُورُ (لتَّعَذُّرِ)',
          termIndo: 'Isim Maqshur & Alasan Ta’adzdzur',
          definition: 'Isim mu’rab yang diakhiri Alif lazimah (tetap) seperti الْفَتَى dan مُوسَى; seluruh harakatnya (Rafa’, Nashab, Jar) muqaddarah karena Alif selamanya mustahil berharakat.',
        },
        {
          termArabic: 'الْمَنْقُوصُ (لِلثِّقَلِ)',
          termIndo: 'Isim Manqush & Alasan Tsiqal',
          definition: 'Isim mu’rab yang diakhiri Ya’ lazimah yang didahului kasrah seperti الْقَاضِي dan الدَّاعِي; dhommah dan kasrah muqaddarah karena berat (tsiqal), sedangkan Fathah saat Nashab tampak jelas (zhahir) karena ringan (أَجِيبُوا دَاعِيَ اللَّهِ).',
        },
        {
          termArabic: 'الْمُضَافُ إِلَى يَاءِ الْمُتَكَلِّمِ (لِاشْتِغَالِ الْمَحَلِّ)',
          termIndo: 'Mudhaf ke Ya’ Mutakallim (Isytighalul Mahall)',
          definition: 'Kata yang disandarkan ke Ya’ Mutakallim seperti غُلَامِي; huruf terakhirnya wajib berharakat kasrah munasabah (penyesuaian untuk Ya’), sehingga dhommah/fathah/kasrah i’rab seluruhnya dikira-kirakan.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n9-rule-1',
        title: 'Kapan Harakat Di-Taqdir dan Kapan Harakat Zhahir pada Kata Mu’tal',
        statement: 'الْمَقْصُورُ يُقَدَّرُ فِيهِ الْإِعْرَابُ كُلُّهُ لِلتَّعَذُّرِ، وَالْمَنْقُوصُ يُقَدَّرُ فِيهِ الرَّفْعُ وَالْجَرُّ لِلثِّقَلِ وَتَظْهَرُ الْفَتْحَةُ لِخِفَّتِهَا.',
        simpleExplanation: 'Aturan emasnya sangat logis secara lisan Arab: (1) Alif selalu mustahil diberi harakat apa pun (ta’adzdzur), sehingga Maqshur (الْفَتَى) dan Mudhari’ ber-Alif (يَخْشَى / لَنْ يَخْشَى) selalu muqaddar di Rafa’ dan Nashab; (2) Wawu dan Ya’ masih sanggup menerima FATHAH karena fathah itu ringan (khiffah), sehingga saat Nashab Fathah WAJIB tampak jelas baik pada Manqush (رَأَيْتُ الْقَاضِيَ) maupun Mudhari’ Wawu/Ya’ (لَنْ يَدْعُوَ، لَنْ يَرْمِيَ), dan hanya muqaddar saat Rafa’/Jar (tsiqal).',
        formingElements: [
          'Ta’adzdzur (مستحيل): pada huruf Alif (الْفَتَى، يَخْشَى) -> semua harakat muqaddarah',
          'Tsiqal (ثقيل): pada Wawu & Ya’ (الْقَاضِي، يَدْعُو، يَرْمِي) -> dhommah/kasrah muqaddarah, fathah zhahir!',
          'Isytighalul Mahall: pada akhir kata sebelum Ya’ Mutakallim (غُلَامِي) -> tiga harakat muqaddarah (bila kata tunggal/jamak taksir/jamak muannats)',
        ],
        processOrReason: 'Lidah Arab menganggap pengucapan dhommah atau kasrah di atas Wawu/Ya’ (seperti الْقَاضِيُ atau الْقَاضِيِ) berat, tetapi pengucapan fathah di atas keduanya (الْقَاضِيَ / لَنْ يَدْعُوَ) sangat ringan dan fasih.',
        applicationConditions: 'Pada Isim Manqush yang tidak ber-Al dan tidak Mudhaf saat Rafa’ atau Jar (قَاضٍ، بِقَاضٍ), huruf Ya’ dibuang karena bertemu sukun tanwin, sehingga dhommah/kasrah muqaddarah berada di atas Ya’ yang dibuang.',
        exceptions: 'Bila kata sebelum Ya’ Mutakallim berupa Tatsniyah atau Jamak Mudzakkar Salim (جَاءَ غُلَامَايَ / مُسْلِمِيَّ), maka tidak terkena I’rab Taqdiri harakat karena keduanya tetap memakai tanda huruf (Alif/Wawu/Ya’).',
        relationToOtherTopics: 'Untuk keadaan Jazm pada Mudhari’ Mu’tal Akhir (لَمْ يَخْشَ / لَمْ يَدْعُ / لَمْ يَرْمِ), i’rabnya Zhahir bukan Taqdiri karena ditandai Hadzf huruf ‘illat.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ / لَنْ يَدْعُوَ / لَنْ يَرْمِيَ vs لَنْ يَخْشَى',
        translation: 'Penuhilah (seruan) penyeru Allah / dia tidak akan menyeru / melempar vs dia tidak akan takut.',
        focusPart: 'Fathah Zhahir pada دَاعِيَ، يَدْعُوَ، يَرْمِيَ vs Muqaddarah pada يَخْشَى',
        analysis: 'Huruf Ya’ dan Wawu menampakkan fathah saat Nashab karena ringan (خِفَّةٌ), sedangkan Alif pada يَخْشَى tetap taqdir karena Ta’adzdzur.',
      },
      {
        arabic: 'جَاءَ غُلَامِي وَرَأَيْتُ غُلَامِي وَمَرَرْتُ بِغُلَامِي',
        translation: 'Pembantuku datang, aku melihat pembantuku, dan aku berpapasan dengan pembantuku.',
        focusPart: 'غُلَامِي pada tiga posisi berbeda',
        analysis: 'Huruf Mim berharakat kasrah munasabah pada ketiganya: marfu’ dhommah muqaddarah, manshub fathah muqaddarah, majrur kasrah muqaddarah karena Isytighalul Mahall.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan Zhahir vs Muqaddar serta nama alasannya:',
      steps: [
        'Cek apakah kata berakhir Alif lazimah (الْفَتَى / يَخْشَى) -> Muqaddar (kecuali Jazm mudhari’nya) dengan alasan Ta’adzdzur.',
        'Cek apakah kata berakhir Ya’ lazimah (الْقَاضِي / يَرْمِي) atau Wawu lazimah (يَدْعُو) -> bila Rafa’ atau Jar: Muqaddar alasan Tsiqal; bila Nashab: Fathah ZHAHIR!',
        'Cek apakah kata tunggal/taksir/muannats disandarkan ke Ya’ Mutakallim (كِتَابِي) -> seluruh harakat Muqaddar alasan Isytighalul Mahall bi Harakatil Munasabah.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks I’rab Taqdiri lengkap halaman 16 Mutammimah:',
      tables: [
        {
          title: 'Tabel Status Harakat I’rab Taqdiri (Hal. 16)',
          headers: ['Jenis Kata', 'Rafa’', 'Nashab', 'Jar / Jazm', 'Alasan Taqdir'],
          rows: [
            ['Isim Maqshur (الْفَتَى)', 'Muqaddarah', 'Muqaddarah', 'Jar: Muqaddarah', 'Ta’adzdzur (Alif)'],
            ['Isim Manqush (الْقَاضِي)', 'Muqaddarah', 'ZHAHIR (الْقَاضِيَ)', 'Jar: Muqaddarah', 'Tsiqal (hanya Rafa’ & Jar)'],
            ['Mudhaf Ya’ Mutakallim (غُلَامِي)', 'Muqaddarah', 'Muqaddarah', 'Jar: Muqaddarah', 'Isytighalul Mahall (Kasrah Munasabah)'],
            ['Mudhari’ Alif (يَخْشَى)', 'Muqaddarah', 'Muqaddarah', 'Jazm: Hadzf (Zhahir)', 'Ta’adzdzur'],
            ['Mudhari’ Wawu/Ya’ (يَدْعُو/يَرْمِي)', 'Muqaddarah', 'ZHAHIR (يَدْعُوَ/يَرْمِيَ)', 'Jazm: Hadzf (Zhahir)', 'Tsiqal (hanya Rafa’)'],
          ],
          takeaway: 'Hanya dua kasus yang menampakkan fathah di tengah kata mu’tal: Isim Manqush manshub dan Fi’il Mudhari’ Wawu/Ya’ manshub.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira fathah pada لَنْ يَخْشَى itu tampak, atau menyebut مَرَرْتُ بِغُلَامِي majrur dengan kasrah zhahir',
        whyItHappens: 'Lupa pada Alif di akhir يَخْشَى atau menganggap kasrah munasabah pada غُلَامِي adalah kasrah i’rab.',
        correctForm: 'لَنْ يَخْشَى (fathah muqaddarah ta’adzdzur); بِغُلَامِي (menurut pendapat masyhur kitab: kasrah muqaddarah karena tempatnya sudah diduduki kasrah munasabah)',
        howToAvoid: 'Uji dengan mengubah jabatan kata: غُلَامِي tidak berubah bentuknya saat Rafa’, Nashab, maupun Jar—itulah bukti kasrah yang tampak adalah kasrah munasabah.',
      },
    ],
    ringkasan: {
      coreRule: 'I’rab Taqdiri terjadi karena Ta’adzdzur (Alif: semua harakat), Tsiqal (Wawu/Ya’: rafa’ & jar saja, nashab zhahir), dan Isytighalul Mahall (Mudhaf ke Ya’ Mutakallim).',
      keyTerms: ['Ta’adzdzur', 'Tsiqal', 'Isytighalul Mahall', 'Isim Maqshur', 'Isim Manqush', 'Kasrah Munasabah'],
      mustRemember: [
        'Fathah pada Isim Manqush (الْقَاضِيَ) dan Fi’il Mudhari’ Wawu/Ya’ (لَنْ يَدْعُوَ / لَنْ يَرْمِيَ) hukumnya ZHAHIR.',
        'Kasrah pada غُلَامِي adalah kasrah munasabah, sehingga i’rabnya tetap muqaddarah.',
      ],
      preQuizChecklist: ['Mampu membedakan Ta’adzdzur, Tsiqal, dan Isytighalul Mahall pada keempat jenis kata di Hal. 16.'],
    },
  },

  'mutammimah-ghair-munsharif': {
    chapterId: 'mutammimah-ghair-munsharif',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 16–20 (Fashl: Al-Ism alladzi La Yansharif & 9 ‘Illatnya)',
    subTopics: [
      { id: 'n10-gm-syarat', title: 'Sembilan ‘Illat Pembentuk Ghair Munsharif (1 ‘Illat Setara 2 vs 2 ‘Illat)', sectionKey: 'B' },
      { id: 'n10-gm-shifah', title: 'Tiga Kombinasi Shifah & Enam Kombinasi ‘Alamiyah', sectionKey: 'C' },
      { id: 'n10-gm-hukum', title: 'Hukum I’rab Tanpa Tanwin & Pengecualian Jar Kasrah (فِي أَحْسَنِ تَقْوِيمٍ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 16–20 menguraikan secara sistematis penyebab sebuah kata benda menjadi Isim Ghair Munsharif (tidak bertanwin & jar dengan fathah): yaitu apabila terkumpul dua dari sembilan ‘illat cabang (atau satu ‘illat yang menempati posisi dua ‘illat).',
      importance:
        'Nama para nabi (إِبْرَاهِيمُ، يُوسُفُ), nama kota/negara (مَكَّةُ، مِصْرُ، بَعْلَبَكُّ), nama warna & perbandingan (أَحْمَرُ، أَفْضَلُ), serta bentuk jamak masjid/lampu (مَسَاجِدُ، مَصَابِيحُ) sangat sering muncul di kitab kuning. Memahami 9 ‘illat memastikan Anda tidak salah men-tanwin-kan atau men-kasrah-kannya.',
      disciplineRelation:
        'Merinci bab Alamat Nashab/Khafadh (Hal. 10–11) sekaligus menjadi dasar saat membahas nama tokoh pada Bab ‘Alam (Hal. 24) dan Badal/Tawabi’.',
      prerequisites: ['Menguasai hukum umum Ghair Munsharif di Bab Khafadh (Hal. 10–11).'],
    },
    konsepDasar: {
      summary: 'Isim menjadi Ghair Munsharif jika memiliki 1 dari 2 ‘illat tunggal yang setara 2 ‘illat (Shighah Muntahal Jumu’ & Alif Ta’nits), ATAU gabungan antara sifat/nama diri dengan salah satu ‘illat pendamping hingga berjumlah minimal 2 ‘illat.',
      terms: [
        {
          termArabic: 'الْعِلَلُ التِّسْعُ (جُمِعَتْ فِي بَيْتِ الشِّعْرِ)',
          termIndo: 'Sembilan ‘Illat Larangan Tanwin',
          definition: 'Jamak (Shighah Muntahal Jumu’), Wazan Fi’il, ‘Adl (peralihan bentuk), Ta’nits (feminin), Ta’rif (‘Alamiyah/nama), Tarkib Mazji, Ziyadah Alif-Nun, ‘Ujmah (non-Arab), dan Washfiyyah (sifat).',
        },
        {
          termArabic: 'صِيغَةُ مُنْتَهَى الْجُمُوعِ',
          termIndo: 'Shighah Muntahal Jumu’',
          definition: 'Jamak Taksir yang setelah Alif taksirnya terdapat 2 huruf (مَسَاجِدُ، دَرَاهِمُ) atau 3 huruf dengan huruf tengah mati/Ya’ (مَصَابِيحُ، دَنَانِيرُ). Satu ‘illat ini saja cukup mencegah tanwin.',
        },
        {
          termArabic: 'أَلِفُ التَّأْنِيثِ الْمَقْصُورَةُ وَالْمَمْدُودَةُ',
          termIndo: 'Alif Ta’nits Maqshurah & Mamdudah',
          definition: 'Tambahan Alif feminin di akhir kata: Maqshurah (حُبْلَى، مَرْضَى، ذِكْرَى) atau Mamdudah (حَمْرَاءُ، صَحْرَاءُ، أَصْدِقَاءُ); satu ‘illat ini langsung setara 2 ‘illat.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n10-rule-1',
        title: 'Rumus Dua Kelompok: 1 ‘Illat Mandiri vs 2 ‘Illat Berpasangan (3 Sifat + 6 Nama)',
        statement: 'مَا يَمْتَنِعُ صَرْفُهُ إِمَّا لِعِلَّةٍ وَاحِدَةٍ تَقُومُ مَقَامَ عِلَّتَيْنِ، وَإِمَّا لِعِلَّتَيْنِ: إِحْدَاهُمَا لَفْظِيَّةٌ وَالْأُخْرَى مَعْنَوِيَّةٌ (الْوَصْفِيَّةُ أَوِ الْعَلَمِيَّةُ).',
        simpleExplanation: 'Agar mudah menguasai seluruh isi halaman 17–20: (A) Bila sebuah kata berpola مَفَاعِلُ/مَفَاعِيلُ (Shighah Muntahal Jumu’) atau berakhir Alif Ta’nits Maqshurah/Mamdudah, ia LANGSUNG Ghair Munsharif tanpa syarat apa pun lagi! (B) Selain kedua bentuk itu, wajib ada satu ‘illat makna (Washfiyyah/Sifat atau ‘Alamiyah/Nama Diri) PLUS satu ‘illat lafaz pendamping: sifat hanya bisa berpasangan dengan 3 (‘Adl, Alif-Nun, Wazan Fi’il), sedangkan nama diri (‘Alamiyah) bisa berpasangan dengan 6 (Ta’nits, ‘Ujmah, Tarkib Mazji, Ziyadah Alif-Nun, Wazan Fi’il, ‘Adl).',
        formingElements: [
          '3 Pasangan Sifat (Washfiyyah): (1) + Alif-Nun tak ber-Ta’ (سَكْرَانُ/غَضْبَانُ), (2) + Wazan Fi’il tak ber-Ta’ (أَحْمَرُ/أَفْضَلُ), (3) + ‘Adl (مَثْنَى/ثُلَاثَ/رُبَاعَ dan أُخَرُ)',
          '6 Pasangan Nama (‘Alamiyah): (1) + Ta’nits (فَاطِمَةُ، طَلْحَةُ، زَيْنَبُ), (2) + ‘Ujmah >3 huruf (إِبْرَاهِيمُ), (3) + Tarkib Mazji (بَعْلَبَكُّ), (4) + Alif-Nun (عُثْمَانُ، عِمْرَانُ), (5) + Wazan Fi’il (أَحْمَدُ، يَزِيدُ), (6) + ‘Adl (عُمَرُ، زُفَرُ)',
        ],
        processOrReason: 'Karena Isim Ghair Munsharif menyerupai Fi’il dalam memiliki dua cabang/far’iyyah (cabang makna + cabang lafaz), maka ia dicegah menerima dua kekhususan murni Isim: Tanwin dan Kasrah.',
        applicationConditions: 'Nama non-Arab (‘Ujmah) hanya dicegah tanwin apabila berupa nama di bahasa aslinya dan lebih dari 3 huruf; bila hanya 3 huruf mati tengahnya seperti نُوحٌ dan لُوطٌ, tetap MUNSHARIF (bertanwin)! Demikian pula nama berakhiran perempuan 3 huruf mati tengah (هِنْدُ/دَعْدُ) boleh dua wajah (munsharif atau ghair munsharif).',
        exceptions: 'Bila dimasuki ال atau menjadi Mudhaf, hukum jar Fathahnya gugur dan kembali ke Kasrah (لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ / وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ).',
        relationToOtherTopics: 'Kata berakhiran -an seperti غَضْبَانُ yang femininnya غَضْبَانَةٌ (memakai Ta’) tetap bertanwin seperti نَدْمَانُ/نَدْمَانَةٌ; berbeda dengan سَكْرَانُ/سَكْرَى.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَا إِبْرَاهِيمُ / إِلَى فِرْعَوْنَ / بِبَعْلَبَكَّ / لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ',
        translation: 'Wahai Ibrahim / kepada Fir’aun / di Ba’labakk / sungguh Kami ciptakan manusia dalam sebaik-baik bentuk.',
        focusPart: 'إِبْرَاهِيمُ، فِرْعَوْنَ، بَعْلَبَكَّ vs أَحْسَنِ',
        analysis: 'فِرْعَوْنَ dijarkan dengan Fathah (‘Alamiyah + ‘Ujmah), بَعْلَبَكَّ dengan Fathah (‘Alamiyah + Tarkib Mazji); sedangkan أَحْسَنِ (‘Alamiyah tidak ada, hanya Sifat + Wazan Fi’il) kembali dijarkan dengan Kasrah karena diidhafahkan ke تَقْوِيمٍ.',
      },
      {
        arabic: 'سَيَّرُوا مَثْنَى وَثُلَاثَ وَرُبَاعَ / مِنْ أَيَّامٍ أُخَرَ',
        translation: 'Berjalanlah dua-dua, tiga-tiga, empat-empat / pada hari-hari yang lain.',
        focusPart: 'مَثْنَى، ثُلَاثَ، رُبَاعَ، أُخَرَ',
        analysis: 'Keempatnya gabungan Washfiyyah + ‘Adl sehingga Ghair Munsharif (أُخَرَ sebagai na’at dari أَيَّامٍ berharakat Fathah menggantikan Kasrah!).',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur mendeteksi apakah sebuah kata termasuk Ghair Munsharif:',
      steps: [
        'Cek apakah bentuknya Shighah Muntahal Jumu’ (مَفَاعِلُ/مَفَاعِيلُ) atau berakhir Alif Ta’nits Maqshurah/Mamdudah -> langsung Ghair Munsharif.',
        'Jika bukan, tentukan dulu apakah kata itu SIFAT atau NAMA DIRI (‘Alam).',
        'Bila SIFAT: cek apakah berpola أَفْعَلُ (tanpa Ta’), فَعْلَانُ (muannatsnya فَعْلَى), atau kata ‘Adl (مَثْنَى/ثُلَاثَ/أُخَرُ).',
        'Bila NAMA DIRI: cek apakah ada Ta’nits (kecuali 3 huruf mati tengah boleh 2 wajah), ‘Ujmah >3 huruf, Tarkib Mazji, akhiran -ان, Wazan Fi’il (أَحْمَدُ/يَزِيدُ), atau ‘Adl berpola فُعَلُ (عُمَرُ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta lengkap 9 ‘illat dalam 2 kategori besar (Hal. 17–20):',
      tables: [
        {
          title: 'Skema 1 ‘Illat Mandiri & 2 ‘Illat Gabungan (Hal. 17–20)',
          headers: ['Kelompok', '‘Illat / Kombinasi', 'Contoh Kitab', 'Pengecualian Penting'],
          rows: [
            ['1 ‘Illat = 2', 'Shighah Muntahal Jumu’', 'مَسَاجِدُ، مَصَابِيحُ', 'صَيَاقِلَةٌ (ber-Ta’ di akhir) jadi Munsharif'],
            ['1 ‘Illat = 2', 'Alif Ta’nits Maqshurah/Mamdudah', 'حُبْلَى، زَكَرِيَّاءُ، صَحْرَاءُ', 'Bukan Alif asli atau tambahan selain ta’nits'],
            ['Sifat + 1 (3 pola)', '+ ‘Adl / + Alif-Nun / + Wazan Fi’il', 'مَثْنَى، سَكْرَانُ، أَحْمَرُ، أُخَرُ', 'أَرْمَلُ (muannats أَرْمَلَةٌ ber-Ta’) jadi Munsharif'],
            ['Nama + 1 (6 pola)', '+ Ta’nits / ‘Ujmah / Tarkib / Alif-Nun / Wazan / ‘Adl', 'فَاطِمَةُ، إِبْرَاهِيمُ، بَعْلَبَكُّ، عُثْمَانُ، أَحْمَدُ، عُمَرُ', 'نُوحٌ، لُوطٌ، مُحَمَّدٌ، زَيْدٌ tetap Munsharif!'],
          ],
          takeaway: 'Semua nabi yang namanya Arab asli atau 3 huruf sukun tengah (مُحَمَّدٌ، صَالِحٌ، شُعَيْبٌ، هُودٌ، نُوحٌ، لُوطٌ) tetap bertanwin (Munsharif); nama nabi lainnya Ghair Munsharif.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira عَلِيٌّ، زَيْدٌ، نُوحٌ tidak bertanwin hanya karena berupa nama tokoh; atau men-tanwin-kan مَرَرْتُ بِعُمَرٍ',
        whyItHappens: 'Menganggap setiap nama orang otomatis Ghair Munsharif, atau lupa kombinasi ‘Alamiyah + ‘Adl pada pola فُعَلُ.',
        correctForm: 'زَيْدٌ وَنُوحٌ bertanwin (kurang dari 2 ‘illat); sedangkan عُمَرُ tidak bertanwin dan jar dengan Fathah (بِعُمَرَ)',
        howToAvoid: '‘Alamiyah saja TIDAK pernah cukup melarang tanwin tanpa pasangan ke-2 dari 6 ‘illat pendamping.',
      },
    ],
    ringkasan: {
      coreRule: 'Ghair Munsharif terjadi karena 1 ‘illat setara dua (Shighah Muntahal Jumu’, Alif Ta’nits) atau gabungan Washfiyyah (3 pasangan) maupun ‘Alamiyah (6 pasangan), dan kembali jar dengan Kasrah bila ber-Al atau Mudhaf.',
      keyTerms: ['9 ‘Illat', 'Shighah Muntahal Jumu’', 'Alif Ta’nits', 'Washfiyyah', '‘Alamiyah', '‘Adl', '‘Ujmah'],
      mustRemember: [
        'Tiga syarat batalnya larangan kasrah: ber-Al (فِي الْمَسَاجِدِ) atau Mudhaf (فِي أَحْسَنِ تَقْوِيمٍ).',
        'Nama 3 huruf sukun tengah non-Arab seperti نُوحٌ dan لُوطٌ tetap Munsharif (bertanwin).',
      ],
      preQuizChecklist: ['Siap mengidentifikasi kombinasi ‘illat pada contoh nama dan sifat serta menentukan jar Fathah vs Kasrah.'],
    },
  },

  'mutammimah-nakirah-marifah': {
    chapterId: 'mutammimah-nakirah-marifah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 21 (Bab an-Nakirah wa al-Ma’rifah)',
    subTopics: [
      { id: 'n11-nm-nakirah', title: 'Definisi Isim Nakirah & Dua Uji Praktis Pengenalannya', sectionKey: 'B' },
      { id: 'n11-nm-marifah6', title: 'Enam Golongan Isim Ma’rifah dan Urutan Kekuatannya', sectionKey: 'C' },
      { id: 'n11-nm-uji', title: 'Penerapan Uji الـ dan Menempati Posisi الـ pada Kata ذُو / مَنْ', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 21 membuka bab besar pembagian Isim dari segi ketentuannya (Ta’yin): Nakirah (kata benda umum/belum spesifik) dan Ma’rifah (kata benda tertentu/terdefinisi) yang terbagi menjadi enam tingkatan.',
      importance:
        'Membedakan Nakirah dan Ma’rifah adalah prasyarat mutlak bagi hampir seluruh bab Nahwu selanjutnya: Mubtada’ pada dasarnya wajib Ma’rifah, Hal wajib Nakirah, Shahibul Hal wajib Ma’rifah, dan Na’at harus menyamai Man’ut dalam kemakrifatan atau kenakirahannya!',
      disciplineRelation:
        'Menjadi pintu gerbang langsung bagi 5 bab berikutnya secara berurutan: Dhamir (Hal. 21–24), ‘Alam (Hal. 24–25), Isyarah (Hal. 25–26), Maushul (Hal. 26–29), Alif-Lam (Hal. 29–30), serta Mudhaf (Hal. 30).',
      prerequisites: ['Mengetahui cara membedakan Isim dari Fi’il dan Harf (Bab Al-Kalam).'],
    },
    konsepDasar: {
      summary: 'Nakirah adalah setiap Isim yang umum maknanya di kalangan sejenisnya dan menerima ال yang membuatnya menjadi ma’rifah (atau menempati posisi kata yang menerima ال); sedangkan Ma’rifah hanya terbagi dalam 6 kategori terurut dari terkuat.',
      terms: [
        {
          termArabic: 'النَّكِرَةُ',
          termIndo: 'Isim Nakirah (Umum)',
          definition: 'Setiap Isim yang berlaku umum dalam jenisnya tanpa mengkhususkan satu individu tertentu, dan ditandai kesanggupan menerima الْـ yang memberi efek ma’rifah (seperti رَجُلٌ -> الرَّجُلُ) atau menempati tempat kata yang menerima الْـ (seperti ذِي bermakna صَاحِبٌ).',
        },
        {
          termArabic: 'الْمَعْرِفَةُ',
          termIndo: 'Isim Ma’rifah (Tertentu)',
          definition: 'Isim yang menunjuk objek spesifik yang sudah dikenal, terbagi tepat menjadi 6 golongan: Dhamir, ‘Alam, Isim Isyarah, Isim Maushul, ber-Alif-Lam, dan Mudhaf ke salah satu dari lima golongan tersebut.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n11-rule-1',
        title: 'Dua Kriteria Uji Nakirah dan Hierarki 6 Ma’rifah Menurut Mutammimah',
        statement: 'النَّكِرَةُ كُلُّ اسْمٍ شَائِعٍ فِي جِنْسِهِ لَا يَخْتَصُّ بِهِ وَاحِدٌ دُونَ آخَرَ... وَالْمَعْرِفَةُ سِتَّةُ أَشْيَاءَ: الْمُضْمَرُ ثُمَّ الْعَلَمُ ثُمَّ اسْمُ الْإِشَارَةِ ثُمَّ الْمَوْصُولُ ثُمَّ ذُو الْأَدَاةِ ثُمَّ الْمُضَافُ إِلَى وَاحِدٍ مِنْهَا.',
        simpleExplanation: 'Ciri praktis mengenali Nakirah sangat simpel: coba masukkan ال di depannya; bila maknanya berubah dari "seorang/suatu" menjadi "itu/tertentu" (رَجُلٌ -> الرَّجُلُ), berarti ia Nakirah! Namun ada kata seperti ذُو (pemilik) atau مَنْ nakirah yang secara lafaz tidak bisa dimasuki ال, tetapi maknanya persis صَاحِبٌ (yang bisa menjadi الصَّاحِبُ) — maka kata itu tetap Nakirah. Sementara itu, enam golongan Ma’rifah disusun berdasarkan tingkat kejelasan rujukannya, dimulai dari yang paling tegas yakni Dhamir (أَنَا / أَنْتَ) hingga Mudhaf.',
        formingElements: [
          '1. Dhamir (الْمُضْمَرُ) — terkuat (khususnya Mutakallim أَنَا lalu Mukhathab أَنْتَ lalu Ghaib هُوَ)',
          '2. ‘Alam / Nama Diri (الْعَلَمُ) — seperti زَيْدٌ، مَكَّةُ',
          '3. Isim Isyarah (اسْمُ الْإِشَارَةِ) — seperti هَذَا، تِلْكَ',
          '4. Isim Maushul (الِاسْمُ الْمَوْصُولُ) — seperti الَّذِي، الَّتِي',
          '5. Ber-Alif-Lam (ذُو الْأَدَاةِ / الْمُعَرَّفُ بِأَلْ) — seperti الرَّجُلُ',
          '6. Mudhaf ke salah satu dari 5 di atas — seperti غُلَامِي / غُلَامُ زَيْدٍ',
        ],
        processOrReason: 'Alif-Lam pada nama orang seperti الْعَبَّاسُ atau الْحَسَنُ tidak menguji nakirah karena Al di sana hanya tambahan (Za’idah) dan nama itu tetap ‘Alam sejak sebelum ber-Al.',
        applicationConditions: 'Mudhaf hanya menjadi Ma’rifah apabila Mudhaf Ilaihnya salah satu dari 5 golongan Ma’rifah (غُلَامُ زَيْدٍ); apabila Mudhaf disandarkan kepada Nakirah (غُلَامُ رَجُلٍ), maka seluruhnya TETAP NAKIRAH (hanya lebih khusus / takhshish)!',
        exceptions: 'Menurut pendapat ashah dalam kitab, kata yang diidhafahkan ke Dhamir (seperti غُلَامِي) tidak sejajar peringkat ke-1 melainkan setingkat dengan ‘Alam (peringkat ke-2); adapun lafaz جَلَالَةُ اللَّهِ سبحانه وتعالى adalah istimewa di atas segala ma’rifah (أَعْرَفُ الْمَعَارِفِ).',
        relationToOtherTopics: 'Hierarki kekuatan 6 Ma’rifah ini krusial dalam memilih mana Mubtada’ dan mana Khabar jika kedua sisinya sama-sama Ma’rifah, serta mencegah Na’at yang lebih tinggi ma’rifahnya daripada Man’utnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'رَجُلٌ -> الرَّجُلُ / جَاءَ ذُو مَالٍ / غُلَامُ زَيْدٍ vs غُلَامُ رَجُلٍ',
        translation: 'Seorang lelaki -> lelaki itu / seorang pemilik harta datang / pembantu Zaid vs pembantu seorang lelaki.',
        focusPart: 'ذُو مَالٍ dan غُلَامُ رَجُلٍ',
        analysis: 'ذُو bernilai Nakirah karena setara dengan صَاحِبٌ yang menerima ال (الصَّاحِبُ); sedangkan غُلَامُ رَجُلٍ tetap Nakirah karena disandarkan kepada Nakirah (رَجُلٍ), berbeda dengan غُلَامُ زَيْدٍ yang menjadi Ma’rifah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi Nakirah vs peringkat Ma’rifah pada setiap Isim:',
      steps: [
        'Cek apakah Isim itu termasuk 5 kelompok inti Ma’rifah (Dhamir, Nama/Alam, Tunjuk/Isyarah, Sambung/Maushul, ber-Al yang memberi makna tertentu).',
        'Jika tidak, cek apakah ia menjadi Mudhaf kepada salah satu dari 5 Ma’rifah di atas -> jika ya, ia Ma’rifah peringkat ke-6 (atau setara ‘Alam bila Mudhaf ke Dhamir).',
        'Jika tidak keduanya -> berarti Isim itu NAKIRAH (uji cepat: bisa dimasuki ال atau bermakna setara kata yang menerima ال).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Urutan enam golongan Isim Ma’rifah dan contohnya (Hal. 21):',
      tables: [
        {
          title: 'Hierarki Enam Isim Ma’rifah (Hal. 21)',
          headers: ['Peringkat', 'Jenis Ma’rifah', 'Contoh', 'Catatan Kitab'],
          rows: [
            ['1 (Terkuat)', 'Dhamir (Kata Ganti)', 'أَنَا، أَنْتَ، هُوَ', 'Mutakallim > Mukhathab > Ghaib (kecuali Lafzul Jalalah أَعْرَفُ)'],
            ['2', '‘Alam (Nama Diri)', 'زَيْدٌ، مَكَّةُ، أُمُّ كُلْثُومٍ', 'Tetap ‘Alam meski memakai Al Za’idah seperti الْفَضْلُ'],
            ['3', 'Isim Isyarah', 'هَذَا، هَذِهِ، أُولَئِكَ', 'Menunjuk objek secara indrawi/isyarat'],
            ['4', 'Isim Maushul', 'الَّذِي، مَنْ، مَا', 'Menunjuk objek lewat kalimat penjelas (Shilah)'],
            ['5', 'Mu’arraf bi Al', 'الرَّجُلُ، الْفَرَسُ، الْغُلَامُ', 'Al memberi efek tentu (bukan Al Maushulah/Za’idah)'],
            ['6', 'Mudhaf ke Ma’rifah', 'غُلَامُ زَيْدٍ، كِتَابُهُ', 'Derajatnya ikut Mudhaf Ilaih (bila ke Dhamir = setara ‘Alam)'],
          ],
          takeaway: 'Isim di luar ke-6 kategori ini otomatis berstatus Nakirah, termasuk Mudhaf kepada Nakirah (غُلَامُ رَجُلٍ).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Mengira غُلَامُ رَجُلٍ sudah Ma’rifah karena berbentuk Mudhaf-Mudhaf Ilaih, atau mengira الْعَبَّاسُ ma’rifahnya karena Al',
        whyItHappens: 'Tidak memeriksa jenis Mudhaf Ilaih serta asal nama diri.',
        correctForm: 'غُلَامُ رَجُلٍ tetap Nakirah (khusus tapi belum Ma’rifah), dan الْعَبَّاسُ adalah ‘Alam',
        howToAvoid: 'Mudhaf baru menjadi Ma’rifah jika Mudhaf Ilaihnya sendiri sudah Ma’rifah.',
      },
    ],
    ringkasan: {
      coreRule: 'Nakirah adalah Isim umum yang menerima ال (atau menduduki tempat kata ber-Al), sedangkan Ma’rifah terdiri atas 6 jenis terurut: Dhamir, ‘Alam, Isyarah, Maushul, ber-Al, dan Mudhaf kepada salah satu dari 5 jenis tersebut.',
      keyTerms: ['Nakirah', 'Ma’rifah', 'Dhamir', '‘Alam', 'Isyarah', 'Maushul', 'Dzul Adah', 'Mudhaf'],
      mustRemember: [
        'Urutan kekuatan 6 Ma’rifah: Dhamir → ‘Alam → Isyarah → Maushul → ber-Al → Mudhaf.',
        'Mudhaf ke Nakirah (غُلَامُ رَجُلٍ) hukumnya tetap Nakirah.',
      ],
      preQuizChecklist: ['Siap membedakan Isim Nakirah dan menentukan peringkat Ma’rifah secara tepat.'],
    },
  },

  'mutammimah-dhamir': {
    chapterId: 'mutammimah-dhamir',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 21–24 (Bab adh-Dhamir: Mustatir, Bariz Muttashil, & Munfashil)',
    subTopics: [
      { id: 'n12-dhamir-mustatir', title: 'Dhamir Mustatir Wajib vs Mustatir Jaiz', sectionKey: 'B' },
      { id: 'n12-dhamir-bariz', title: 'Bariz Muttashil (Rafa’, Nashab, Jar) & Nun Wiqayah', sectionKey: 'C' },
      { id: 'n12-dhamir-munfashil', title: 'Bariz Munfashil (أَنَا..هُوَ & إِيَّايَ..إِيَّاهُ) serta Kaidah Pemisahannya', sectionKey: 'C' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 21–24 membahas secara rinci jenis Ma’rifah pertama sekaligus terkuat: Dhamir (kata ganti untuk Mutakallim/pembicara, Mukhathab/lawan bicara, dan Ghaib/pihak ketiga), lengkap dengan pembagian Mustatir (tersembunyi) serta Bariz Muttashil dan Munfashil.',
      importance:
        'Hampir setiap Fi’il dalam kalimat Arab mengandung Dhamir sebagai Fa’il atau Maf’ulnya. Mengetahui kapan Dhamir wajib disembunyikan (Mustatir Wajib), kapan boleh diganti Isim Zhahir (Mustatir Jaiz), dan kapan harus ditulis terpisah dengan إِيَّا (إِيَّاكَ نَعْبُدُ) mencegah kesalahan fatal i’rab dan terjemah.',
      disciplineRelation:
        'Menjadi inti saat mengidentifikasi Fa’il Dhamir (Hal. 31–33), Maf’ul Dhamir (Hal. 54–55), Dhamir ‘A’id di Maushul/Khabar/Na’at/Hal, serta aturan ‘Athaf pada Dhamir.',
      prerequisites: ['Menguasai tasrif fi’il dasar (Amtsilah Bab 33–44) dan definisi Mabni.'],
    },
    konsepDasar: {
      summary: 'Semua Dhamir berstatus Mabni dan dibagi dua secara penampakan: Mustatir (tidak tertulis; terbagi Wajib vs Jaiz) dan Bariz (tertulis jelas; terbagi Muttashil bersambung vs Munfashil terpisah).',
      terms: [
        {
          termArabic: 'الْمُسْتَتِرُ وُجُوبًا وَجَوَازًا',
          termIndo: 'Dhamir Mustatir Wajib vs Jaiz',
          definition: 'Mustatir Wajib ialah dhamir tersembunyi yang tempatnya TIDAK BISA digantikan isim zhahir (seperti pada Fi’il Amr tunggal أُقُمْ, Mudhari’ dengan Hamzah أَقُومُ, Nun نَقُومُ, Ta’ mukhathab تَقُومُ); sedangkan Mustatir Jaiz bisa digantikan isim zhahir (seperti زَيْدٌ يَقُومُ karena boleh زَيْدٌ يَقُومُ أَبُوهُ).',
        },
        {
          termArabic: 'الْبَارِزُ الْمُتَّصِلُ وَالْمُنْفَصِلُ',
          termIndo: 'Dhamir Bariz Muttashil vs Munfashil',
          definition: 'Muttashil tidak bisa memulai kalimat dan tidak bisa diletakkan setelah إِلَّا (seperti تاء الفاعل فِي ضَرَبْتُ atau الكاف فِي أَكْرَمَكَ/بِكَ); sedangkan Munfashil bisa memulai kalimat dan diletakkan setelah إِلَّا (Rafa’: أَنَا..هُوَ; Nashab: إِيَّايَ..إِيَّاهُ).',
        },
        {
          termArabic: 'نُونُ الْوِقَايَةِ',
          termIndo: 'Nun Wiqayah (Penjaga Fi’il)',
          definition: 'Huruf Nun berkasrah yang wajib menyertai Fi’il sebelum Ya’ Mutakallim (أَكْرَمَنِي / يُكْرِمُنِي) agar akhir fi’il tidak berubah menjadi kasrah karena penyesuaian dengan Ya’.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n12-rule-1',
        title: 'Kaidah Memilih Mustatir Wajib vs Jaiz serta Aturan Muttashil-Munfashil',
        statement: 'لَا يَجُوزُ الْعُدُولُ إِلَى الْمُنْفَصِلِ إِلَّا إِذَا تَعَذَّرَ الْمُتَّصِلُ، وَالْمُسْتَتِرُ إِمَّا وَاجِبٌ (فِي أَفْعُلُ وَنَفْعُلُ وَتَفْعُلُ وَافْعَلْ) أَوْ جَائِزٌ (فِي نَحْوِ زَيْدٌ يَقُومُ).',
        simpleExplanation: 'Bahasa Arab selalu memprioritaskan bentuk terikat (Muttashil) selama masih memungkinkan! Oleh karena itu, dilarang mengatakan ضَرَبَ إِيَّاكَ jika bisa mengatakan ضَرَبَكَ. Bentuk terpisah (إِيَّاكَ / أَنَا) baru dipakai apabila sambungan tidak mungkin dilakukan—misalnya karena Dhamir diletakkan di awal untuk penegasan (إِيَّاكَ نَعْبُدُ), jatuh sesudah إِلَّا (وَقَضَى رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ), atau terpisah dari amilnya.',
        formingElements: [
          'Mustatir Wajib (4 tempat utama di bab dhamir): Fi’il Amr tunggal mudzakkar (قُمْ = أَنْتَ), Mudhari’ berawalan Hamzah (أَقُومُ = أَنَا), Nun (نَقُومُ = نَحْنُ), dan Ta’ Mukhathab tunggal (تَقُومُ = أَنْتَ)',
          'Mustatir Jaiz: Madhi untuk Ghaib/Ghaibah (زَيْدٌ قَامَ، هِنْدٌ قَامَتْ) dan Mudhari’nya (يَقُومُ، تَقُومُ غائب)',
          'Muttashil hanya 3 kelompok mahal: (1) Hanya Rafa’ (تُ، تَ، تِ، نا، الف/واو/ياء/نون النسوة); (2) Bersama Nashab & Jar (ي، ك، هـ); (3) Bersama Rafa’, Nashab, Jar (نَا -> رَبَّنَا إِنَّنَا سَمِعْنَا)',
          'Munfashil hanya ada di Rafa’ (12 lafaz: أَنَا..هُنَّ) dan Nashab (12 lafaz: إِيَّايَ..إِيَّاهُنَّ) — tidak ada Munfashil untuk Jar!',
        ],
        processOrReason: 'Karena kata ganti terpisah pada posisi Jar tidak pernah dibutuhkan (huruf jar atau mudhaf selalu bisa langsung menggandeng dhamir muttashil), maka Munfashil khusus untuk Rafa’ dan Nashab saja.',
        applicationConditions: 'Ingat posisi كَافُ الْخِطَابِ dan هَاءُ الْغَيْبَةِ bila bersambung ke Fi’il atau Inna berarti mahal Nashab (أَكْرَمَكَ / إِنَّهُ), bila bersambung ke Isim atau Huruf Jar berarti mahal Jar (غُلَامُكَ / بِهِ).',
        exceptions: 'Pada kasus dua Maf’ul di mana keduanya Dhamir seperti أَعْطَيْتُكَهُ atau سَلْنِيهِ (sama-sama muttashil boleh) atau dibolehkan munfashil (أَعْطَيْتُكَ إِيَّاهُ); dan pada خَبَرُ كَانَ (كُنْتَهُ / كُنْتَ إِيَّاهُ) menurut rincian kitab.',
        relationToOtherTopics: 'Kata نَا dalam ayat رَبَّنَا إِنَّنَا سَمِعْنَا membuktikan keistimewaan satu lafaz yang berkedudukan Jar (رَبَّنَا), Nashab (إِنَّنَا), sekaligus Rafa’ (سَمِعْنَا)!',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'رَبَّنَا إِنَّنَا سَمِعْنَا',
        translation: 'Ya Tuhan kami, sesungguhnya kami telah mendengar.',
        focusPart: 'Tiga fungsi نَا dalam tiga kata berurutan',
        analysis: 'رَبَّنَا (نَا mahal Jar sebagai Mudhaf Ilaih), إِنَّنَا (نَا mahal Nashab sebagai Isim Inna), سَمِعْنَا (نَا mahal Rafa’ sebagai Fa’il).',
      },
      {
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ / أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ',
        translation: 'Hanya kepada Engkaulah kami menyembah dan mohon pertolongan / agar kamu tidak menyembah selain Dia.',
        focusPart: 'إِيَّاكَ dan إِيَّاهُ (Munfashil Nashab)',
        analysis: 'Wajib memakai Dhamir Munfashil إِيَّا karena dikedepankan untuk pembatasan makna (Hashr) atau jatuh setelah إِلَّا.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membedah Dhamir dalam sebuah kata kerja atau kalimat:',
      steps: [
        'Jika melihat huruf dhamir tertulis: pisahkan apakah menyatu di kata (Muttashil) atau berdiri sendiri (Munfashil).',
        'Untuk Muttashil, tentukan kedudukannya dari kata tempat ia menempel: pada Fi’il (تُ/وَا/نَ/ا/يُ/نَا fa’il = Rafa’; كَ/هُ/نِي maf’ul = Nashab), pada Huruf Nasikh = Nashab, pada Isim/Huruf Jar = Jar.',
        'Jika tidak terlihat dhamir tertulis pada Fi’il yang butuh subjek -> perkirakan Dhamir Mustatir, lalu cek apakah Mustatir Wajib (أَقُومُ، نَقُومُ، تَقُومُ، قُمْ) atau Jaiz (زَيْدٌ قَامَ / يَقُومُ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan klasifikasi Dhamir halaman 21–24 Mutammimah:',
      tables: [
        {
          title: 'Matriks Lengkap Pembagian Dhamir (Hal. 21–24)',
          headers: ['Kategori', 'Sub-Jenis', 'Tempat / Contoh', 'Mahal I’rab'],
          rows: [
            ['Mustatir Wajib', 'Tak tergantikan Isim Zhahir', 'أَفْعُلُ، نَفْعُلُ، تَفْعُلُ، افْعَلْ', 'Rafa’ (Fa’il / Na’ibul Fa’il)'],
            ['Mustatir Jaiz', 'Bisa diganti Isim Zhahir', 'زَيْدٌ قَامَ / يَقُومُ / هِنْدٌ تَقُومُ', 'Rafa’'],
            ['Bariz Muttashil (Khusus Rafa’)', '5 jenis dhamir Fa’il', 'ضَرَبْتُ، ضَرَبَا، ضَرَبُوا، تَضْرِبِينَ، ضَرَبْنَ', 'Rafa’ saja'],
            ['Bariz Muttashil (Nashab/Jar)', 'ي، ك، هـ (+ نَا semua 3)', 'أَكْرَمَكَ / غُلَامُكَ / بِكَ', 'Nashab (fi’il/inna) & Jar (isim/huruf jar)'],
            ['Bariz Munfashil (Rafa’)', '12 lafaz berdiri sendiri', 'أَنَا، نَحْنُ، أَنْتَ.. هُوَ.. هُنَّ', 'Rafa’ (Mubtada’/Fa’il pasca إِلَّا)'],
            ['Bariz Munfashil (Nashab)', '12 lafaz berawalan إِيَّا', 'إِيَّايَ، إِيَّانَا، إِيَّاكَ.. إِيَّاهُنَّ', 'Nashab (Maf’ul dikedepankan/pasca إِلَّا)'],
          ],
          takeaway: 'Dhamir Bariz Munfashil TIDAK PERNAH memiliki bentuk untuk mahal Jar.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai dhamir munfashil di tempat muttashil (ضَرَبْتُ أَنْتَ sebagai maf’ul) atau menulis أَكْرَمِي tanpa Nun Wiqayah',
        whyItHappens: 'Melanggar asas prioritas Muttashil dan melupakan Nun penjaga fi’il.',
        correctForm: 'ضَرَبْتُكَ dan أَكْرَمَنِي',
        howToAvoid: 'Gunakan Munfashil hanya saat Muttashil mustahil disambung; tambahkan Nun Wiqayah (نِـ) di antara fi’il dan Ya’ Mutakallim.',
      },
    ],
    ringkasan: {
      coreRule: 'Dhamir adalah Ma’rifah terkuat dan seluruhnya Mabni; terbagi Mustatir (Wajib/Jaiz) dan Bariz (Muttashil vs Munfashil pada Rafa’/Nashab saja), dengan syarat memakai Muttashil selama masih memungkinkan.',
      keyTerms: ['Mustatir Wajib', 'Mustatir Jaiz', 'Bariz Muttashil', 'Bariz Munfashil', 'Nun Wiqayah', 'Mahal I’rab'],
      mustRemember: [
        'Ayat رَبَّنَا إِنَّنَا سَمِعْنَا menunjukkan نَا bisa menempati posisi Jar, Nashab, dan Rafa’.',
        'Munfashil hanya berlaku untuk Rafa’ (أَنَا..هُوَ) dan Nashab (إِيَّايَ..إِيَّاهُ).',
      ],
      preQuizChecklist: ['Siap membedakan Mustatir Wajib vs Jaiz serta memilih Muttashil vs Munfashil sesuai kaidah kitab.'],
    },
  },
};

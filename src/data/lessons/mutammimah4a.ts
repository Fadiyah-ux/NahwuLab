import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_4A: Record<string, ChapterLearningModule> = {
  'mutammimah-irab-afal': {
    chapterId: 'mutammimah-irab-afal',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 73–74 (Bab al-Af’al: Mabni Madhi, Mabni Amr, & I’rab Mudhari’)',
    subTopics: [
      { id: 'n44-afal-madhi', title: 'Hukum Mabni Fi’il Madhi: Fathah, Dhommah (Wawu Jamak), & Sukun (Dhamir Rafa’ Mutaharrik)', sectionKey: 'B' },
      { id: 'n44-afal-amr', title: 'Hukum Mabni Fi’il Amr atas Tanda Jazm Mudhari’-nya (Sukun, Hadzf ‘Illat, Hadzf Nun, & Fathah)', sectionKey: 'C' },
      { id: 'n44-afal-mudhari', title: 'Fi’il Mudhari’ Mu’rab oleh Tajarrud vs Dua Kondisi Mabni (Nun Taukid Mubasyirah & Nun Niswah)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 73–74 membuka bagian khusus kata kerja (Bab al-Af’al) dengan merinci seluruh hukum Bina’ pada Fi’il Madhi dan Amr serta kapan Fi’il Mudhari’ berhukum Mu’rab vs Mabni.',
      importance:
        'Mengapa kita membaca يَرْضَعْنَ (sukun) pada وَالْوَالِدَاتُ يُرْضِعْنَ namun membaca لَيُسْجَنَنَّ (fathah) dan لَاتَتَّبِعَانِّ (tetap Mu’rab meski ada Nun Taukid!) dalam Al-Qur’an? Seluruh kaidah tepat dari pertanyaan-pertanyaan klasik tersebut ada di bab ini!',
      disciplineRelation:
        'Menjadi fondasi bagi Bab Nawashib (Hal. 74–77) dan Jawazim (Hal. 77–79) tepat sesudahnya.',
      prerequisites: ['Menguasai tanda Jazm Fi’il Mudhari’ (Hal. 11–12) dan tasrif Amtsilah Lughawi (Bab 33–42).'],
    },
    konsepDasar: {
      summary: 'Fi’il terbagi tiga: Madhi (selalu Mabni Fathah/Dhommah/Sukun), Amr (selalu Mabni atas tanda jazm mudhari’-nya: Sukun, Hadzf ‘Illat, Hadzf Nun, atau Fathah bersama Nun Taukid), dan Mudhari’ (selalu Mu’rab kecuali bersambung langsung dengan Nun Taukid -> Mabni Fathah, atau Nun Niswah -> Mabni Sukun).',
      terms: [
        {
          termArabic: 'مَبْنِيٌّ عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ',
          termIndo: 'Kaidah Baku Bina’ Fi’il Amr',
          definition: 'Amr mabni Sukun bila mudhari’nya shahih (اِضْرِبْ), Hadzf Harf ‘Illat bila mu’tal (اِخْشَ، اُغْزُ، اِرْمِ), Hadzf Nun bila bersambung Alif/Wawu/Ya’ (اِضْرِبَا، اِضْرِبُوا، اِضْرِبِي), dan Fathah bila bertemu Nun Taukid mubasyirah (اِضْرِبَنَّ).',
        },
        {
          termArabic: 'نُونُ التَّوْكِيدِ الْمُبَاشِرَةُ وَنُونُ النِّسْوَةِ',
          termIndo: 'Dua Penyebab Mabninya Fi’il Mudhari’',
          definition: 'Mudhari’ hanya Mabni di 2 tempat: (1) Mabni Fathah bila bersambung LANGSUNG (Mubasyirah) dengan Nun Taukid tanpa pemisah Alif/Wawu/Ya’ (لَيُسْجَنَنَّ); (2) Mabni Sukun bersama Nun Niswah (وَالْوَالِدَاتُ يُرْضِعْنَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n44-rule-1',
        title: 'Membedakan Mudhari’ Mabni vs Mu’rab Taqdiri saat Bertemu Nun Taukid + Dhamir',
        statement: 'وَالْمُضَارِعُ مُعْرَبٌ مَا لَمْ تَتَّصِلْ بِهِ نُونُ التَّوْكِيدِ اتِّصَالًا مُبَاشِرًا فَيُبْنَى عَلَى الْفَتْحِ، أَوْ نُونُ النِّسْوَةِ فَيُبْنَى عَلَى السُّكُونِ.',
        simpleExplanation: 'Perhatikan ketelitian kitab Mutammimah: Fi’il Mudhari’ menjadi Mabni Fathah HANYA apabila Nun Taukid langsung menyentuh huruf akhir kata kerja (seperti لَيَنْبَذَنَّ، لَيُسْجَنَنَّ). Apabila antara kata kerja dan Nun Taukid ada pemisah berupa Alif Tatsniyah (وَلَا تَتَّبِعَانِّ)، Wawu Jamak yang dibuang karena Iltiqa’us Sakinain (لَتُبْلَوُنَّ / فَلَا تَمُوتُنَّ), atau Ya’ Mukhathabah yang dibuang (فَإِمَّا تَرَيِنَّ), maka Mudhari’ tersebut TETAP MU’RAB (di-rafa’ dengan Nun yang dibuang karena bertumpuknya 3 Nun, bukan Mabni!). Adapun saat Mudhari’ bebas dari amil nashab maupun jazm (Tajarrud), hukumnya Marfu’.',
        formingElements: [
          'Madhi Mabni: Fathah zhahir/muqaddar (ضَرَبَ، رَمَى), Dhommah dengan Wawu Jamak (ضَرَبُوا), Sukun dengan Dhamir Rafa’ Mutaharrik (ضَرَبْتُ، ضَرَبْنَا، ضَرَبْنَ)',
          'Mudhari’ Mu’rab (Tajarrud): يَضْرِبُ، يَفْعَلُونَ (kecuali kemasukan Nashib/Jazim)',
          'Mudhari’ Mabni: لَيُسْجَنَنَّ (Fathah), يَضْرِبْنَ (Sukun)',
        ],
        processOrReason: 'Karena Nun Taukid yang terpisah oleh Alif/Wawu/Ya’ tidak menyatu langsung ke akar akhir fi’il, sehingga fi’ilnya mempertahankan status Mu’rab dengan Nun alamat rafa’ yang dibuang untuk mencegah bertemunya tiga huruf Nun berturut-turut.',
        applicationConditions: 'Ingat amil yang merafa’kan Mudhari’ menurut pendapat ashah Bashrah ialah Amil Maknawi berupa Tajarrud (sunyi dari penashab dan penjazm).',
        relationToOtherTopics: 'Kata فَعَالِ seperti نَزَالِ atau أَمِينَ tergolong Isim Fi’il Amr (bukan Fi’il Amr sejati) yang dibahas pada Hal. 92.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَلَيَكُونًا مِنَ الصَّاغِرِينَ / وَالْوَالِدَاتُ يُرْضِعْنَ / وَلَا تَتَّبِعَانِّ سَبِيلَ الَّذِينَ لَا يَعْلَمُونَ',
        translation: 'Dan sungguh ia akan menjadi termasuk orang-orang hina / Para ibu hendaklah menyusukan / Dan jangan sekali-kali kalian berdua mengikuti jalan orang yang tidak tahu.',
        focusPart: 'لَيَكُونًا (Mabni Fathah), يُرْضِعْنَ (Mabni Sukun), تَتَّبِعَانِّ (tetap Mu’rab!)',
        analysis: 'لَيَكُونًا Mabni fathah karena Nun Taukid Khafifah langsung menempel; يُرْضِعْنَ Mabni sukun karena Nun Niswah; تَتَّبِعَانِّ tetap Mu’rab Majzum (hadzf Nun alamat rafa’) karena antara fi’il dan Nun Taukid dipisahkan Alif Tatsniyah!',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi status Mabni/Mu’rab setiap jenis Fi’il:',
      steps: [
        'Madhi -> selalu Mabni (Fathah bila asli, Dhommah jika + Wawu Jamak, Sukun jika + تُ/نَا/نَ).',
        'Amr -> selalu Mabni (ambil bentuk Mudhari’ Majzumnya: sukun, buang ‘illat, atau buang Nun).',
        'Mudhari’ -> cek akhiran Nun Niswah (Mabni Sukun) atau Nun Taukid tanpa pemisah (Mabni Fathah); selain itu Mu’rab (Rafa’ jika sunyi amil, Nashab/Jazm jika ada amil).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks I’rab & Bina’ Ketiga Jenis Fi’il (Hal. 73–74):',
      tables: [
        {
          title: 'Hukum Bina’ & I’rab Fi’il (Hal. 73–74)',
          headers: ['Jenis Fi’il', 'Hukum', 'Rincian Tanda / Syarat'],
          rows: [
            ['Madhi', 'Selalu Mabni', 'Fathah (asal/رَمَى taqdir), Dhommah (ضَرَبُوا), Sukun (ضَرَبْتُ/نَا/نَ)'],
            ['Amr', 'Selalu Mabni', 'Sukun (اِضْرِبْ), Hadzf ‘Illat (اُرْمِ), Hadzf Nun (اِضْرِبُوا), Fathah (اِضْرِبَنَّ)'],
            ['Mudhari’', 'Asalnya Mu’rab', 'Mabni hanya di 2 hal: Nun Taukid langsung (Fathah) & Nun Niswah (Sukun)'],
          ],
          takeaway: 'Adanya Alif/Wawu/Ya’ di antara Mudhari’ dan Nun Taukid (تَتَّبِعَانِّ/لَتُبْلَوُنَّ) menjaga fi’il tetap Mu’rab.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap لَتُبْلَوُنَّ / تَتَّبِعَانِّ Mabni fathah karena ada Nun Taukid, atau membaca أُدْعُو dengan menetapkan Wawu',
        whyItHappens: 'Melupakan syarat "langsung tanpa pemisah" (Mubasyirah) pada Nun Taukid serta melupakan hadzf ‘illat pada Fi’il Amr.',
        correctForm: 'تَتَّبِعَانِّ tetap Mu’rab; Fi’il Amr dari يَدْعُو adalah اُدْعُ (buang Wawu)',
        howToAvoid: 'Cek apakah ada Alif/Wawu/Ya’ tersembunyi sebelum Nun Taukid; dan bentuk Amr langsung dari bentuk Majzumnya.',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Madhi selalu Mabni (Fathah/Dhommah/Sukun), Fi’il Amr selalu Mabni atas tanda jazm mudhari’nya, dan Fi’il Mudhari’ Mu’rab (oleh Tajarrud saat Rafa’) kecuali bersambung langsung dengan Nun Taukid (Mabni Fathah) atau Nun Niswah (Mabni Sukun).',
      keyTerms: ['Mabni Madhi', 'Mabni Amr', 'Tajarrud', 'Nun Taukid Mubasyirah', 'Nun Niswah'],
      mustRemember: [
        'Kaidah Fi’il Amr: الأَمْرُ مَبْنِيٌّ عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ.',
        'Mudhari’ bersambung Alif/Wawu/Ya’ sebelum Nun Taukid tetap berstatus Mu’rab.',
      ],
      preQuizChecklist: ['Siap menentukan tanda Mabni Madhi/Amr serta membedakan Mudhari’ Mu’rab vs Mabni.'],
    },
  },

  'mutammimah-nawashib': {
    chapterId: 'mutammimah-nawashib',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 74–77 (Fashl: Nawashib al-Mudhari’ — 4 Langsung & 6 via أَنْ Mudhmarah)',
    subTopics: [
      { id: 'n45-naw-4langsung', title: 'Empat Penashab Langsung (أَنْ, لَنْ, إِذَنْ, كَيْ) & Syarat Masing-masing', sectionKey: 'B' },
      { id: 'n45-naw-jaiz', title: 'Penashab via أَنْ Mudhmarah Jawazan (Lam Ta’lil & ‘Athaf ke Isim Khalish)', sectionKey: 'C' },
      { id: 'n45-naw-wajib', title: 'Lima Tempat Wajib أَنْ Mudhmarah (Lam Juhud, أَوْ, حَتَّى, Fa’ Sababiyyah, Wawu Ma’iyyah)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 74–77 menguraikan 10 perangkat penashab Fi’il Mudhari’ menurut pembagian teliti Kufah/Mutammimah: empat huruf yang menashabkan secara langsung (أَنْ، لَنْ، إِذَنْ، كَيْ) serta enam situasi penashaban melalui huruf أَنْ yang tersembunyi (Mudhmarah) secara Jaiz maupun Wajib.',
      importance:
        'Kesalahan paling umum dalam membaca nash Al-Qur’an dan kitab fiqih ialah kapan sesudah لِـ atau حَتَّى atau فـ / وـ dibaca Fathah (Nashab) vs kapan dibaca Dhommah (Rafa’) — misalnya membedakan antara Lam Ta’lil vs Lam Juhud (لَمْ يَكُنِ اللَّهُ لِيَغْفِرَ لَهُمْ), atau menguji 3 syarat إِذَنْ dan 9 syarat Thalab Mahdh pada Fa’ Sababiyyah!',
      disciplineRelation:
        'Menghubungkan tanda Nashab Mudhari’ (Hal. 9) dengan Bab Jawazim (Hal. 77–79).',
      prerequisites: ['Menguasai 9 jenis Thalab dan perbedaan Isim Khalish vs Isim Tafdhil.'],
    },
    konsepDasar: {
      summary: 'Menurut sistem penyusunan kitab, 4 huruf menashabkan Mudhari’ secara langsung apabila syaratnya terpenuhi (أَنْ bukan sesudah ‘Ilm/Zhann, لَنْ, إِذَنْ dengan 3 syarat, كَيْ bersama Lam takdir/lafzhi), sedangkan sisanya menashabkan lewat أَنْ Mudhmarah (Jaiz pada Lam Ta’lil & ‘Athaf ke Isim Khalish; Wajib pada Lam Juhud, أَوْ, حَتَّى, Fa’ Sababiyyah, dan Wawu Ma’iyyah).',
      terms: [
        {
          termArabic: 'أَنْ الْمُضْمَرَةُ جَوَازًا وَوُجُوبًا',
          termIndo: 'Huruf أَنْ Tersimpan (Jaiz vs Wajib)',
          definition: 'Bila tidak mungkin dinashabkan langsung oleh kata depan (seperti huruf jar لِـ، حَتَّى atau huruf athaf وَ، فَـ، أَوْ), ulama Bashrah & Mutammimah menetapkan penashab aslinya adalah أَنْ yang disembunyikan di antara huruf tersebut dan Fi’il Mudhari’.',
        },
        {
          termArabic: 'لَامُ الْجُحُودِ وَفَاءُ السَّبَبِيَّةِ',
          termIndo: 'Lam Juhud & Fa’ Sababiyyah',
          definition: 'Lam Juhud ialah Lam yang didahului نفي kepada كَانَ / يَكُونُ (مَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ / لَمْ يَكُنِ اللَّهُ لِيَغْفِرَ لَهُمْ); Fa’ Sababiyyah ialah Fa’ pengakibat yang didahului Nafi Mahdh atau 8 jenis Thalab (perintah, larangan, doa, tanya, anjuran, harapkan, tawarkan, tamanni).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n45-rule-1',
        title: 'Syarat Khusus أَنْ, إِذَنْ, كَيْ serta Lima Tempat Wajib أَنْ Mudhmarah',
        statement: 'نَوَاصِبُ الْمُضَارِعِ أَرْبَعَةٌ بِنَفْسِهَا (أَنْ، لَنْ، إِذَنْ، كَيْ) وَسِتَّةٌ بِإِضْمَارِ أَنْ بَعْدَهَا (جَوَازًا بَعْدَ لَامِ كَيْ وَالْعَطْفِ، وَوُجُوبًا بَعْدَ لَامِ الْجُحُودِ وَأَوْ وَحَتَّى وَفَاءِ السَّبَبِيَّةِ وَوَاوِ الْمَعِيَّةِ).',
        simpleExplanation: 'Cermati rincian syarat dari masing-masing penashab agar tidak terjebak: (1) أَنْ menashabkan HANYA jika tidak didahului kata kerja yakin/ilmu (أَنْ عَلِمَ أَنْ سَيَكُونُ = أَنْ Mukhaffafah, Mudhari’nya tetap MARFU’!); bila didahului kata kerja sangkaan (ظَنَّ/حَسِبَ) boleh dua wajah (حَسِبُوا أَلَّا تَكُونَ/تَكُونُ فِتْنَةٌ). (2) إِذَنْ wajib memenuhi 3 syarat: berada di awal kalimat jawab (shadr), fi’ilnya bermakna masa depan (istiqbal), dan bersambung langsung dengan fi’ilnya tanpa pemisah (kecuali sumpah / لا nafi: إِذَنْ وَاللَّهِ أُكْرِمَكَ). (3) كَيْ wajib didahului Lam Ta’lil secara lafaz (لِكَيْلَا تَأْسَوْا) atau takdir. (4) Lam Ta’lil (لِيَغْفِرَ لَكَ اللَّهُ) menashabkan dengan أَنْ Mudhmarah Jawazan (boleh menampakkan أَنْ: لِئَلَّا يَكُونَ لِلنَّاسِ). (5) Lima tempat WAJIB menyembunyikan أَنْ (terlarang memunculkannya!): pasca Lam Juhud (وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ), pasca أَوْ bermakna إِلَى أَنْ/إِلَّا أَنْ (لَأَسْتَسْهِلَنَّ الصَّعْبَ أَوْ أُدْرِكَ الْمُنَى), pasca حَتَّى bermakna waktu akan datang (لَنْ نَبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّى يَرْجِعَ إِلَيْنَا مُوسَى — bila bermakna waktu sekarang/lampau wajib RAFA’: مَرِضَ حَتَّى لَا يَرْجُونَهُ!), serta pasca Fa’ Sababiyyah & Wawu Ma’iyyah setelah Nafi Mahdh / Thalab Mahdh (لَا يُقْضَى عَلَيْهِمْ فَيَمُوتُوا / وَلَا تَطْغَوْا فِيهِ فَيَحِلَّ عَلَيْكُمْ غَضَبِي).',
        formingElements: [
          '3 Syarat إِذَنْ: awal kalimat jawab + makna masa depan + tak terpisah selain Qasam/لا',
          'Jaiz أَنْ Mudhmarah (2): Lam Ta’lil (لِئَلَّا) & ‘Athaf pada Isim Khalish dengan وَ/فَـ/ثُمَّ/أَوْ',
          'Wajib أَنْ Mudhmarah (5): (1) Lam Juhud (pasca مَا كَانَ / لَمْ يَكُنْ), (2) أَوْ (= sampai/kecuali), (3) حَتَّى (= sampai/agar masa depan), (4) Fa’ Sababiyyah (pasca Nafi/Thalab Mahdh), (5) Wawu Ma’iyyah (pasca Nafi/Thalab Mahdh)',
        ],
        processOrReason: 'Karena Thalab tidak boleh berupa Isim Fi’il maupun Masdar (harus Thalab Mahdh lewat Fi’il/Istifham/dll), maka ungkapan seperti صَهٍ فَأُحْسِنُ إِلَيْكَ harus dibaca RAFA’, bukan Nashab dengan Fa’ Sababiyyah!',
        applicationConditions: 'Nafi Mahdh artinya nafi murni tanpa dibatalkan oleh إِلَّا; bila dibatalkan oleh إِلَّا (مَا تَأْتِينَا إِلَّا فَتُحَدِّثُنَا), Fa’ tidak menashabkan melainkan Rafa’.',
        relationToOtherTopics: 'Untuk syarat "sumpah tidak mendahului Fa’ Sababiyyah" dan perbedaan makna حَتَّى istiqbal vs hal, pastikan melihat konteks waktu kalimat.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ / حَتَّى يَرْجِعَ إِلَيْنَا مُوسَى / لَا يُقْضَى عَلَيْهِمْ فَيَمُوتُوا / وَلُبْسُ عَبَاءَةٍ وَتَقَرَّ عَيْنِي',
        translation: 'Allah tidak akan mengazab mereka / hingga Musa kembali kepada kami / mereka tidak dibinasakan sehingga mati / dan mengenakan jubah sederhana lalu tenang hatiku.',
        focusPart: 'لِيُعَذِّبَهُمْ (Lam Juhud), حَتَّى يَرْجِعَ, فَيَمُوتُوا (Hadzf Nun), وَتَقَرَّ (‘Athaf Isim Khalish)',
        analysis: 'لِيُعَذِّبَ manshub via أَنْ wajib pasca Lam Juhud (didahului مَا كَانَ); يَرْجِعَ manshub karena masa depan; فَيَمُوتُوا manshub Hadzf Nun pasca Fa’ Sababiyyah sesudah Nafi Mahdh; تَقَرَّ manshub dengan أَنْ Mudhmarah Jawazan karena di-athaf-kan ke Isim Khalish لُبْسُ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Prosedur memeriksa penashab Fi’il Mudhari’:',
      steps: [
        'Cek 4 huruf langsung: أَنْ (pastikan bukan pasca ‘Ilm!), لَنْ, إِذَنْ (cek 3 syarat), كَيْ.',
        'Jika melihat لِـ + Mudhari’: cek apakah didahului مَا كَانَ / لَمْ يَكُنْ -> Lam Juhud (wajib tersembunyi أَنْ); jika tidak -> Lam Ta’lil (boleh tampak أَنْ).',
        'Jika melihat حَتَّى / أَوْ -> pastikan makna waktu masa depan (= sampai/agar/kecuali) agar Nashab; jika sudah/sedang terjadi pada حَتَّى -> Rafa’!',
        'Jika melihat فَـ / وَـ -> cek Nafi Mahdh atau 8 Thalab Mahdh di depannya dan hubungan sebab-akibat / penyertaan.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 10 Nawashib dalam Mutammimah (Hal. 74–77):',
      tables: [
        {
          title: 'Daftar 10 Penashab Mudhari’ & Syaratnya (Hal. 74–77)',
          headers: ['Kelompok', 'Perangkat', 'Syarat Utama', 'Contoh Kitab / Ayat'],
          rows: [
            ['4 Langsung', 'أَنْ، لَنْ، إِذَنْ، كَيْ', 'أَنْ tanpa ‘Ilm; إِذَنْ 3 syarat; كَيْ bermakna ta’lil', 'لَنْ تَنَالُوا / إِذَنْ أُكْرِمَكَ / لِكَيْلَا تَأْسَوْا'],
            ['2 Jaiz Mudhmarah', 'Lam Ta’lil & ‘Athaf Isim Khalish', 'Boleh menampakkan أَنْ', 'لِيَغْفِرَ لَكَ / وَلُبْسُ عَبَاءَةٍ وَتَقَرَّ عَيْنِي'],
            ['5 Wajib Mudhmarah', 'Lam Juhud, أَوْ, حَتَّى, Fa’ Sababiyyah, Wawu Ma’iyyah', 'Juhud (مَا كَانَ); أَوْ (إِلَى/إِلَّا); حَتَّى (istiqbal); Fa’/Wawu (Nafi/Thalab Mahdh)', 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ / حَتَّى يَرْجِعَ / فَيَمُوتُوا'],
          ],
          takeaway: 'Perbedaan antara Lam Ta’lil dan Lam Juhud ialah Lam Juhud selalu diawali oleh نفي pada كَانَ atau يَكُونُ dan haram menampakkan أَنْ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menashabkan mudhari’ setelah أَنْ yang didahului عَلِمَ (عَلِمَ أَنْ سَيَكُونَ), atau menashabkan setelah صَهٍ فَأُحْسِنَ',
        whyItHappens: 'Lupa bahwa أَنْ pasca ‘Ilm adalah Mukhaffafah (bukan Nashibah) dan Isim Fi’il (صَهٍ) bukan Thalab Mahdh.',
        correctForm: 'عَلِمَ أَنْ سَيَكُونُ (Marfu’) dan صَهٍ فَأُحْسِنُ (Marfu’)',
        howToAvoid: 'Cek dua saringan tersebut: ada عَلِمَ/يَقِين = أَنْ Mukhaffafah; Thalab harus dari Fi’il/Istifham/dll (bukan Isim Fi’il).',
      },
    ],
    ringkasan: {
      coreRule: 'Sepuluh penashab Mudhari’ terbagi 4 penashab langsung (أَنْ، لَنْ، إِذَنْ، كَيْ) dan 6 melalui أَنْ Mudhmarah (2 Jaiz: Lam Ta’lil & ‘Athaf Isim Khalish; 5 Wajib: Lam Juhud, أَوْ, حَتَّى, Fa’ Sababiyyah, & Wawu Ma’iyyah setelah Nafi/Thalab Mahdh).',
      keyTerms: ['Nawashib 10', 'أَنْ Mukhaffafah vs Nashibah', 'Syarat إِذَنْ', 'Lam Juhud', 'Fa’ Sababiyyah', 'Thalab Mahdh'],
      mustRemember: [
        'Tiga syarat إِذَنْ: di awal jawab, bermakna masa depan, dan bersambung langsung (hanya boleh disela sumpah/لا).',
        'حَتَّى hanya menashabkan bila bermakna masa depan; bila waktu sedang/lampau wajib dibaca Rafa’.',
      ],
      preQuizChecklist: ['Siap membedakan ke-10 penashab beserta seluruh syarat khusus dan pembatalnya.'],
    },
  },

  'mutammimah-jawazim': {
    chapterId: 'mutammimah-jawazim',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 77–79 (Fashl: Jawazim al-Mudhari’ — 18 Perangkat & Fa’ Jawab)',
    subTopics: [
      { id: 'n46-jaw-1fiil', title: 'Tujuh Penjazm Satu Fi’il (لَمْ، لَمَّا، أَلَمْ، أَلَمَّا، Lam Amr/Doa, Laa Nahyi/Doa)', sectionKey: 'B' },
      { id: 'n46-jaw-2fiil', title: 'Sebelas Penjazm Dua Fi’il / Syarat & Jawab (إِنْ، مَنْ، مَا، مَهْمَا، إِذْمَا، أَيٌّ، مَتَى..)', sectionKey: 'C' },
      { id: 'n46-jaw-farabithah', title: 'Kapan Jawab Syarat Wajib Memakai Fa’ Rabithah (اِسْمِيَّةٌ طَلَبِيَّةٌ...)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 77–79 mengupas 18 perangkat penjazm Fi’il Mudhari’ (Jawazim): tujuh huruf penjazm satu fi’il serta sebelas perangkat penjazm dua fi’il (Fi’il Syarat dan Jawab Syarat), berikut kaidah kapan Jawab Syarat wajib diawali huruf فـ (Fa’ Rabithah / Al-Jaza’).',
      importance:
        'Setiap membaca ayat bersyarat seperti وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا atau وَإِنْ تَعُودُوا نَعُدْ atau وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ, struktur dual-fi’il dan kapan munculnya Fa’ pengikat di awal Jawab Syarat seluruhnya diikat oleh bait kaidah terkenal yang dijelaskan tuntas di halaman 77–79 ini!',
      disciplineRelation:
        'Menyempurnakan Bab Af’al (Hal. 73–79) tepat sebelum memasuki seluruh Bab Tawabi’ (Hal. 79–89).',
      prerequisites: ['Menguasai dua tanda Jazm (Sukun dan Hadzf) pada Hal. 11–12.'],
    },
    konsepDasar: {
      summary: 'Jawazim berjumlah 18 (ditambah كَيْفَمَا pada syair/Kufah): 7 menjazmkan 1 fi’il saja dan seluruhnya Huruf; 11 menjazmkan 2 fi’il sekaligus (Fi’il Syarat + Jawab Syarat), yang seluruhnya Isim KECUALI إِنْ dan إِذْمَا (keduanya Huruf).',
      terms: [
        {
          termArabic: 'الْجَوَازِمُ لِفِعْلٍ وَاحِدٍ وَلِفِعْلَيْنِ',
          termIndo: 'Penjazm 1 Fi’il vs Penjazm 2 Fi’il',
          definition: '1 Fi’il: لَمْ، لَمَّا، أَلَمْ، أَلَمَّا، Lam Amr/Doa (لِيُنْفِقْ)، Laa Nahyi/Doa (لَا تَحْزَنْ); 2 Fi’il: إِنْ، مَا، مَنْ، مَهْمَا، إِذْمَا، أَيٌّ، مَتَى، أَيَّانَ، أَيْنَ، أَنَّى، حَيْثُمَا (+ كَيْفَمَا).',
        },
        {
          termArabic: 'اقْتِرَانُ جَوَابِ الشَّرْطِ بِالْفَاءِ (اسْمِيَّةٌ طَلَبِيَّةٌ...)',
          termIndo: 'Tujuh Kondisi Jawab Syarat Wajib Ber-Fa’',
          definition: 'Apabila Jawab Syarat tidak layak dijadikan syarat langsung, wajib memakai Fa’ Rabithah (atau إِذَا Faja’iyyah khusus Jumlah Ismiyyah Mutsbatah): yakni bila Jawab berupa Jumlah Ismiyyah, Thalabiyyah, Fi’il Jamid (عَسَى/لَيْسَ), didahului مَا Nafiyah, قَدْ, لَنْ, atau السِّينُ/سَوْفَ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n46-rule-1',
        title: 'Status Huruf vs Isim pada 11 Adat Syarat serta Bait 7 Kondisi Fa’ Jawab',
        statement: 'وَالْجَوَازِمُ لِفِعْلَيْنِ إِحْدَى عَشْرَةَ أَدَاةً كُلُّهَا أَسْمَاءٌ إِلَّا إِنْ وَإِذْمَا فَحَرْفَانِ، وَإِذَا لَمْ يَصْلُحِ الْجَوَابُ أَنْ يَكُونَ شَرْطًا وَجَبَ اقْتِرَانُهُ بِالْفَاءِ.',
        simpleExplanation: 'Dari 11 penjazm dua fi’il, hanya إِنْ dan إِذْمَا yang berstatus Huruf (tanpa mahal i’rab); 9 lainnya (مَنْ، مَا، مَهْمَا، أَيٌّ، مَتَى، أَيَّانَ، أَيْنَ، أَنَّى، حَيْثُمَا) berstatus Isim yang punya kedudukan i’rab (sebagai Mubtada’, Maf’ul, atau Zharf; dan hanya أَيٌّ yang Mu’rab sedangkan sisanya Mabni!). Adapun Jawab Syarat pada dasarnya di-jazm-kan langsung bila berupa Fi’il Mudhari’ (إِنْ تَتَّقُوا اللَّهَ يَجْعَلْ لَكُمْ فُرْقَانًا) atau Madhi ber-mahal Jazm (وَإِنْ عُدْتُمْ عُدْنَا). Namun kapan pun Jawab tidak bisa langsung dijadikan kalimat syarat — terangkum dalam bait: اسْمِيَّةٌ طَلَبِيَّةٌ وَبِجَامِدٍ * وَبِمَا وَلَنْ وَبِقَدْ وَبِالتَّنْفِيسِ — maka WAJIB menyematkan Fa’ di awal Jawab, dan seluruh jumlah sesudah Fa’ ber-mahal Jazm! Juga perhatikan Jazm Jawab setelah Thalab tanpa Adat Syarat tampak (قُلْ تَعَالَوْا أَتْلُ = karena asalnya إِنْ تَأْتُوا أَتْلُ).',
        formingElements: [
          'Perbedaan لَمْ vs لَمَّا: لَمَّا menyambungkan penafian hingga saat berbicara & boleh dibuang fi’ilnya saat jeda (وَإِنْ كُلٌّ لَمَّا... / قَارَبْتُ الْمَدِينَةَ وَلَمَّا = ولما أدخلها)',
          '7 Kondisi Fa’ Jawab: (1) Ismiyyah (فَهُوَ حَسْبُهُ), (2) Thalabiyyah (فَاتَّبِعُونِي), (3) Jamid (فَعَسَى رَبِّي), (4) مَا (فَمَا لَنَا), (5) قَدْ (فَقَدْ سَرَقَ), (6) لَنْ (فَلَنْ يُكْفَرُوهُ), (7) سَـ / سَوْفَ (فَسَوْفَ يُؤْتِهِمْ)',
          'Jazm di Jawab Thalab: اُدْعُونِي أَسْتَجِبْ لَكُمْ (أَسْتَجِبْ majzum karena menjadi jawab dari Thalab اُدْعُونِي)',
        ],
        processOrReason: 'Karena kata benda (Jumlah Ismiyyah), perintah (Thalab), maupun kata kerja dengan سَـ/قَدْ/لَنْ/مَا tidak sah secara kaidah dimasuki huruf syarat إِنْ secara langsung, maka kehadiran Fa’ memisahkan bagian Jawab agar seluruh jumlah itu ber-mahal Jazm secara utuh.',
        applicationConditions: 'Khusus Jumlah Ismiyyah positif (tanpa syarat lain) boleh memakai إِذَا الفُجَائِيَّةِ sebagai pengganti Fa’ (وَإِنْ تُصِبْهُمْ سَيِّئَةٌ بِمَا قَدَّمَتْ أَيْدِيهِمْ إِذَا هُمْ يَقْنَطُونَ).',
        exceptions: 'Bila kata مَتَى atau أَيْنَ atau مَنْ dipakai untuk bertanya (Istifham) tanpa maksud syarat, tentu tidak menjazmkan dua fi’il.',
        relationToOtherTopics: 'Bandingkan Fa’ Jawab Syarat (jumlah sesudahnya bermahal Jazm) dengan Jawab Syarat Ghair Jazim seperti إِذَا / لَوْ / لَوْلَا (tidak bermahal jazm).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا / وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ / قُلْ تَعَالَوْا أَتْلُ',
        translation: 'Barangsiapa bertakwa kepada Allah niscaya Dia jadikan jalan keluar / Barangsiapa bertawakal kepada Allah maka Dialah yang mencukupinya / Katakanlah kemarilah niscaya kubacakan.',
        focusPart: 'يَتَّقِ.. يَجْعَلْ, فَهُوَ حَسْبُهُ, dan تَعَالَوْا أَتْلُ',
        analysis: 'يَتَّقِ (hadzf Ya’) & يَجْعَلْ (sukun) dua fi’il majzum oleh مَنْ; فَهُوَ حَسْبُهُ memakai Fa’ karena Jumlah Ismiyyah (mahal Jazm); أَتْلُ (hadzf Wawu) majzum di Jawab Thalab تَعَالَوْا.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai struktur Jawazim:',
      steps: [
        'Bedakan penjazm 1 fi’il (لَمْ.. لَا النَّهْيِ) dari penjazm 2 fi’il (إِنْ.. حَيْثُمَا) atau Jazm Jawab Thalab.',
        'Pada penjazm 2 fi’il: tentukan tanda jazm Fi’il Syarat & Jawab Syaratnya (Sukun, Hadzf ‘Illat, Hadzf Nun).',
        'Jika Jawab Syarat diawali فـ atau إِذَا, cek salah satu dari 7 sebab wajibnya Fa’ (Ismiyyah, Thalabiyyah, Jamid, مَا، لَنْ، قَدْ، سَـ/سَوْفَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 18 Jawazim & 7 Kondisi Fa’ Jawab (Hal. 77–79):',
      tables: [
        {
          title: 'Pengelompokan 18 Jawazim & Fa’ Jawab (Hal. 77–79)',
          headers: ['Kategori', 'Anggota', 'Jenis Kata & Contoh'],
          rows: [
            ['Penjazm 1 Fi’il (7)', 'لَمْ، لَمَّا، أَلَمْ، أَلَمَّا، Lam Amr/Doa, Laa Nahyi/Doa', 'Seluruhnya Huruf (لِيُنْفِقْ ذُو سَعَةٍ / لَا تَحْزَنْ)'],
            ['Penjazm 2 Fi’il — Huruf (2)', 'إِنْ، إِذْمَا', 'Huruf tanpa mahal i’rab (إِنْ تَصْبِرُوا يَغْفِرْ)'],
            ['Penjazm 2 Fi’il — Isim (9)', 'مَنْ، مَا، مَهْمَا، أَيٌّ (Mu’rab)، مَتَى، أَيَّانَ، أَيْنَ، أَنَّى، حَيْثُمَا', 'Isim punya mahal (مَنْ يَعْمَلْ سُوءًا يُجْزَ بِهِ)'],
            ['Wajib Fa’ Jawab (7)', 'Ismiyyah, Thalabiyyah, Jamid, مَا، قَدْ، لَنْ، سَـ/سَوْفَ', 'Jumlah pasca Fa’ ber-mahal Jazm (فَهُوَ حَسْبُهُ / فَسَوْفَ يُؤْتِهِمْ)'],
          ],
          takeaway: 'Hanya أَيٌّ di antara semua Isim Syarat yang berstatus Mu’rab; selainnya Mabni.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Membuang Fa’ pada Jawab Syarat Jumlah Ismiyyah (مَنْ يَتَوَكَّلْ عَلَى اللَّهِ هُوَ حَسْبُهُ) atau membiarkan huruf ‘illat pada تَعَالَوْا أَتْلُو',
        whyItHappens: 'Melupakan 7 kondisi wajib Fa’ serta melupakan Jazm di Jawab Thalab.',
        correctForm: 'فَهُوَ حَسْبُهُ (wajib Fa’) dan تَعَالَوْا أَتْلُ (buang Wawu)',
        howToAvoid: 'Hafalkan bait pembatas 7 sebab Fa’: "Ismiyyatun Thalabiyyatun wa bi-Jamidin, wa bi-Ma wa Lan wa bi-Qad wa bit-Tanfisi."',
      },
    ],
    ringkasan: {
      coreRule: 'Delapan belas Jawazim terbagi 7 penjazm 1 fi’il (semua Huruf) dan 11 penjazm 2 fi’il (semua Isim kecuali إِنْ & إِذْمَا; hanya أَيٌّ yang Mu’rab), dengan kewajiban menyematkan Fa’ Rabithah pada 7 bentuk Jawab Syarat.',
      keyTerms: ['18 Jawazim', 'لَمْ vs لَمَّا', 'إِنْ & إِذْمَا', '7 Kondisi Fa’ Jawab', 'Jawab Thalab'],
      mustRemember: [
        'Bait 7 sebab wajib Fa’ Jawab: Ismiyyah, Thalabiyyah, Jamid, مَا, لَنْ, قَدْ, dan سَـ/سَوْفَ.',
        'Mudhari’ setelah Thalab tanpa Adat Syarat tetap dijazmkan sebagai Jawab Thalab (اُدْعُونِي أَسْتَجِبْ لَكُمْ).',
      ],
      preQuizChecklist: ['Siap membedakan 18 perangkat Jawazim serta menerapkan kaidah 7 kondisi Fa’ Jawab Syarat.'],
    },
  },

  'mutammimah-naat': {
    chapterId: 'mutammimah-naat',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 79–82 (Bab at-Tawabi’: Bab an-Na’at — Hakiki vs Sababi)',
    subTopics: [
      { id: 'n47-naat-hakiki', title: 'Na’at Hakiki (Cocok 4 dari 10 Perkara) vs Na’at Sababi (Cocok 2 dari 5 + Selalu Mufrad)', sectionKey: 'B' },
      { id: 'n47-naat-jamid', title: 'Isim Jamid yang Boleh Menjadi Na’at (ذُو، Isyarah, Maushul, Nasab, Masdar)', sectionKey: 'C' },
      { id: 'n47-naat-jumlah', title: 'Syarat Jumlah Menjadi Na’at (Man’ut Nakirah) & Urutan Man’ut sebelum Na’at', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 79–82 membuka Bab at-Tawabi’ (4 kata pengikut i’rab kata sebelumnya: Na’at, ‘Athaf, Taukid, Badal) dengan membahas lengkap Bab an-Na’at (Sifat): pembedaan tegas antara Na’at Hakiki dan Na’at Sababi, syarat kata sifat atau jamid bertakwil, serta kapan sebuah kalimat lengkap (Jumlah) berkedudukan menjadi Na’at.',
      importance:
        'Mengapa Al-Qur’an berfirman أَخْرِجْنَا مِنْ هَذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا — kata الظَّالِمِ berjenis Mudzakkar tunggal padahal الْقَرْيَةِ berjenis Muannats? Jawabannya ialah NA’AT SABABI! Memahami aturan 4 dari 10 vs 2 dari 5 ini menyelesaikan misteri ketidaksamaan gender dalam banyak ayat Al-Qur’an.',
      disciplineRelation:
        'Menjadi bagian pertama dari empat Tawabi’ sebelum ‘Athaf (Hal. 83), Taukid (Hal. 85), dan Badal (Hal. 87).',
      prerequisites: ['Menguasai 10 perkara i’rab/bilangan/gender/ta’rif serta perbedaan Nakirah & Ma’rifah.'],
    },
    konsepDasar: {
      summary: 'Na’at ialah pengikut (Tabi’) yang menyempurnakan penjelasan kata sebelumnya (Man’ut); terbagi menjadi Na’at Hakiki (mensifati Man’utnya sendiri, ikut 4 dari 10 perkara) dan Na’at Sababi (mensifati kata benda terkait yang muncul sesudah Na’at, selalu mufrad dan gendernya mengikuti kata sesudahnya!).',
      terms: [
        {
          termArabic: 'النَّعْتُ الْحَقِيقِيُّ وَالنَّعْتُ السَّبَبِيُّ',
          termIndo: 'Na’at Hakiki vs Na’at Sababi',
          definition: 'Hakiki: جَاءَ زَيْدٌ الْعَاقِلُ / الزَّيْدَانِ الْعَاقِلَانِ (mengangkat dhamir mustatir kembali ke Man’ut, cocok 4 dari 10); Sababi: جَاءَ زَيْدٌ الْقَائِمُ أَبُوهُ / مِنَ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا (mengangkat Isim Zhahir di belakangnya, cocok i’rab & ma’rifah-nakirah saja, WAJIB MUFRAD, dan mudzakkar-muannatsnya ikut Isim Zhahir sesudahnya!).',
        },
        {
          termArabic: 'نَعْتُ النَّكِرَةِ بِالْجُمْلَةِ',
          termIndo: 'Jumlah Menjadi Na’at (Hanya bagi Man’ut Nakirah)',
          definition: 'Jumlah Khabariyyah disertai Dhamir kembali ke Man’ut hanya sah menjadi Na’at apabila Man’utnya NAKIRAH (مَرَرْتُ بِرَجُلٍ قَامَ أَبُوهُ / مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n47-rule-1',
        title: 'Rumus 4 dari 10 (Hakiki) vs 2 dari 5 + Selalu Mufrad (Sababi) & Jamid Bertakwil',
        statement: 'النَّعْتُ إِمَّا حَقِيقِيٌّ فَيَتْبَعُ مَنْعُوتَهُ فِي أَرْبَعَةٍ مِنْ عَشَرَةٍ، وَإِمَّا سَبَبِيٌّ فَيَتْبَعُهُ فِي اثْنَيْنِ مِنْ خَمْسَةٍ وَيَكُونُ مُفْرَدًا دَائِمًا وَيُطَابِقُ مَا بَعْدَهُ فِي التَّذْكِيرِ وَالتَّأْنِيثِ.',
        simpleExplanation: 'Kaidah 10 unsur yang dikelompokkan dalam 4 keluarga ialah: (A) I’rab 3 (Rafa’, Nashab, Jar), (B) Ta’yin 2 (Ma’rifah, Nakirah), (C) Bilangan 3 (Mufrad, Tatsniyah, Jamak), dan (D) Gender 2 (Mudzakkar, Muannats). Pada Na’at Hakiki, ia harus cocok masing-masing satu dari 4 keluarga itu (4 dari 10). Pada Na’at Sababi, ia hanya mencocoki Man’ut di depan dalam 2 hal (I’rab & Ma’rifah-Nakirah), lalu WAJIB berbentuk Mufrad (kecuali bila memakai jamak taksir boleh), sementara gender (Mudzakkar/Muannats) mengikuti Fa’il Zhahir sesudahnya: lihat مَرَرْتُ بِرَجُلٍ قَائِمَةٍ أُمُّهُ (man’utnya رَجُلٍ laki-laki, sifatnya قَائِمَةٍ perempuan karena أُمُّهُ perempuan!). Selain itu, Isim Jamid hanya sah jadi Na’at jika bisa ditakwil menjadi sifat (Musytaq), meliputi Isyarah, Maushul ber-Al, ذُو bermakna pemilik, Nisbah (دِمَشْقِيٌّ), atau Masdar yang tetap mufrad mudzakkar (رَجُلٌ عَدْلٌ).',
        formingElements: [
          '4 Keluarga Hakiki (wajib ambil 1 tiap keluarga): I’rab (3) + Ma’rifah/Nakirah (2) + Bilangan (3) + Gender (2)',
          'Aturan Sababi: I’rab & Ma’rifah/Nakirah ikut Man’ut; Bilangan selalu Mufrad; Gender ikut Isim Zhahir di belakang (+ dhamir kembali ke Man’ut)',
          'Fungsi Na’at: Taudhih (memperjelas Ma’rifah), Takhshish (mengkhususkan Nakirah), Madh (pujian), Dzamm (celaan), Tarahhum (belas kasih), Taukid',
        ],
        processOrReason: 'Karena pada Na’at Sababi, sifat tersebut secara lafaz berfungsi seperti Fi’il di awal kalimat yang mendahului Fa’il Zhahir (أَهْلُهَا / أُمُّهُ), sehingga ia wajib tetap Mufrad dan menyesuaikan gender dengan Fa’il sesudahnya.',
        applicationConditions: 'Sebagaimana pada kaidah Mashdar sebagai Na’at (رَجُلٌ عَدْلٌ / امْرَأَةٌ عَدْلٌ / رِجَالٌ عَدْلٌ), ia selalu berbentuk tunggal mudzakkar meskipun Man’utnya jamak/perempuan.',
        relationToOtherTopics: 'Bila Jumlah datang sesudah kata Ma’rifah ia menjadi Hal; bila sesudah Nakirah ia menjadi Na’at (الْجُمَلُ بَعْدَ النَّكِرَاتِ صِفَاتٌ وَبَعْدَ الْمَعَارِفِ أَحْوَالٌ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مِنْ هَذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا / مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ / رَجُلٌ عَدْلٌ',
        translation: 'Dari negeri yang zalim penduduknya ini / Sebelum datang suatu hari yang tiada jual-beli padanya / Seorang lelaki yang adil.',
        focusPart: 'الظَّالِمِ أَهْلُهَا (Sababi), لَا بَيْعٌ فِيهِ (Jumlah Nakirah), عَدْلٌ (Masdar)',
        analysis: 'الظَّالِمِ Na’at Sababi: ikut majrur & ber-Al seperti الْقَرْيَةِ, namun berbentuk tunggal mudzakkar karena mengikuti أَهْلُهَا (mudzakkar); لَا بَيْعٌ فِيهِ ber-mahal Rafa’ Na’at dari يَوْمٌ (Nakirah); عَدْلٌ Masdar ditakwil عَادِلٌ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi jenis Na’at dan kesesuaiannya:',
      steps: [
        'Cek apakah sifat menerangkan Man’ut langsung (Hakiki) atau kata benda ber-dhamir sesudahnya (Sababi).',
        'Jika Hakiki -> pastikan cocok I’rab, Ma’rifah/Nakirah, Bilangan, dan Gender; jika Sababi -> pastikan cocok I’rab & Ma’rifah/Nakirah, selalu Mufrad, dan gendernya ikut kata sesudahnya.',
        'Jika berbentuk kalimat (Jumlah) -> pastikan Man’ut di depannya berstatus Nakirah dan ada Dhamir Rabith.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Komparasi Na’at Hakiki vs Na’at Sababi (Hal. 79–82):',
      tables: [
        {
          title: 'Perbandingan Tegas Na’at Hakiki vs Sababi (Hal. 79–82)',
          headers: ['Aspek Keselarasan', 'Na’at Hakiki (4 dari 10)', 'Na’at Sababi (2 dari 5)'],
          rows: [
            ['I’rab (Rafa’/Nashab/Jar)', 'Mengikuti Man’ut', 'Mengikuti Man’ut'],
            ['Ma’rifah / Nakirah', 'Mengikuti Man’ut', 'Mengikuti Man’ut'],
            ['Bilangan (Mufrad/Tatsniyah/Jamak)', 'Mengikuti Man’ut', 'SELALU MUFRAD'],
            ['Gender (Mudzakkar/Muannats)', 'Mengikuti Man’ut', 'Mengikuti Isim Zhahir di belakang Na’at'],
            ['Contoh Kitab / Ayat', 'جَاءَ الزَّيْدَانِ الْعَاقِلَانِ', 'مِنْ هَذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا'],
          ],
          takeaway: 'Pada Na’at Sababi, cukup periksa 2 kesesuaian dengan Man’ut (I’rab & Ma’rifah/Nakirah); selebihnya tunduk pada Isim Zhahir di belakangnya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memaksa الظَّالِمَةِ pada الْقَرْيَةِ الظَّالِمِ أَهْلُهَا atau memakai Jumlah sebagai Na’at dari kata Ma’rifah',
        whyItHappens: 'Menyamakan Na’at Sababi dengan Na’at Hakiki dan lupa syarat Nakirah bagi Na’at Jumlah.',
        correctForm: 'الظَّالِمِ أَهْلُهَا (mudzakkar mengikuti أَهْلُ) dan Jumlah pasca Ma’rifah menjadi Hal bukan Na’at',
        howToAvoid: 'Cek apakah ada Isim Zhahir ber-dhamir tepat di belakang sifat -> bila ya, terapkan aturan Sababi.',
      },
    ],
    ringkasan: {
      coreRule: 'Na’at Hakiki mengikuti Man’ut pada 4 dari 10 perkara (I’rab, Ta’yin, Bilangan, Gender); Na’at Sababi mengikuti Man’ut hanya pada I’rab & Ta’yin, selalu Mufrad, dan gendernya mengikuti Isim Zhahir sesudahnya; Na’at Jumlah wajib ber-Man’ut Nakirah.',
      keyTerms: ['Na’at Hakiki (4 dari 10)', 'Na’at Sababi (2 dari 5)', 'Jamid Mutaawwal', 'Na’at Jumlah'],
      mustRemember: [
        'Contoh kunci Na’at Sababi Al-Qur’an: الْقَرْيَةِ الظَّالِمِ أَهْلُهَا.',
        'Masdar sebagai Na’at (رَجُلٌ عَدْلٌ / رِجَالٌ عَدْلٌ) selalu tetap Mufrad Mudzakkar.',
      ],
      preQuizChecklist: ['Siap membedakan Na’at Hakiki vs Sababi serta menguji syarat Na’at Jumlah dan Jamid.'],
    },
  },

  'mutammimah-athaf': {
    chapterId: 'mutammimah-athaf',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 83–85 (Bab al-‘Athaf: ‘Athaf Bayan vs ‘Athaf Nasaq & 10 Hurufnya)',
    subTopics: [
      { id: 'n48-athaf-bayan', title: '‘Athaf Bayan (Pengikut Jamid Penjelas) & Perbedaannya dengan Na’at', sectionKey: 'B' },
      { id: 'n48-athaf-10', title: 'Sepuluh Huruf ‘Athaf Nasaq & Makna Khususnya (وَ، فَـ، ثُمَّ، حَتَّى، أَمْ، أَوْ..)', sectionKey: 'C' },
      { id: 'n48-athaf-dhamir', title: 'Aturan ‘Athaf pada Dhamir Marfu’ Muttashil & Dhamir Majrur (وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 83–85 menguraikan jenis kedua Tawabi’: al-‘Athaf — terbagi menjadi ‘Athaf Bayan (penjelas tanpa huruf penghubung, mirip Badal Muthabiq) dan ‘Athaf Nasaq (penggabung dengan 10 huruf ‘athaf), disertai makna presisi tiap huruf dan aturan ketat menyambungkan kepada Dhamir.',
      importance:
        'Membedakan antara أَوْ (pilihan/keraguan dalam kalimat berita) dan أَمْ (Muttashilah pasca Hamzah Istifham vs Munqathi’ah), memahami syarat 3 poin agar حَتَّى menjadi huruf ‘athaf, serta aturan men-‘athaf-kan ke dhamir pada ayat وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ merupakan keahlian penting pembaca kitab.',
      disciplineRelation:
        'Terhubung langsung dengan Bab Na’at sebelumnya, Bab Maf’ul Ma’ah (Hal. 62), serta Bab Badal sesudahnya (Hal. 87–89).',
      prerequisites: ['Menguasai pembagian Isim Jamid vs Musytaq dan jenis-jenis Dhamir Muttashil.'],
    },
    konsepDasar: {
      summary: '‘Athaf terbagi dua: ‘Athaf Bayan (pengikut Jamid penjelas Ma’rifah/Nakirah tanpa perantara huruf seperti أَبُو حَفْصٍ عُمَرُ) dan ‘Athaf Nasaq (pengikut melalui 10 huruf ‘athaf: وَ، فَـ، ثُمَّ، حَتَّى، أَمْ، أَوْ، إِمَّا، بَلْ، لَا، لَكِنْ).',
      terms: [
        {
          termArabic: 'عَطْفُ الْبَيَانِ وَعَطْفُ النَّسَقِ',
          termIndo: '‘Athaf Bayan vs ‘Athaf Nasaq',
          definition: '‘Athaf Bayan adalah Tabi’ Jamid serupa Na’at dalam menjelaskan kata sebelumnya (أَقْسَمَ بِاللَّهِ أَبُو حَفْصٍ عُمَرُ); sedangkan ‘Athaf Nasaq menggunakan salah satu dari 10 huruf ‘athaf yang membagi kata sebelum (Ma’thuf ‘Alaih) dan sesudahnya (Ma’thuf).',
        },
        {
          termArabic: 'حُرُوفُ الْعَطْفِ الْعَشَرَةُ',
          termIndo: 'Sepuluh Huruf ‘Athaf Nasaq',
          definition: '6 menyertakan lafaz & makna sekaligus (وَ untuk mutlak gabung; فَـ berurutan langsung; ثُمَّ berurutan ada jeda; حَتَّى bertahap/bagian terakhir; أَوْ pilihan/ibahah/syak; أَمْ penuntut penentuan pasca Hamzah) dan 4 menyertakan lafaz/i’rab saja berbeda hukum makna (إِمَّا jika diulang, بَلْ ralat/pindah, لَا menafikan setelahnya, لَكِنْ istidrak pasca nafi/nahyi).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n48-rule-1',
        title: 'Syarat Tiga Huruf Khusus (حَتَّى، أَمْ، لَكِنْ/بَلْ/لَا) serta Aturan ‘Athaf ke Dhamir',
        statement: 'وَيُشْتَرَطُ لِلْعَطْفِ بِحَتَّى ثَلَاثَةُ شُرُوطٍ... وَإِذَا عُطِفَ عَلَى الضَّمِيرِ الْمَرْفُوعِ الْمُتَّصِلِ أَوِ الْمُسْتَتِرِ وُجِبَ الْفَصْلُ غَالِبًا، وَعَلَى الضَّمِيرِ الْمَجْرُورِ أُعِيدَ الْخَافِضُ عَلَى مَذْهَبِ الْجُمْهُورِ.',
        simpleExplanation: 'Cermati tiga kaidah praktis di halaman 84–85: (1) Agar حَتَّى berstatus Huruf ‘Athaf (bukan Huruf Jar maupun Ibtida’iyyah), kata sesudahnya wajib berupa: Isim Zhahir (bukan Dhamir/Fi’il), bagian/cabang dari kata sebelumnya (جُزْءٌ مِنْهُ), dan puncak kemuliaan atau kehinaan (مِثْلُ: مَاتَ النَّاسُ حَتَّى الْأَنْبِيَاءُ / أَكَلْتُ السَّمَكَةَ حَتَّى رَأْسَهَا). (2) Tiga syarat لَكِنْ menjadi huruf ‘athaf: didahului nafi atau nahyi, kata sesudahnya kata tunggal (Mufrad bukan Jumlah), dan TIDAK didahului Wawu (bila وَلَكِنْ -> Wawu-lah yang ‘athaf, sedangkan لَكِنْ hanya penjelas!). (3) Bila meng-‘athaf-kan ke Dhamir Rafa’ Muttashil/Mustatir, secara kaidah baku wajib menyisipkan pemisah (Dhamir Munfashil / Maf’ul / Laa Nafi seperti لَقَدْ كُنْتُمْ أَنْتُمْ وَآبَاؤُكُمْ / وَادْخُلْ أَنْتَ وَزَوْجُكَ); sedangkan menurut jumhur Bashrah, bila meng-‘athaf-kan ke Dhamir Majrur wajib mengulang huruf jarnya (وَعَلَيْهَا وَعَلَى الْفُلْكِ تُحْمَلُونَ), kecuali menurut Kufah dan Ibnu Malik (diperkuat qira’ah Hamzah وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامِ dengan jar).',
        formingElements: [
          '3 Syarat حَتَّى ‘Athaf: Isim Zhahir + bagian dari Ma’thuf ‘Alaih + puncak tinggi/rendah',
          'Perbedaan لَا vs لَكِنْ vs بَلْ: لَا setelah kalimat positif/perintah (جَاءَ زَيْدٌ لَا عَمْرٌو); لَكِنْ khusus setelah nafi/nahyi tanpa Wawu (مَا قَامَ زَيْدٌ لَكِنْ عَمْرٌو); بَلْ berlaku di positif maupun nafi (dengan mufrad)',
          'Aturan ‘athaf Fi’il pada Fi’il & ‘Athaf atas Dhamir: يَصِحُّ عَطْفُ الْمُضَارِعِ عَلَى الْمَاضِي وَالْعَكْسُ',
        ],
        processOrReason: 'Karena kata ganti (Dhamir Muttashil) sangat lekat dengan kata sebelumnya bagaikan satu bagian kata, mengikutinya langsung dengan Isim Zhahir tanpa pemisah/pengulang terasa ganjil secara struktur.',
        applicationConditions: 'Catatan kitab tentang ‘Athaf Bayan vs Badal Muthabiq: hampir seluruh contoh ‘Athaf Bayan (seperti أَبُو حَفْصٍ عُمَرُ / مِنْ شَجَرَةٍ مُبَارَكَةٍ زَيْتُونَةٍ) boleh pula di-i’rab sebagai Badal Kul min Kul, KECUALI 2 kasus wajib ‘Athaf Bayan (saat berstatus pelengkap yang tidak sah menggantikan kata pertama secara mandiri, misal يَا زَيْدُ الْحَارِثُ atau أَنَا الضَّارِبُ الرَّجُلِ زَيْدٍ).',
        relationToOtherTopics: 'Memadukan kembali aturan dhamir di Bab Maf’ul Ma’ah (Hal. 62) dengan kaidah rincinya di Bab ‘Athaf ini.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'أَقْسَمَ بِاللَّهِ أَبُو حَفْصٍ عُمَرُ / أَكَلْتُ السَّمَكَةَ حَتَّى رَأْسَهَا / اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ',
        translation: 'Abu Hafsh Umar telah bersumpah dengan nama Allah / Aku memakan ikan itu hingga kepalanya / Tinggallah engkau dan istrimu di surga.',
        focusPart: 'عُمَرُ (‘Athaf Bayan), حَتَّى رَأْسَهَا (‘Athaf Nasaq), dan أَنْتَ وَزَوْجُكَ (Fashl sebelum ‘Athaf)',
        analysis: 'عُمَرُ menjelaskan أَبُو حَفْصٍ (‘Athaf Bayan marfu’); رَأْسَهَا bagian akhir dari السَّمَكَةَ manshub oleh حَتَّى ‘athaf; أَنْتَ menjadi Taukid/pemisah dhamir mustatir اسْكُنْ sebelum meng-‘athaf-kan زَوْجُكَ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengurai struktur ‘Athaf Bayan dan ‘Athaf Nasaq:',
      steps: [
        'Jika pengikut Jamid langsung menjelaskan kata sebelumnya tanpa huruf penghubung -> ‘Athaf Bayan (cocok seperti Na’at dalam i’rab/ta’yin/bilangan/gender).',
        'Jika dihubungkan salah satu dari 10 huruf ‘Athaf -> temukan Ma’thuf ‘Alaihnya lalu samakan i’rabnya.',
        'Khusus حَتَّى / لَكِنْ / Dhamir: periksa 3 syarat حَتَّى, nafi+mufrad tanpa Wawu pada لَكِنْ, dan fashl/pengulang jar pada dhamir.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan 10 Huruf ‘Athaf & Perbedaan ‘Athaf Bayan vs Na’at (Hal. 83–85):',
      tables: [
        {
          title: 'Matriks ‘Athaf Bayan & Sepuluh Huruf ‘Athaf Nasaq (Hal. 83–85)',
          headers: ['Jenis / Huruf', 'Fungsi / Syarat', 'Contoh Kitab / Ayat'],
          rows: [
            ['‘Athaf Bayan', 'Isim Jamid penjelas (berbeda dari Na’at yang Musytaq)', 'أَبُو حَفْصٍ عُمَرُ / مَاءٍ صَدِيدٍ'],
            ['وَ، فَـ، ثُمَّ، حَتَّى', 'Gabung mutlak / langsung berurutan / berjeda / bagian puncak', 'جَاءَ زَيْدٌ وَعَمْرٌو / أَكَلْتُ السَّمَكَةَ حَتَّى رَأْسَهَا'],
            ['أَوْ، أَمْ، إِمَّا', 'Pilihan-ibahah-syak / Penuntut penentuan pasca Hamzah / Rincian', 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٌو'],
            ['بَلْ، لَا، لَكِنْ', 'Ralat / Penafian setelahnya (pasca positif) / Istidrak (pasca nafi tanpa Wawu)', 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو'],
          ],
          takeaway: 'Kata وَلَكِنْ yang didahului Wawu tidak menjadikan لَكِنْ huruf ‘athaf, melainkan hanya huruf ibtida’ / istidrak.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Memakai لَكِنْ setelah kalimat positif (جَاءَ زَيْدٌ لَكِنْ عَمْرٌو) atau meng-‘athaf-kan dengan حَتَّى ke selain bagian kata sebelumnya',
        whyItHappens: 'Melupakan syarat nafi/nahyi bagi لَكِنْ dan syarat bagian/juz’iyyah bagi حَتَّى ‘athaf.',
        correctForm: 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو; حَتَّى harus bagian dari Ma’thuf ‘Alaih (مَاتَ النَّاسُ حَتَّى الْأَنْبِيَاءُ)',
        howToAvoid: 'Cek dua saringan tersebut: ada Nafi/Nahyi tanpa Wawu untuk لَكِنْ, dan hubungan bagian untuk حَتَّى.',
      },
    ],
    ringkasan: {
      coreRule: '‘Athaf terbagi menjadi ‘Athaf Bayan (pengikut Jamid penjelas) dan ‘Athaf Nasaq dengan 10 huruf (وَ، فَـ، ثُمَّ، حَتَّى، أَمْ، أَوْ، إِمَّا، بَلْ، لَا، لَكِنْ); menyambung ke dhamir rafa’ muttashil umumnya butuh pemisah dan ke dhamir majrur menurut jumhur mengulang huruf jarnya.',
      keyTerms: ['‘Athaf Bayan', '‘Athaf Nasaq', '10 Huruf ‘Athaf', 'Syarat حَتَّى & لَكِنْ', '‘Athaf ke Dhamir'],
      mustRemember: [
        'Tiga syarat حَتَّى menjadi ‘athaf: Isim Zhahir, bagian dari kata sebelumnya, dan puncak tinggi/rendah.',
        'Tiga syarat لَكِنْ menjadi ‘athaf: pasca nafi/nahyi, kata sesudahnya tunggal, dan tanpa Wawu.',
      ],
      preQuizChecklist: ['Siap membedakan ‘Athaf Bayan dan 10 huruf ‘Athaf Nasaq serta syarat khusus حَتَّى dan لَكِنْ.'],
    },
  },

  'mutammimah-taukid': {
    chapterId: 'mutammimah-taukid',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 85–87 (Bab at-Taukid: Lafdzi vs Ma’nawi & Syarat Lafaznya)',
    subTopics: [
      { id: 'n49-taukid-lafdzi', title: 'Taukid Lafdzi (Mengulang Kata/Huruf/Kalimat & Pengulangan Dhamir Muttashil)', sectionKey: 'B' },
      { id: 'n49-taukid-manawi', title: 'Taukid Ma’nawi: نَفْسُ/عَيْنُ, كِلَا/كِلْتَا, كُلُّ/جَمِيعُ/عَامَّةُ, & أَجْمَعُ/أَكْتَعُ', sectionKey: 'C' },
      { id: 'n49-taukid-syarat', title: 'Syarat Ma’rifah Mu’akkad & Kewajiban Dhamir pada Lafaz Taukid Ma’nawi', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 85–87 membahas jenis ketiga Tawabi’: at-Taukid (penegasan untuk menghilangkan keraguan pendengar tentang identitas atau cakupan kata sebelumnya), dibagi atas Taukid Lafdzi dan Taukid Ma’nawi beserta daftar kata baku dan syarat ketatnya.',
      importance:
        'Mengapa dalam فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ dipakai كُلُّهُمْ terlebih dahulu lalu أَجْمَعُونَ (tanpa huruf Wawu!), mengapa untuk dua orang atau jamak dipakai أَنْفُسُهُمَا / أَنْفُسُهُمْ (mengikuti pola أَفْعُلُ!), dan mengapa Isim Nakirah tidak boleh ditaukidkan menurut jumhur Bashrah? Semua aturan otentik ini diuraikan di halaman 85–87.',
      disciplineRelation:
        'Melengkapi Bab ‘Athaf sebelumnya dan dilanjutkan Bab Badal di Hal. 87–89.',
      prerequisites: ['Memahami perbedaan Isim Ma’rifah vs Nakirah dan i’rab Tatsniyah/Jamak Mudzakkar Salim.'],
    },
    konsepDasar: {
      summary: 'Taukid terbagi dua: Lafdzi (mengulang lafaz atau sinonimnya hingga maksimal 3 kali) dan Ma’nawi (memakai 7 lafaz khusus: النَّفْسُ، الْعَيْنُ، كِلَا، كِلْتَا، كُلٌّ، جَمِيعٌ، عَامَّةٌ serta penguat tambahan أَجْمَعُ dan pengikutnya), yang hanya berlaku untuk Mu’akkad Ma’rifah dengan dhamir pengikat (kecuali أَجْمَعُ).',
      terms: [
        {
          termArabic: 'التَّوْكِيدُ اللَّفْظِيُّ وَالتَّوْكِيدُ الْمَعْنَوِيُّ',
          termIndo: 'Taukid Lafdzi vs Taukid Ma’nawi',
          definition: 'Lafdzi ialah pengulangan lafaz persis (Isim, Fi’il, Huruf, maupun Jumlah seperti كَلَّا سَوْفَ تَعْلَمُونَ ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ); Ma’nawi memakai kata khusus untuk menegaskan dirinya sendiri (النَّفْسُ، الْعَيْنُ) atau kesatuan menyeluruh (كِلَا، كِلْتَا، كُلٌّ، جَمِيعٌ، عَامَّةٌ، أَجْمَعُ).',
        },
        {
          termArabic: 'أَجْمَعُ وَأَكْتَعُ وَأَبْتَعُ وَأَبْصَعُ',
          termIndo: 'Lafaz Penguat Tambahan Setelah كُلّ',
          definition: 'Penguat ketetapan menyeluruh tanpa perlu disambung dhamir: أَجْمَعُ (mudzakkar tunggal), جَمْعَاءُ (muannats tunggal), أَجْمَعُونَ (jamak mudzakkar), جُمَعُ (jamak muannats); disusun berurutan sesudah كُلّ tanpa huruf Wawu (فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n49-rule-1',
        title: 'Aturan Bentuk Jamak نَفْسُ/عَيْنُ, Syarat Dhamir, Larangan Nakirah, & Tanpa Wawu pada أَجْمَعُ',
        statement: 'وَيَجِبُ اتِّصَالُ النَّفْسِ وَالْعَيْنِ وَكِلَا وَكِلْتَا وَكُلٍّ وَنَحْوِهَا بِضَمِيرٍ يُطَابِقُ الْمُؤَكَّدَ... وَلَا تُؤَكَّدُ النَّكِرَةُ عِنْدَ الْبَصْرِيِّينَ، وَلَا يَجُوزُ الْعَطْفُ بَيْنَ أَلْفَاظِ التَّوْكِيدِ.',
        simpleExplanation: 'Cermati lima aturan presisi pada halaman 85–87 Mutammimah: (1) Untuk menghilangkan keraguan tentang pribadi pelaku ("benar-benar dia sendiri"), pakai نَفْسٌ dan عَيْنٌ bersama dhamir selaras; bila pelakunya DUA atau BANYAK, keduanya wajib berbentuk jamak berpola أَفْعُلُ: جَاءَ الزَّيْدَانِ أَنْفُسُهُمَا وَأَعْيُنُهُمَا / جَاءَ الزَّيْدُونَ أَنْفُسُهُمْ وَالْهِنْدَاتُ أَنْفُسُهُنَّ! (2) Untuk menegaskan dua hal secara menyeluruh, pakai كِلَاهُمَا (lk.) / كِلْتَاهُمَا (pr.) dengan syarat harus berarti keduanya serentak (tidak boleh اخْتَصَمَ الزَّيْدَانِ كِلَاهُمَا jika hanya menuntut satu aksi bersama tanpa masing-masing). (3) Untuk menaukidkan Dhamir Rafa’ Muttashil/Mustatir dengan النَّفْسُ atau الْعَيْنُ, WAJIB menaukidkannya terlebih dahulu dengan Dhamir Munfashil (قُمْتَ أَنْتَ نَفْسُكَ — tidak boleh langsung قُمْتَ نَفْسُكَ!); berbeda bila dengan كُلّ/أَجْمَعُ maka boleh langsung (وَعُلِّمَ آدَمُ الْأَسْمَاءَ كُلَّهَا / جِئْتُمْ كُلُّكُمْ). (4) Tidak boleh menaukidkan Isim Nakirah menurut Bashrah (sedangkan Kufah membolehkan untuk kata waktu berbatas: صُمْتُ شَهْرًا كُلَّهُ). (5) Dilarang keras memakai Wawu di antara lafaz taukid (tidak boleh كُلُّهُمْ وَأَجْمَعُونَ!).',
        formingElements: [
          'Penghilang salah sangka pribadi (النَّفْسُ، الْعَيْنُ): tunggal = نَفْسُهُ; dua & jamak = أَنْفُسُهُمَا/أَعْيُنُهُمَا & أَنْفُسُهُمْ/أَعْيُنُهُنَّ',
          'Penghilang salah sangka sebagian (كِلَا/كِلْتَا untuk 2; كُلٌّ/جَمِيعٌ/عَامَّةٌ untuk >2 / bagian)',
          'Penguat tambahan: أَجْمَعُ / جَمْعَاءُ / أَجْمَعُونَ / جُمَعُ (+ أَكْتَعُ/أَبْتَعُ/أَبْصَعُ berurutan tanpa Wawu)',
        ],
        processOrReason: 'Mengapa pada dua orang (الزَّيْدَانِ) bentuk jamak أَنْفُسُهُمَا lebih fasih daripada bentuk tatsniyah نَفْسَاهُمَا? Karena bangsa Arab menghindari pengumpulan dua penanda tatsniyah (pada kata أَنْفُس plus pada dhamir هُمَا), lalu mereka meringankannya dengan pola jamak أَفْعُلُ.',
        applicationConditions: 'Kata seperti كُلّ atau نَفْس baru berstatus Taukid apabila diletakkan sesudah Mu’akkad dan bisa dibuang tanpa merusak pokok kalimat; jika di awal atau menjadi inti seperti كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ, itu bukan Taukid!',
        relationToOtherTopics: 'Untuk penaukidan Huruf secara lafdzi yang tidak berdiri sendiri (seperti إِنَّ / فِي), wajib mengulang bersama kata yang bersambung dengannya (إِنَّ زَيْدًا إِنَّ زَيْدًا فَاضِلٌ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ / جَاءَ الزَّيْدَانِ أَنْفُسُهُمَا / قُمْتَ أَنْتَ نَفْسُكَ',
        translation: 'Maka bersujudlah para malaikat seluruhnya / Dua Zaid itu datang sendiri / Engkau sendiri telah berdiri.',
        focusPart: 'كُلُّهُمْ أَجْمَعُونَ, أَنْفُسُهُمَا, dan أَنْتَ نَفْسُكَ',
        analysis: 'كُلُّهُمْ taukid ma’nawi ber-dhamir lalu diikuti penguat أَجْمَعُونَ tanpa Wawu; أَنْفُسُهُمَا berpola jamak أَفْعُلُ untuk tatsniyah; أَنْتَ taukid munfashil wajib mendahului نَفْسُكَ saat menaukidkan dhamir rafa’ muttashil.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi dan menyusun Taukid yang sah:',
      steps: [
        'Tentukan jenisnya: mengulang kata/kalimat (= Taukid Lafdzi) atau memakai lafaz khusus seperti نَفْس/عَيْن/كِلَا/كُلّ/أَجْمَعُ (= Taukid Ma’nawi).',
        'Untuk Taukid Ma’nawi: pastikan Mu’akkadnya Ma’rifah dan sertakan dhamir pengikat (kecuali أَجْمَعُ/أَكْتَعُ) serta samakan I’rabnya.',
        'Cek apakah Mu’akkadnya dua orang dengan نَفْسُ -> pakai pola jamak أَنْفُسُهُمَا; cek apakah menaukidkan dhamir rafa’ muttashil dengan نَفْسُ -> dahulukan dhamir munfashil (قُمْتَ أَنْتَ نَفْسُكَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Daftar Lafaz Taukid Ma’nawi & Syaratnya (Hal. 85–87):',
      tables: [
        {
          title: 'Matriks Lafaz Taukid Ma’nawi (Hal. 85–87)',
          headers: ['Lafaz Taukid', 'Sasaran Bilangan', 'Wajib Dhamir?', 'Contoh Kitab'],
          rows: [
            ['النَّفْسُ / الْعَيْنُ', '1, 2 (pakai أَنْفُسُ/أَعْيُنُ), >2 (أَنْفُسُ/أَعْيُنُ)', 'Ya (wajib + munfashil bila dhamir rafa’ muttashil)', 'جَاءَ زَيْدٌ نَفْسُهُ / الزَّيْدَانِ أَنْفُسُهُمَا'],
            ['كِلَا / كِلْتَا', 'Khusus 2 (Mudzakkar / Muannats)', 'Ya (i’rab Alif/Ya’)', 'جَاءَ الزَّيْدَانِ كِلَاهُمَا'],
            ['كُلٌّ / جَمِيعٌ / عَامَّةٌ', 'Jamak atau kata tunggal bermakna terbagi', 'Ya', 'جَاءَ الْجَيْشُ كُلُّهُ / الْقَوْمُ جَمِيعُهُمْ'],
            ['أَجْمَعُ / جَمْعَاءُ / أَجْمَعُونَ / جُمَعُ', 'Umum & menguatkan sesudah كُلّ', 'Tidak (tanpa Wawu!)', 'فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ'],
          ],
          takeaway: 'Seluruh lafaz Taukid Ma’nawi dilarang disambung huruf Wawu di antaranya.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ وَأَجْمَعُونَ (memakai Wawu), atau قُمْتَ نَفْسُكَ (tanpa أَنْتَ), atau جَاءَ رَجُلٌ نَفْسُهُ (nakirah)',
        whyItHappens: 'Melupakan larangan huruf athaf antar taukid, syarat pemisah munfashil pada dhamir rafa’, serta syarat Ma’rifah bagi Mu’akkad.',
        correctForm: 'كُلُّهُمْ أَجْمَعُونَ (tanpa Wawu); قُمْتَ أَنْتَ نَفْسُكَ; dan Mu’akkad wajib Ma’rifah menurut Bashrah',
        howToAvoid: 'Cek 3 aturan besi sebelum menyusun Taukid Ma’nawi: Mu’akkad Ma’rifah, pakai dhamir (selain أَجْمَعُ), dan nol Wawu.',
      },
    ],
    ringkasan: {
      coreRule: 'Taukid terbagi Lafdzi (pengulangan kata/kalimat) dan Ma’nawi (النَّفْسُ، الْعَيْنُ، كِلَا، كِلْتَا، كُلٌّ، جَمِيعٌ، عَامَّةٌ، dan أَجْمَعُ); Mu’akkadnya wajib Ma’rifah, memakai dhamir (selain أَجْمَعُ), tanpa Wawu antar taukid, dan memakai أَنْفُسُ/أَعْيُنُ untuk dua/jamak.',
      keyTerms: ['Taukid Lafdzi', 'Taukid Ma’nawi', 'أَنْفُسُهُمَا', 'كِلَاهُمَا', 'أَجْمَعُونَ', 'Larangan Wawu'],
      mustRemember: [
        'Untuk dua orang, bentuk taukid memakai jamak أَنْفُسُهُمَا / أَعْيُنُهُمَا.',
        'Pada Taukid setelah كُلّ (كُلُّهُمْ أَجْمَعُونَ), haram menyisipkan huruf Wawu.',
      ],
      preQuizChecklist: ['Siap membedakan Taukid Lafdzi vs Ma’nawi beserta syarat pemakaian setiap lafaznya.'],
    },
  },

  'mutammimah-badal': {
    chapterId: 'mutammimah-badal',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 87–89 (Bab al-Badal: 4 Jenis Badal & Badal Fi’il dari Fi’il)',
    subTopics: [
      { id: 'n50-badal-4jenis', title: 'Empat Jenis Badal: Muthabiq, Ba’dh min Kul, Isytimal, & Mubayan (Ghalath/Idhrab/Nisyan)', sectionKey: 'B' },
      { id: 'n50-badal-syarat', title: 'Syarat Dhamir pada Ba’dh & Isytimal serta Bolehnya Badal Nakirah dari Ma’rifah', sectionKey: 'C' },
      { id: 'n50-badal-fiil', title: 'Badal Isim Zhahir dari Dhamir serta Badal Fi’il dari Fi’il (يَلْقَ أَثَامًا يُضَاعَفْ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 87–89 menutup seluruh Bab at-Tawabi’ dengan menguraikan Badal (kata/kalimat pengganti yang menjadi tujuan utama hukum tanpa perantara huruf): 4 jenis Badal beserta syarat Dhamir pada Badal Ba’dh & Isytimal, ketidakwajiban kesamaan Ma’rifah-Nakirah, hingga Badal antar Fi’il dan antar Jumlah.',
      importance:
        'Dalam Al-Qur’an kita selalu membaca ayat seperti اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ (Badal Muthabiq), وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ (Badal Ba’dh), يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ (Badal Isytimal), dan وَمَنْ يَفْعَلْ ذَلِكَ يَلْقَ أَثَامًا يُضَاعَفْ لَهُ الْعَذَابُ (Badal Fi’il dari Fi’il!). Memahami Badal menuntaskan kunci struktur aposisi bahasa Arab.',
      disciplineRelation:
        'Menyempurnakan empat Tawabi’ (Na’at, ‘Athaf, Taukid, Badal) sebelum bab penutup asma’ beramal dan struktur khusus di Hal. 89–96.',
      prerequisites: ['Menguasai tiga Tawabi’ sebelumnya agar mampu membedakan Badal dari Na’at, Taukid, dan ‘Athaf Bayan.'],
    },
    konsepDasar: {
      summary: 'Badal ialah Tabi’ yang menjadi sasaran utama makna tanpa perantara huruf; terdiri atas 4 macam (Muthabiq, Ba’dh min Kul, Isytimal, & Mubayan/Ghalath), tidak wajib sama ma’rifah-nakirahnya dengan Mubdal Minhu, serta dapat terjadi pada Isim maupun Fi’il.',
      terms: [
        {
          termArabic: 'الْبَدَلُ الْمُطَابِقُ وَبَدَلُ الْبَعْضِ وَبَدَلُ الِاشْتِمَالِ',
          termIndo: 'Tiga Badal Baku dalam Ayat Al-Qur’an',
          definition: '1. Muthabiq / Kul min Kul: identik maknanya dengan kata pertama (قَامَ زَيْدٌ أَخُوكَ / الصِّرَاطَ الْمُسْتَقِيمَ صِرَاطَ الَّذِينَ); 2. Ba’dh min Kul: bagian fisik nyata dari keseluruhan (أَكَلْتُ الرَّغِيفَ ثُلُثَهُ / مَنِ اسْتَطَاعَ); 3. Isytimal: aspek/kandungan non-fisik yang melekat (نَفَعَنِي زَيْدٌ عِلْمُهُ / عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ).',
        },
        {
          termArabic: 'الْبَدَلُ الْمُبَايِنُ (الْغَلَطُ، الْإِضْرَابُ، النِّسْيَانُ)',
          termIndo: 'Badal Mubayan (Ghalath, Idhrab, Nisyan)',
          definition: 'Penggantian kata berbeda karena salah ucap lidah (Ghalath: رَأَيْتُ زَيْدًا الْفَرَسَ), perpindahan tujuan ucapan (Idhrab), atau lupa (Nisyan) — tidak dipakai dalam wahyu Al-Qur’an karena ketidaklayakan salah/lupa.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n50-rule-1',
        title: 'Syarat Dhamir, Kemandirian Ta’rif-Tankir, dan Badal Fi’il dari Fi’il',
        statement: 'وَيَجِبُ فِي بَدَلِ الْبَعْضِ وَالِاشْتِمَالِ اشْتِمَالُهُمَا عَلَى ضَمِيرٍ يَعُودُ إِلَى الْمُبْدَلِ مِنْهُ إِمَّا مَذْكُورٍ أَوْ مُقَدَّرٍ... وَلَا يُشْتَرَطُ تَوَافُقُ الْبَدَلِ وَالْمُبْدَلِ مِنْهُ فِي التَّعْرِيفِ وَالتَّنْكِيرِ.',
        simpleExplanation: 'Empat keunikan Badal dibanding Na’at dan Taukid: (1) Badal Ba’dh min Kul dan Badal Isytimal WAJIB memiliki Dhamir yang merujuk ke Mubdal Minhu—baik tertulis (أَكَلْتُ الرَّغِيفَ ثُلُثَهُ / نَفَعَنِي زَيْدٌ عِلْمُهُ) maupun tersirat bila ada petunjuk kuat (وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ = مَنِ اسْتَطَاعَ مِنْهُمْ!). (2) Badal TIDAK wajib sama Ma’rifah-Nakirahnya dengan Mubdal Minhu: boleh Ma’rifah menjadi Badal Ma’rifah, Nakirah dari Nakirah, Ma’rifah dari Nakirah (إِلَى صِرَاطٍ مُسْتَقِيمٍ صِرَاطِ اللَّهِ), maupun Nakirah dari Ma’rifah dengan syarat Nakirahnya disifati (لَنَسْفَعًا بِالنَّاصِيَةِ نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ!). (3) Isim Zhahir TIDAK boleh jadi Badal bagi Dhamir Mutakallim/Mukhathab pada Muthabiq kecuali memberi faedah menyeluruh/Isytimal/Ba’dh (تَكُونُ لَنَا عِيدًا لِأَوَّلِنَا وَآخِرِنَا). (4) Fi’il bisa menjadi Badal dari Fi’il lain sehingga ikut i’rabnya (وَمَنْ يَفْعَلْ ذَلِكَ يَلْقَ أَثَامًا يُضَاعَفْ لَهُ الْعَذَابُ — يُضَاعَفْ ikut Majzum karena jadi Badal Isytimal dari يَلْقَ!).',
        formingElements: [
          '4 Jenis Badal: Muthabiq, Ba’dh min Kul (+ dhamir), Isytimal (+ dhamir), Mubayan/Ghalath',
          'Kebebasan Ma’rifah-Nakirah: بِالنَّاصِيَةِ (Ma’rifah) -> نَاصِيَةٍ كَاذِبَةٍ (Nakirah disifati)',
          'Badal Fi’il dari Fi’il: يُضَاعَفْ (Majzum) Badal dari يَلْقَ (Majzum Hadzf ‘Illat)',
        ],
        processOrReason: 'Karena Badal pada hakikatnya dimaksudkan berdiri sendiri menggantikan kedudukan Mubdal Minhu (diperhitungkan seolah kalimat kedua diulang amilnya), ia tidak terikat kesamaan ta’rif-tankir seperti Na’at.',
        applicationConditions: 'Pada Badal Ba’dh dan Isytimal, pembedaan keduanya ditentukan apakah Badal tersebut merupakan bagian materiil yang dapat dipisah secara fisik (Ba’dh: ثُلُثُهُ / نِصْفُهُ) atau sifat/hal abstrak/peristiwa di dalamnya (Isytimal: عِلْمُهُ / قِتَالٍ فِيهِ / أُخْدُودِ النَّارِ).',
        relationToOtherTopics: 'Bila tidak ada dhamir tersembunyi pun, struktur jumlah pasca Isim seperti أَصْحَابِ الْأُخْدُودِ النَّارِ ذَاتِ الْوَقُودِ ditakdirkan memiliki dhamir (النَّارِ فِيهِ).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'بِالنَّاصِيَةِ نَاصِيَةٍ كَاذِبَةٍ / عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ / يَلْقَ أَثَامًا يُضَاعَفْ لَهُ الْعَذَابُ',
        translation: 'Dengan ubun-ubun yaitu ubun-ubun yang dusta / Tentang bulan haram yaitu peperangan di dalamnya / Ia akan mendapati dosa yang dilipatgandakan baginya siksa.',
        focusPart: 'نَاصِيَةٍ كَاذِبَةٍ, قِتَالٍ فِيهِ, dan يُضَاعَفْ',
        analysis: 'نَاصِيَةٍ Badal Muthabiq Nakirah (disifati) dari Ma’rifah بِالنَّاصِيَةِ; قِتَالٍ Badal Isytimal dari الشَّهْرِ dengan dhamir هِ pada فِيهِ; يُضَاعَفْ Badal Fi’il Majzum mengikuti يَلْقَ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengidentifikasi jenis Badal dan kesesuaiannya:',
      steps: [
        'Tentukan hubungan kata kedua terhadap kata pertama: sama persis (= Muthabiq), bagian fisik (= Ba’dh), aspek/peristiwa terkandung (= Isytimal), atau koreksi ucap (= Mubayan).',
        'Khusus Ba’dh dan Isytimal -> temukan Dhamir Rabithnya (tampak atau tersirat).',
        'Samakan I’rabnya (baik sesama Isim meski beda Ma’rifah-Nakirah, maupun sesama Fi’il seperti Majzum ikut Majzum).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Empat Jenis Badal dan Syarat Khususnya (Hal. 87–89):',
      tables: [
        {
          title: 'Matriks Empat Jenis Badal (Hal. 87–89)',
          headers: ['Jenis Badal', 'Hubungan Makna', 'Wajib Dhamir?', 'Contoh Ayat / Kitab'],
          rows: [
            ['Muthabiq (Kul min Kul)', 'Sama persis entitasnya', 'Tidak', 'صِرَاطَ الَّذِينَ / بِالنَّاصِيَةِ نَاصِيَةٍ كَاذِبَةٍ'],
            ['Ba’dh min Kul', 'Bagian fisik dari keseluruhan', 'Ya (tampak/takdir)', 'أَكَلْتُ الرَّغِيفَ ثُلُثَهُ / مَنِ اسْتَطَاعَ'],
            ['Isytimal', 'Aspek non-fisik / kandungan peristiwa', 'Ya (tampak/takdir)', 'عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ'],
            ['Mubayan (Ghalath/Idhrab)', 'Berbeda entitas (koreksi / alih)', 'Tidak', 'رَأَيْتُ زَيْدًا الْفَرَسَ (tak ada di Al-Qur’an)'],
          ],
          takeaway: 'Badal tidak mewajibkan kesamaan Ma’rifah-Nakirah, dan Fi’il boleh menjadi Badal dari Fi’il lain.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menolak نَاصِيَةٍ menjadi Badal dari بِالنَّاصِيَةِ hanya karena Nakirah-Ma’rifah, atau mengira Badal hanya untuk Isim saja',
        whyItHappens: 'Menyamakan syarat Badal dengan syarat Na’at (yang wajib sama ta’yinnya dan khusus Isim).',
        correctForm: 'Badal Nakirah (khususnya yang disifati) dari Ma’rifah sah, dan Fi’il pun boleh menjadi Badal dari Fi’il (يَلْقَ -> يُضَاعَفْ)',
        howToAvoid: 'Ingat dua kekhasan Badal: bebas beda ta’rif-tankir, serta bisa terjadi pada sesama Fi’il.',
      },
    ],
    ringkasan: {
      coreRule: 'Badal (Muthabiq, Ba’dh min Kul, Isytimal, Mubayan) mengikuti i’rab Mubdal Minhu tanpa wajib sama ta’rif-tankirnya; Ba’dh & Isytimal wajib ber-dhamir pengikat, dan Fi’il dapat menjadi Badal bagi Fi’il lain.',
      keyTerms: ['Badal Muthabiq', 'Badal Ba’dh', 'Badal Isytimal', 'Badal Mubayan', 'Badal Fi’il'],
      mustRemember: [
        'Ayat بِالنَّاصِيَةِ نَاصِيَةٍ كَاذِبَةٍ membuktikan Badal Nakirah disifati sah dari Ma’rifah.',
        'يُضَاعَفْ pada يَلْقَ أَثَامًا يُضَاعَفْ Majzum karena menjadi Badal Fi’il dari يَلْقَ.',
      ],
      preQuizChecklist: ['Siap membedakan 4 jenis Badal beserta syarat Dhamir dan contoh Badal Fi’ilnya.'],
    },
  },
};

import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'al-amtsilah-at-tashrifiyyah' as const;

export const AMTSILAH_LESSONS_3A: Record<string, ChapterLearningModule> = {
  'amtsilah-lughawi-madhi': {
    chapterId: 'amtsilah-lughawi-madhi',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 20–21 (Tashrif Lughawi: Fi’il Madhi Ma’lum)',
    subTopics: [
      { id: 'lm-madhi-14-dhamir', title: 'Peta 14 Dhamir & Pembagian Gha’ib–Mukhatab–Mutakallim', sectionKey: 'B' },
      { id: 'lm-madhi-fakkul-idgham', title: 'Fakkul Idgham Mudha’af Saat Bertemu Dhamir Mutaharrik (مَدَدْتَ)', sectionKey: 'C' },
      { id: 'lm-madhi-ajwaf-harakat', title: 'Perbedaan Vokal Pendek Ajwaf (صُنْتَ vs بِعْتَ vs خِفْتَ)', sectionKey: 'D' },
      { id: 'lm-madhi-naqish-wawu', title: 'Perubahan Akhiran Naqish (غَزَتْ، غَزَوْا، رَضُوا)', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 20–21 membuka bagian kedua kitab Al-Amtsilah at-Tashrifiyyah yaitu at-Tashrif al-Lughawi: membelokkan satu bentuk kata kerja menurut 14 posisi pelakunya (dhamir), dimulai dari Fi’il Madhi Mabni lil-Fa’il (kata kerja lampau aktif).',
      importance:
        'Menguasai 14 perubahan Madhi ini adalah syarat mutlak menentukan pelaku dalam kalimat Arab serta memahami mengapa مَدَّ terurai menjadi مَدَدْتَ dan صَانَ menjadi صُنْتَ.',
      disciplineRelation:
        'Dalam ilmu Nahwu (Mutammimah Bab I’rab Af’al), posisi baris akhir fi’il madhi di sini menentukan tiga hukum mabni-nya: Fathah (فَعَلَ), Dhommah (فَعَلُوا), dan Sukun (فَعَلْتُ).',
      prerequisites: ['Menguasai seluruh bagian Tashrif Istilahi terutama klasifikasi 7 Bina’.'],
    },
    konsepDasar: {
      summary: 'Satu fi’il madhi ditasrif ke 14 dhamir (6 Gha’ib, 6 Mukhatab, 2 Mutakallim). Pada kitab Amtsilah, di kolom kanan tabel dituliskan langsung identifikasi fa’il/dhamir di setiap barisnya.',
      terms: [
        {
          termArabic: 'التَّصْرِيفُ اللُّغَوِيُّ',
          termIndo: 'Tashrif Lughawi',
          definition: 'Perubahan satu shighah kata (misal Fi’il Madhi saja) ke seluruh ragam jenis (mudzakkar/muannats), jumlah (mufrad/tatsniyah/jamak), dan persona (gha’ib/mukhatab/mutakallim).',
          distinction: 'Berbeda dengan Tashrif Istilahi yang mengubah antar jenis kata (Madhi -> Mudhari’ -> Masdar -> Isim Fa’il).',
        },
        {
          termArabic: 'ضَمِيرُ الرَّفْعِ الْمُتَحَرِّكُ',
          termIndo: 'Dhamir Rafa’ Mutaharrik',
          definition: 'Akhiran kata ganti subjek yang berharakat pada fi’il madhi: Nun Niswah (ـنَ), Ta’ Fa’il (ـتَ/ـتُمَا/ـتُمْ/ـتِ/ـتُنَّ/ـتُ), dan النَّا (ـنَا), dimulai dari posisi ke-6 (فَعَلْنَ) hingga ke-14 (فَعَلْنَا).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-madhi-rule-1',
        title: 'Hukum Fakkul Idgham & Perubahan Harakat Ajwaf Saat Bertemu Dhamir Mutaharrik',
        statement: 'فَعَلَ .. فَعَلْنَ (مَدَدْنَ، صُنَّ، بِعْنَ، خِفْنَ) .. فَعَلْتَ (مَدَدْتَ، صُنْتَ، بِعْتَ، خِفْتَ).',
        simpleExplanation: 'Mulai baris ke-6 (فَعَلْنَ = mereka perempuan) sampai baris ke-14 (فَعَلْنَا = kami), huruf akhir fi’il madhi wajib disukunkan. Hal ini menyebabkan dua huruf kembar pada Mudha’af wajib diurai (مَدَدْتُ), dan huruf tengah Ajwaf wajib dibuang menghindari dua sukun.',
        formingElements: ['Posisi 1–5 (tanpa sukun Lam): فَعَلَ، فَعَلَا، فَعَلُوا، فَعَلَتْ، فَعَلَتَا', 'Posisi 6–14 (Lam sukun): فَعَلْنَ، فَعَلْتَ.. فَعَلْنَا', 'Ajwaf Wawi (Wazan فَعَلَ): Fa’ didhommahkan -> صُنْتَ، طُلْتَ', 'Ajwaf Ya’i atau berwazan فَعِلَ: Fa’ dikasrahkan -> بِعْتَ، خِفْتَ'],
        processOrReason: 'Ketika Alif pada صَانَ dibuang, huruf Shad didhommahkan (صُنْتَ) sebagai petunjuk bahwa huruf yang terbuang adalah Wawu. Pada بَاعَ (asal Ya’) dan خَافَ (asal ‘Ain kasrah: خَوِفَ), huruf pertama dikasrahkan (بِعْتَ، خِفْتَ) untuk menandakan asal Ya’ atau kasrah Bab 4.',
        applicationConditions: 'Pada posisi ke-4 (فَعَلَتْ) Ajwaf tetap memiliki Alif karena Ta’ ta’nits berharakat sukun namun sebelumnya hidup (صَانَتْ), sedangkan pada Naqish Alif dibuang sebelum Ta’ ta’nits sukun (غَزَتْ، رَمَتْ) maupun Wawu jamak (غَزَوْا، رَمَوْا).',
        exceptions: 'Pada Naqish Bab 4 (رَضِيَ), huruf tengah tetap hidup pada posisi mutaharrik (رَضِيتُ) dan hanya membuang Ya’ bersama dhommah pada jamak mudzakkar (رَضُوا).',
        relationToOtherTopics: 'Membandingkan langsung posisi ke-6 hingga ke-14 di tabel halaman 20–21 mencegah kesalahan fatal antara صُنْتَ (dhommah) vs بِعْتَ/خِفْتَ (kasrah).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مَدَّ مَدَّا مَدُّوا مَدَّتْ مَدَّتَا مَدَدْنَ مَدَدْتَ ... مَدَدْنَا',
        translation: 'Dia telah memanjangkan ... mereka perempuan ... engkau telah memanjangkan ... kami telah memanjangkan.',
        focusPart: 'مَدَّتَا -> مَدَدْنَ (Fakkul Idgham)',
        analysis: 'Dari baris 1 sampai 5 huruf Dal tetap bertasydid. Tepat masuk baris 6 (Nun Niswah), Dal kedua sukun sehingga idgham pecah menjadi مَدَدْنَ.',
      },
      {
        arabic: 'صَانَ صَانَتْ صُنَّ صُنْتَ | خَافَ خَافَتْ خِفْنَ خِفْتَ | غَزَا غَزَتْ غَزَوْتَ',
        translation: 'Menjaga (Wawi) | Takut (Bab 4 Kasru Fathin) | Memerangi (Naqish Wawi).',
        focusPart: 'صُنْتَ vs خِفْتَ vs غَزَوْتَ',
        analysis: 'Pada صَانَ dan خَافَ huruf tengah hilang pada posisi 6–14 dengan penanda dhommah/kasrah; sedangkan pada Naqish (غَزَا، رَمَى), Alif kembali ke bentuk aslinya (Wawu/Ya’) pada posisi 6–14: غَزَوْتَ dan رَمَيْتَ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah cepat menasrif Fi’il Madhi ke 14 dhamir:',
      steps: [
        'Tulis 5 posisi awal tanpa menyukunkan huruf ke-3 (فَعَلَ، فَعَلَا، فَعَلُوا، فَعَلَتْ، فَعَلَتَا); perhatikan غَزَتْ/غَزَوْا membuang Alif.',
        'Sukunkan huruf ke-3 mulai posisi 6 (فَعَلْنَ) hingga posisi 14 (فَعَلْنَا).',
        'Jika kata Mudha’af, uraikan tasydidnya mulai posisi 6 (مَدَدْنَ، عَضِضْنَ).',
        'Jika Ajwaf, buang Alif mulai posisi 6: beri dhommah bila wawi Bab 1/5 (صُنْتَ/طُلْتَ), atau kasrah bila ya’i/Bab 4 (بِعْتَ/خِفْتَ).',
        'Jika Naqish, kembalikan Alif ke huruf asalnya pada posisi 6–14 (غَزَوْتُ / رَمَيْتُ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Ringkasan perilaku 12 contoh bina’ kitab pada halaman 20–21 saat berada di posisi 1 (هُوَ), 3 (هُمْ), 4 (هِيَ), dan 6/7 (هُنَّ/أَنْتَ):',
      tables: [
        {
          title: 'Matriks Perubahan Kunci Fi’il Madhi Ma’lum (Hal. 20–21)',
          headers: ['Contoh Kitab', 'هُوَ (1)', 'هُمْ (3)', 'هِيَ (4)', 'هُنَّ (6) / أَنْتَ (7)'],
          rows: [
            ['Shahih', 'نَصَرَ', 'نَصَرُوا', 'نَصَرَتْ', 'نَصَرْنَ / نَصَرْتَ'],
            ['Mudha’af Fathah', 'مَدَّ', 'مَدُّوا', 'مَدَّتْ', 'مَدَدْنَ / مَدَدْتَ'],
            ['Ajwaf Wawi (Bab 1)', 'صَانَ', 'صَانُوا', 'صَانَتْ', 'صُنَّ / صُنْتَ'],
            ['Ajwaf Ya’i (Bab 2)', 'بَاعَ', 'بَاعُوا', 'بَاعَتْ', 'بِعْنَ / بِعْتَ'],
            ['Ajwaf (Bab 4)', 'خَافَ', 'خَافُوا', 'خَافَتْ', 'خِفْنَ / خِفْتَ'],
            ['Naqish Wawi', 'غَزَا', 'غَزَوْا', 'غَزَتْ', 'غَزَوْنَ / غَزَوْتَ'],
            ['Naqish Ya’i', 'رَمَى', 'رَمَوْا', 'رَمَتْ', 'رَمَيْنَ / رَمَيْتَ'],
            ['Naqish Kasrah', 'رَضِيَ', 'رَضُوا', 'رَضِيَتْ', 'رَضِينَ / رَضِيتَ'],
          ],
          takeaway: 'Perbedaan harakat pada posisi ke-6 s/d 14 menjadi ciri terpenting mengenali asal huruf dan bab fi’il.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'صَانْتُ atau خُفْتُ atau غَزَاتُ',
        whyItHappens: 'Membiarkan huruf ‘illat bertumpuk dua sukun atau keliru memilih dhommah untuk خَافَ yang berwazan فَعِلَ.',
        correctForm: 'صُنْتُ / خِفْتُ / غَزَوْتُ',
        howToAvoid: 'خَافَ berasal dari خَوِفَ (Bab 4 kasrah ‘ain), sehingga setelah Alif dibuang harus dimunculkan kasrah (خِفْتُ), bukan dhommah.',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Lughawi Fi’il Madhi Ma’lum merangkum 14 dhamir; mulai baris ke-6 (فَعَلْنَ) terjadi penyukunan Lam fi’il yang mengurai Mudha’af, membuang ‘Ain Ajwaf, dan mengembalikan asal Naqish.',
      keyTerms: ['14 Dhamir', 'Fakkul Idgham', 'صُنْتَ', 'خِفْتَ', 'بِعْتَ', 'غَزَوْتَ'],
      mustRemember: [
        'Pada posisi ke-1 (فَعَلَ) dan ke-4 (فَعَلَتْ), fa’il yang tersembunyi adalah dhamir mustatir (هُوَ/هِيَ).',
        'Posisi ke-6 (فَعَلْنَ) menjadi titik batas dimulainya Fakkul Idgham dan hilangnya huruf tengah Ajwaf.',
      ],
      preQuizChecklist: ['Hafal 14 bentuk فَعَلَ..فَعَلْنَا dan paham alasan صُنْتَ vs خِفْتَ.'],
    },
  },

  'amtsilah-lughawi-madhi-majhul': {
    chapterId: 'amtsilah-lughawi-madhi-majhul',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 21 (Tashrif Lughawi: Fi’il Madhi Majhul)',
    subTopics: [
      { id: 'lm-majhul-wazan', title: 'Pola Baku Madhi Majhul (فُعِلَ .. فُعِلْنَا)', sectionKey: 'B' },
      { id: 'lm-majhul-ajwaf', title: 'Kaidah صِينَ / بِيعَ dan Perubahan Harakat di Posisi 6–14', sectionKey: 'C' },
      { id: 'lm-majhul-mudaaf-naqish', title: 'Bentuk Majhul مُدَّ (مُدِدْتَ) dan غُزِيَ (غُزُوا)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Pada halaman 21 sisi kiri (halaman cetak Arab 38–39), setelah menuntaskan Fi’il Madhi Ma’lum, kitab melanjutkan Tashrif Lughawi 14 dhamir untuk Fi’il Madhi Mabni lil-Maf’ul (Majhul/Pasif) dimulai dari فُعِلَ.',
      importance:
        'Sangat penting membedakan bentuk Ajwaf pasif seperti صِينَ dan بِيعَ ketika bertemu dhamir mutaharrik, agar maknanya ("aku dijaga/dijual") tidak tertukar dengan bentuk aktif ("aku menjaga/menjual").',
      disciplineRelation:
        'Dalam ilmu Nahwu (Mutammimah Bab Na’ibul Fa’il), 14 kata kerja pasif inilah yang merafa’kan dhamir di dalamnya sebagai Na’ibul Fa’il.',
      prerequisites: ['Menguasai 14 posisi Tashrif Lughawi Madhi Ma’lum pada bab sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Pada Fi’il Madhi Majhul Tsulatsi Shahih, huruf pertama didhommah dan huruf kedua dikasrah (فُعِلَ). Untuk Ajwaf, huruf pertama dikasrah sebelum Ya’ mad (صِينَ، بِيعَ).',
      terms: [
        {
          termArabic: 'الْمَبْنِيُّ لِلْمَفْعُولِ (الْمَجْهُولُ)',
          termIndo: 'Mabni lil-Maf’ul (Majhul / Pasif)',
          definition: 'Bentuk kata kerja yang pelakunya tidak disebutkan sehingga dhamir yang menempel padanya berkedudukan sebagai Na’ibul Fa’il (objek yang dikenai pekerjaan).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-majhul-rule-1',
        title: 'Mengapa صِينَ Menjadi صُنْتَ dan بِيعَ Menjadi بِعْتَ pada Posisi 6–14?',
        statement: 'صِينَ صِينَا صِينُوا صِينَتْ صِينَتَا صُنَّ صُنْتَ ... (كَسْرٌ قَبْلَ الْيَاءِ، وَتَمْيِيزٌ عَنِ الْمَعْلُومِ عِنْدَ الْحَذْفِ).',
        simpleExplanation: 'Pada bentuk 1–5 (صِينَ، صِينَتْ), kasrah Wawu/Ya’ pada asal صُوِنَ / بُيِعَ dipindahkan ke huruf awal menjadi صِينَ dan بِيعَ. Namun ketika masuk posisi 6–14 dan Ya’ dibuang karena dua sukun, harakat huruf pertama disesuaikan agar tidak persis sama dengan bentuk aktifnya: صِينَ menjadi صُنْتَ (seperti aktifnya, atau dibalik kasrah menurut kaidah kitab Amtsilah: di kitab tercatat صُنَّ صُنْتَ untuk صِينَ, dan بِعْنَ بِعْتَ untuk بِيعَ!).',
        formingElements: ['Shahih: فُعِلَ -> فُعِلْنَا (dhommah-kasrah)', 'Mudha’af: مُدَّ (asal مُدِدَ) -> posisi 6–14: مُدِدْنَ / مُدِدْتَ', 'Ajwaf Wawi (hal. 21): صِينَ.. صِينَتَا -> صُنَّ / صُنْتَ..', 'Ajwaf Ya’i (hal. 21): بِيعَ.. بِيعَتَا -> بِعْنَ / بِعْتَ..', 'Naqish Wawi (hal. 21): غُزِيَ (Wawu jadi Ya’ setelah kasrah) -> غُزُوا (posisi 3)'],
        processOrReason: 'Di dalam teks cetak resmi Amtsilah halaman 21: baris 1–5 untuk Ajwaf memakai kasrah+Ya’ (صِينَ / بِيعَ), sedangkan pada baris 6–14 kitab mencatat langsung صُنَّ صُنْتَ (mengembalikan dhommah Wawi) dan بِعْنَ بِعْتَ (dengan catatan sebagian ulama sharaf membalik harakatnya agar tak tertukar ma’lum—kita berpegang persis pada cetakan kitab Amtsilah).',
        applicationConditions: 'Pada Naqish غُزِيَ, huruf Wawu di akhir berubah menjadi Ya’ karena didahului kasrah (Za’ kasrah), namun saat bertemu Wawu jamak di posisi ke-3 ia dibuang sehingga menjadi غُزُوا (dhommah Za’).',
        exceptions: 'Pada posisi 1–2 perempuan (غُزِيَتْ / غُزِيَتَا), Ya’ berharakat fathah ringan sehingga tidak dibuang seperti aktif (غَزَتْ).',
        relationToOtherTopics: 'Bandingkan baris 3 jamak mudzakkar pada Naqish Aktif (غَزَوْا — fathah Za’ + Wawu sukun) dengan Pasif (غُزُوا — dhommah Za’ + Wawu mad).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مُدَّ مُدَّا مُدُّوا مُدَّتْ مُدَّتَا مُدِدْنَ مُدِدْتَ ... مُدِدْنَا',
        translation: 'Ia (l) telah dipanjangkan ... mereka (p) telah dipanjangkan ... aku telah dipanjangkan.',
        focusPart: 'مُدَّتَا -> مُدِدْنَ',
        analysis: 'Dari asal مُدِدَ, huruf pertama didhommah (مُـ) dan saat bertemu dhamir mutaharrik pada posisi 6, Dal pertama dikasrahkan sesuai rumus فُعِلْنَ menjadi مُدِدْنَ.',
      },
      {
        arabic: 'غُزِيَ غُزِيَا غُزُوا غُزِيَتْ غُزِيَتَا غُزِينَ غُزِيتَ',
        translation: 'Dia telah diperangi ... mereka (l) telah diperangi ... mereka (p) telah diperangi.',
        focusPart: 'غُزُوا vs غَزَوْا | غُزِيَتْ vs غَزَتْ',
        analysis: 'Pada madhi majhul غُزِيَ, Ya’ tetap hidup pada muannats tunggal (غُزِيَتْ) dan sukun ber-kasrah pada posisi 6–14 (غُزِينَ / غُزِيتَ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk tashrif Fi’il Madhi Majhul:',
      steps: [
        'Terapkan pola dasar فُعِلَ (dhommah awal, kasrah sebelum akhir) untuk seluruh Shahih dan Naqish.',
        'Pada Mudha’af, gunakan dhommah awal pada posisi 1–5 (مُدَّ) lalu uraikan dengan kasrah sebelum akhir pada posisi 6–14 (مُدِدْنَ / مُدِدْتُ).',
        'Pada Ajwaf, gunakan Ya’ mad ber-kasrah awal pada posisi 1–5 (صِينَ / بِيعَ), lalu sesuaikan posisi 6–14 sesuai kolom resmi halaman 21 (صُنْتَ / بِعْتَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras kunci antara Madhi Ma’lum (Aktif) dan Majhul (Pasif) pada 5 contoh kitab:',
      tables: [
        {
          title: 'Perbandingan Madhi Ma’lum vs Majhul (Hal. 20–21)',
          headers: ['Bina’', 'Ma’lum (هُوَ / هِيَ / هُمْ / أَنْتَ)', 'Majhul (هُوَ / هِيَ / هُمْ / أَنْتَ)'],
          rows: [
            ['Shahih', 'فَعَلَ / فَعَلَتْ / فَعَلُوا / فَعَلْتَ', 'فُعِلَ / فُعِلَتْ / فُعِلُوا / فُعِلْتَ'],
            ['Mudha’af', 'مَدَّ / مَدَّتْ / مَدُّوا / مَدَدْتَ', 'مُدَّ / مُدَّتْ / مُدُّوا / مُدِدْتَ'],
            ['Ajwaf Wawi', 'صَانَ / صَانَتْ / صَانُوا / صُنْتَ', 'صِينَ / صِينَتْ / صِينُوا / صُنْتَ'],
            ['Ajwaf Ya’i', 'بَاعَ / بَاعَتْ / بَاعُوا / بِعْتَ', 'بِيعَ / بِيعَتْ / بِيعُوا / بِعْتَ'],
            ['Naqish Wawi', 'غَزَا / غَزَتْ / غَزَوْا / غَزَوْتَ', 'غُزِيَ / غُزِيَتْ / غُزُوا / غُزِيتَ'],
          ],
          takeaway: 'Pada bentuk berakhiran huruf ‘illat (Naqish), seluruh posisi dari 1 sampai 14 jelas berbeda antara aktif dan pasif.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مُدَدْتَ (fathah Dal) atau غُزِيُوا (membiarkan Ya’ bersama Wawu jamak)',
        whyItHappens: 'Lupa mengkasrahkan ‘Ain fi’il pada madhi majhul yang terurai atau lupa membuang Ya’ sebelum Wawu jamak.',
        correctForm: 'مُدِدْتَ / غُزُوا',
        howToAvoid: 'Ingat patokan فُعِلْتَ (huruf kedua wajib kasrah) dan buang huruf illat Ya’ sebelum bertemu Wawu jamak dhommah.',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Lughawi Madhi Majhul mengikuti pola فُعِلَ (dhommah awal, kasrah sebelum akhir) dengan empat contoh mu’tal resmi di halaman 21: مُدَّ، صِينَ، بِيعَ، غُزِيَ.',
      keyTerms: ['فُعِلَ', 'مُدِدْتَ', 'صِينَ', 'بِيعَ', 'غُزِيَ', 'غُزُوا'],
      mustRemember: [
        'Pada posisi 6–14 مُدَّ berubah menjadi مُدِدْنَ/مُدِدْتَ (kasrah Dal pertama).',
        'Naqish Majhul posisi ke-3 dibaca غُزُوا (dhommah Za’).',
      ],
      preQuizChecklist: ['Dapat membedakan bentuk pasif vs aktif pada Mudha’af, Ajwaf, dan Naqish.'],
    },
  },

  'amtsilah-lughawi-mudhari': {
    chapterId: 'amtsilah-lughawi-mudhari',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 22 (Tashrif Lughawi: Fi’il Mudhari’ Ma’lum)',
    subTopics: [
      { id: 'lm-mudhari-14-dhamir', title: 'Peta 14 Dhamir & Huruf Mudhara’ah (أ ن ي ت)', sectionKey: 'B' },
      { id: 'lm-mudhari-afalul-khamsah', title: 'Af’alul Khamsah & Nun Niswah (Mabni Sukun)', sectionKey: 'C' },
      { id: 'lm-mudhari-nun-niswah-ilal', title: 'I’lal Pada Nun Niswah (يَصُنَّ، يَبِعْنَ، يَخَفْنَ)', sectionKey: 'D' },
      { id: 'lm-mudhari-naqish-jamak', title: 'Pertemuan Huruf Illat dengan Wawu & Ya’ (يَغْزُونَ، يَرْمُونَ، يَرْضَوْنَ)', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 22 kitab Amtsilah memuat tashrif lengkap 14 dhamir Fi’il Mudhari’ Ma’lum dari wazan يَفْعُلُ beserta sepuluh kolom penerapan langsung pada seluruh bina’ kunci: يَنْصُرُ، يَمُدُّ، يَعَضُّ، يَفْعَلُّ، يَصُونُ، يَبِيعُ، يَخَافُ، يَغْزُو، يَرْمِي، dan يَرْضَى.',
      importance:
        'Halaman ini menjelaskan teka-teki klasik kitab kuning: mengapa صَانَ bersama mereka perempuan dibaca يَصُنَّ (satu Nun bertasydid!) dan mengapa يَغْزُو bersama mereka laki-laki (يَغْزُونَ) sama bunyinya dengan mereka perempuan (يَغْزُونَ)!',
      disciplineRelation:
        'Dalam ilmu Nahwu, lima bentuk ber-Nun (يَفْعُلَانِ، تَفْعُلَانِ، يَفْعُلُونَ، تَفْعُلُونَ، تَفْعُلِينَ) merupakan Al-Af’al al-Khamsah, sedangkan dua bentuk ber-Nun Niswah (يَفْعُلْنَ، تَفْعُلْنَ) berstatus mabni di atas sukun.',
      prerequisites: ['Menguasai Tashrif Lughawi Madhi dan pembagian huruf mudhara’ah (أ، ن، ي، ت).'],
    },
    konsepDasar: {
      summary: 'Fi’il Mudhari’ menyertakan tanda persona di awal (huruf mudhara’ah ي/ت/أ/ن) sekaligus tanda jumlah/jenis di akhir (ا، و، ي، ن).',
      terms: [
        {
          termArabic: 'الْأَفْعَالُ الْخَمْسَةُ',
          termIndo: 'Af’alul Khamsah',
          definition: 'Lima bentuk Fi’il Mudhari’ yang bersambung dengan Alif Tatsniyah (يَفْعُلَانِ/تَفْعُلَانِ), Wawu Jamak (يَفْعُلُونَ/تَفْعُلُونَ), atau Ya’ Mukhatabah (تَفْعُلِينَ).',
        },
        {
          termArabic: 'يَصُنَّ (مِنْ يَصُونُ)',
          termIndo: 'Idgham Nun Lam Fi’il + Nun Niswah',
          definition: 'Ketika Wawu pada يَصُونُ dibuang karena Lam fi’il (نْ) disukunkan untuk Nun Niswah (نَ), bertemulah dua huruf Nun lalu diidghamkan menjadi يَصُنَّ.',
          distinction: 'Berbeda dengan يَبِعْنَ (dari يَبِيعُ) yang tidak mengidghamkan ‘Ain karena Lam fi’ilnya huruf ‘Ain, bukan Nun.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-mudhari-rule-1',
        title: 'Hukum Pembuangan Illat pada Nun Niswah (Posisi 6 & 12) dan Naqish Jamak/Mukhatabah',
        statement: 'يَصُونُ -> يَصُنَّ؛ يَبِيعُ -> يَبِعْنَ؛ يَخَافُ -> يَخَفْنَ؛ يَغْزُو -> يَغْزُونَ (مَرْفُوعٌ بِالنُّونِ / مَبْنِيٌّ عَلَى السُّكُونِ)؛ يَرْضَى -> يَرْضَوْنَ / تَرْضَيْنَ.',
        simpleExplanation: 'Pada Ajwaf, karena masuk Nun Niswah (posisi 6 هُنَّ & 12 أَنْتُنَّ) memaksa Lam fi’il bersukun, huruf mad di tengah (و/ي/ا) dibuang menghindari pertemuan dua sukun: يَصُنَّ (asal يَصُوْنْنَ), يَبِعْنَ, dan يَخَفْنَ. Sementara pada Naqish, ketika masuk Wawu jamak atau Ya’ mukhatabah (posisi 3, 9, 10), huruf ‘illat di akhir fi’il dibuang agar tidak menumpuk sukun.',
        formingElements: ['Nun Niswah (posisi 6 & 12): يَفْعُلْنَ / تَفْعُلْنَ', 'Mudha’af bersama Nun Niswah: يَمْدُدْنَ / يَعْضَضْنَ / يَفْعَلِلْنَ', 'Naqish Wawi (يَغْزُو) + Wawu jamak: يَغْزُونَ (Wawu fi’il dibuang)', 'Naqish Ya’i (يَرْمِي) + Wawu jamak: يَرْمُونَ (dhommah sebelum Wawu)', 'Naqish Alif (يَرْضَى) + Wawu/Ya’: يَرْضَوْنَ / تَرْضَيْنَ (fathah Dhad dipertahankan)'],
        processOrReason: 'Di bentuk يَغْزُونَ (posisi 3 jamak mudzakkar), Wawu yang tertulis adalah dhamir Wawu jamak, asalnya يَغْزُوُونَ lalu Wawu fi’il dibuang; sedangkan pada يَغْزُونَ (posisi 6 jamak muannats), Wawu yang ada adalah Lam fi’il dan Nun-nya adalah Nun Niswah yang mabni sukun. Pada يَرْضَى, fathah sebelum Alif dipertahankan menjadi يَرْضَوْنَ dan تَرْضَيْنَ agar tetap menunjukkan bahwa huruf yang dibuang adalah Alif.',
        applicationConditions: 'Pada Mudha’af seperti يَمُدُّ dan يَفْعَلُّ (contoh unik di hal. 22!), pertemuan dengan Nun Niswah wajib mengurai tasydid menjadi يَمْدُدْنَ dan يَفْعَلِلْنَ.',
        exceptions: 'Pada posisi ke-10 (أَنْتِ) Naqish Wawi, huruf Wawu fi’il dan dhommah sebelum Ya’ dibuang sehingga menjadi تَغْزِينَ (bukan تَغْزُوِينَ).',
        relationToOtherTopics: 'Pemahaman posisi ke-3 vs ke-6 pada Naqish (يَغْزُونَ, تَغْزِينَ) akan terus dipakai pada bab Nun Taukid (Hal. 23–24) dan Fi’il Nahyi (Hal. 26).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَصُونُ — يَصُونَانِ — يَصُونُونَ — تَصُونُ — تَصُونَانِ — يَصُنَّ',
        translation: 'Dia menjaga – mereka berdua menjaga – mereka (l) menjaga – mereka (p) menjaga.',
        focusPart: 'يَصُنَّ (posisi ke-6)',
        analysis: 'Asal kata يَصُونُ + نَ adalah يَصْوُنْنَ -> يَصُوْنْنَ. Huruf Wawu dibuang karena bertemu sukun Nun Lam fi’il, lalu kedua Nun diidghamkan menjadi يَصُنَّ.',
      },
      {
        arabic: 'يَرْمِي — يَرْمِيَانِ — يَرْمُونَ | تَرْمِي — تَرْمِينَ (١٠) vs يَرْمِينَ (٦)',
        translation: 'Dia melempar – mereka berdua – mereka (l) melempar | engkau (p) melempar vs mereka (p) melempar.',
        focusPart: 'يَرْمُونَ / تَرْمِينَ / يَرْمِينَ',
        analysis: 'Pada posisi 3 (يَرْمُونَ), Ya’ fi’il dibuang dan Mim didhommah untuk cocok dengan Wawu jamak. Pada posisi 10 (تَرْمِينَ) Ya’ fi’il dibuang dan diganti Ya’ mukhatabah, sedangkan pada posisi 6 (يَرْمِينَ) Ya’ fi’il tetap ada disertai Nun Niswah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menasrif Fi’il Mudhari’ ke 14 dhamir:',
      steps: [
        'Tentukan bentuk dasar gha’ib (يَفْعُلُ) berikut harakat ‘Ain-nya.',
        'Perhatikan huruf mudhara’ah: ي (posisi 1,2,3,6), ت (posisi 4,5,7,8,9,10,11,12), أ (posisi 13), ن (posisi 14).',
        'Saat membentuk posisi 6 (هُنَّ) & 12 (أَنْتُنَّ): sukunkan akhir -> urai Mudha’af (يَمْدُدْنَ) dan buang huruf mad Ajwaf (يَصُنَّ، يَبِعْنَ، يَخَفْنَ).',
        'Pada Naqish saat masuk Wawu jamak & Ya’ mukhatabah: buang huruf ‘illat akhir (يَرْمُونَ، تَغْزِينَ، يَرْضَوْنَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras kunci di halaman 22 antara posisi ke-3 (Jamak Mudzakkar), ke-6 (Jamak Muannats), dan ke-10 (Mufrad Mukhatabah):',
      tables: [
        {
          title: 'Matriks Posisi Kritis Fi’il Mudhari’ Lintas Bina’ (Hal. 22)',
          headers: ['Bina’', 'هُوَ (1)', 'هُمْ (3)', 'هُنَّ (6)', 'أَنْتِ (10)'],
          rows: [
            ['Shahih', 'يَنْصُرُ', 'يَنْصُرُونَ', 'يَنْصُرْنَ', 'تَنْصُرِينَ'],
            ['Mudha’af', 'يَمُدُّ', 'يَمُدُّونَ', 'يَمْدُدْنَ', 'تَمُدِّينَ'],
            ['Ajwaf Wawi', 'يَصُونُ', 'يَصُونُونَ', 'يَصُنَّ', 'تَصُونِينَ'],
            ['Ajwaf Ya’i', 'يَبِيعُ', 'يَبِيعُونَ', 'يَبِعْنَ', 'تَبِيعِينَ'],
            ['Naqish Wawi', 'يَغْزُو', 'يَغْزُونَ', 'يَغْزُونَ', 'تَغْزِينَ'],
            ['Naqish Ya’i', 'يَرْمِي', 'يَرْمُونَ', 'يَرْمِينَ', 'تَرْمِينَ'],
            ['Naqish Fathah', 'يَرْضَى', 'يَرْضَوْنَ', 'يَرْضَيْنَ', 'تَرْضَيْنَ'],
          ],
          takeaway: 'Perhatikan kemiripan lafadz pada Naqish (يَغْزُونَ di posisi 3 & 6; تَرْمِينَ di posisi 10 & 12) yang timbangan I’rab dan asalnya berbeda total.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَرْمِيُونَ / يَصُونْنَ / يَمُدْنَ',
        whyItHappens: 'Mempertahankan Ya’ fi’il sebelum Wawu jamak atau gagal mengurai Mudha’af serta membuang mad Ajwaf di posisi 6.',
        correctForm: 'يَرْمُونَ / يَصُنَّ / يَمْدُدْنَ',
        howToAvoid: 'Jangan biarkan huruf ‘illat akhir bertahan sebelum Wawu/Ya’ jamak-mukhatabah, dan selalu sukun-kan huruf akhir pada Nun Niswah.',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Lughawi Mudhari’ Ma’lum terdiri dari 14 dhamir (termasuk 5 Af’alul Khamsah dan 2 Nun Niswah) dengan aturan khas Fakkul Idgham, buang mad Ajwaf di posisi 6/12, serta buang ‘illat Naqish sebelum Wawu/Ya’.',
      keyTerms: ['Af’alul Khamsah', 'Nun Niswah', 'يَصُنَّ', 'يَبِعْنَ', 'يَغْزُونَ', 'يَرْضَوْنَ'],
      mustRemember: [
        'Posisi 6 & 12 pada يَمُدُّ menjadi يَمْدُدْنَ; pada يَصُونُ menjadi يَصُنَّ.',
        'Bentuk kembar lafadz namun beda wazan: يَغْزُونَ (يَفْعُونَ di posisi 3 vs يَفْعُلْنَ di posisi 6).',
      ],
      preQuizChecklist: ['Mampu membedakan wazan dan status hukum posisi 3, 6, 10, 12 pada Naqish.'],
    },
  },

  'amtsilah-lughawi-mudhari-majhul': {
    chapterId: 'amtsilah-lughawi-mudhari-majhul',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 23 (Tashrif Lughawi: Fi’il Mudhari’ Majhul)',
    subTopics: [
      { id: 'lm-mudhari-majhul-pola', title: 'Rumus Mudhari’ Majhul يُفْعَلُ (Dhommah Awal & Fathah Sebelum Akhir)', sectionKey: 'B' },
      { id: 'lm-mudhari-majhul-mudaaf-ajwaf', title: 'Perubahan يُمَدُّ (يُمْدَدْنَ) dan يُصَانُ (يُصَنَّ)', sectionKey: 'C' },
      { id: 'lm-mudhari-majhul-naqish', title: 'Naqish Majhul يُغْزَى (يُغْزَوْنَ / تُغْزَيْنَ / يُغْزَيَانِ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Kolom kanan halaman 23 memuat Tashrif Lughawi Fi’il Mudhari’ Mabni lil-Maf’ul (Pasif: sedang/akan dikenai pekerjaan) dari pola يُفْعَلُ disertai tiga contoh bina’ krusial: يُمَدُّ (Mudha’af), يُصَانُ (Ajwaf), dan يُغْزَى (Naqish).',
      importance:
        'Menjelaskan bagaimana kata pasif Mudhari’ menyeragamkan semua harakat ‘Ain fi’il dari berbagai bab menjadi Fathah sehingga pola Naqish Wawi (يُغْزَى) pun langsung mengikuti aturan Naqish berakhiran Alif Maqshurah!',
      disciplineRelation:
        'Dalam Mutammimah Bab Na’ibul Fa’il, rumus pembentukan Mudhari’ Majhul (dhommah huruf mudhara’ah, fathah sebelum akhir) terwujud secara konkret di tabel halaman 23 ini.',
      prerequisites: ['Menguasai Tashrif Lughawi Mudhari’ Ma’lum pada halaman 22.'],
    },
    konsepDasar: {
      summary: 'Semua Fi’il Mudhari’ Tsulatsi saat dipasifkan mendhommahkan huruf mudhara’ah (يُ/تُ/أُ/نُ) dan memfathahkan huruf sebelum akhir (يُفْعَلُ).',
      terms: [
        {
          termArabic: 'يُفْعَلُ (مَبْنِيٌّ لِلْمَفْعُولِ)',
          termIndo: 'Mudhari’ Majhul',
          definition: 'Bentuk kata kerja kini/mendatang pasif dengan dhommah awal dan fathah ‘Ain fi’il, seperti يُنْصَرُ (ia sedang ditolong), يُضْرَبُ, يُعْلَمُ.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-mudhari-majhul-rule-1',
        title: 'Mengapa يُصَانُ Berubah Menjadi Alif & يُغْزَى Menjadi يُغْزَوْنَ?',
        statement: 'يُمَدُّ (يُمْدَدْنَ)؛ يُصَانُ (يُصَنَّ)؛ يُغْزَى، يُغْزَيَانِ، يُغْزَوْنَ، تُغْزَى، تُغْزَيَانِ، يُغْزَيْنَ، تُغْزَيْنَ.',
        simpleExplanation: 'Pada Ajwaf يُصْوَنُ, harakat fathah pada Wawu dipindah ke huruf Shad dan Wawu berubah jadi Alif sehingga dibaca يُصَانُ; lalu saat masuk Nun Niswah Alif dibuang menjadi يُصَنَّ (dengan fathah Shad!). Pada Naqish يُغْزَوُ, karena harakat sebelum Wawu adalah fathah (bukan dhommah lagi), Wawu akhir berubah menjadi Alif Maqshurah (يُغْزَى).',
        formingElements: ['Pola dasar: يُفْعَلُ .. نُفْعَلُ', 'Mudha’af يُمَدُّ -> posisi 6/12: يُمْدَدْنَ (fathah Dal pertama)', 'Ajwaf يُصَانُ -> posisi 6/12: يُصَنَّ (fathah Shad, bukan dhommah)', 'Naqish يُغْزَى -> posisi 3: يُغْزَوْنَ (fathah Za’ + Wawu), posisi 10: تُغْزَيْنَ (fathah Za’ + Ya’)'],
        processOrReason: 'Karena huruf sebelum Alif pada يُغْزَى dan يُصَانُ berharakat fathah, harakat fathah tersebut selalu dipertahankan saat huruf illat dibuang di posisi jamak (يُغْزَوْنَ) maupun Nun Niswah (يُصَنَّ).',
        applicationConditions: 'Pada tatsniyah يُغْزَى, Alif berubah menjadi Ya’ (يُغْزَيَانِ) karena jatuh pada posisi huruf ke-4.',
        exceptions: 'Perbedaan kecil namun fatal dengan ma’lum: يُغْزَى pasif menjadi يُغْزَيَانِ (dengan Ya’), sedangkan يَغْزُو aktif menjadi يَغْزُوَانِ (dengan Wawu).',
        relationToOtherTopics: 'Bandingkan langsung dengan tabel aktif يَصُونُ dan يَغْزُو di halaman 22 sebelumnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يُغْزَى — يُغْزَيَانِ — يُغْزَوْنَ — تُغْزَى — تُغْزَيَانِ — يُغْزَيْنَ ... تُغْزَيْنَ (١٠)',
        translation: 'Dia sedang diperangi – mereka berdua – mereka (l) – mereka (p) | engkau (p) sedang diperangi.',
        focusPart: 'يُغْزَيَانِ / يُغْزَوْنَ / تُغْزَيْنَ',
        analysis: 'Huruf Za’ yang difathah menjadi ciri khas pasif. Pada posisi 2 (tatsniyah) menjadi Ya’ (يُغْزَيَانِ), dan pada posisi 3 Alif dibuang namun fathah Za’ tetap (يُغْزَوْنَ).',
      },
      {
        arabic: 'يُصَانُ — يُصَانَانِ — يُصَانُونَ ... يُصَنَّ (٦) ... تُصَنَّ (١٢)',
        translation: 'Dia sedang dijaga – mereka berdua menjaga – mereka (p) sedang dijaga.',
        focusPart: 'يُصَنَّ (fathah Shad) vs يَصُنَّ (dhommah Shad)',
        analysis: 'Dalam bentuk aktif يَصُنَّ huruf mudhara’ah fathah dan Shad dhommah; dalam pasif يُصَنَّ huruf mudhara’ah dhommah dan Shad fathah.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menyusun 14 dhamir Fi’il Mudhari’ Majhul:',
      steps: [
        'Dhommahkan seluruh huruf mudhara’ah (يُـ / تُـ / أُـ / نُـ) dan fathahkan ‘Ain sebelum akhir.',
        'Ubah Ajwaf menjadi Alif mad (يُصَانُ / يُبَاعُ) dan buang Alif pada posisi 6 & 12 sambil mempertahankan fathah (يُصَنَّ / يُبَعْنَ).',
        'Ubah Naqish apa pun menjadi akhiran Alif Maqshurah (يُغْزَى / يُرْمَى) lalu tasrif persis seperti pola يَرْضَى (يُغْزَيَانِ، يُغْزَوْنَ، تُغْزَيْنَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Kontras kunci antara Mudhari’ Ma’lum dan Mudhari’ Majhul pada tiga contoh halaman 23:',
      tables: [
        {
          title: 'Kontras Mudhari’ Ma’lum (Hal. 22) vs Majhul (Hal. 23)',
          headers: ['Bina’', 'Ma’lum (1 / 3 / 6)', 'Majhul (1 / 3 / 6)'],
          rows: [
            ['Mudha’af', 'يَمُدُّ / يَمُدُّونَ / يَمْدُدْنَ', 'يُمَدُّ / يُمَدُّونَ / يُمْدَدْنَ'],
            ['Ajwaf', 'يَصُونُ / يَصُونُونَ / يَصُنَّ', 'يُصَانُ / يُصَانُونَ / يُصَنَّ'],
            ['Naqish', 'يَغْزُو / يَغْزُونَ / يَغْزُونَ', 'يُغْزَى / يُغْزَوْنَ / يُغْزَيْنَ'],
          ],
          takeaway: 'Seluruh Naqish pada Mudhari’ Majhul menyamakan polanya dengan يُغْزَى (tatsniyah ber-Ya’, jamak ber-fathah sebelum Wawu).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يُغْزُوَانِ atau يُغْزُونَ (dhommah Za’)',
        whyItHappens: 'Menyamakan tasrif Naqish pasif dengan aktif يَغْزُو.',
        correctForm: 'يُغْزَيَانِ / يُغْزَوْنَ',
        howToAvoid: 'Begitu huruf mudhara’ah didhommah dan akhir menjadi Alif (يُغْزَى), perlakukan seluruh tasrifnya seperti يَرْضَى.',
      },
    ],
    ringkasan: {
      coreRule: 'Tashrif Lughawi Mudhari’ Majhul berpola يُفْعَلُ (dhommah mudhara’ah, fathah sebelum akhir), mengubah Ajwaf menjadi يُصَانُ (يُصَنَّ) dan Naqish menjadi يُغْزَى (يُغْزَوْنَ).',
      keyTerms: ['يُفْعَلُ', 'يُمَدُّ', 'يُمْدَدْنَ', 'يُصَانُ', 'يُصَنَّ', 'يُغْزَى'],
      mustRemember: [
        'Tiga contoh utama di kolom kanan halaman 23: يُمَدُّ، يُصَانُ، يُغْزَى.',
        'Pada posisi 6, يُمَدُّ menjadi يُمْدَدْنَ dan يُصَانُ menjadi يُصَنَّ.',
      ],
      preQuizChecklist: ['Dapat membedakan lafadz aktif vs pasif di posisi 1, 2, 3, dan 6 pada ketiga contoh kitab.'],
    },
  },

  'amtsilah-nun-taukid': {
    chapterId: 'amtsilah-nun-taukid',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 23 (Mudhari’ + Nun Taukid Tsaqilah)',
    subTopics: [
      { id: 'lm-taukid1-aturan', title: 'Empat Perubahan Saat Masuk Nun Taukid Tsaqilah (ّ)', sectionKey: 'C' },
      { id: 'lm-taukid1-afalul-khamsah', title: 'Pembuangan Nun Rafa’, Wawu/Ya’ Jamak, & Alif Fashilah (انِّ)', sectionKey: 'C' },
      { id: 'lm-taukid1-empat-mutal', title: 'Penerapan pada Ajwaf & Naqish (يَصُونَنَّ، يَغْزُوَنَّ، يَرْمِيَنَّ، يَرْضَيَنَّ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Di sisi kiri halaman 23, kitab memaparkan penguatan makna Fi’il Mudhari’ dengan Nun Taukid Tsaqilah (نّ = bersungguh-sungguh / pasti akan ...) untuk seluruh 14 dhamir pada empat contoh penuh jebakan i’lal: يَصُونَنَّ، يَغْزُوَنَّ، يَرْمِيَنَّ، dan يَرْضَيَنَّ.',
      importance:
        'Bentuk ber-Nun Taukid ini sangat sering muncul dalam sumpah dan ancaman Al-Qur’an (seperti لَيُسْجَنَنَّ، وَلَتَجِدَنَّ، وَلَتُسْأَلُنَّ، لَا تَرَوُنَّ), namun banyak pelajar keliru menentukan harakat sebelum Nun bertasydid.',
      disciplineRelation:
        'Dalam Mutammimah Bab I’rab Af’al, Mudhari’ yang bersambung langsung dengan Nun Taukid (posisi 1, 4, 7, 13, 14) berstatus Mabni Fathah, sedangkan yang diselingi Wawu/Ya’/Alif tetap Mu’rab secara taqdir.',
      prerequisites: ['Menguasai 14 posisi Tashrif Lughawi Mudhari’ Ma’lum (halaman 22).'],
    },
    konsepDasar: {
      summary: 'Nun Taukid Tsaqilah (نّ) masuk ke 14 posisi Fi’il Mudhari’ dengan harakat akhir bergantung pada jenis dhamir yang menempel sebelum Nun tersebut.',
      terms: [
        {
          termArabic: 'نُونُ التَّوْكِيدِ الثَّقِيلَةُ',
          termIndo: 'Nun Taukid Tsaqilah',
          definition: 'Huruf Nun ganda bertasydid yang disambungkan ke akhir Fi’il Mudhari’ atau Amr untuk mempertegas kesungguhan makna; berharakat fathah (نَّ) selain pada tatsniyah dan jamak muannats yang berharakat kasrah (انِّ).',
        },
        {
          termArabic: 'الْأَلِفُ الْفَاصِلَةُ',
          termIndo: 'Alif Pemisah (Fashilah)',
          definition: 'Alif tambahan yang wajib disisipkan di antara Nun Niswah dan Nun Taukid Tsaqilah pada posisi 6 & 12 (seperti يَصُنَّانِّ dan يَغْزُونَانِّ) agar tidak berkumpul tiga huruf Nun berturut-turut.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-taukid1-rule-1',
        title: 'Kaidah 4 Kelompok Perubahan Saat Nun Taukid Tsaqilah Masuk',
        statement: '١. الْمُفْرَدُ وَالْمُتَكَلِّمُ (ـَنَّ)؛ ٢. التَّثْنِيَةُ (ـَانِّ)؛ ٣. جَمْعُ الْمُذَكَّرِ وَالْمُخَاطَبَةِ (ـُنَّ / ـِنَّ؛ وَفِي يَرْضَى ـَوُنَّ / ـَيِنَّ)؛ ٤. جَمْعُ الْمُؤَنَّثِ (ـنَانِّ).',
        simpleExplanation: 'Ada empat aturan utama di tabel halaman 23: (1) Pada posisi mufrad & mutakallim (1,4,7,13,14), huruf akhir fi’il difathahkan lalu disambung نَّ — huruf illat Naqish muncul kembali (يَغْزُوَنَّ، يَرْمِيَنَّ، يَرْضَيَنَّ). (2) Pada tatsniyah (2,5,8,11), Nun rafa’ dibuang dan Nun taukid dikasrahkan (ـَانِّ). (3) Pada jamak mudzakkar (3,9) & mukhatabah (10), Nun rafa’ + Wawu/Ya’ dibuang dan tinggal dhommah/kasrah sebelum نَّ (يَغْزُنَّ، تَرْمِنَّ), kecuali Naqish Alif (يَرْضَى) yang tetap mempertahankan Wawu/Ya’ berharakat agar tidak hilang petunjuk Alifnya (يَرْضَوُنَّ، تَرْضَيِنَّ)! (4) Pada jamak muannats (6,12), disisipkan Alif pemisah sebelum Nun kasrah (ـنَانِّ).',
        formingElements: ['Mufrad (1,4,7,13,14): يَصُونَنَّ / يَغْزُوَنَّ / يَرْمِيَنَّ / يَرْضَيَنَّ', 'Tatsniyah (2,5,8,11): يَصُونَانِّ / يَغْزُوَانِّ / يَرْمِيَانِّ / يَرْضَيَانِّ', 'Jamak Mudzakkar (3,9): يَصُونُنَّ / يَغْزُنَّ / يَرْمُنَّ / يَرْضَوُنَّ', 'Mukhatabah (10): تَصُونِنَّ / تَغْزِنَّ / تَرْمِنَّ / تَرْضَيِنَّ', 'Jamak Muannats (6,12): يَصُنَّانِّ / يَغْزُونَانِّ / يَرْمِينَانِّ / يَرْضَيْنَانِّ'],
        processOrReason: 'Pada يَغْزُنَّ (asalnya يَغْزُوُونَنَّ -> يَغْزُونَّ), Nun rafa’ dibuang menghindari 3 Nun, lalu Wawu jamak sukun dibuang menghindari dua sukun karena dhommah Za’ sudah mewakili Wawu. Namun pada يَرْضَوُنَّ, huruf Dhad berharakat fathah; jika Wawu dibuang maka ciri jamaknya hilang—sehingga Wawu tetap ditulis dan didhommahkan (يَرْضَوُنَّ)!',
        applicationConditions: 'Aturan يَرْضَوُنَّ dan تَرْضَيِنَّ berlaku untuk semua Fi’il Mu’tal berakhiran Alif Maqshurah termasuk fi’il mudhari’ majhul seperti يُغْزَوُنَّ dan تُغْزَيِنَّ.',
        exceptions: 'Pada يَصُنَّانِّ (Ajwaf berakar akhir Nun), pertemuan dua Nun sebelum Alif tetap tertulis bertasydid sebelum Alif pemisah: يَصُنَّانِّ (dari يَصُنَّ + ا + نِّ).',
        relationToOtherTopics: 'Bandingkan dengan Nun Taukid Khafifah di bab berikut (Hal. 24) yang menggugurkan seluruh kelompok bernun kasrah (tatsniyah & jamak muannats).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَرْمِيَنَّ — يَرْمِيَانِّ — يَرْمُنَّ ... تَرْمِنَّ (١٠) ... يَرْمِينَانِّ (٦)',
        translation: 'Sungguh dia akan melempar – sungguh mereka berdua – sungguh mereka (l) – sungguh engkau (p) – sungguh mereka (p).',
        focusPart: 'يَرْمِيَنَّ vs يَرْمُنَّ vs تَرْمِنَّ vs يَرْمِينَانِّ',
        analysis: 'Pada posisi 1 Ya’ muncul dan difathahkan (يَرْمِيَنَّ). Pada posisi 3 Wawu jamak hilang dan tersisa dhommah Mim (يَرْمُنَّ). Pada posisi 10 Ya’ mukhatabah hilang dan tersisa kasrah Mim (تَرْمِنَّ). Pada posisi 6 Nun Niswah disambung Alif Fashilah (يَرْمِينَانِّ).',
      },
      {
        arabic: 'يَرْضَى -> يَرْضَوُنَّ (٣) / تَرْضَيِنَّ (١٠)',
        translation: 'Sungguh mereka (l) benar-benar akan ridha / sungguh engkau (p) benar-benar akan ridha.',
        focusPart: 'وُ dan يِ berharakat pada يَرْضَوُنَّ & تَرْضَيِنَّ',
        analysis: 'Karena huruf Dhad berharakat fathah (bukan dhommah/kasrah), Wawu jamak dan Ya’ mukhatabah tidak boleh dibuang, melainkan diberi harakat dhommah/kasrah untuk menyambung ke Nun bertasydid (persis seperti ayat وَلَتَرَوُنَّ الْجَحِيمَ).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk Mudhari’ dengan Nun Taukid Tsaqilah:',
      steps: [
        'Tulis bentuk dasar Mudhari’ yang ingin dikuatkan.',
        'Mufrad/Mutakallim (1,4,7,13,14): Fathahkan huruf akhir + نَّ (kembalikan ‘illat Naqish: يَغْزُوَنَّ).',
        'Tatsniyah (2,5,8,11): Buang Nun rafa’ + ubah Nun taukid menjadi kasrah (يَغْزُوَانِّ).',
        'Jamak Mudzakkar/Mukhatabah (3,9,10): Buang Nun rafa’ dan Wawu/Ya’ jika sebelumnya dhommah/kasrah (يَغْزُنَّ/تَرْمِنَّ), atau hidupkan Wawu/Ya’ jika sebelumnya fathah (يَرْضَوُنَّ/تَرْضَيِنَّ).',
        'Jamak Muannats (6,12): Sisipkan Alif sebelum نِّ kasrah (يَرْضَيْنَانِّ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 4 contoh kitab pada 4 posisi krusial (Mufrad 1, Jamak Mudzakkar 3, Mukhatabah 10, Jamak Muannats 6):',
      tables: [
        {
          title: 'Matriks Nun Taukid Tsaqilah pada 4 Mauzun Kitab (Hal. 23)',
          headers: ['Bentuk Dasar', 'هُوَ (1)', 'هُمْ (3)', 'أَنْتِ (10)', 'هُنَّ (6)'],
          rows: [
            ['يَصُونُ (Ajwaf)', 'يَصُونَنَّ', 'يَصُونُنَّ', 'تَصُونِنَّ', 'يَصُنَّانِّ'],
            ['يَغْزُو (Naqish Wawi)', 'يَغْزُوَنَّ', 'يَغْزُنَّ', 'تَغْزِنَّ', 'يَغْزُونَانِّ'],
            ['يَرْمِي (Naqish Ya’i)', 'يَرْمِيَنَّ', 'يَرْمُنَّ', 'تَرْمِنَّ', 'يَرْمِينَانِّ'],
            ['يَرْضَى (Naqish Alif)', 'يَرْضَيَنَّ', 'يَرْضَوُنَّ', 'تَرْضَيِنَّ', 'يَرْضَيْنَانِّ'],
          ],
          takeaway: 'Kunci membedakan يَرْضَوُنَّ dengan يَغْزُنَّ/يَرْمُنَّ terletak pada harakat huruf sebelum akhir: fathah menuntut dipertahankannya Wawu/Ya’ berharakat.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَرْضُنَّ atau يَغْزُوُنَّ atau يَرْمِيُونَنَّ',
        whyItHappens: 'Menyamakan perlakuan Naqish ber-fathah (يَرْضَى) dengan Naqish ber-dhommah/kasrah, atau mempertahankan 3 Nun dan dua sukun.',
        correctForm: 'يَرْضَوُنَّ / يَغْزُنَّ / يَرْمُنَّ',
        howToAvoid: 'Cek harakat huruf akhir akar: bila dhommah/kasrah, buang Wawu/Ya’ jamak (يَغْزُنَّ/يَرْمُنَّ); bila fathah, hidupkan Wawu/Ya’ (يَرْضَوُنَّ/تَرْضَيِنَّ).',
      },
    ],
    ringkasan: {
      coreRule: 'Nun Taukid Tsaqilah mengubah 14 posisi Mudhari’ dalam empat kelompok aturan: ـَنَّ (mufrad), ـَانِّ (tatsniyah), ـُنَّ/ـِنَّ atau ـَوُنَّ/ـَيِنَّ (jamak/mukhatabah), dan ـنَانِّ dengan Alif Fashilah (jamak muannats).',
      keyTerms: ['نُونُ التَّوْكِيدِ الثَّقِيلَةُ', 'Alif Fashilah', 'يَغْزُنَّ', 'يَرْضَوُنَّ', 'يَصُنَّانِّ'],
      mustRemember: [
        'Harakati kasrah Nun Taukid Tsaqilah hanya di posisi 2, 5, 6, 8, 11, 12.',
        'Wawu jamak dan Ya’ mukhatabah tidak dibuang bila huruf sebelumnya fathah (يَرْضَوُنَّ / تَرْضَيِنَّ).',
      ],
      preQuizChecklist: ['Dapat menasrif penuh keempat contoh di halaman 23 tanpa tertukar posisi 3, 6, dan 10.'],
    },
  },

  'amtsilah-nun-taukid-khafifah': {
    chapterId: 'amtsilah-nun-taukid-khafifah',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 24 (Mudhari’ + Nun Taukid Khafifah — 8 Posisi)',
    subTopics: [
      { id: 'lm-khafifah-8-posisi', title: 'Pembatasan 8 Posisi & Alasan Gugurnya Tatsniyah–Jamak Muannats', sectionKey: 'B' },
      { id: 'lm-khafifah-tiga-mauzun', title: 'Penerapan 3 Mauzun Naqish (يَغْزُوَنْ، يَرْمِيَنْ، يَرْضَيَنْ)', sectionKey: 'D' },
      { id: 'lm-khafifah-waqf', title: 'Perbedaan Khafifah vs Tsaqilah & Pengenalan Ayat Al-Qur’an', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Kolom kanan halaman 24 menyajikan Fi’il Mudhari’ Ma’lum dengan Nun Taukid Khafifah (نْ sukun). Di tabel asli kitab, enam kolom diberi garis kosong (—) sehingga hanya terisi 8 posisi saja dengan tiga contoh: يَغْزُوَنْ، يَرْمِيَنْ، dan يَرْضَيَنْ.',
      importance:
        'Menjelaskan kaidah fonologi penting bahasa Arab mengapa Nun sukun penguat tidak pernah bisa masuk ke bentuk berdua (tatsniyah) dan jamak perempuan (jamak muannats), serta hubungannya dengan ayat terkenal Al-Qur’an (لَنَسْفَعَنْ -> لَنَسْفَعًا dan وَلَيَكُونًا).',
      disciplineRelation:
        'Dalam Mutammimah Bab Waqf, Nun Taukid Khafifah yang disambung langsung (setelah fathah) dibaca menjadi Alif Mad ‘Iwadh ketika berhenti (waqf).',
      prerequisites: ['Menguasai 14 posisi Nun Taukid Tsaqilah pada halaman 23.'],
    },
    konsepDasar: {
      summary: 'Nun Taukid Khafifah berupa satu huruf Nun bersukun (نْ) yang maknanya menguatkan namun lebih ringan dari Tsaqilah; hanya sah pada 8 posisi yang tidak berakhir dengan Alif sebelum Nun.',
      terms: [
        {
          termArabic: 'نُونُ التَّوْكِيدِ الْخَفِيفَةُ',
          termIndo: 'Nun Taukid Khafifah',
          definition: 'Huruf penguat akhir fi’il berupa Nun sukun (نْ) yang tidak bertasydid, hanya berlaku pada 5 bentuk mufrad/mutakallim, 2 jamak mudzakkar, dan 1 mukhatabah.',
          distinction: 'Berbeda dengan Tsaqilah (نَّ / نِّ) yang mengisi penuh 14 posisi.',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-khafifah-rule-1',
        title: 'Mengapa 6 Posisi Dikosongkan & Mengapa Posisi 3/9/10 Tetap Sah?',
        statement: 'تَدْخُلُ الْخَفِيفَةُ فِي ٨ مَوَاضِعَ: (١، ٣، ٤، ٧، ٩، ١٠، ١٣، ١٤) وَتَمْتَنِعُ فِي التَّثْنِيَةِ (٢، ٥، ٨، ١١) وَجَمْعِ الْإِنَاثِ (٦، ١٢).',
        simpleExplanation: 'Pada Tatsniyah dan Jamak Muannats (memakai Alif Fashilah), sesudah huruf Alif mad yang sukun akan langsung bertemu Nun Khafifah yang juga sukun—menciptakan pertemuan dua sukun yang terlarang tanpa jalan keluar (sebab jika Alif dibuang, tandanya hilang!). Sebaliknya, pada Jamak Mudzakkar (يَغْزُنْ) dan Mukhatabah (تَغْزِنْ), huruf Wawu/Ya’ bisa dibuang dan diwakili oleh dhommah/kasrah sebelumnya (atau dihidupkan berharakat pada يَرْضَوُنْ/تَرْضَيِنْ).',
        formingElements: ['Posisi sah (8): هُوَ (١)، هُمْ (٣)، هِيَ (٤)، أَنْتَ (٧)، أَنْتُمْ (٩)، أَنْتِ (١٠)، أَنَا (١٣)، نَحْنُ (١٤)', 'Posisi terlarang (6): هُمَا (٢)، هُمَا (٥)، هُنَّ (٦)، أَنْتُمَا (٨)، أَنْتُمَا (١١)، أَنْتُنَّ (١٢)'],
        processOrReason: 'Karena Nun Khafifah bersukun dan tidak punya harakat kasrah untuk meringankan Alif seperti pada Tsaqilah (ـَانِّ), pertemuan Alif sukun + Nun sukun mutlak ditolak menurut jumhur ulama sharaf.',
        applicationConditions: 'Pada ketiga contoh halaman 24 (يَغْزُوَنْ، يَرْمِيَنْ، يَرْضَيَنْ), posisi ke-3 adalah يَغْزُنْ، يَرْمُنْ، dan يَرْضَوُنْ, sedangkan posisi ke-10 adalah تَغْزِنْ، تَرْمِنْ، dan تَرْضَيِنْ.',
        exceptions: 'Pada mushaf Al-Qur’an Utsmani, kata kerja bermakna Nun Khafifah yang jatuh sebelum waqf ditulis dengan tanwin fathah (لَنَسْفَعًا بِالنَّاصِيَةِ، لَيَكُونًا مِنَ الصَّاغِرِينَ).',
        relationToOtherTopics: 'Prinsip 6 posisi kosong ini identik dengan Nun Taukid Khafifah pada Fi’il Amr (halaman 26: hanya 6 posisi dari 12).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'يَغْزُوَنْ — (—) — يَغْزُنْ — تَغْزُوَنْ — (—) — (—) — تَغْزُوَنْ — (—) — تَغْزُنْ — تَغْزِنْ — (—) — (—) — أَغْزُوَنْ — نَغْزُوَنْ',
        translation: 'Sungguh dia (l) akan memerangi – sungguh mereka (l) – sungguh dia (p) – sungguh engkau (l) – sungguh kalian (l) – sungguh engkau (p) – sungguh aku – sungguh kami.',
        focusPart: 'Delapan posisi terisi, enam posisi bertanda (—)',
        analysis: 'Dari 14 baris dhamir, baris ke-2, 5, 6, 8, 11, dan 12 kosong karena semuanya berakhir dengan Alif sebelum Nun penguat.',
      },
      {
        arabic: 'يَرْضَيَنْ — يَرْضَوُنْ — تَرْضَيَنْ — تَرْضَوُنْ — تَرْضَيِنْ',
        translation: 'Sungguh dia / mereka (l) / engkau (l) / kalian (l) / engkau (p) akan ridha.',
        focusPart: 'يَرْضَوُنْ / تَرْضَيِنْ',
        analysis: 'Sama persis dengan versi Tsaqilahnya, kecuali tasydid dihilangkan menjadi Nun sukun.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk Mudhari’ ber-Nun Taukid Khafifah:',
      steps: [
        'Ambil bentuk Nun Taukid Tsaqilah dari 14 posisi.',
        'Coret (kosongkan) seluruh 6 posisi yang Nun taukidnya berharakat kasrah sesudah Alif (2, 5, 6, 8, 11, 12).',
        'Pada 8 posisi yang tersisa, ganti نَّ bertasydid dengan نْ sukun.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Perbandingan langsung versi Tsaqilah vs Khafifah:',
      tables: [
        {
          title: 'Kontras Nun Taukid Tsaqilah (Hal. 23) vs Khafifah (Hal. 24)',
          headers: ['Posisi Dhamir', 'Tsaqilah (يَرْمِيَنَّ)', 'Khafifah (يَرْمِيَنْ)'],
          rows: [
            ['1, 4, 7, 13, 14 (Mufrad/Mutakallim)', 'يَرْمِيَنَّ / تَرْمِيَنَّ / أَرْمِيَنَّ', 'يَرْمِيَنْ / تَرْمِيَنْ / أَرْمِيَنْ'],
            ['3 & 9 (Jamak Mudzakkar)', 'يَرْمُنَّ / تَرْمُنَّ', 'يَرْمُنْ / تَرْمُنْ'],
            ['10 (Mukhatabah)', 'تَرْمِنَّ', 'تَرْمِنْ'],
            ['2, 5, 8, 11 (Tatsniyah)', 'يَرْمِيَانِّ / تَرْمِيَانِّ', 'Tidak Berlaku (—)'],
            ['6 & 12 (Jamak Muannats)', 'يَرْمِينَانِّ / تَرْمِينَانِّ', 'Tidak Berlaku (—)'],
          ],
          takeaway: 'Khafifah persis merupakan pembuangan tasydid dari 8 posisi Tsaqilah yang berujung نَّ.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'يَغْزُوَانْ atau يَغْزُونَانْ',
        whyItHappens: 'Memaksakan masuknya Nun Taukid Khafifah pada Tatsniyah dan Jamak Muannats.',
        correctForm: 'Hanya 8 posisi yang sah; Tatsniyah & Jamak Muannats hanya memakai Tsaqilah (يَغْزُوَانِّ / يَغْزُونَانِّ).',
        howToAvoid: 'Hafal angka kuncinya: Mudhari’ + Tsaqilah = 14 posisi; Mudhari’ + Khafifah = 8 posisi.',
      },
    ],
    ringkasan: {
      coreRule: 'Nun Taukid Khafifah (نْ) hanya sah pada 8 posisi Fi’il Mudhari’ (tanpa 4 Tatsniyah dan 2 Jamak Muannats) agar terhindar dari bertemunya Alif sukun dengan Nun sukun.',
      keyTerms: ['نُونُ التَّوْكِيدِ الْخَفِيفَةُ', '8 Posisi', 'يَغْزُوَنْ', 'يَرْمِيَنْ', 'يَرْضَوُنْ'],
      mustRemember: [
        '6 posisi yang kosong adalah 2, 5, 6, 8, 11, dan 12.',
        'Posisi ke-3 pada يَرْضَى berbunyi يَرْضَوُنْ dan posisi ke-10 berbunyi تَرْضَيِنْ.',
      ],
      preQuizChecklist: ['Bisa menyebutkan 8 posisi sah dan menjelaskan alasan kosongnya 6 posisi lainnya.'],
    },
  },

  'amtsilah-amr-nahyi': {
    chapterId: 'amtsilah-amr-nahyi',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 24 (Fi’il Amr Ma’lum Gha’ib & Hadhir — 12 Posisi)',
    subTopics: [
      { id: 'lm-amr-12-posisi', title: 'Struktur 12 Posisi (6 Gha’ib dengan Lam Amr + 6 Hadhir)', sectionKey: 'B' },
      { id: 'lm-amr-pembentukan', title: 'Cara Membentuk Amr Hadhir & Kaidah Hamzah Washal', sectionKey: 'C' },
      { id: 'lm-amr-sebelas-contoh', title: 'Sebelas Ragam Bina’ Kitab (لِيَمُدَّ/مُدَّ hingga لِيَفِ/فِ & لِيَرَ/رَ)', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Sisi kiri halaman 24 menyajikan Fi’il Amr Ma’lum (Kata Perintah Aktif) dalam 12 posisi pelaku (6 Gha’ib memakai Lam Amr لِـ + Mudhari’ majzum, dan 6 Hadhir/Mukhatab langsung berbentuk Amr) dengan 11 contoh lengkap dari Shahih hingga Fi’il satu huruf (فِ dan رَ).',
      importance:
        'Bab ini menyatukan pemahaman antara materi Tashrif Istilahi (pembentukan amr tunggal) dan Nahwu (hukum mabni Fi’il Amr atas tanda jazm mudhari’-nya: sukun, buang huruf ‘illat, dan buang Nun).',
      disciplineRelation:
        'Dalam Mutammimah Bab I’rab Af’al dinyatakan kaidah emas: "الْأَمْرُ مَبْنِيٌّ عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ" (Fi’il Amr dimabnikan atas tanda jazm mudhari’-nya), yang tampak jelas pada tabel 6 posisi Hadhir ini.',
      prerequisites: ['Menguasai Tashrif Lughawi Mudhari’ Ma’lum dan tanda-tanda Jazm.'],
    },
    konsepDasar: {
      summary: 'Perintah aktif terdiri atas 6 posisi Gha’ib (diawali لِـ yang mensukunkan/menjazmkan mudhari’nya) dan 6 posisi Hadhir (dibuang huruf mudhara’ahnya dan diakhirkan sesuai tanda jazm). Tidak ada kolom Mutakallim di Amr Ma’lum.',
      terms: [
        {
          termArabic: 'لَامُ الْأَمْرِ',
          termIndo: 'Lam Amr',
          definition: 'Huruf Lam berharakat kasrah (لِـ) yang masuk ke Fi’il Mudhari’ gha’ib (dan majhul) untuk mengubah artinya menjadi perintah ("hendaknya dia ..."), sekaligus menjazmkan fi’il tersebut.',
        },
        {
          termArabic: 'بِنَاءُ الْأَمْرِ عَلَى الْجَزْمِ',
          termIndo: 'Tanda Mabni Amr Hadhir',
          definition: 'Mufrad mudzakkar mabni sukun (اُفْعُلْ) atau buang huruf ‘illat (اُغْزُ / فِ / رَ); sedangkan tatsniyah, jamak mudzakkar, dan mukhatabah mabni atas buang Nun (اُفْعُلَا، اُفْعُلُوا، اُفْعُلِي).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'lm-amr-rule-1',
        title: 'Cara Membentuk Amr Hadhir & Pengembalian Huruf Illat Saat Tatsniyah/Jamak',
        statement: 'لِيَصُنْ / صُنْ، صُونَا، صُونُوا، صُونِي، صُونَا، صُنَّ؛ لِيَغْزُ / اُغْزُ، اُغْزُوَا، اُغْزُوا، اُغْزِي، اُغْزُوَا، اُغْزُونَ؛ لِيَرَ / رَ، رَيَا، رَوْا، رَيْ، رَيَا، رَيْنَ.',
        simpleExplanation: 'Pada Ajwaf (صُنْ، بِعْ، خَفْ) dan Naqish (اُغْزُ، فِ، رَ), huruf ‘illat yang terbuang pada bentuk mufrad mudzakkar (صُنْ، فِ) langsung MUNCUL KEMBALI ketika disambung Alif Tatsniyah, Wawu Jamak, dan Ya’ Mukhatabah karena pertemuan dua sukun sudah hilang (صُونَا، صُونُوا، فِيَا، رَيَا)!',
        formingElements: ['6 Gha’ib: لِيَفْعُلْ، لِيَفْعُلَا، لِيَفْعُلُوا، لِتَفْعُلْ، لِتَفْعُلَا، لِيَفْعُلْنَ', '6 Hadhir: اُفْعُلْ، اُفْعُلَا، اُفْعُلُوا، اُفْعُلِي، اُفْعُلَا، اُفْعُلْنَ', 'Mudha’af Hadhir 6–12: مُدَّ / فِرَّ / عَضَّ -> posisi 12 (Nun Niswah) wajib diurai: اُمْدُدْنَ / اِفْرِرْنَ / اِعْضَضْنَ!'],
        processOrReason: 'Pada posisi Hadhir Jamak Muannats (أَنْتُنَّ: posisi ke-12), huruf akhir kembali bertemu sukun Nun Niswah—akibatnya huruf pertama yang tadinya hilang di صُونُوا kembali dibuang menjadi صُنَّ (dari صُنْ + نَ) dan Mudha’af yang bertasydid مُدَّ terurai kembali dan membutuhkan Hamzah Washal menjadi اُمْدُدْنَ (karena Mim sekarang sukun)!',
        applicationConditions: 'Pada Mitsal وَعَدَ, huruf Wawu tetap hilang di semua 12 posisi (لِيَعِدْ.. عِدْ، عِدَا، عِدُوا، عِدِي، عِدَا، عِدْنَ). Pada وَفَى -> فِ, saat berdua/jamak Ya’ kembali menjadi فِيَا، فُوا، فِينَ.',
        exceptions: 'Pada Mudha’af Hadhir posisi 7–11 (مُدَّ، مُدَّا، مُدُّوا، مُدِّي), karena huruf pertamanya hidup (Mim berharakat dhommah), ia TIDAK memakai Hamzah Washal; namun tepat di posisi 12 (اُمْدُدْنَ) saat idgham terurai, Mim kembali sukun sehingga Hamzah Washal wajib muncul lagi!',
        relationToOtherTopics: 'Sisi sebaliknya adalah Amr Majhul (halaman 25) yang memiliki 14 posisi lengkap dan memakai Lam Amr di semua posisi.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'مُدَّ — مُدَّا — مُدُّوا — مُدِّي — مُدَّا — اُمْدُدْنَ',
        translation: 'Panjangkanlah (kamu 1 l – berdua – kalian l – kamu 1 p – berdua – kalian p)!',
        focusPart: 'مُدَّ -> اُمْدُدْنَ (kembalinya Hamzah Washal)',
        analysis: 'Ketika idgham مُدَّ terurai oleh Nun Niswah pada posisi ke-12, harakat dhommah dipindah kembali ke Dal (اُمْدُدْنَ) sehingga Mim mati dan membutuhkan Hamzah Washal dhommah di awal.',
      },
      {
        arabic: 'صُنْ — صُونَا — صُونُوا — صُونِي — صُونَا — صُنَّ | فِ — فِيَا — فُوا — فِي — فِيَا — فِينَ',
        translation: 'Jagalah! | Penuhilah (janji, dari وَفَى)!',
        focusPart: 'صُنْ -> صُونَا -> صُنَّ | فِ -> فِيَا -> فِينَ',
        analysis: 'Pada صُونَا huruf Wawu hidup kembali karena Nun menjadi fathah. Pada فِ (satu huruf), ketika disambung Alif Tatsniyah menjadi فِيَا (Ya’ kembali) dan bersama Nun Niswah menjadi فِينَ.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah membentuk 12 posisi Fi’il Amr Ma’lum:',
      steps: [
        '6 posisi Gha’ib (1–6): Tambahkan لِـ (Lam Amr) di depan Fi’il Mudhari’ lalu jazmkan persis seperti hukum jazm (buang dhommah/‘illat/Nun, biarkan Nun Niswah).',
        '6 posisi Hadhir (7–12): Buang huruf mudhara’ah dari Gha’ib; beri Hamzah Washal (dhommah jika ‘ain mudhari’ dhommah, kasrah jika fathah/kasrah) bila huruf pertama sukun.',
        'Pada Ajwaf Hadhir, kembalikan huruf mad di posisi 8, 9, 10, 11 (صُونَا، صُونُوا، صُونِي) lalu buang lagi di posisi 12 (صُنَّ).',
        'Pada Mudha’af Hadhir, urai tasydid dan tambahkan Hamzah Washal khusus di posisi 12 (اُمْدُدْنَ / اِفْرِرْنَ / اِعْضَضْنَ).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks posisi kritis Amr Hadhir pada beberapa contoh halaman 24:',
      tables: [
        {
          title: 'Perbandingan Amr Hadhir Posisi 7, 8, 9, dan 12 (Hal. 24)',
          headers: ['Contoh', 'أَنْتَ (7)', 'أَنْتُمَا (8)', 'أَنْتُمْ (9)', 'أَنْتُنَّ (12)'],
          rows: [
            ['Shahih', 'اُفْعُلْ', 'اُفْعُلَا', 'اُفْعُلُوا', 'اُفْعُلْنَ'],
            ['Mudha’af', 'مُدَّ', 'مُدَّا', 'مُدُّوا', 'اُمْدُدْنَ'],
            ['Mitsal', 'عِدْ', 'عِدَا', 'عِدُوا', 'عِدْنَ'],
            ['Ajwaf', 'صُنْ', 'صُونَا', 'صُونُوا', 'صُنَّ'],
            ['Naqish Wawi', 'اُغْزُ', 'اُغْزُوَا', 'اُغْزُوا', 'اُغْزُونَ'],
            ['Lafif وَفَى', 'فِ', 'فِيَا', 'فُوا', 'فِينَ'],
            ['رَأَى', 'رَ', 'رَيَا', 'رَوْا', 'رَيْنَ'],
          ],
          takeaway: 'Perhatikan lonjakan unik pada posisi ke-12 Mudha’af (اُمْدُدْنَ) serta kembalinya huruf ‘illat di posisi ke-8 (صُونَا، فِيَا، رَيَا).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'مُدْنَ atau صُونْنَ atau اِرَأَ',
        whyItHappens: 'Lupa mengurai idgham dan mengembalikan Hamzah Washal pada posisi ke-12 Mudha’af, atau tidak membuang Wawu pada صُنَّ.',
        correctForm: 'اُمْدُدْنَ / صُنَّ / رَ',
        howToAvoid: 'Posisi ke-12 Amr Hadhir selalu identik secara akar perubahan dengan posisi ke-6 Mudhari’ (يَمْدُدْنَ -> اُمْدُدْنَ; يَصُنَّ -> صُنَّ).',
      },
    ],
    ringkasan: {
      coreRule: 'Fi’il Amr Ma’lum memiliki 12 posisi (6 Gha’ib ber-Lam Amr + 6 Hadhir), dengan pengembalian huruf ‘illat pada posisi tatsniyah/jamak mudzakkar/mukhatabah dan penguraian Mudha’af disertai Hamzah Washal di posisi ke-12 (اُمْدُدْنَ).',
      keyTerms: ['لَامُ الْأَمْرِ', 'اُمْدُدْنَ', 'صُنْ -> صُونَا -> صُنَّ', 'فِ', 'رَ'],
      mustRemember: [
        'Amr Ma’lum hanya terdiri dari 12 posisi (tanpa Mutakallim أَنَا / نَحْنُ).',
        'Posisi ke-12 Mudha’af memunculkan kembali Hamzah Washal (اُمْدُدْنَ، اِفْرِرْنَ، اِعْضَضْنَ).',
      ],
      preQuizChecklist: ['Dapat menasrif seluruh 12 posisi Amr pada Mudha’af, Ajwaf, وَفَى, dan رَأَى.'],
    },
  },
};

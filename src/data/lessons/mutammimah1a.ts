import { ChapterLearningModule } from '../../types';

const BOOK_ID = 'mutammimah-al-jurumiyyah' as const;

export const MUTAMMIMAH_LESSONS_1A: Record<string, ChapterLearningModule> = {
  'mutammimah-sampul-pengantar': {
    chapterId: 'mutammimah-sampul-pengantar',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 1–2 (Sampul & Halaman Judul Mutammimah al-Ajurumiyyah)',
    subTopics: [
      { id: 'm-sampul-identitas', title: 'Identitas Kitab & Pengarang Al-Haththab Al-Maliki', sectionKey: 'A' },
      { id: 'm-sampul-posisi', title: 'Kedudukan Kitab sebagai Penyempurna Al-Ajurumiyyah', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Dua halaman awal dokumen kitab Muthammimah al-Jurumiyah (PDF halaman 1–2) memuat sampul depan serta halaman judul resmi karya Syaikh Syamsuddin Muhammad bin Muhammad Ar-Ru’aini Al-Maliki yang masyhur dengan julukan Al-Haththab (899–954 H).',
      importance:
        'Memahami kedudukan kitab ini sebagai tingkat menengah ("wasithah") di antara matan dasar Al-Ajurumiyyah dan syarah lanjut seperti Qathrun Nada maupun Alfiyah Ibnu Malik membantu pelajar menata target belajar Nahwu.',
      disciplineRelation:
        'Bagian sampul dan halaman judul ini berstatus non-kaidah (informasi bibliografis edisi lengkap 99 halaman), sehingga tidak memiliki soal kuis.',
      prerequisites: ['Belum ada prasyarat; cukup mengenal orientasi awal naskah.'],
    },
    konsepDasar: {
      summary: 'Kitab Mutammimah al-Ajurumiyyah fi ‘Ilm al-‘Arabiyyah merupakan syarah/pelengkap sistematis berbahasa lugas disertai catatan kaki tahqiq.',
      terms: [
        {
          termArabic: 'مُتَمِّمَةُ الْآجُرُّومِيَّةِ',
          termIndo: 'Mutammimah al-Ajurumiyyah',
          definition: 'Judul kitab yang berarti "Penyempurna Matan Al-Ajurumiyyah", disusun oleh Imam Al-Haththab Ar-Ru’aini.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'مُتَمِّمَةُ الْآجُرُّومِيَّةِ فِي عِلْمِ الْعَرَبِيَّةِ تَأْلِيفُ الشَّيْخِ شَمْسِ الدِّينِ الْمَعْرُوفِ بِالْحَطَّابِ',
        translation: 'Mutammimah al-Ajurumiyyah fi ‘Ilm al-‘Arabiyyah karya Syaikh Syamsuddin yang dikenal sebagai Al-Haththab.',
        focusPart: 'Identitas resmi halaman judul',
        analysis: 'Menunjukkan penyusun dan bidang ilmu kitab (tata bahasa Arab / Nahwu).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah awal sebelum mempelajari isi kitab:',
      steps: [
        'Cermati informasi cetakan pada PDF halaman 1–2.',
        'Lanjutkan ke Biografi (Hal. 3) dan Mukaddimah Penulis (Hal. 4) sebelum masuk kaidah pertama (Al-Kalam).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian halaman judul naskah (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Bab 1 merupakan sampul dan halaman judul Mutammimah karya Imam Al-Haththab (non-kaidah; tanpa kuis).',
      keyTerms: ['Imam Al-Haththab', 'Mutammimah al-Ajurumiyyah', '99 Halaman'],
      mustRemember: ['Pembahasan kaidah Nahwu dimulai pada Bab 4 (Al-Kalam) di halaman 4–5 PDF.'],
      preQuizChecklist: ['Bab sampul kitab (non-kaidah).'],
    },
  },

  'mutammimah-tarjamah': {
    chapterId: 'mutammimah-tarjamah',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 3 (Tarjamah / Biografi Syaikh Al-Haththab Ar-Ru’aini)',
    subTopics: [
      { id: 'm-bio-riwayat', title: 'Kelahiran di Makkah (902 H) & Wafat di Tripoli (954 H)', sectionKey: 'A' },
      { id: 'm-bio-karya', title: 'Karya Fikih Maliki, Ushul Fikih, dan Nahwu', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 3 naskah memuat Tarjamatul Mu’allif (biografi ringkas pengarang): Imam Syamsuddin Abu Abdillah Muhammad bin Muhammad bin Abdurrahman Ar-Ru’aini Al-Haththab, ulama fikih Maliki, ushul fikih, dan bahasa Arab abad ke-10 Hijriah.',
      importance:
        'Mengenal ketokohan multidisiplin sang pengarang (ahli ushul dalam Qurratul ‘Ain, ahli fikih dalam Mawahibul Jalil, sekaligus ahli nahwu dalam Mutammimah) menjelaskan mengapa sistematika pembahasannya sangat terstruktur bak kaidah fikih.',
      disciplineRelation:
        'Bagian biografi ini berstatus non-kaidah (riwayat hidup pengarang), sehingga tidak diujikan di halaman Latihan & Kuis.',
      prerequisites: ['Membaca halaman 3 PDF bersama terjemahan biografinya.'],
    },
    konsepDasar: {
      summary: 'Imam Al-Haththab lahir di Makkah (902 H / 1497 M), berkhidmat mengajar di Makkah, menulis berbagai kitab rujukan lintas madzhab dan fan ilmu, lalu wafat di Tripoli pada 954 H / 1547 M.',
      terms: [
        {
          termArabic: 'الْإِمَامُ الْحَطَّابُ الرُّعَيْنِيُّ',
          termIndo: 'Syaikh Al-Haththab (902–954 H)',
          definition: 'Ulama asal Maghrib kelahiran Makkah yang menyusun kitab Mutammimah sekaligus karya monumental syarah Mukhtashar Khalil (Mawahibul Jalil).',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'وُلِدَ فِي مَكَّةَ عَامَ (٩٠٢ هـ) وَتُوُفِّيَ بِطَرَابُلْسَ عَامَ (٩٥٤ هـ)',
        translation: 'Beliau lahir di Makkah tahun 902 H dan wafat di Tripoli tahun 954 H.',
        focusPart: 'Rentang hayat dan pusat pengajaran beliau',
        analysis: 'Menegaskan latar keilmuan Haramain dan Afrika Utara pada diri Imam Al-Haththab.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah mengapresiasi riwayat pengarang:',
      steps: [
        'Kenali karya-karya besar Al-Haththab yang tertulis di halaman 3.',
        'Lanjutkan ke halaman 4 untuk membaca tujuan penyusunan kitab pada Mukaddimah.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian biografi pengarang (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Bab 2 memuat biografi Syaikh Syamsuddin Al-Haththab Ar-Ru’aini (902–954 H) dan daftar karyanya (non-kaidah; tanpa kuis).',
      keyTerms: ['Al-Haththab', 'Makkah 902 H', 'Tripoli 954 H', 'Mawahibul Jalil'],
      mustRemember: ['Bab biografi ini berstatus non-kaidah dan tidak memiliki soal kuis.'],
      preQuizChecklist: ['Bab biografi pengarang (non-kaidah).'],
    },
  },

  'mutammimah-muqaddimah': {
    chapterId: 'mutammimah-muqaddimah',
    bookId: BOOK_ID,
    isNonKaidah: true,
    kitabPageRef: 'Hal. 4 (Mukaddimah Penulis tentang Tujuan Kitab)',
    subTopics: [
      { id: 'm-muq-tujuan', title: 'Fungsi Kitab sebagai Wasithah (Jembatan Dasar -> Lanjut)', sectionKey: 'A' },
      { id: 'm-muq-hubungan', title: 'Hubungan Matan Al-Ajurumiyyah dan Mutammimah', sectionKey: 'B' },
    ],
    pengantar: {
      topicOverview:
        'Di awal halaman 4, pengarang membuka risalahnya dengan basmalah, hamdalah, shalawat, lalu memaparkan tujuan ilmiah penyusunan Mutammimah: menjadi risalah penyempurna bagi kitab Al-Ajurumiyyah sekaligus jembatan (wasithah) menuju kitab-kitab nahwu tingkat tinggi.',
      importance:
        'Pernyataan eksplisit "تَكُونُ وَاسِطَةً بَيْنَهَا وَبَيْنَ غَيْرِهَا مِنَ الْمُطَوَّلَاتِ" menjelaskan cakupan bab-bab tambahan khas Mutammimah seperti Isytighal, Tanazu’, Ta’ajjub, ‘Adad, dan Asma’ ‘Amilah.',
      disciplineRelation:
        'Termasuk bagian pengantar non-kaidah yang mengantarkan pelajar tepat sebelum masuk ke Bab Al-Kalam di halaman yang sama.',
      prerequisites: ['Mengenal bahwa Al-Ajurumiyyah adalah matan nahwu dasar karya Ibnu Ajurrum.'],
    },
    konsepDasar: {
      summary: 'Tujuan kitab ialah menyempurnakan permasalahan yang belum rinci di Al-Ajurumiyyah tanpa membuat pelajar langsung kewalahan menghadapi kitab muthawwalat yang panjang lebar.',
      terms: [
        {
          termArabic: 'وَاسِطَةٌ بَيْنَهَا وَبَيْنَ الْمُطَوَّلَاتِ',
          termIndo: 'Wasithah (Perantara / Jembatan)',
          definition: 'Kedudukan kurikulum kitab Mutammimah: di atas matan dasar Al-Ajurumiyyah dan sebagai pengantar menuju syarah besar seperti Qathrun Nada atau Ibnu ‘Aqil.',
        },
      ],
    },
    kaidahMendalam: [],
    contohAnalisis: [
      {
        arabic: 'فَهَذِهِ مُقَدِّمَةٌ فِي عِلْمِ الْعَرَبِيَّةِ مُتَمِّمَةٌ لِمَسَائِلِ «الْآجُرُّومِيَّةِ»',
        translation: 'Inilah risalah pendahuluan dalam ilmu bahasa Arab yang menyempurnakan permasalahan-permasalahan Al-Ajurumiyyah.',
        focusPart: 'Alasan penamaan kitab "Mutammimah"',
        analysis: 'Menjelaskan arti nama kitab sekaligus target audiens pembacanya.',
      },
    ],
    langkahPenerapan: {
      intro: 'Sikap belajar sebelum memulai Bab Al-Kalam:',
      steps: [
        'Niatkan menuntut ilmu bahasa Arab untuk memahami Al-Qur’an dan Sunnah sebagaimana doa penulis ("نفع الله بها...").',
        'Masuki Bab 4 (Al-Kalam) sebagai gerbang resmi pembahasan kaidah Nahwu.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Bagian mukaddimah penulis (non-kaidah).',
      tables: [],
    },
    kesalahanUmum: [],
    ringkasan: {
      coreRule: 'Mukaddimah Penulis (Hal. 4) menjelaskan misi kitab Mutammimah sebagai jembatan antara Al-Ajurumiyyah dan kitab-kitab panjang (non-kaidah; tanpa kuis).',
      keyTerms: ['Wasithah', 'Al-Ajurumiyyah', 'Muthawwalat'],
      mustRemember: ['Bab mukaddimah ini berstatus non-kaidah dan tidak memiliki kuis evaluasi.'],
      preQuizChecklist: ['Siap memasuki bab kaidah pertama: Al-Kalam wa Ma Yata’allafu Minhu.'],
    },
  },

  'mutammimah-kalam': {
    chapterId: 'mutammimah-kalam',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 4–5 (Bab Pertama Kaidah: Al-Kalam, Isim, Fi’il, dan Harf)',
    subTopics: [
      { id: 'n1-rukun-kalam', title: 'Empat Rukun Definisi Kalam (Lafadz, Murakkab, Mufid, Bil-Wadh’)', sectionKey: 'B' },
      { id: 'n1-tanda-isim', title: 'Lima Tanda Isim Termasuk Al-Isnad Ilaih (Tambahan Mutammimah)', sectionKey: 'C' },
      { id: 'n1-tanda-fiil', title: 'Tanda Khusus Fi’il (Madhi, Mudhari’, Amr) & Hakikat Harf', sectionKey: 'C' },
      { id: 'n1-klasifikasi-kata', title: 'Uji Klasifikasi Isim–Fi’il–Harf dalam Kalimat Arab', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Pada halaman 4–5 dimulai pembahasan kaidah Nahwu pertama: hakikat Al-Kalam beserta tiga unsur kata pembentuknya (Isim, Fi’il, dan Harf), dilengkapi ciri-ciri pengenal masing-masing yang jauh lebih lengkap daripada Al-Ajurumiyyah.',
      importance:
        'Penambahan ciri "Al-Isnad Ilaih" (dapat disandari hukum/predikat) pada bab ini menyelesaikan masalah yang tak terjawab di kitab dasar—yaitu bagaimana membuktikan bahwa kata ganti هُوَ / أَنَا adalah Isim meski tidak pernah bertanwin atau memakai Alif-Lam.',
      disciplineRelation:
        'Menjadi fondasi mutlak seluruh bab I’rab, Mubtada’-Khabar, dan Fa’il di halaman-halaman berikutnya: seorang pelajar wajib mampu membedakan Isim, Fi’il, dan Harf sebelum menentukan I’rab kata.',
      prerequisites: ['Dapat membaca huruf Arab bersambung dan membedakan bunyi vokal akhir (tanwin, harakat).'],
    },
    konsepDasar: {
      summary: 'Kalam mensyaratkan 4 unsur sekaligus. Seluruh kosakata bahasa Arab terbagi menjadi tepat tiga golongan: Isim (kata benda/sifat/ganti), Fi’il (kata kerja terikat waktu), dan Harf (kata tugas bermakna bila dirangkai).',
      terms: [
        {
          termArabic: 'الْكَلَامُ: اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
          termIndo: 'Empat Rukun Kalam',
          definition: 'Lafadz (suara berhuruf hijaiyah), Murakkab (tersusun minimal 2 kata), Mufid (memberi makna tuntas sehingga pendengar tak menanti kelanjutan), dan Bil-Wadh’ (berbahasa Arab asli & disengaja).',
          distinction: 'Kalimat seperti إِنْ قَامَ زَيْدٌ sudah Lafadz dan Murakkab, tetapi BELUM Kalam karena belum Mufid (pendengar masih menunggu jawab syarat).',
        },
        {
          termArabic: 'الْإِسْنَادُ إِلَيْهِ',
          termIndo: 'Al-Isnad Ilaih (Disandari Hukum)',
          definition: 'Ciri terkuat dan terluas bagi Isim yang ditekankan Mutammimah: kelayakan sebuah kata menjadi subjek (seperti Fa’il atau Mubtada’) yang diberi kabar atau perbuatan (مُحَمَّدٌ قَائِمٌ / أَنَا قُمْتُ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n1-rule-1',
        title: 'Lima Tanda Pengenal Isim (Termasuk Tambahan Al-Isnad Ilaih)',
        statement: 'فَالِاسْمُ يُعْرَفُ: بِالْإِسْنَادِ إِلَيْهِ، وَبِالْخَفْضِ، وَالتَّنْوِينِ، وَدُخُولِ الْأَلِفِ وَاللَّامِ، وَحُرُوفِ الْخَفْضِ.',
        simpleExplanation: 'Cukup satu saja dari lima tanda ini layak masuk ke suatu kata untuk memastikan bahwa kata itu adalah ISIM: (1) Bisa disandari kabar/perbuatan (Isnad Ilaih — misal تَ pada قُمْتُ atau هُوَ), (2) Menerima harakat kasrah/khafadh, (3) Menerima Tanwin (tamkin, tankir, muqabalah, atau ‘iwadh), (4) Menerima Alif-Lam (ال), atau (5) Diawali huruf khafadh/jar.',
        formingElements: ['1. Al-Isnad Ilaih (terkuat)', '2. Al-Khafadh (kasrah akhir)', '3. At-Tanwin (4 macam pada Mutammimah)', '4. Alif-Lam (ال)', '5. Huruf Khafadh (مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِ، كَ، لِ...)'],
        processOrReason: 'Mengapa Mutammimah meletakkan Al-Isnad Ilaih di urutan pertama sebelum Khafadh dan Tanwin? Karena Isim Mabni (seperti ضَمِيرٌ أَنَا / تَاءُ الْفَاعِلِ dan مَنْ/مَا) tidak menerima harakat kasrah, tidak menerima tanwin, dan tidak bisa dimasuki Alif-Lam—sehingga satu-satunya bukti bahwa ia Isim adalah kesanggupannya menjadi sandaran hukum (Isnad Ilaih)!',
        applicationConditions: 'Tanwin terbagi 4 pada Mutammimah (tamkin pada زَيْدٌ, tankir pada سِيبَوَيْهِ/صَهٍ, muqabalah pada مُسْلِمَاتٍ, dan ‘iwadh pada حِينَئِذٍ/جَوَارٍ); seluruhnya khusus pada Isim.',
        exceptions: 'Tanwin Tarannum dan Tanwin Ghali yang masuk ke syair pada Fi’il/Harf tidak termasuk tanda khusus Isim karena sifatnya hanya irama syair.',
        relationToOtherTopics: 'Jenis Isnad Ilaih inilah yang nantinya dibahas rinci pada Bab Fa’il dan Bab Mubtada’-Khabar.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 'n1-rule-2',
        title: 'Tanda Pengenal Fi’il (Madhi, Mudhari’, Amr) dan Definisi Harf',
        statement: 'وَالْفِعْلُ يُعْرَفُ: بِقَدْ، وَالسِّينِ، وَسَوْفَ، وَتَاءِ التَّأْنِيثِ السَّاكِنَةِ، وَيَاءِ الْمُخَاطَبَةِ، وَنُونِ التَّوْكِيدِ، وَتَاءِ الْفَاعِلِ. وَالْحَرْفُ: مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الِاسْمِ وَلَا دَلِيلُ الْفِعْلِ.',
        simpleExplanation: 'Mutammimah memerinci tanda berdasarkan jenis Fi’il: Madhi ditandai Ta’ Ta’nits Sakinah (قَامَتْ) dan Ta’ Fa’il (قُمْتُ); Mudhari’ ditandai سَـ, سَوْفَ, لَمْ; bersama antara Madhi dan Mudhari’ ditandai قَدْ; sedangkan Fi’il Amr ditandai kesanggupan menerima Ya’ Mukhatabah (اِضْرِبِي) dan Nun Taukid (اِضْرِبَنَّ) sambil menunjukkan arti perintah (sebab jika bermakna perintah tapi tak terima Ya’ Mukhatabah seperti صَهْ, ia adalah Isim Fi’il Amr, bukan Fi’il Amr!).',
        formingElements: ['Khusus Madhi: تْ (Ta’ Ta’nits Sakinah) & تُ/تَ/تِ (Ta’ Fa’il)', 'Khusus Mudhari’: سَـ، سَوْفَ، لَمْ', 'Bersama Madhi & Mudhari’: قَدْ', 'Ciri Amr: Bermakna perintah + menerima ي (Ya’ Mukhatabah) / نّ (Nun Taukid)', 'Harf: Tidak layak menerima tanda Isim maupun tanda Fi’il (contoh: هَلْ، فِي، لَمْ)'],
        processOrReason: 'Kata kerja perintah wajib memenuhi DUA syarat sekaligus: bermakna tuntutan DAN mau menerima Nun Taukid atau Ya’ Mukhatabah. Itulah sebabnya صَهْ ("diamlah") dan آمِينَ ("kabulkanlah") dikeluarkan oleh Al-Haththab ke golongan Isim Fi’il karena tidak bisa menjadi صَهِي atau صَهَنَّ.',
        applicationConditions: 'Untuk menguji Harf, tolak ukur yang dipakai adalah penolakan terhadap seluruh 5 tanda Isim dan seluruh tanda Fi’il.',
        exceptions: 'Pada kata-kata yang diperselisihkan (seperti نِعْمَ، بِئْسَ، عَسَى، لَيْسَ), keberadaan Ta’ Ta’nits Sakinah (نِعْمَتْ، لَيْسَتْ) membuktikan statusnya sebagai Fi’il Madhi.',
        relationToOtherTopics: 'Membedakan Fi’il Amr vs Isim Fi’il akan diulas kembali pada Bab Asma’ ‘Amilah (hal. 91).',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ',
        translation: 'Sungguh telah beruntung orang-orang beriman.',
        focusPart: 'قَدْ (Harf) — أَفْلَحَ (Fi’il) — الْمُؤْمِنُونَ (Isim)',
        analysis: 'قَدْ adalah Harf (tanda masuknya fi’il); أَفْلَحَ adalah Fi’il Madhi karena menerima قَدْ; الْمُؤْمِنُونَ adalah Isim karena dimasuki Alif-Lam (ال) dan disandari perbuatan (Isnad Ilaih).',
      },
      {
        arabic: 'ضَرَبْتُ زَيْدًا فِي الدَّارِ',
        translation: 'Aku memukul Zaid di dalam rumah.',
        focusPart: 'تُ pada ضَرَبْتُ adalah Isim (via Isnad Ilaih)',
        analysis: 'ضَرَبَ terbukti Fi’il karena menerima Ta’ Fa’il (تُ); Ta’ Fa’il (تُ) terbukti Isim bukan dengan Tanwin atau Al, melainkan karena ia disandari hukum perbuatan (Isnad Ilaih).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menguji kelayakan sebuah susunan menjadi Kalam dan mengklasifikasi kata:',
      steps: [
        'Uji 4 syarat Kalam: apakah terucap (Lafadz), tersusun >=2 kata (Murakkab), maknanya tuntas (Mufid), dan berbahasa Arab baku (Bil-Wadh’).',
        'Untuk tiap kata, uji dengan 5 tanda Isim dahulu (terutama bisakah diberi ال atau dijadikan subjek Isnad Ilaih).',
        'Jika gagal uji Isim, uji tanda Fi’il sesuai waktunya (تْ/تُ untuk Madhi, سَـ/سَوْفَ/لَمْ untuk Mudhari’, atau makna perintah + Ya’ mukhatabah untuk Amr).',
        'Jika kedua uji ditolak, pastikan kata tersebut adalah Harf.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks pembeda tiga kelas kata dalam bahasa Arab menurut halaman 4–5 Mutammimah:',
      tables: [
        {
          title: 'Identifikasi Tiga Unsur Kalam (Isim, Fi’il, Harf)',
          headers: ['Kelas Kata', 'Ciri Khusus Utama', 'Contoh di Kitab'],
          rows: [
            ['Isim', 'Isnad Ilaih, Khafadh, Tanwin, Alif-Lam (ال), Huruf Jar', 'زَيْدٌ، الْمُؤْمِنُونَ، تُ (قُمْتُ)'],
            ['Fi’il Madhi', 'قَدْ، تَاءُ التَّأْنِيثِ السَّاكِنَةِ، تَاءُ الْفَاعِلِ', 'قَامَ، قَامَتْ، ضَرَبْتُ'],
            ['Fi’il Mudhari’', 'قَدْ، سَـ، سَوْفَ، لَمْ، نُونُ التَّوْكِيدِ', 'سَيَقُومُ، يَضْرِبُ'],
            ['Fi’il Amr', 'Bermakna perintah + menerima Ya’ Mukhatabah / Nun Taukid', 'اِضْرِبْ (اِضْرِبِي / اِضْرِبَنَّ)'],
            ['Harf', 'Tidak layak menerima ciri Isim maupun ciri Fi’il', 'هَلْ، فِي، لَمْ، قَدْ'],
          ],
          takeaway: 'Al-Isnad Ilaih adalah kunci pembuktian Isim untuk seluruh Dhamir dan Isim Mabni.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap إِنْ جَاءَ زَيْدٌ sudah termasuk Kalam, atau menganggap صَهْ ("diamlah!") sebagai Fi’il Amr',
        whyItHappens: 'Mengira tiap susunan dua-tiga kata otomatis Kalam meski belum tuntas, dan menilai Fi’il Amr hanya dari terjemahan perintahnya.',
        correctForm: 'إِنْ جَاءَ زَيْدٌ belum Kalam (kurang Mufid); صَهْ adalah Isim Fi’il Amr',
        howToAvoid: 'Cek syarat Mufid pada Kalam dan uji apakah kata bermakna perintah itu mau dimasuki Ya’ Mukhatabah (tidak ada kata صَهِي -> berarti bukan Fi’il Amr).',
      },
    ],
    ringkasan: {
      coreRule: 'Kalam harus memenuhi 4 rukun (Lafadz, Murakkab, Mufid, Bil-Wadh’) dan tersusun dari Isim (dikenal via Isnad Ilaih, Khafadh, Tanwin, ال, Huruf Jar), Fi’il (Madhi/Mudhari’/Amr), serta Harf.',
      keyTerms: ['Al-Kalam', 'Mufid', 'Al-Isnad Ilaih', 'Ta’ Ta’nits Sakinah', 'Isim Fi’il vs Amr', 'Harf'],
      mustRemember: [
        'Empat syarat Kalam: Lafadz, Murakkab, Mufid, Bil-Wadh’.',
        'Tambahan penting Mutammimah untuk tanda Isim: Al-Isnad Ilaih (tercantum di posisi pertama).',
      ],
      preQuizChecklist: ['Dapat membedakan contoh Murakkab Mufid vs Ghair Mufid serta mengelompokkan 3 kelas kata secara tepat.'],
    },
  },

  'mutammimah-irab-bina': {
    chapterId: 'mutammimah-irab-bina',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 5–7 (Bab al-I’rab wa al-Bina’)',
    subTopics: [
      { id: 'n2-definisi-irab-bina', title: 'Definisi I’rab (Lafdzi & Taqdiri) vs Definisi Bina’', sectionKey: 'B' },
      { id: 'n2-distribusi-empat-irab', title: 'Distribusi 4 Jenis I’rab untuk Isim dan Fi’il', sectionKey: 'C' },
      { id: 'n2-empat-bina', title: 'Empat Kondisi Mabni (Sukun, Fathah, Kasrah, Dhommah) & Contoh Kitab', sectionKey: 'D' },
      { id: 'n2-muarab-vs-mabni', title: 'Peta Mana Kata Mu’rab dan Mana Kata Mabni (Isim, Fi’il, Harf)', sectionKey: 'F' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 5–7 membahas dua sifat terbesar seluruh kata Arab setelah diklasifikasikan: apakah huruf akhirnya bisa berubah sesuai amil (Mu’rab) atau selalu tetap tak tergoyahkan oleh amil mana pun (Mabni).',
      importance:
        'Penjelasan Mutammimah meluruskan salah kaprah pelajar yang sering menganggap perubahan huruf akhir karena huruf illat atau pertemuan dua sukun sebagai I’rab, padahal definisi I’rab membatasi perubahan HANYA akibat perbedaan amil.',
      disciplineRelation:
        'Menjadi pintu masuk wajib sebelum membahas tanda-tanda Rafa’, Nashab, Khafadh, dan Jazm pada bab berikutnya.',
      prerequisites: ['Menguasai Bab Al-Kalam dan perbedaan 3 kelas kata (Isim, Fi’il, Harf).'],
    },
    konsepDasar: {
      summary: 'I’rab adalah berubahnya keadaan akhir kata akibat pergantian amil (baik nyata maupun taqdir), sedangkan Bina’ adalah tetapnya keadaan akhir kata bukan karena amil maupun faktor i’lal.',
      terms: [
        {
          termArabic: 'الْإِعْرَابُ (لَفْظًا أَوْ تَقْدِيرًا)',
          termIndo: 'I’rab Lafdzi & Taqdiri',
          definition: 'Perubahan ujung kata karena amil yang terlihat jelas bunyinya (زَيْدٌ -> زَيْدًا -> زَيْدٍ) atau diperkirakan secara tak tampak karena halangan fisik (الْفَتَى -> جَاءَ الْفَتَى / رَأَيْتُ الْفَتَى).',
        },
        {
          termArabic: 'الْبِنَاءُ (لِغَيْرِ عَامِلٍ وَلَا اعْتِلَالٍ)',
          termIndo: 'Bina’ / Mabni',
          definition: 'Tetapnya keadaan akhir kata pada satu bentuk harakat atau sukun meskipun dimasuki berbagai amil berbeda (seperti هَؤُلَاءِ yang selalu kasrah di rafa’, nashab, maupun jar).',
          distinction: 'الْفَتَى meski ujungnya tetap Alif BUKAN mabni karena ketetapannya akibat i’lal (ta’adzdzur), melainkan Mu’rab secara Taqdiri!',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n2-rule-1',
        title: 'Pembagian Empat Jenis I’rab di Antara Isim dan Fi’il',
        statement: 'أَقْسَامُ الْإِعْرَابِ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ. فَلِلْأَسْمَاءِ مِنْ ذَلِكَ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمَ فِيهَا. وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضَ فِيهَا.',
        simpleExplanation: 'Dari 4 jenis I’rab: Rafa’ dan Nashab dimiliki bersama oleh Isim dan Fi’il (مُشْتَرَكٌ); Khafadh/Jar khusus menjadi milik Isim saja (tidak pernah ada kata kerja ber-I’rab Jar); dan Jazm khusus menjadi milik Fi’il saja (tidak pernah ada kata benda ber-I’rab Jazm).',
        formingElements: ['Bersama Isim & Fi’il: Rafa’ dan Nashab', 'Khusus Isim: Khafadh / Jar', 'Khusus Fi’il: Jazm'],
        processOrReason: 'Karena Khafadh selalu berkaitan dengan sandaran kata (Idhafah) atau huruf jar yang hanya bermakna bersama benda, ia hanya milik Isim; sedangkan Jazm meringankan akhir fi’il dengan sukun atau buang huruf karena beratnya rangkaian pelaku + kata kerja.',
        applicationConditions: 'Catatan bahwa I’rab untuk Fi’il hanya berlaku pada Fi’il Mudhari’ yang terbebas dari Nun Taukid langsung maupun Nun Niswah.',
        exceptions: 'Bila Fi’il Mudhari’ berakhiran Nun Niswah (يَضْرِبْنَ) atau Nun Taukid mubasyirah (يَضْرِبَنَّ), ia pun berpindah sementara dari Mu’rab menjadi Mabni (sukun / fathah).',
        relationToOtherTopics: 'Keempat kategori ini langsung dirinci tandanya satu per satu mulai halaman 7 sampai halaman 16.',
        sourceType: 'pokok-kitab',
      },
      {
        id: 'n2-rule-2',
        title: 'Empat Jenis Bina’ & Peta Mana yang Mabni di Tiga Golongan Kata',
        statement: 'أَنْوَاعُ الْبِنَاءِ: السُّكُونُ (كَمْ، مَنْ)، وَالْفَتْحُ (أَيْنَ)، وَالْكَسْرُ (أَمْسِ، هَؤُلَاءِ)، وَالضَّمُّ (مُنْذُ، حَيْثُ).',
        simpleExplanation: 'Semua HARF mutlak Mabni. Semua FI’IL MADHI dan FI’IL AMR hukumnya Mabni (hanya Mudhari’ yang Mu’rab selama bebas dari dua Nun). Adapun ISIM hukum asalnya Mu’rab kecuali sejumlah kelompok terbatas karena menyerupai Harf (seperti Dhamir, Isim Isyarah selain tatsniyah, Isim Maushul selain tatsniyah, Isim Syarat, Istifham, dan Isim Fi’il).',
        formingElements: ['Mabni Sukun: كَمْ، مَنْ، أَجَلْ، قُمْ', 'Mabni Fathah: أَيْنَ، كَيْفَ، قَامَ', 'Mabni Kasrah: أَمْسِ، هَؤُلَاءِ، جَيْرِ', 'Mabni Dhommah: مُنْذُ، حَيْثُ، قَبْلُ/بَعْدُ (muqatta’ah), قَامُوا'],
        processOrReason: 'Mengapa sebagian Isim berstatus Mabni? Sebagaimana dirumuskan dalam ilmu Nahwu (dan disinggung di Mutammimah), karena mereka menyerupai huruf—baik dalam jumlah huruf sedikitnya (تُ, كَ), kebutuhan pada penjelasan makna (Maushul/Isyarah), atau perannya yang mirip huruf syarat/tanya.',
        applicationConditions: 'Bila kata مبني kemasukan amil (seperti مِنْ أَيْنَ atau جَاءَ هَؤُلَاءِ), harakat lahiriahnya TIDAK berubah; hanya kedudukannya saja yang disebut فِي مَحَلِّ رَفْعٍ / نَصْبٍ / جَرٍّ.',
        exceptions: 'Pada Isim Isyarah dan Isim Maushul bentuk Tatsniyah (هَذَانِ/هَذَيْنِ dan اللَّذَانِ/اللَّذَيْنِ) serta أَيٌّ Maushulah/Syartiyah, ia dikembalikan kepada hukum Mu’rab.',
        relationToOtherTopics: 'Memperjelas cara meng-i’rab pada kata-kata Mabni (فِي مَحَلِّ...) sepanjang kitab Mutammimah.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'جَاءَ هَؤُلَاءِ — رَأَيْتُ هَؤُلَاءِ — مَرَرْتُ بِهَؤُلَاءِ',
        translation: 'Mereka ini datang – aku melihat mereka ini – aku berpapasan dengan mereka ini.',
        focusPart: 'هَؤُلَاءِ tetap berakhiran kasrah',
        analysis: 'Meskipun posisi kalimat berganti dari Fa’il (Rafa’) ke Maf’ul (Nashab) lalu Majrur, akhir kata هَؤُلَاءِ tetap kasrah karena statusnya Mabni Kasrah.',
      },
      {
        arabic: 'جَاءَ الْفَتَى — رَأَيْتُ الْفَتَى — مَرَرْتُ بِالْفَتَى',
        translation: 'Pemuda itu datang – aku melihat pemuda itu – aku berpapasan dengan pemuda itu.',
        focusPart: 'الْفَتَى BUKAN mabni, melainkan Mu’rab Taqdiri',
        analysis: 'Ketetapan bunyi Alif akhir pada الْفَتَى disebabkan halangan i’lal (ta’adzdzur), bukan karena status Mabni; oleh sebab itu tetap disebut Mu’rab dengan tanda diperkirakan.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan status Mu’rab atau Mabni suatu kata dalam teks:',
      steps: [
        'Cek kelas katanya terlebih dahulu: bila Harf / Fi’il Madhi / Fi’il Amr -> pasti Mabni.',
        'Jika Fi’il Mudhari’ -> Mu’rab, kecuali bersambung Nun Taukid mubasyirah (Mabni Fathah) atau Nun Niswah (Mabni Sukun).',
        'Jika Isim -> Mu’rab, kecuali termasuk golongan Isim Mabni (Dhamir, Isyarah non-tatsniyah, Maushul non-tatsniyah, Syarat, Istifham, Isim Fi’il, sebagian Zharf seperti حَيْثُ/أَمْسِ).',
        'Untuk kata Mu’rab yang huruf akhirnya Alif/Ya’ tak berubah bunyi (الْفَتَى), tetapkan sebagai Mu’rab Taqdiri, bukan Mabni.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta status Mu’rab vs Mabni pada seluruh kelas kata dan empat jenis Bina’:',
      tables: [
        {
          title: 'Matriks Status Hukum I’rab & Bina’ (Hal. 5–7)',
          headers: ['Kelompok Kata', 'Status Dasar', 'Pengecualian Penting'],
          rows: [
            ['Semua Harf', 'Mabni mutlak', 'Tidak ada pengecualian'],
            ['Fi’il Madhi & Amr', 'Mabni mutlak', 'Tidak ada pengecualian'],
            ['Fi’il Mudhari’', 'Mu’rab (Rafa’/Nashab/Jazm)', 'Mabni saat bertemu Nun Niswah / Nun Taukid langsung'],
            ['Isim', 'Mu’rab (Rafa’/Nashab/Khafadh)', 'Mabni pada Dhamir, Isyarah, Maushul (selain tatsniyah), Syarat, Istifham, Isim Fi’il'],
          ],
          takeaway: 'Jangan pernah mencampurkan Mabni dengan Isim Maqshur Mu’rab Taqdiri (الْفَتَى).',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menyebut الْفَتَى atau مُوسَى sebagai Isim Mabni karena ujungnya tidak berubah bunyi',
        whyItHappens: 'Tertipu oleh tampilan lahiriah kata yang selalu berbunyi "-a" saat rafa’, nashab, maupun jar.',
        correctForm: 'الْفَتَى / مُوسَى adalah Isim Mu’rab dengan I’rab Taqdiri (ta’adzdzur)',
        howToAvoid: 'Ingat syarat definisi Bina’ dalam kitab: "لِغَيْرِ عَامِلٍ وَلَا اعْتِلَالٍ" — sementara ujung الْفَتَى tidak berubah akibat i’lal (Alif tidak menerima harakat), bukan karena Mabni.',
      },
    ],
    ringkasan: {
      coreRule: 'I’rab terbagi 4 (Rafa’, Nashab bersama Isim/Fi’il; Khafadh khusus Isim; Jazm khusus Fi’il) dan Bina’ terbagi 4 (Sukun, Fathah, Kasrah, Dhommah). Isim asalnya Mu’rab, Harf/Madhi/Amr selalu Mabni, dan Mudhari’ Mu’rab kecuali bersama dua Nun.',
      keyTerms: ['Mu’rab', 'Mabni', 'I’rab Taqdiri', 'Khafadh (khusus Isim)', 'Jazm (khusus Fi’il)', '4 Jenis Bina’'],
      mustRemember: [
        'Isim tidak mengenal Jazm; Fi’il tidak mengenal Khafadh/Jar.',
        'Empat contoh khas jenis Bina’ di kitab: كَمْ/مَنْ (sukun), أَيْنَ (fathah), أَمْسِ (kasrah), مُنْذُ (dhommah).',
      ],
      preQuizChecklist: ['Dapat membedakan contoh 4 jenis Bina’ dan menjelaskan alasan الْفَتَى tetap berstatus Mu’rab.'],
    },
  },

  'mutammimah-alamat-irab': {
    chapterId: 'mutammimah-alamat-irab',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 7–9 (Bab Ma’rifat ‘Alamat al-I’rab: Empat Tanda Rafa’)',
    subTopics: [
      { id: 'n3-rafa-dhommah', title: 'Tanda Pokok Dhommah di Empat Tempat (Mufrad, Taksir, Muannats Salim, Mudhari’)', sectionKey: 'B' },
      { id: 'n3-rafa-wawu-asma', title: 'Tanda Pengganti Wawu & Syarat Asma’us Sittah (Hal. 7–9)', sectionKey: 'C' },
      { id: 'n3-rafa-alif-nun', title: 'Tanda Pengganti Alif (Tatsniyah) & Tsubutun Nun (Af’alul Khamsah)', sectionKey: 'C' },
      { id: 'n3-rafa-analisis', title: 'Penerapan Tanda Rafa’ dalam Contoh Kalimat & Pengecekan Syarat', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 7–9 memulai pembahasan rinci tanda-tanda I’rab melalui Bab Ma’rifat ‘Alamat al-I’rab, bagian pertama: Empat Tanda Rafa’ — yaitu Dhommah (tanda pokok) dan tiga tanda penggantinya: Wawu, Alif, serta Tsubutun Nun.',
      importance:
        'Mutammimah tidak sekadar mendaftar tanda, tetapi juga mengupas rincian 6 kata Asma’us Sittah (menambahkan هَنُوكَ dibanding lima versi pendek lain) berikut empat syarat ketatnya agar dapat dirafa’kan dengan Wawu.',
      disciplineRelation:
        'Seluruh 10 golongan Marfu’atul Asma’ nantinya (Fa’il, Na’ibul Fa’il, Mubtada’, Khabar, Isim Kaana, Khabar Inna) akan menggunakan salah satu dari empat tanda Rafa’ di bab ini.',
      prerequisites: ['Memahami definisi I’rab dan pembagian Mu’rab dari bab sebelumnya.'],
    },
    konsepDasar: {
      summary: 'I’rab Rafa’ dikenali melalui empat tanda: Dhommah (pada 4 posisi), Wawu (pada 2 posisi), Alif (pada 1 posisi), dan Tetapnya Nun (pada 1 kategori kata kerja).',
      terms: [
        {
          termArabic: 'الْأَسْمَاءُ السِّتَّةُ',
          termIndo: 'Al-Asma’us Sittah (Enam Isim Khusus)',
          definition: 'Enam kata benda khusus: أَبُوكَ (ayahmu), أَخُوكَ (saudaramu), حَمُوكَ (iparmu), فُوكَ (mulutmu, tanpa Mim), هَنُوكَ (sesuatu milikmu), dan ذُو مَالٍ (pemilik harta, bukan ذُو maushul).',
        },
        {
          termArabic: 'شُرُوطُ الْأَسْمَاءِ السِّتَّةِ',
          termIndo: 'Empat Syarat I’rab Huruf',
          definition: 'Agar dirafa’kan dengan Wawu (dinashabkan Alif, dijarkan Ya’), kata-kata tersebut wajib: (1) Mufrad (tunggal), (2) Mukabbarah (bukan bentuk tashghir), (3) Mudhafah (bersandar ke kata lain), dan (4) Idhafahnya bukan kepada Ya’ Mutakallim (أَبِي tetap harakat taqdir).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n3-rule-1',
        title: 'Empat Tanda Rafa’ & Tempat Berlakunya Masing-Masing',
        statement: 'لِلرَّفْعِ أَرْبَعُ عَلَامَاتٍ: الضَّمَّةُ (فِي ٤ مَوَاضِعَ)، وَالْوَاوُ (فِي مَوْضِعَيْنِ)، وَالْأَلِفُ (فِي التَّثْنِيَةِ)، وَالنُّونُ (فِي الْأَفْعَالِ الْخَمْسَةِ).',
        simpleExplanation: 'Distribusi resmi 4 tanda Rafa’: (1) DHOMMAH pada Isim Mufrad (جَاءَ زَيْدٌ), Jamak Taksir (جَاءَ الرِّجَالُ), Jamak Muannats Salim (جَاءَتِ الْمُسْلِمَاتُ), dan Fi’il Mudhari’ yang akhirnya tidak bersambung Alif/Wawu/Ya’/Nun (يَضْرِبُ). (2) WAWU pada Jamak Mudzakkar Salim (جَاءَ الْمُسْلِمُونَ) dan Asma’us Sittah (جَاءَ أَبُوكَ). (3) ALIF khusus pada Isim Tatsniyah (جَاءَ الزَّيْدَانِ). (4) TETAPNYA NUN pada Af’alul Khamsah (يَفْعَلَانِ، تَفْعَلَانِ، يَفْعُلُونَ، تَفْعُلُونَ، تَفْعُلِينَ).',
        formingElements: ['1. Dhommah: 4 tempat', '2. Wawu: Jamak Mudzakkar Salim + Asma’us Sittah', '3. Alif: Isim Tatsniyah', '4. Tetapnya Nun (Tsubutun Nun): Af’alul Khamsah'],
        processOrReason: 'Di antara 4 tanda tersebut, Dhommah adalah tanda ASAL (الأَصْلُ); sedangkan Wawu, Alif, dan Nun adalah tanda CABANG pengganti (نِيَابَةٌ عَنِ الضَّمَّةِ). Pada Asma’us Sittah, kata فُوكَ syarat khususnya tidak memakai Mim (bila memakai Mim seperti فَمٌ dii’rab dengan harakat); dan ذُو harus bermakna "pemilik" (صَاحِبٌ).',
        applicationConditions: 'Pada Jamak Mudzakkar Salim, huruf sebelum Wawu selalu didhommah dan huruf Nun-nya difathah (الْمُسْلِمُونَ); pada Tatsniyah, huruf sebelum Alif selalu difathah dan huruf Nun-nya dikasrah (الزَّيْدَانِ).',
        exceptions: 'Jika Asma’us Sittah dijamak-taksirkan (جَاءَ آبَاؤُكُمْ), dijadikan tashghir (أُبَيُّكَ), diputus idhafahnya (جَاءَ أَبٌ), atau disandarkan ke Ya’ Mutakallim (جَاءَ أَبِي), maka ia gugur dari tanda Wawu dan kembali dii’rab dengan Dhommah (lahiri atau taqdiri)!',
        relationToOtherTopics: 'Perbandingan syarat Asma’us Sittah terus dibawa ke alamat Nashab (Alif: رَأَيْتُ أَبَاكَ) dan Khafadh (Ya’: مَرَرْتُ بِأَبِيكَ) pada bab-bab tepat di bawahnya.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'قَامَ الْمُسْلِمُونَ وَالزَّيْدَانِ وَأَبُوكَ وَيَضْرِبَانِ',
        translation: 'Kaum muslimin, dua Zaid, ayahmu berdiri, dan mereka berdua sedang memukul.',
        focusPart: 'Empat contoh tanda cabang/asal dalam satu rangkai',
        analysis: 'الْمُسْلِمُونَ (marfu’ dengan Wawu — Jamak Mudzakkar Salim); الزَّيْدَانِ (marfu’ dengan Alif — Tatsniyah); أَبُوكَ (marfu’ dengan Wawu — Asma’us Sittah memenuhi 4 syarat); يَضْرِبَانِ (marfu’ dengan Tetapnya Nun — Af’alul Khamsah).',
      },
      {
        arabic: 'جَاءَ أَبِي (تَقْدِيرِيَّةٌ) vs جَاءَ أَبٌ (ضَمَّةٌ ظَاهِرَةٌ) vs جَاءَ أَبُوكَ (الْوَاوُ)',
        translation: 'Ayahku datang vs Seorang ayah datang vs Ayahmu datang.',
        focusPart: 'Pengaruh syarat Mudhafah & bukan ke Ya’ Mutakallim',
        analysis: 'أَبِي memakai dhommah muqaddarah (karena idhafah ke Ya’ Mutakallim); أَبٌ memakai dhommah zhahirah (karena tidak mudhaf); hanya أَبُوكَ yang marfu’ dengan Wawu.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan tanda Rafa’ suatu kata Marfu’:',
      steps: [
        'Kenali dulu kategori katanya (Mufrad, Tatsniyah, Jamak Taksir/Muannats/Mudzakkar, Asma’us Sittah, atau Mudhari’).',
        'Jika Af’alul Khamsah -> tanda Rafa’nya Tsubutun Nun; jika Mudhari’ biasa -> Dhommah.',
        'Jika Tatsniyah -> Alif; jika Jamak Mudzakkar Salim -> Wawu.',
        'Jika Asma’us Sittah -> uji ke-4 syaratnya (Mufrad, Mukabbarah, Mudhafah, selain ke Ya’ Mutakallim) sebelum menetapkan Wawu.',
        'Selain kategori huruf cabang di atas -> gunakan Dhommah (termasuk Jamak Taksir dan Jamak Muannats Salim).',
      ],
    },
    perbandinganKonsep: {
      summary: 'Peta lengkap 4 Tanda Rafa’ dan 8 tempat penerapannya di halaman 7–9:',
      tables: [
        {
          title: 'Matriks Empat Tanda Rafa’ Resmi Kitab (Hal. 7–9)',
          headers: ['Tanda Rafa’', 'Status', 'Kategori Tempat Berlaku', 'Contoh Kitab'],
          rows: [
            ['Dhommah (ـُ)', 'Tanda Pokok', 'Isim Mufrad, Jamak Taksir, Jamak Muannats Salim, Mudhari’ bebas akhir', 'زَيْدٌ، الرِّجَالُ، الْمُسْلِمَاتُ، يَضْرِبُ'],
            ['Wawu (و)', 'Cabang', 'Jamak Mudzakkar Salim & Asma’us Sittah (ber-4 syarat)', 'الْمُسْلِمُونَ، أَبُوكَ / ذُو مَالٍ'],
            ['Alif (ا)', 'Cabang', 'Isim Tatsniyah khusus', 'الزَّيْدَانِ'],
            ['Tetapnya Nun (ن)', 'Cabang', 'Al-Af’al al-Khamsah (5 bentuk Mudhari’ ber-ا/و/ي)', 'يَفْعَلَانِ، يَفْعُلُونَ، تَفْعَلِينَ'],
          ],
          takeaway: 'Satu tanda pokok (Dhommah) dan tiga tanda cabang (Wawu, Alif, Nun) — total 4 tanda Rafa’.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'Menganggap Jamak Taksir seperti الرِّجَالُ atau العُلَمَاءُ dirafa’kan dengan huruf, atau mengira يَضْرِبُونَ marfu’ dengan Wawu',
        whyItHappens: 'Tertukar antara Jamak Taksir dengan Jamak Mudzakkar Salim, dan mengira Wawu jamak pada kata kerja adalah tanda rafa’ padahal ia Fa’il!',
        correctForm: 'الرِّجَالُ marfu’ dengan Dhommah; يَضْرِبُونَ marfu’ dengan Tsubutun Nun (Wawu-nya adalah Fa’il)',
        howToAvoid: 'Pada kata kerja Af’alul Khamsah, huruf Alif/Wawu/Ya’ adalah dhamir Fa’il—tanda Rafa’nya hanyalah huruf NUN.',
      },
    ],
    ringkasan: {
      coreRule: 'Rafa’ memiliki 4 tanda: Dhommah (4 tempat), Wawu (Jamak Mudzakkar Salim & Asma’us Sittah ber-4 syarat), Alif (Tatsniyah), dan Tsubutun Nun (Af’alul Khamsah).',
      keyTerms: ['Dhommah', 'Wawu', 'Alif', 'Tsubutun Nun', 'Asma’us Sittah', 'Af’alul Khamsah'],
      mustRemember: [
        'Tanda Rafa’ pada Af’alul Khamsah (يَفْعُلُونَ) adalah Tetapnya Nun, bukan Wawu.',
        'Empat syarat Asma’us Sittah: Mufrad, Mukabbarah, Mudhafah, selain kepada Ya’ Mutakallim.',
      ],
      preQuizChecklist: ['Dapat menyebutkan 4 tanda Rafa’ beserta 8 jenis kata yang memakainya.'],
    },
  },

  'mutammimah-alamat-nashab': {
    chapterId: 'mutammimah-alamat-nashab',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 9–10 (Alamat an-Nashab: Lima Tanda Nashab)',
    subTopics: [
      { id: 'n4-nashab-fathah', title: 'Tanda Pokok Fathah di Tiga Tempat (Mufrad, Taksir, Mudhari’)', sectionKey: 'B' },
      { id: 'n4-nashab-alif-kasrah', title: 'Pengganti Alif (Asma’us Sittah) & Kasrah (Jamak Muannats Salim)', sectionKey: 'C' },
      { id: 'n4-nashab-ya-nun', title: 'Tanda Ya’ (Tatsniyah vs Jamak Salim) & Hadzfun Nun (Af’alul Khamsah)', sectionKey: 'C' },
      { id: 'n4-nashab-analisis', title: 'Analisis Perbandingan Harakat Sebelum Ya’ & Ayat Al-Qur’an', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 9–10 menguraikan lima tanda I’rab Nashab: Fathah sebagai tanda pokok, ditambah empat tanda cabang penggantinya: Alif, Kasrah, Ya’, dan Hadzfun Nun (pembuangan huruf Nun).',
      importance:
        'Bab ini mengajarkan salah satu kaidah paling khas dalam tata bahasa Arab: Jamak Muannats Salim (الْمُسْلِمَاتِ / السَّمَاوَاتِ) ketika Manshub TIDAK BOLEH berharakat fathah, melainkan memakai KASRAH sebagai pengganti fathah!',
      disciplineRelation:
        'Kunci membaca seluruh 15 Isim Manshub (Maf’ul Bih, Hal, Tamyiz, Isim Inna, Khabar Kaana) serta Fi’il Mudhari’ sesudah huruf Nawashib (لَنْ تَنَالُوا الْبِرَّ).',
      prerequisites: ['Menguasai 4 tanda Rafa’ pada bab sebelumnya.'],
    },
    konsepDasar: {
      summary: 'I’rab Nashab memiliki 5 tanda — terbanyak di antara semua jenis I’rab: Fathah (3 tempat), Alif (Asma’us Sittah), Kasrah (Jamak Muannats Salim), Ya’ (Tatsniyah & Jamak Mudzakkar Salim), dan Hadzfun Nun (Af’alul Khamsah).',
      terms: [
        {
          termArabic: 'نِيَابَةُ الْكَسْرَةِ عَنِ الْفَتْحَةِ',
          termIndo: 'Kasrah Pengganti Fathah',
          definition: 'Ciri khusus Jamak Muannats Salim saat Manshub (خَلَقَ اللَّهُ السَّمَاوَاتِ): ditandai dengan kasrah pada Ta’ akhir, tidak pernah difathahkan.',
        },
        {
          termArabic: 'الْفَرْقُ بَيْنَ التَّثْنِيَةِ وَالْجَمْعِ بِالْيَاءِ',
          termIndo: 'Beda Ya’ Tatsniyah vs Ya’ Jamak',
          definition: 'Pada Tatsniyah, huruf sebelum Ya’ difathahkan dan Nun-nya dikasrahkan (الزَّيْدَيْنِ); pada Jamak Mudzakkar Salim, huruf sebelum Ya’ dikasrahkan dan Nun-nya difathahkan (الْمُسْلِمِينَ).',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n4-rule-1',
        title: 'Lima Tanda Nashab Beserta Tempat & Dalilnya di Kitab',
        statement: 'لِلنَّصْبِ خَمْسُ عَلَامَاتٍ: الْفَتْحَةُ (فِي ٣ مَوَاضِعَ)، وَالْأَلِفُ (الْأَسْمَاءُ السِّتَّةُ)، وَالْكَسْرَةُ (جَمْعُ الْمُؤَنَّثِ السَّالِمُ)، وَالْيَاءُ (التَّثْنِيَةُ وَالْجَمْعُ)، وَحَذْفُ النُّونِ (الْأَفْعَالُ الْخَمْسَةُ).',
        simpleExplanation: 'Perincian kelima tanda Nashab: (1) FATHAH pada Isim Mufrad (رَأَيْتُ زَيْدًا), Jamak Taksir (رَأَيْتُ الرِّجَالَ), dan Fi’il Mudhari’ yang dimasuki amil nashab serta bersih dari akhiran Af’alul Khamsah (لَنْ أَبْرَحَ). (2) ALIF pada Asma’us Sittah (رَأَيْتُ أَبَاكَ وَأَخَاكَ). (3) KASRAH khusus pada Jamak Muannats Salim (خَلَقَ اللَّهُ السَّمَاوَاتِ). (4) YA’ pada Tatsniyah dan Jamak Mudzakkar Salim (رَأَيْتُ الزَّيْدَيْنِ وَالْمُسْلِمِينَ). (5) HADZFUN NUN pada Af’alul Khamsah (لَنْ تَنَالُوا الْبِرَّ).',
        formingElements: ['1. Fathah (Pokok): 3 tempat', '2. Alif: Asma’us Sittah', '3. Kasrah: Jamak Muannats Salim', '4. Ya’: Tatsniyah & Jamak Mudzakkar Salim', '5. Hadzfun Nun: Af’alul Khamsah'],
        processOrReason: 'Mengapa Jamak Muannats Salim (الْمُسْلِمَاتِ) mengikuti akhiran majrurnya (kasrah) ketika manshub? Para ulama Nahwu menjelaskan hal itu untuk menyelaraskannya dengan Jamak Mudzakkar Salim (الْمُسْلِمِينَ) yang menyamakan bunyi bentuk Nashab dan Jarnya.',
        applicationConditions: 'Pada Fi’il Mudhari’ bermakna nashab Af’alul Khamsah (لَنْ تَنَالُوا), Alif di akhir kata kerja adalah Alif Fariqah (pembeda Wawu jamak); tanda Nashabnya tetap disebut HADZFUN NUN (hilangnya Nun dari تَنَالُونَ).',
        exceptions: 'Pada kata مُسْلِمِينَ vs مُسْلِمَيْنِ tanpa harakat dalam teks gundul, konteks kalimat atau bentuk jamak sebelumnya membedakan antara keduanya.',
        relationToOtherTopics: 'Bandingkan Jamak Muannats Salim yang memakai Kasrah saat Nashab dengan Ghair Munsharif (bab selanjutnya) yang memakai Fathah saat Jar!',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'خَلَقَ اللَّهُ السَّمَاوَاتِ وَالْأَرْضَ',
        translation: 'Allah telah menciptakan langit-langit dan bumi.',
        focusPart: 'السَّمَاوَاتِ (Kasrah) vs الْأَرْضَ (Fathah)',
        analysis: 'Kedua kata sama-sama menjadi Maf’ul Bih (Manshub): الْأَرْضَ Isim Mufrad sehingga dinashabkan dengan Fathah, sedangkan السَّمَاوَاتِ Jamak Muannats Salim sehingga dinashabkan dengan Kasrah.',
      },
      {
        arabic: 'لَنْ تَنَالُوا الْبِرَّ حَتَّى تُنْفِقُوا مِمَّا تُحِبُّونَ',
        translation: 'Kalian sekali-kali tidak akan mencapai kebajikan hingga kalian menafkahkan sebagian yang kalian cintai.',
        focusPart: 'لَنْ تَنَالُوا (Hadzfun Nun) vs تُحِبُّونَ (Tsubutun Nun)',
        analysis: 'تَنَالُوا menjadi Manshub setelah لَنْ dengan tanda Hadzfun Nun (asalnya تَنَالُونَ), sedangkan تُحِبُّونَ tetap Marfu’ dengan Tsubutun Nun.',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan tanda Nashab kata Manshub:',
      steps: [
        'Jika Af’alul Khamsah (dimasuki أَنْ/لَنْ/كَيْ) -> buang huruf Nun (Hadzfun Nun).',
        'Jika Asma’us Sittah (memenuhi 4 syarat) -> ganti Wawu menjadi Alif (أَبَاكَ).',
        'Jika Jamak Muannats Salim -> tetap gunakan KASRAH (السَّمَاوَاتِ).',
        'Jika Tatsniyah -> fathah sebelum Ya’ + Nun kasrah (ـَيْنِ); jika Jamak Mudzakkar Salim -> kasrah sebelum Ya’ + Nun fathah (ـِينَ).',
        'Selain yang di atas (Mufrad, Jamak Taksir, Mudhari’ tunggal) -> gunakan Fathah.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks 5 Tanda Nashab di halaman 9–10 Mutammimah:',
      tables: [
        {
          title: 'Matriks Lima Tanda Nashab Resmi Kitab (Hal. 9–10)',
          headers: ['Tanda Nashab', 'Status', 'Kategori Tempat Berlaku', 'Contoh Kitab'],
          rows: [
            ['Fathah (ـَ)', 'Pokok', 'Isim Mufrad, Jamak Taksir, Mudhari’ tunggal', 'زَيْدًا، الرِّجَالَ، لَنْ أَبْرَحَ'],
            ['Alif (ا)', 'Cabang', 'Asma’us Sittah', 'أَبَاكَ، أَخَاكَ'],
            ['Kasrah (ـِ)', 'Cabang', 'Jamak Muannats Salim khusus', 'خَلَقَ اللَّهُ السَّمَاوَاتِ'],
            ['Ya’ (ي)', 'Cabang', 'Isim Tatsniyah (ـَيْنِ) & Jamak Mudzakkar Salim (ـِينَ)', 'الزَّيْدَيْنِ، الْمُسْلِمِينَ'],
            ['Hadzfun Nun', 'Cabang', 'Al-Af’al al-Khamsah', 'لَنْ تَنَالُوا'],
          ],
          takeaway: 'Hati-hati: Jamak Muannats Salim tidak pernah menerima Fathah meski menjadi objek/manshub.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'رَأَيْتُ الْمُسْلِمَاتَ (fathah) atau رَأَيْتُ أَبُوكَ atau membaca الزَّيْدِينَ untuk 2 Zaid',
        whyItHappens: 'Memaksakan fathah pokok pada Jamak Muannats Salim, lupa menukar Wawu menjadi Alif pada Asma’us Sittah, dan tertukar harakat sebelum Ya’ antara berdua dan jamak.',
        correctForm: 'رَأَيْتُ الْمُسْلِمَاتِ / رَأَيْتُ أَبَاكَ / الزَّيْدَيْنِ',
        howToAvoid: 'Cek jumlah benda sebelum menyusun harakat Ya’: berdua = fathah-Ya’ (ـَيْنِ), jamak = kasrah-Ya’ (ـِينَ).',
      },
    ],
    ringkasan: {
      coreRule: 'Nashab memiliki 5 tanda: Fathah (3 tempat), Alif (Asma’us Sittah), Kasrah (Jamak Muannats Salim), Ya’ (Tatsniyah & Jamak Mudzakkar Salim), serta Hadzfun Nun (Af’alul Khamsah).',
      keyTerms: ['Fathah', 'Alif', 'Kasrah Pengganti Fathah', 'Ya’ (ـَيْنِ / ـِينَ)', 'Hadzfun Nun'],
      mustRemember: [
        'Jamak Muannats Salim dinashabkan dengan Kasrah (السَّمَاوَاتِ).',
        'Tatsniyah manshub: ـَيْنِ (fathah sebelum Ya’); Jamak Mudzakkar Salim manshub: ـِينَ (kasrah sebelum Ya’).',
      ],
      preQuizChecklist: ['Dapat membedakan tanda nashab seluruh 8 golongan kata mu’rab beserta contohnya.'],
    },
  },

  'mutammimah-alamat-khafadh': {
    chapterId: 'mutammimah-alamat-khafadh',
    bookId: BOOK_ID,
    kitabPageRef: 'Hal. 10–11 (Alamat al-Khafadh: Tiga Tanda Jar / Khafadh)',
    subTopics: [
      { id: 'n5-khafadh-kasrah', title: 'Tanda Pokok Kasrah (Khusus Kata Munsharif & Jamak Muannats)', sectionKey: 'B' },
      { id: 'n5-khafadh-ya', title: 'Tanda Ya’ di Tiga Tempat (Asma’us Sittah, Tatsniyah, Jamak Salim)', sectionKey: 'C' },
      { id: 'n5-khafadh-fathah', title: 'Tanda Fathah Ghair Munsharif & Syarat Batalnya (ال / Idhafah)', sectionKey: 'C' },
      { id: 'n5-khafadh-analisis', title: 'Analisis Kasus Khusus Masajid / Ahsan Taqwim dalam Ayat', sectionKey: 'D' },
    ],
    pengantar: {
      topicOverview:
        'Halaman 10–11 menjelaskan tiga tanda I’rab Khafadh (disebut pula Jar oleh ulama Bashrah): Kasrah sebagai tanda pokok, ditambah dua tanda cabang penggantinya: Ya’ dan Fathah.',
      importance:
        'Bab ini menjelaskan salah satu pengecualian paling vital dalam membaca kitab gundul: kapan kata benda yang didahului huruf jar (seperti بِـ atau فِي) wajib dibaca FATHAH di akhirnya (مَرَرْتُ بِإِبْرَاهِيمَ), dan kapan ia mendadak kembali ke KASRAH (فِي أَحْسَنِ تَقْوِيمٍ / بِالْمَسَاجِدِ)!',
      disciplineRelation:
        'Berhubung langsung dengan Fashl Ghair Munsharif (Hal. 16–20) dan seluruh Bab Makhfudhat (Hal. 69–73).',
      prerequisites: ['Menguasai empat tanda Rafa’ dan lima tanda Nashab pada bab-bab sebelumnya.'],
    },
    konsepDasar: {
      summary: 'Khafadh/Jar khusus hanya berlaku untuk kata benda (Isim) dan ditandai oleh tepat tiga tanda: Kasrah (3 tempat), Ya’ (3 tempat), dan Fathah (1 tempat — dengan dua syarat pengecualian).',
      terms: [
        {
          termArabic: 'الْمُنْصَرِفُ وَغَيْرُ الْمُنْصَرِفِ',
          termIndo: 'Munsharif vs Ghair Munsharif',
          definition: 'Munsharif ialah kata benda yang menerima tanwin dan dijarkan dengan Kasrah; sedangkan Ghair Munsharif (Mamnu’ minash Sharf) ialah kata benda yang menolak tanwin dan dijarkan dengan Fathah (seperti إِبْرَاهِيمَ dan مَسَاجِدَ).',
        },
        {
          termArabic: 'شَرْطُ الْجَرِّ بِالْفَتْحَةِ (مَا لَمْ يُضَفْ أَوْ يَدْخُلْ عَلَيْهِ أَلْ)',
          termIndo: 'Dua Pengembali Kasrah pada Ghair Munsharif',
          definition: 'Isim Ghair Munsharif hanya dijarkan dengan Fathah SELAMA: (1) Tidak diidhafahkan ke kata lain, dan (2) Tidak dimasuki Alif-Lam (ال). Bila salah satunya terjadi, tanda jarnya kembali menjadi Kasrah!',
        },
      ],
    },
    kaidahMendalam: [
      {
        id: 'n5-rule-1',
        title: 'Distribusi Tiga Tanda Khafadh & Mekanisme Pengecualian Ghair Munsharif',
        statement: 'لِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ: الْكَسْرَةُ (الْمُفْرَدُ الْمُنْصَرِفُ، جَمْعُ التَّكْسِيرِ الْمُنْصَرِفُ، جَمْعُ الْمُؤَنَّثِ السَّالِمُ)، وَالْيَاءُ (الْأَسْمَاءُ السِّتَّةُ، التَّثْنِيَةُ، الْجَمْعُ)، وَالْفَتْحَةُ (مَا لَا يَنْصَرِفُ مَا لَمْ يُضَفْ أَوْ يَدْخُلْ عَلَيْهِ أَلْ).',
        simpleExplanation: 'Perhatikan ketepatan syarat kitab pada tanda pertama (Kasrah): bukan sembarang Mufrad atau Jamak Taksir, melainkan yang MUNSHARIF (menerima tanwin), karena bila tidak bertanwin (Ghair Munsharif) tanda jarnya pindah ke tanda ketiga yaitu Fathah. Adapun tanda Ya’ berlaku di 3 tempat: Asma’us Sittah (بِأَبِيكَ), Tatsniyah (بِالزَّيْدَيْنِ), dan Jamak Mudzakkar Salim (بِالْمُسْلِمِينَ).',
        formingElements: ['1. Kasrah (Pokok): Mufrad Munsharif, Jamak Taksir Munsharif, Jamak Muannats Salim', '2. Ya’: Asma’us Sittah, Tatsniyah, Jamak Mudzakkar Salim', '3. Fathah: Isim Ghair Munsharif (syarat: tidak ber-Al dan tidak Mudhaf)'],
        processOrReason: 'Mengapa Ghair Munsharif kembali berharakat Kasrah ketika ber-Al (فِي الْمَسَاجِدِ) atau menjadi Mudhaf (فِي أَحْسَنِ تَقْوِيمٍ)? Karena kata benda itu diserupakan dengan Fi’il (yang tidak bertanwin dan tidak pernah ber-kasrah); namun Alif-Lam dan Idhafah adalah ciri eksklusif Isim, sehingga kehadirannya menjauhkan kata dari keserupaan dengan Fi’il dan memulihkan tanda khas Isim (Kasrah).',
        applicationConditions: 'Ingat bahwa ketika Ghair Munsharif dijarkan dengan Fathah (مَرَرْتُ بِأَحْمَدَ وَفِي مَسَاجِدَ), tidak boleh ada tanwin di belakang Fathah tersebut.',
        exceptions: 'Pada Ghair Munsharif berbentuk Muntahal Jumu’ Manqush (seperti بِجَوَارٍ dan بِغَوَازٍ), ketika rafa’ dan jar huruf Ya’ dibuang sehingga tampak seperti bertanwin kasrah—padahal tanwin itu adalah Tanwin ‘Iwadh (pengganti Ya’), sedangkan tanda jarnya tetap Fathah Muqaddarah di atas Ya’ yang dibuang!',
        relationToOtherTopics: 'Kaidah terperinci 9 ‘illat yang menyebabkan kata menjadi Ghair Munsharif dibahas tuntas dalam bab khusus halaman 16–20.',
        sourceType: 'pokok-kitab',
      },
    ],
    contohAnalisis: [
      {
        arabic: 'صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ vs صَلَّيْتُ فِي الْمَسَاجِدِ / فِي مَسَاجِدِ الْمَدِينَةِ',
        translation: 'Aku shalat di banyak masjid vs di masjid-masjid itu / di masjid-masjid kota.',
        focusPart: 'فِي مَسَاجِدَ (Fathah) vs فِي الْمَسَاجِدِ & فِي مَسَاجِدِ (Kasrah)',
        analysis: 'مَسَاجِدَ berpola Shighah Muntahal Jumu’ (Ghair Munsharif) sehingga dijarkan dengan Fathah saat murni; begitu dimasuki ال atau disandarkan ke الْمَدِينَةِ, tanda jarnya kembali menjadi Kasrah.',
      },
      {
        arabic: 'مَرَرْتُ بِأَبِيكَ وَالزَّيْدَيْنِ وَالْمُسْلِمِينَ',
        translation: 'Aku berpapasan dengan ayahmu, dua Zaid, dan kaum muslimin.',
        focusPart: 'Tiga kategori tanda Ya’ sekaligus',
        analysis: 'Ketiganya berstatus Majrur dengan Ba’ menggunakan tanda pengganti Ya’: بِأَبِيكَ (Asma’us Sittah), الزَّيْدَيْنِ (Tatsniyah — fathah sebelum Ya’), dan الْمُسْلِمِينَ (Jamak Mudzakkar — kasrah sebelum Ya’).',
      },
    ],
    langkahPenerapan: {
      intro: 'Langkah menentukan tanda Khafadh (Jar) pada Isim Majrur:',
      steps: [
        'Cek apakah termasuk 3 golongan bertanda Ya’ (Asma’us Sittah ber-4 syarat, Tatsniyah, atau Jamak Mudzakkar Salim).',
        'Jika tidak, cek apakah Isim tersebut Ghair Munsharif (tidak menerima tanwin, misal أَحْمَدُ، إِبْرَاهِيمُ، مَسَاجِدُ، أَحْسَنُ).',
        'Jika Ghair Munsharif: periksa apakah ada ال di depannya atau menjadi Mudhaf ke kata sesudahnya. Bila BEBAS keduanya -> jar dengan FATHAH tanpa tanwin; bila ADA salah satunya -> kembali jar dengan KASRAH.',
        'Semua Isim Munsharif lain (Mufrad, Jamak Taksir, Jamak Muannats Salim) -> jar dengan KASRAH.',
      ],
    },
    perbandinganKonsep: {
      summary: 'Matriks tiga tanda Khafadh di halaman 10–11 Mutammimah:',
      tables: [
        {
          title: 'Matriks Tiga Tanda Khafadh Resmi Kitab (Hal. 10–11)',
          headers: ['Tanda Khafadh', 'Status', 'Kategori Tempat Berlaku', 'Contoh Kitab'],
          rows: [
            ['Kasrah (ـِ)', 'Pokok', 'Mufrad Munsharif, Jamak Taksir Munsharif, Jamak Muannats Salim', 'بِزَيْدٍ، بِالرِّجَالِ، بِالْمُسْلِمَاتِ'],
            ['Ya’ (ي)', 'Cabang', 'Asma’us Sittah, Tatsniyah, Jamak Mudzakkar Salim', 'بِأَبِيكَ، بِالزَّيْدَيْنِ، بِالْمُسْلِمِينَ'],
            ['Fathah (ـَ)', 'Cabang', 'Isim Ghair Munsharif (selama tak ber-Al & tak Mudhaf)', 'بِإِبْرَاهِيمَ، فِي مَسَاجِدَ'],
          ],
          takeaway: 'Alif-Lam dan Idhafah seketika memulihkan tanda Kasrah pada Isim Ghair Munsharif saat berposisi Majrur.',
        },
      ],
    },
    kesalahanUmum: [
      {
        wrongForm: 'بِإِبْرَاهِيمِ (kasrah) atau فِي مَسَاجِدٍ (tanwin) atau فِي أَحْسَنَ تَقْوِيمٍ (fathah padahal mudhaf)',
        whyItHappens: 'Menyamakan nama Ghair Munsharif dengan kata biasa, memberi tanwin, atau lupa bahwa Mudhaf membatalkan tanda jar Fathah.',
        correctForm: 'بِإِبْرَاهِيمَ / فِي مَسَاجِدَ / فِي أَحْسَنِ تَقْوِيمٍ',
        howToAvoid: 'Gunakan rumus dua cek untuk Ghair Munsharif majrur: ada ال atau diidhafahkan = Kasrah; bersih dari keduanya = Fathah tanpa tanwin.',
      },
    ],
    ringkasan: {
      coreRule: 'Khafadh (khusus Isim) memiliki 3 tanda: Kasrah (3 tempat Munsharif + Jamak Muannats), Ya’ (Asma’us Sittah, Tatsniyah, Jamak Mudzakkar), dan Fathah (Ghair Munsharif yang bebas ال dan bebas Idhafah).',
      keyTerms: ['Kasrah', 'Ya’', 'Fathah Pengganti Kasrah', 'Munsharif', 'Ghair Munsharif', 'Mudhaf / Ber-Al'],
      mustRemember: [
        'Isim Ghair Munsharif dijarkan dengan Fathah tanpa tanwin selama tidak ber-Al dan tidak Mudhaf.',
        'Dalam فِي أَحْسَنِ تَقْوِيمٍ, kata أَحْسَنِ dijarkan dengan Kasrah karena diidhafahkan kepada تَقْوِيمٍ.',
      ],
      preQuizChecklist: ['Mampu menentukan kapan Ghair Munsharif dijarkan dengan Fathah vs Kasrah dalam ayat maupun kalimat biasa.'],
    },
  },
};

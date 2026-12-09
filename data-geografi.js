/**
 * BANK SOAL GEOGRAFI SMA/MA KELAS XII (KURIKULUM MERDEKA)
 * Total: 200 Soal Unik & Variatif
 * Proporsi Kesulitan: 70 Mudah | 70 Sedang | 60 Sulit
 * Materi:
 *  - Bab 1: Pengembangan Wilayah, Tata Ruang, dan Kebahagiaan
 *  - Bab 2: Pembangunan Wilayah, Revolusi Industri 4.0, dan Masyarakat 5.0
 *  - Bab 3: Dinamika Kerja Sama Antarnegara dan Ketahanan Wilayah Indonesia
 *
 * Catatan Integrasi HTML:
 *  - Variabel global `bankSoal` (dan alias `FULL_BANK_GEOGRAFI` / `bankSoalGeografiXII` /
 *    `bankSoalGeografi` / `soalGeografi` / `questions`) siap langsung diakses oleh skrip HTML
 *    melalui tag <script src="data-geografi.js"></script> maupun ES Module import.
 *  - Setiap objek soal dilengkapi properti `narasi` (utuh per objek soal sehingga aman
 *    saat dilakukan pengacakan/randomizer urutan soal) serta properti `pembahasan` dan
 *    `whyRight` (penjelasan konsep lengkap dari kunci jawaban).
 */

const bankSoal = [
  {
    "id": 1,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Konsep wilayah yang didasarkan pada keseragaman karakteristik tertentu, seperti kesamaan jenis tanah, iklim, atau komoditas pertanian utama disebut...",
    "pilihan": {
      "A": "Wilayah vernakular yang terbentuk berdasarkan persepsi budaya masyarakat setempat",
      "B": "Wilayah perencanaan (planning region) yang dibatasi oleh garis administrasi pemerintahan",
      "C": "Wilayah aliran sungai yang dibatasi oleh punggung pegunungan sebagai pemisah air",
      "D": "Wilayah fungsional (nodal region) yang berpusat pada satu titik simpul kegiatan ekonomi",
      "E": "Wilayah formal (uniform region) yang memiliki homogenitas kenampakan fisik maupun sosial"
    },
    "jawaban": "E",
    "pembahasan": "Wilayah formal (uniform region) adalah wilayah yang dibentuk berdasarkan kesamaan atau homogenitas karakteristik tertentu, baik aspek fisik (seperti jenis tanah, iklim, topografi) maupun aspek sosial-ekonomi (seperti daerah pertanian padi atau kawasan industri). Sebaliknya, wilayah fungsional berpusat pada interaksi antarbagian, wilayah perencanaan dibatasi administrasi/kebijakan, dan wilayah vernakular terbentuk dari persepsi masyarakat.",
    "whyRight": "Wilayah formal (uniform region) adalah wilayah yang dibentuk berdasarkan kesamaan atau homogenitas karakteristik tertentu, baik aspek fisik (seperti jenis tanah, iklim, topografi) maupun aspek sosial-ekonomi (seperti daerah pertanian padi atau kawasan industri). Sebaliknya, wilayah fungsional berpusat pada interaksi antarbagian, wilayah perencanaan dibatasi administrasi/kebijakan, dan wilayah vernakular terbentuk dari persepsi masyarakat."
  },
  {
    "id": 2,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Suatu kawasan perkotaan yang berfungsi sebagai pusat pelayanan jasa, perdagangan, dan transportasi bagi daerah-daerah penyangga di sekitarnya dalam teori tempat sentral dikenal sebagai...",
    "pilihan": {
      "A": "Wilayah perbatasan negara yang menjadi beranda terdepan pertahanan",
      "B": "Kawasan konservasi sumber daya alam yang tertutup bagi aktivitas industri",
      "C": "Wilayah homogen yang seluruh penduduknya bermata pencaharian seragam",
      "D": "Zona penyangga (buffer zone) yang berfungsi melindungi kawasan lindung hutan",
      "E": "Kutub pertumbuhan (growth pole) atau pusat pelayanan utama (nodal)"
    },
    "jawaban": "E",
    "pembahasan": "Dalam teori tempat sentral dan pengembangan wilayah, pusat kota yang menyediakan layanan jasa, perdagangan, dan transportasi bagi daerah penyangga (hinterland) di sekitarnya berperan sebagai pusat pelayanan utama (nodal) sekaligus kutub pertumbuhan (growth pole) yang menggerakkan aktivitas ekonomi kawasan.",
    "whyRight": "Dalam teori tempat sentral dan pengembangan wilayah, pusat kota yang menyediakan layanan jasa, perdagangan, dan transportasi bagi daerah penyangga (hinterland) di sekitarnya berperan sebagai pusat pelayanan utama (nodal) sekaligus kutub pertumbuhan (growth pole) yang menggerakkan aktivitas ekonomi kawasan."
  },
  {
    "id": 3,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Menurut Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang, pembagian ruang wilayah berdasarkan fungsi utamanya terdiri atas dua kategori besar, yaitu...",
    "pilihan": {
      "A": "Kawasan pesisir laut dan kawasan pegunungan tinggi",
      "B": "Kawasan strategis nasional dan kawasan tertinggal",
      "C": "Kawasan perkotaan dan kawasan perdesaan",
      "D": "Kawasan lindung dan kawasan budi daya",
      "E": "Kawasan industri dan kawasan permukiman"
    },
    "jawaban": "D",
    "pembahasan": "Berdasarkan Pasal 5 Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang, klasifikasi kawasan berdasarkan fungsi utamanya dibagi menjadi dua kategori besar, yaitu kawasan lindung (berfungsi utama melindungi kelestarian lingkungan hidup) dan kawasan budi daya (ditetapkan dengan fungsi utama untuk dibudidayakan atas dasar kondisi dan potensi sumber daya).",
    "whyRight": "Berdasarkan Pasal 5 Undang-Undang Nomor 26 Tahun 2007 tentang Penataan Ruang, klasifikasi kawasan berdasarkan fungsi utamanya dibagi menjadi dua kategori besar, yaitu kawasan lindung (berfungsi utama melindungi kelestarian lingkungan hidup) dan kawasan budi daya (ditetapkan dengan fungsi utama untuk dibudidayakan atas dasar kondisi dan potensi sumber daya)."
  },
  {
    "id": 4,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Dokumen perencanaan tata ruang yang menjadi pedoman pembangunan spasial tingkat nasional untuk jangka waktu 20 tahun dan ditinjau kembali setiap 5 tahun sekali adalah...",
    "pilihan": {
      "A": "Rencana Pembangunan Jangka Menengah Daerah (RPJMD)",
      "B": "Rencana Zonasi Wilayah Pesisir dan Pulau-Pulau Kecil",
      "C": "Rencana Kerja Pemerintah Daerah (RKPD) tahunan",
      "D": "Rencana Detail Tata Ruang (RDTR) tingkat kecamatan",
      "E": "Rencana Tata Ruang Wilayah Nasional (RTRWN)"
    },
    "jawaban": "E",
    "pembahasan": "Rencana Tata Ruang Wilayah Nasional (RTRWN) merupakan arahan kebijakan dan strategi pemanfaatan ruang wilayah negara yang berlaku selama 20 tahun dan ditinjau kembali 1 kali dalam 5 tahun (atau lebih cepat jika terjadi perubahan lingkungan strategis seperti bencana besar).",
    "whyRight": "Rencana Tata Ruang Wilayah Nasional (RTRWN) merupakan arahan kebijakan dan strategi pemanfaatan ruang wilayah negara yang berlaku selama 20 tahun dan ditinjau kembali 1 kali dalam 5 tahun (atau lebih cepat jika terjadi perubahan lingkungan strategis seperti bencana besar)."
  },
  {
    "id": 5,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Teori Kutub Pertumbuhan (Growth Pole Theory) yang menjelaskan bahwa pembangunan ekonomi tidak terjadi secara serentak di semua tempat, melainkan muncul pada titik-titik tertentu dikemukakan oleh...",
    "pilihan": {
      "A": "Walter Christaller",
      "B": "August Losch",
      "C": "Francois Perroux",
      "D": "Johann Heinrich von Thunen",
      "E": "Alfred Weber"
    },
    "jawaban": "C",
    "pembahasan": "Teori Kutub Pertumbuhan (Growth Pole Theory) dikemukakan oleh ekonom Prancis, Francois Perroux, pada tahun 1955. Ia menjelaskan bahwa pertumbuhan ekonomi tidak muncul di mana-mana secara serentak, melainkan terkonsentrasi pada titik-titik atau kutub-kutub tertentu dengan intensitas yang berbeda-beda sebelum menjalar ke wilayah sekitarnya.",
    "whyRight": "Teori Kutub Pertumbuhan (Growth Pole Theory) dikemukakan oleh ekonom Prancis, Francois Perroux, pada tahun 1955. Ia menjelaskan bahwa pertumbuhan ekonomi tidak muncul di mana-mana secara serentak, melainkan terkonsentrasi pada titik-titik atau kutub-kutub tertentu dengan intensitas yang berbeda-beda sebelum menjalar ke wilayah sekitarnya."
  },
  {
    "id": 6,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Dalam teori Tempat Sentral (Central Place Theory) oleh Walter Christaller, hierarki pusat pelayanan yang memiliki asas pasar optimal sehingga satu pusat melayani sepertiga bagian dari enam wilayah tetangganya dilambangkan dengan...",
    "pilihan": {
      "A": "K = 9",
      "B": "K = 1",
      "C": "K = 4",
      "D": "K = 3",
      "E": "K = 7"
    },
    "jawaban": "D",
    "pembahasan": "Dalam teori Tempat Sentral Walter Christaller, hierarki K = 3 merupakan asas pasar optimal (market-optimizing principle), di mana satu pusat pelayanan melayani seluruh wilayahnya sendiri (1) ditambah sepertiga bagian dari enam wilayah heksagonal di sekitarnya (6 × 1/3 = 2), sehingga totalnya adalah 1 + 2 = 3.",
    "whyRight": "Dalam teori Tempat Sentral Walter Christaller, hierarki K = 3 merupakan asas pasar optimal (market-optimizing principle), di mana satu pusat pelayanan melayani seluruh wilayahnya sendiri (1) ditambah sepertiga bagian dari enam wilayah heksagonal di sekitarnya (6 × 1/3 = 2), sehingga totalnya adalah 1 + 2 = 3."
  },
  {
    "id": 7,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Hierarki pusat pelayanan dalam teori Walter Christaller yang berorientasi pada asas transportasi optimal sehingga rute lalu lintas antarkota menjadi paling efisien adalah...",
    "pilihan": {
      "A": "K = 2",
      "B": "K = 4",
      "C": "K = 3",
      "D": "K = 7",
      "E": "K = 5"
    },
    "jawaban": "B",
    "pembahasan": "Hierarki K = 4 dalam teori Tempat Sentral Walter Christaller berorientasi pada asas lalu lintas/transportasi optimal (traffic-optimizing principle), di mana pusat pelayanan terletak di sepanjang jalur transportasi utama sehingga satu pusat melayani wilayahnya sendiri (1) ditambah setengah dari enam wilayah tetangganya (6 × 1/2 = 3), menghasilkan total K = 4.",
    "whyRight": "Hierarki K = 4 dalam teori Tempat Sentral Walter Christaller berorientasi pada asas lalu lintas/transportasi optimal (traffic-optimizing principle), di mana pusat pelayanan terletak di sepanjang jalur transportasi utama sehingga satu pusat melayani wilayahnya sendiri (1) ditambah setengah dari enam wilayah tetangganya (6 × 1/2 = 3), menghasilkan total K = 4."
  },
  {
    "id": 8,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Hierarki tempat sentral menurut Walter Christaller yang mencerminkan asas administratif optimal karena seluruh wilayah bawahan berada utuh di dalam kendali satu pusat pemerintahan adalah...",
    "pilihan": {
      "A": "K = 4",
      "B": "K = 3",
      "C": "K = 6",
      "D": "K = 8",
      "E": "K = 7"
    },
    "jawaban": "E",
    "pembahasan": "Hierarki K = 7 dalam teori Tempat Sentral Walter Christaller mencerminkan asas administratif optimal (administrative-optimizing principle), di mana enam wilayah bawahan berada sepenuhnya (utuh) di dalam batas kendali satu pusat pemerintahan utama (1 + 6 = 7) tanpa terbagi ke pusat lain.",
    "whyRight": "Hierarki K = 7 dalam teori Tempat Sentral Walter Christaller mencerminkan asas administratif optimal (administrative-optimizing principle), di mana enam wilayah bawahan berada sepenuhnya (utuh) di dalam batas kendali satu pusat pemerintahan utama (1 + 6 = 7) tanpa terbagi ke pusat lain."
  },
  {
    "id": 9,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Kawasan yang ditetapkan dengan fungsi utama melindungi kelestarian lingkungan hidup yang mencakup sumber daya alam dan sumber daya buatan disebut...",
    "pilihan": {
      "A": "Kawasan lindung",
      "B": "Kawasan berikat",
      "C": "Kawasan budi daya",
      "D": "Kawasan metropolitan",
      "E": "Kawasan agropolitan"
    },
    "jawaban": "A",
    "pembahasan": "Kawasan lindung adalah wilayah yang ditetapkan dengan fungsi utama melindungi kelestarian lingkungan hidup yang mencakup sumber daya alam dan sumber daya buatan, seperti hutan lindung, kawasan resapan air, sempadan pantai/sungai, dan kawasan cagar alam.",
    "whyRight": "Kawasan lindung adalah wilayah yang ditetapkan dengan fungsi utama melindungi kelestarian lingkungan hidup yang mencakup sumber daya alam dan sumber daya buatan, seperti hutan lindung, kawasan resapan air, sempadan pantai/sungai, dan kawasan cagar alam."
  },
  {
    "id": 10,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Proporsi minimal Ruang Terbuka Hijau (RTH) pada wilayah perkotaan yang diamanatkan dalam Undang-Undang Penataan Ruang adalah sebesar...",
    "pilihan": {
      "A": "10 persen dari luas wilayah kota yang hanya berada di sepanjang bantaran sungai",
      "B": "30 persen dari luas wilayah kota (20 persen RTH publik dan 10 persen RTH privat)",
      "C": "50 persen dari luas wilayah kota yang difokuskan pada hutan produksi terbatas",
      "D": "15 persen dari luas wilayah kota yang seluruhnya dikelola oleh pihak swasta",
      "E": "40 persen dari luas wilayah kota yang dialokasikan khusus untuk lahan pertanian"
    },
    "jawaban": "B",
    "pembahasan": "Sesuai ketentuan Pasal 29 UU Nomor 26 Tahun 2007 tentang Penataan Ruang, proporsi Ruang Terbuka Hijau (RTH) pada wilayah kota paling sedikit adalah 30 persen dari luas wilayah kota, yang terdiri atas minimal 20 persen RTH publik dan 10 persen RTH privat.",
    "whyRight": "Sesuai ketentuan Pasal 29 UU Nomor 26 Tahun 2007 tentang Penataan Ruang, proporsi Ruang Terbuka Hijau (RTH) pada wilayah kota paling sedikit adalah 30 persen dari luas wilayah kota, yang terdiri atas minimal 20 persen RTH publik dan 10 persen RTH privat."
  },
  {
    "id": 11,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Efek positif dari berkembangnya suatu pusat pertumbuhan terhadap wilayah pinggiran (hinterland) di sekitarnya, seperti meningkatnya penyerapan tenaga kerja dan alih teknologi, disebut...",
    "pilihan": {
      "A": "Gentrification (gentrifikasi kota)",
      "B": "Agglomeration diseconomies",
      "C": "Spread effect (efek sebaran)",
      "D": "Urban sprawl (pemekaran kota acak)",
      "E": "Backwash effect (efek kurasan)"
    },
    "jawaban": "C",
    "pembahasan": "Spread effect (efek sebaran/penjalaran) adalah dampak positif dari berkembangnya suatu pusat pertumbuhan terhadap wilayah pinggiran (hinterland) di sekitarnya, seperti penyerapan tenaga kerja, peningkatan permintaan bahan baku desa, masuknya investasi, dan alih teknologi.",
    "whyRight": "Spread effect (efek sebaran/penjalaran) adalah dampak positif dari berkembangnya suatu pusat pertumbuhan terhadap wilayah pinggiran (hinterland) di sekitarnya, seperti penyerapan tenaga kerja, peningkatan permintaan bahan baku desa, masuknya investasi, dan alih teknologi."
  },
  {
    "id": 12,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Dampak negatif dari adanya pusat pertumbuhan terhadap daerah pinggiran berupa tersedotnya sumber daya manusia terdidik dan modal ke arah kota besar dikenal dengan istilah...",
    "pilihan": {
      "A": "Backwash effect (efek kurasan)",
      "B": "Trickle down effect (efek menetes)",
      "C": "Regional resilience (ketahanan wilayah)",
      "D": "Spread effect (efek penjalaran)",
      "E": "Multiplier effect (efek pengganda)"
    },
    "jawaban": "A",
    "pembahasan": "Backwash effect (efek kurasan) adalah dampak negatif pusat pertumbuhan terhadap wilayah pinggiran akibat tersedotnya tenaga kerja produktif/terdidik, modal finansial, dan bahan mentah ke kota besar sehingga wilayah pinggiran mengalami ketertinggalan.",
    "whyRight": "Backwash effect (efek kurasan) adalah dampak negatif pusat pertumbuhan terhadap wilayah pinggiran akibat tersedotnya tenaga kerja produktif/terdidik, modal finansial, dan bahan mentah ke kota besar sehingga wilayah pinggiran mengalami ketertinggalan."
  },
  {
    "id": 13,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Pemanfaatan ruang di kawasan sekitar sumber mata air, sempadan sungai, dan kawasan resapan air bertujuan utama untuk...",
    "pilihan": {
      "A": "Mempercepat pertumbuhan pusat perbelanjaan modern di sepanjang tepian aliran sungai",
      "B": "Mengubah fungsi lahan basah menjadi kawasan permukiman padat penduduk perkotaan",
      "C": "Mempermudah pembuangan limbah domestik rumah tangga langsung ke badan perairan",
      "D": "Meningkatkan pendapatan asli daerah melalui pajak bangunan komersial bertingkat",
      "E": "Menjaga ketersediaan tata air tanah dan mencegah bencana banjir maupun kekeringan"
    },
    "jawaban": "E",
    "pembahasan": "Kawasan sekitar sumber mata air, sempadan sungai, dan kawasan resapan air termasuk kawasan perlindungan setempat dan kawasan yang memberikan perlindungan terhadap kawasan bawahannya, sehingga pemanfaatannya difokuskan untuk menjaga tata air tanah serta mencegah banjir dan kekeringan.",
    "whyRight": "Kawasan sekitar sumber mata air, sempadan sungai, dan kawasan resapan air termasuk kawasan perlindungan setempat dan kawasan yang memberikan perlindungan terhadap kawasan bawahannya, sehingga pemanfaatannya difokuskan untuk menjaga tata air tanah serta mencegah banjir dan kekeringan."
  },
  {
    "id": 14,
    "level": "Mudah",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "",
    "pertanyaan": "Indikator yang digunakan Badan Pusat Statistik (BPS) untuk mengukur tingkat kesejahteraan subjektif masyarakat yang mencakup kepuasan hidup, perasaan, dan makna hidup disebut...",
    "pilihan": {
      "A": "Rasio Gini (Gini Ratio)",
      "B": "Produk Domestik Regional Bruto (PDRB)",
      "C": "Indeks Harga Konsumen (IHK)",
      "D": "Neraca Perdagangan Regional",
      "E": "Indeks Kebahagiaan"
    },
    "jawaban": "E",
    "pembahasan": "Indeks Kebahagiaan merupakan indikator komposit yang digunakan Badan Pusat Statistik (BPS) untuk mengukur tingkat kesejahteraan subjektif masyarakat Indonesia berdasarkan tiga dimensi utama: Kepuasan Hidup, Perasaan (affect), dan Makna Hidup (eudaimonia).",
    "whyRight": "Indeks Kebahagiaan merupakan indikator komposit yang digunakan Badan Pusat Statistik (BPS) untuk mengukur tingkat kesejahteraan subjektif masyarakat Indonesia berdasarkan tiga dimensi utama: Kepuasan Hidup, Perasaan (affect), dan Makna Hidup (eudaimonia)."
  },
  {
    "id": 15,
    "level": "Mudah",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "",
    "pertanyaan": "Salah satu dimensi utama penyusun Indeks Kebahagiaan di Indonesia yang berkaitan langsung dengan kondisi fisik lingkungan tempat tinggal dan tata ruang wilayah adalah...",
    "pilihan": {
      "A": "Frekuensi perjalanan wisata ke luar negeri dalam satu tahun terakhir",
      "B": "Tingkat pertumbuhan ekspor komoditas tambang mineral ke luar negeri",
      "C": "Besarnya cadangan devisa negara yang tersimpan di bank sentral",
      "D": "Keadaan lingkungan dan kondisi rumah serta aset yang dimiliki",
      "E": "Jumlah kepemilikan kendaraan bermotor pribadi di setiap rumah tangga"
    },
    "jawaban": "D",
    "pembahasan": "Dalam survei Indeks Kebahagiaan BPS, dimensi Kepuasan Hidup terbagi atas subdimensi personal dan sosial, di mana indikator keadaan lingkungan serta kondisi rumah dan aset menjadi komponen fisik yang berkaitan langsung dengan kualitas tata ruang permukiman.",
    "whyRight": "Dalam survei Indeks Kebahagiaan BPS, dimensi Kepuasan Hidup terbagi atas subdimensi personal dan sosial, di mana indikator keadaan lingkungan serta kondisi rumah dan aset menjadi komponen fisik yang berkaitan langsung dengan kualitas tata ruang permukiman."
  },
  {
    "id": 16,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Konsep pengembangan wilayah berbasis perdesaan yang menitikberatkan pada pembangunan sektor pertanian terpadu dengan industri pengolahan hasil pertanian disebut...",
    "pilihan": {
      "A": "Minapolitan",
      "B": "Agropolitan",
      "C": "Aerotropolis",
      "D": "Megapolitan",
      "E": "Teknopolitan"
    },
    "jawaban": "B",
    "pembahasan": "Agropolitan adalah konsep pengembangan wilayah berbasis perdesaan yang menitikberatkan pada pembangunan sektor pertanian terpadu (hulu hingga hilir) dengan dukungan fasilitas perkotaan dan agroindustri pengolahan hasil pertanian di kota tani setempat.",
    "whyRight": "Agropolitan adalah konsep pengembangan wilayah berbasis perdesaan yang menitikberatkan pada pembangunan sektor pertanian terpadu (hulu hingga hilir) dengan dukungan fasilitas perkotaan dan agroindustri pengolahan hasil pertanian di kota tani setempat."
  },
  {
    "id": 17,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Konsep pengembangan wilayah yang menjadikan sektor kelautan dan perikanan sebagai penggerak utama ekonomi kawasan pesisir dan pulau-pulau kecil disebut...",
    "pilihan": {
      "A": "Suburbanisasi",
      "B": "Minapolitan",
      "C": "Ekumenopolis",
      "D": "Agropolitan",
      "E": "Konurbasi"
    },
    "jawaban": "B",
    "pembahasan": "Minapolitan adalah konsepsi pembangunan ekonomi kelautan dan perikanan berbasis kawasan berdasarkan prinsip-prinsip terintegrasi, efisiensi, berkualitas, dan percepatan, yang menjadikan sektor kelautan dan perikanan sebagai penggerak utama ekonomi wilayah pesisir.",
    "whyRight": "Minapolitan adalah konsepsi pembangunan ekonomi kelautan dan perikanan berbasis kawasan berdasarkan prinsip-prinsip terintegrasi, efisiensi, berkualitas, dan percepatan, yang menjadikan sektor kelautan dan perikanan sebagai penggerak utama ekonomi wilayah pesisir."
  },
  {
    "id": 18,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Perwujudan struktur ruang wilayah nasional meliputi sistem pusat permukiman dan sistem jaringan prasarana utama, salah satunya adalah jaringan...",
    "pilihan": {
      "A": "Transportasi, energi, telekomunikasi, dan sumber daya air",
      "B": "Pelayanan rumah sakit, puskesmas, dan apotek swasta",
      "C": "Pemasaran produk usaha mikro, kecil, dan menengah",
      "D": "Perdagangan saham, perbankan syariah, dan asuransi jiwa",
      "E": "Pendidikan dasar, perguruan tinggi, dan lembaga kursus"
    },
    "jawaban": "A",
    "pembahasan": "Struktur ruang wilayah nasional mencakup susunan pusat-pusat permukiman dan sistem jaringan prasarana utama yang berfungsi sebagai pendukung kegiatan sosial ekonomi masyarakat, yaitu jaringan transportasi, energi, telekomunikasi, dan sumber daya air.",
    "whyRight": "Struktur ruang wilayah nasional mencakup susunan pusat-pusat permukiman dan sistem jaringan prasarana utama yang berfungsi sebagai pendukung kegiatan sosial ekonomi masyarakat, yaitu jaringan transportasi, energi, telekomunikasi, dan sumber daya air."
  },
  {
    "id": 19,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Model lokasi pertanian yang dikemukakan oleh Johann Heinrich von Thunen menempatkan komoditas yang mudah rusak dan berat seperti sayuran segar serta susu pada zona...",
    "pilihan": {
      "A": "Tersebar secara acak tanpa mempertimbangkan jarak tempuh menuju pasar",
      "B": "Paling dekat dengan pusat pasar kota untuk menekan biaya angkut dan kerusakan",
      "C": "Paling jauh dari pusat kota karena membutuhkan lahan penggembalaan yang luas",
      "D": "Di luar batas wilayah administratif kota agar terhindar dari pajak lahan",
      "E": "Berada di lereng pegunungan tinggi yang memiliki suhu udara sangat dingin"
    },
    "jawaban": "B",
    "pembahasan": "Dalam model cincin konsentris Johann Heinrich von Thunen, komoditas yang cepat membusuk/rusak (perishable) dan berbiaya angkut mahal seperti sayuran segar, buah-buahan, serta produk susu ditempatkan pada cincin paling dekat dengan pusat pasar kota.",
    "whyRight": "Dalam model cincin konsentris Johann Heinrich von Thunen, komoditas yang cepat membusuk/rusak (perishable) dan berbiaya angkut mahal seperti sayuran segar, buah-buahan, serta produk susu ditempatkan pada cincin paling dekat dengan pusat pasar kota."
  },
  {
    "id": 20,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Dalam teori lokasi industri Alfred Weber, apabila bahan baku utama yang digunakan dalam proses produksi bersifat susut berat (weight-losing), maka lokasi industri sebaiknya ditempatkan...",
    "pilihan": {
      "A": "Mendekati pusat pemasaran konsumen di tengah kawasan perkotaan",
      "B": "Mendekati sumber bahan baku untuk menghemat biaya transportasi",
      "C": "Di wilayah perbatasan antarnegara yang bebas dari bea masuk impor",
      "D": "Di sepanjang garis pantai tanpa memperhatikan jarak ke bahan baku",
      "E": "Di kawasan permukiman padat penduduk agar dekat dengan tenaga kerja"
    },
    "jawaban": "B",
    "pembahasan": "Menurut teori lokasi industri Alfred Weber (least cost location), apabila bahan baku utama bersifat susut berat (weight-losing) selama proses produksi—sehingga berat bahan mentah jauh lebih besar daripada produk jadi—maka pabrik harus ditempatkan mendekati sumber bahan baku untuk menekan biaya transportasi.",
    "whyRight": "Menurut teori lokasi industri Alfred Weber (least cost location), apabila bahan baku utama bersifat susut berat (weight-losing) selama proses produksi—sehingga berat bahan mentah jauh lebih besar daripada produk jadi—maka pabrik harus ditempatkan mendekati sumber bahan baku untuk menekan biaya transportasi."
  },
  {
    "id": 21,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Fenomena perluasan fisik kawasan perkotaan yang tidak terkendali ke wilayah pinggiran perdesaan secara acak dan menghabiskan lahan pertanian produktif disebut...",
    "pilihan": {
      "A": "Reurbanisasi",
      "B": "Urban renewal",
      "C": "Desakota",
      "D": "Aglomerasi",
      "E": "Urban sprawl"
    },
    "jawaban": "E",
    "pembahasan": "Urban sprawl adalah proses perluasan fisik kawasan perkotaan secara horizontal dan tidak terkendali ke wilayah pinggiran perdesaan yang umumnya mengonversi lahan pertanian produktif dan meningkatkan ketergantungan pada kendaraan pribadi.",
    "whyRight": "Urban sprawl adalah proses perluasan fisik kawasan perkotaan secara horizontal dan tidak terkendali ke wilayah pinggiran perdesaan yang umumnya mengonversi lahan pertanian produktif dan meningkatkan ketergantungan pada kendaraan pribadi."
  },
  {
    "id": 22,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Pemusatan berbagai jenis kegiatan industri dan jasa pada suatu kawasan tertentu untuk memperoleh efisiensi infrastruktur dan biaya produksi dikenal dengan istilah...",
    "pilihan": {
      "A": "Dispersi penduduk",
      "B": "Ruralisasi",
      "C": "Segregasi sosial",
      "D": "Deindustrialisasi",
      "E": "Aglomerasi industri"
    },
    "jawaban": "E",
    "pembahasan": "Aglomerasi industri adalah pemusatan berbagai jenis industri dan kegiatan ekonomi pendukung pada suatu kawasan tertentu guna memperoleh efisiensi biaya produksi, kemudahan infrastruktur bersama, dan kedekatan rantai pasok.",
    "whyRight": "Aglomerasi industri adalah pemusatan berbagai jenis industri dan kegiatan ekonomi pendukung pada suatu kawasan tertentu guna memperoleh efisiensi biaya produksi, kemudahan infrastruktur bersama, dan kedekatan rantai pasok."
  },
  {
    "id": 23,
    "level": "Mudah",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "",
    "pertanyaan": "Ketersediaan taman kota, jalur pedestrian yang ramah disabilitas, serta ruang interaksi publik yang aman berkontribusi langsung terhadap peningkatan kebahagiaan warga kota melalui aspek...",
    "pilihan": {
      "A": "Hubungan sosial masyarakat dan kesehatan mental maupun fisik warga",
      "B": "Peningkatan penggunaan kendaraan bermotor pribadi di jalan protokol",
      "C": "Penurunan nilai jual objek pajak tanah di pusat kegiatan bisnis",
      "D": "Peningkatan pendapatan per kapita penduduk dari sektor manufaktur berat",
      "E": "Percepatan alih fungsi lahan hijau menjadi pusat perbelanjaan modern"
    },
    "jawaban": "A",
    "pembahasan": "Taman kota, jalur pedestrian ramah disabilitas, dan ruang publik yang aman memperkuat modal sosial, memperluas interaksi antarwarga, serta mendukung aktivitas fisik dan kesehatan mental masyarakat perkotaan yang berkontribusi langsung pada kebahagiaan warga.",
    "whyRight": "Taman kota, jalur pedestrian ramah disabilitas, dan ruang publik yang aman memperkuat modal sosial, memperluas interaksi antarwarga, serta mendukung aktivitas fisik dan kesehatan mental masyarakat perkotaan yang berkontribusi langsung pada kebahagiaan warga."
  },
  {
    "id": 24,
    "level": "Mudah",
    "topik": "Tata Ruang",
    "narasi": "",
    "pertanyaan": "Kawasan yang memiliki nilai strategis secara nasional karena berpengaruh sangat penting terhadap kedaulatan negara, pertahanan dan keamanan, ekonomi, sosial budaya, atau lingkungan disebut...",
    "pilihan": {
      "A": "Kawasan Permukiman Kumuh (KPK)",
      "B": "Kawasan Lindung Geologi (KLG)",
      "C": "Kawasan Budi Daya Terbatas (KBT)",
      "D": "Kawasan Perdagangan Bebas Lokal",
      "E": "Kawasan Strategis Nasional (KSN)"
    },
    "jawaban": "E",
    "pembahasan": "Kawasan Strategis Nasional (KSN) adalah wilayah yang penataan ruangnya diprioritaskan karena mempunyai pengaruh sangat penting secara nasional terhadap kedaulatan negara, pertahanan dan keamanan negara, ekonomi, sosial, budaya, dan/atau lingkungan.",
    "whyRight": "Kawasan Strategis Nasional (KSN) adalah wilayah yang penataan ruangnya diprioritaskan karena mempunyai pengaruh sangat penting secara nasional terhadap kedaulatan negara, pertahanan dan keamanan negara, ekonomi, sosial, budaya, dan/atau lingkungan."
  },
  {
    "id": 25,
    "level": "Mudah",
    "topik": "Pengembangan Wilayah",
    "narasi": "",
    "pertanyaan": "Pendekatan pengembangan wilayah yang memandang wilayah sebagai suatu sistem terbuka yang saling berinteraksi melalui arus barang, jasa, modal, dan penduduk disebut pendekatan...",
    "pilihan": {
      "A": "Fungsional atau nodal",
      "B": "Homogenitas fisik",
      "C": "Administratif murni",
      "D": "Historis kultural",
      "E": "Ekologis statis"
    },
    "jawaban": "A",
    "pembahasan": "Pendekatan fungsional (nodal) memandang wilayah sebagai suatu sistem keruangan yang dinamis dan terbuka, ditandai oleh adanya pusat (node) dan wilayah belakang (hinterland) yang saling terhubung melalui arus barang, jasa, modal, informasi, dan mobilitas penduduk.",
    "whyRight": "Pendekatan fungsional (nodal) memandang wilayah sebagai suatu sistem keruangan yang dinamis dan terbuka, ditandai oleh adanya pusat (node) dan wilayah belakang (hinterland) yang saling terhubung melalui arus barang, jasa, modal, informasi, dan mobilitas penduduk."
  },
  {
    "id": 26,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Kabupaten X memiliki topografi dataran rendah aluvial dengan komoditas utama padi sawah yang membentang di delapan kecamatan. Sementara itu, Kota Y yang berbatasan langsung dengan Kabupaten X menjadi pusat pergudangan, penggilingan padi modern, perbankan, dan pelabuhan ekspor beras.",
    "pertanyaan": "Berdasarkan karakteristik keruangan pada narasi tersebut, klasifikasi wilayah yang paling tepat untuk menggambarkan hubungan antara Kabupaten X dan Kota Y adalah...",
    "pilihan": {
      "A": "Delapan kecamatan di Kabupaten X merupakan wilayah formal agraris, sedangkan kesatuan interaksi Kabupaten X dengan Kota Y membentuk wilayah fungsional",
      "B": "Keseluruhan wilayah Kabupaten X dan Kota Y dikategorikan sebagai wilayah vernakular yang terbentuk akibat persepsi budaya petani lokal",
      "C": "Kabupaten X dan Kota Y sama-sama termasuk wilayah formal karena keduanya memiliki kesamaan aktivitas ekonomi di bidang perdagangan pangan",
      "D": "Kabupaten X berperan sebagai kutub pertumbuhan utama yang menarik tenaga kerja profesional dari kawasan perkotaan Kota Y",
      "E": "Kota Y merupakan wilayah formal berbasis industri berat, sedangkan Kabupaten X berfungsi sebagai wilayah perencanaan terpadu lintas provinsi"
    },
    "jawaban": "A",
    "pembahasan": "Delapan kecamatan di Kabupaten X memiliki keseragaman kenampakan fisik dataran rendah aluvial dan aktivitas agraris padi sawah sehingga membentuk wilayah formal. Sementara itu, keterkaitan fungsi produksi padi di Kabupaten X dengan pusat pengolahan, perbankan, dan pelabuhan di Kota Y membentuk satu kesatuan sistem wilayah fungsional.",
    "whyRight": "Delapan kecamatan di Kabupaten X memiliki keseragaman kenampakan fisik dataran rendah aluvial dan aktivitas agraris padi sawah sehingga membentuk wilayah formal. Sementara itu, keterkaitan fungsi produksi padi di Kabupaten X dengan pusat pengolahan, perbankan, dan pelabuhan di Kota Y membentuk satu kesatuan sistem wilayah fungsional."
  },
  {
    "id": 27,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Sebuah perusahaan pengolahan kayu lapis berencana mendirikan pabrik baru. Bahan baku berupa kayu gelondongan bulat memiliki penyusutan berat hingga 60 persen setelah diolah menjadi lembaran tripleks siap jual. Biaya angkut kayu gelondongan per ton jauh lebih mahal dibandingkan biaya angkut tripleks jadi.",
    "pertanyaan": "Berdasarkan teori lokasi industri segitiga lokasional (least cost location) dari Alfred Weber, penentuan lokasi pabrik yang paling efisien adalah...",
    "pilihan": {
      "A": "Mendekati pelabuhan atau pusat pasar konsumen karena produk akhir tripleks memerlukan penanganan distribusi yang sangat cepat",
      "B": "Di pusat kawasan perkotaan metropolitan agar mudah mendapatkan akses layanan perbankan dan perizinan usaha",
      "C": "Mendekati kawasan hutan produksi bahan baku karena sifat industri tersebut tergolong weight-losing (penyusutan berat tinggi)",
      "D": "Tepat di titik tengah antara hutan produksi dan pusat pasar untuk menyeimbangkan biaya upah tenaga kerja dan sewa lahan",
      "E": "Di wilayah perdesaan padat penduduk meskipun jaraknya sangat jauh dari sumber kayu maupun jalur transportasi utama"
    },
    "jawaban": "C",
    "pembahasan": "Karena kayu gelondongan menyusut hingga 60 persen (weight-losing) menjadi tripleks dan biaya angkut bahan mentahnya jauh lebih mahal daripada produk jadinya, maka berdasarkan prinsip biaya transportasi minimum Alfred Weber, pabrik paling efisien ditempatkan mendekati hutan produksi sumber bahan baku.",
    "whyRight": "Karena kayu gelondongan menyusut hingga 60 persen (weight-losing) menjadi tripleks dan biaya angkut bahan mentahnya jauh lebih mahal daripada produk jadinya, maka berdasarkan prinsip biaya transportasi minimum Alfred Weber, pabrik paling efisien ditempatkan mendekati hutan produksi sumber bahan baku."
  },
  {
    "id": 28,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Pemerintah Kota Z mengalami peningkatan frekuensi banjir genangan setiap musim hujan meskipun curah hujan tidak mengalami kenaikan ekstrem. Hasil audit tata ruang menunjukkan bahwa 65 persen kawasan resapan air di bagian hulu dan bantaran sungai telah berubah menjadi perumahan klaster dan ruko komersial.",
    "pertanyaan": "Langkah pengendalian pemanfaatan ruang yang paling tepat dilakukan pemerintah daerah untuk mengatasi permasalahan tersebut secara berkelanjutan adalah...",
    "pilihan": {
      "A": "Meninggikan seluruh badan jalan utama dan membangun tanggul beton raksasa tanpa mengubah peruntukan lahan di kawasan hulu",
      "B": "Menegakkan sanksi pelanggaran tata ruang, menghentikan izin mendirikan bangunan di zona resapan, serta mengembalikan fungsi RTH dan sempadan sungai",
      "C": "Memindahkan seluruh pusat pemerintahan kota ke wilayah perbukitan hulu yang masih memiliki tutupan hutan lindung alami",
      "D": "Mewajibkan setiap pengembang perumahan membangun saluran drainase tertutup yang langsung bermuara ke kawasan permukiman padat",
      "E": "Mengubah status seluruh kawasan lindung di bagian hulu menjadi kawasan budi daya pertanian tanaman semusim"
    },
    "jawaban": "B",
    "pembahasan": "Banjir genangan akibat alih fungsi 65 persen zona resapan dan sempadan sungai harus ditangani dari akarnya melalui penegakan hukum tata ruang, moratorium izin mendirikan bangunan di kawasan lindung/resapan, serta pemulihan RTH dan sempadan sungai agar kapasitas infiltrasi tanah kembali pulih.",
    "whyRight": "Banjir genangan akibat alih fungsi 65 persen zona resapan dan sempadan sungai harus ditangani dari akarnya melalui penegakan hukum tata ruang, moratorium izin mendirikan bangunan di kawasan lindung/resapan, serta pemulihan RTH dan sempadan sungai agar kapasitas infiltrasi tanah kembali pulih."
  },
  {
    "id": 29,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Pembangunan Kawasan Industri Terpadu di Kecamatan M memicu berdirinya berbagai usaha pendukung seperti warung makan, rumah kos, jasa transportasi lokal, dan bengkel yang dikelola warga desa sekitar. Namun di sisi lain, banyak pemuda desa meninggalkan sektor pertanian sehingga lahan sawah produktif mulai terbengkalai.",
    "pertanyaan": "Fenomena keruangan yang terjadi pada masyarakat desa di sekitar Kecamatan M tersebut menunjukkan bekerjanya dua mekanisme interaksi wilayah sekaligus, yaitu...",
    "pilihan": {
      "A": "Aglomerasi industri yang menghilangkan ketergantungan masyarakat desa terhadap fasilitas pelayanan jasa di pusat kota",
      "B": "Polarisasi wilayah yang menghentikan seluruh arus migrasi penduduk maupun aliran modal antara desa dan kawasan industri",
      "C": "Spread effect berupa tumbuhnya usaha ekonomi penunjang warga lokal dan backwash effect berupa berkurangnya tenaga kerja produktif di sektor pertanian desa",
      "D": "Backwash effect berupa meningkatnya pendapatan warga dari usaha kos dan spread effect berupa menyempitnya luas lahan pertanian",
      "E": "Urban sprawl yang menyebabkan seluruh lahan pertanian berubah menjadi kawasan hutan lindung dan cagar alam nasional"
    },
    "jawaban": "C",
    "pembahasan": "Tumbuhnya usaha pendukung lokal (warung, kos, bengkel) di desa sekitar kawasan industri merupakan spread effect (efek penjalaran ekonomi positif), sedangkan tersedotnya pemuda desa meninggalkan sektor pertanian hingga sawah terbengkalai merupakan wujud backwash effect (efek kurasan tenaga kerja).",
    "whyRight": "Tumbuhnya usaha pendukung lokal (warung, kos, bengkel) di desa sekitar kawasan industri merupakan spread effect (efek penjalaran ekonomi positif), sedangkan tersedotnya pemuda desa meninggalkan sektor pertanian hingga sawah terbengkalai merupakan wujud backwash effect (efek kurasan tenaga kerja)."
  },
  {
    "id": 30,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Dalam penyusunan Rencana Tata Ruang Wilayah (RTRW) kabupaten, ditemukan tumpang tindih antara klaim konsesi pertambangan mineral dengan kawasan hutan lindung dan lahan pertanian pangan berkelanjutan (LP2B) yang menjadi sumber penghidupan utama warga lokal.",
    "pertanyaan": "Prinsip penataan ruang yang harus diutamakan dalam menyelesaikan konflik pemanfaatan ruang tersebut adalah...",
    "pilihan": {
      "A": "Keterpaduan, keberlanjutan, dan perlindungan fungsi ekologis kawasan lindung serta ketahanan pangan di atas kepentingan ekstraktif jangka pendek",
      "B": "Efisiensi ekonomi maksimal dengan memprioritaskan sektor pertambangan karena memberikan kontribusi pajak paling cepat bagi daerah",
      "C": "Keterbukaan pasar bebas dengan menyerahkan sepenuhnya keputusan alih fungsi lahan kepada mekanisme tawar-menawar antara perusahaan dan warga",
      "D": "Sentralisasi penuh dengan menghapus seluruh hak pengelolaan lahan pertanian masyarakat demi kelancaran investasi pertambangan",
      "E": "Ekspansi ruang budi daya dengan mengonversi sebagian besar kawasan hutan lindung menjadi wilayah permukiman pekerja tambang"
    },
    "jawaban": "A",
    "pembahasan": "Prinsip utama penataan ruang menurut UU No. 26 Tahun 2007 adalah keterpaduan, keberlanjutan, dan perlindungan fungsi daya dukung lingkungan hidup serta ketahanan pangan (LP2B) sebagai fondasi kehidupan jangka panjang, sehingga tidak boleh dikorbankan oleh aktivitas ekstraktif yang merusak.",
    "whyRight": "Prinsip utama penataan ruang menurut UU No. 26 Tahun 2007 adalah keterpaduan, keberlanjutan, dan perlindungan fungsi daya dukung lingkungan hidup serta ketahanan pangan (LP2B) sebagai fondasi kehidupan jangka panjang, sehingga tidak boleh dikorbankan oleh aktivitas ekstraktif yang merusak."
  },
  {
    "id": 31,
    "level": "Sedang",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Data survei kesejahteraan di dua kota menunjukkan bahwa Kota A memiliki PDRB per kapita sangat tinggi, tetapi tingkat stres warganya tinggi akibat kemacetan parah, polusi udara, dan minimnya ruang publik. Sebaliknya, Kota B memiliki PDRB per kapita menengah, tetapi transportasi publiknya terintegrasi, RTH luas, dan angka kriminalitasnya rendah.",
    "pertanyaan": "Analisis yang paling tepat mengenai hubungan antara pembangunan wilayah dan indeks kebahagiaan masyarakat berdasarkan perbandingan kedua kota tersebut adalah...",
    "pilihan": {
      "A": "Pertumbuhan ekonomi tinggi tidak otomatis menjamin kebahagiaan warga apabila pembangunan fisik mengabaikan kualitas lingkungan, kenyamanan ruang publik, dan keamanan sosial",
      "B": "Kota B mengalami kegagalan pembangunan wilayah karena tingkat pertumbuhan PDRB per kapitanya masih berada di bawah capaian ekonomi Kota A",
      "C": "Kualitas tata ruang wilayah hanya berpengaruh terhadap kebahagiaan penduduk di kawasan perdesaan agraris dan tidak relevan bagi masyarakat perkotaan",
      "D": "Indeks kebahagiaan suatu wilayah hanya ditentukan oleh besarnya pendapatan per kapita penduduk tanpa dipengaruhi oleh kondisi tata ruang dan kualitas lingkungan",
      "E": "Pengembangan ruang terbuka hijau dan transportasi publik di perkotaan terbukti menghambat produktivitas ekonomi dan menurunkan kesejahteraan subjektif warga"
    },
    "jawaban": "A",
    "pembahasan": "Perbandingan Kota A dan Kota B membuktikan bahwa pertumbuhan ekonomi makro (PDRB tinggi) tidak otomatis menjamin kebahagiaan warga apabila disertai kemacetan, polusi, dan minimnya ruang publik. Sebaliknya, tata ruang yang nyaman, RTH luas, transportasi terintegrasi, dan rasa aman meningkatkan kesejahteraan subjektif (kebahagiaan) secara nyata.",
    "whyRight": "Perbandingan Kota A dan Kota B membuktikan bahwa pertumbuhan ekonomi makro (PDRB tinggi) tidak otomatis menjamin kebahagiaan warga apabila disertai kemacetan, polusi, dan minimnya ruang publik. Sebaliknya, tata ruang yang nyaman, RTH luas, transportasi terintegrasi, dan rasa aman meningkatkan kesejahteraan subjektif (kebahagiaan) secara nyata."
  },
  {
    "id": 32,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Wilayah pegunungan di Kabupaten L merupakan sentra penghasil sayuran hortikultura berkualitas tinggi, namun petani sering merugi karena harga anjlok saat panen raya dan akses jalan menuju pasar induk kota sangat jauh.",
    "pertanyaan": "Strategi pengembangan wilayah berkonsep agropolitan yang paling tepat untuk memecahkan masalah struktur keruangan di Kabupaten L adalah...",
    "pilihan": {
      "A": "Menghentikan budi daya hortikultura dan menggantinya dengan industri manufaktur elektronik berskala besar di lereng pegunungan",
      "B": "Membangun pusat pengolahan pascapanen, gudang pendingin, dan pasar agribisnis di kota kecamatan terdekat yang terhubung langsung dengan jaringan distribusi",
      "C": "Mewajibkan seluruh petani mengangkut sendiri hasil panennya setiap hari ke ibu kota provinsi menggunakan kendaraan pribadi",
      "D": "Memusatkan seluruh fasilitas perbankan dan pergudangan pertanian hanya di pusat ibu kota negara agar pengawasannya lebih mudah",
      "E": "Mendorong seluruh petani menjual lahan pertaniannya kepada investor properti untuk dibangun kawasan vila dan hotel berbintang"
    },
    "jawaban": "B",
    "pembahasan": "Konsep agropolitan memecahkan masalah anjloknya harga saat panen raya dan jauhnya pasar dengan menghadirkan infrastruktur agribisnis (unit pengolahan pascapanen, gudang pendingin/cold storage, dan pasar komoditas) di pusat kota kecamatan terdekat agar nilai tambah tetap dinikmati petani lokal.",
    "whyRight": "Konsep agropolitan memecahkan masalah anjloknya harga saat panen raya dan jauhnya pasar dengan menghadirkan infrastruktur agribisnis (unit pengolahan pascapanen, gudang pendingin/cold storage, dan pasar komoditas) di pusat kota kecamatan terdekat agar nilai tambah tetap dinikmati petani lokal."
  },
  {
    "id": 33,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Sebuah pulau kecil di kawasan timur Indonesia memiliki ekosistem terumbu karang yang sangat kaya, cadangan air tawar terbatas, serta rentan terhadap gelombang pasang dan abrasi pantai.",
    "pertanyaan": "Pertimbangan utama dalam menyusun rencana tata ruang wilayah pulau kecil tersebut agar pembangunan berjalan berkelanjutan adalah...",
    "pilihan": {
      "A": "Membangun reklamasi pantai secara besar-besaran untuk mendirikan kawasan industri berat dan pelabuhan peti kemas internasional",
      "B": "Menghapus seluruh zona konservasi perairan agar nelayan dari luar daerah bebas menggunakan alat tangkap berskala industri",
      "C": "Membatasi daya dukung dan daya tampung lingkungan, menetapkan sempadan pantai secara ketat, serta mengembangkan ekowisata bahari rendah emisi",
      "D": "Mengizinkan eksploitasi air tanah dalam skala besar oleh hotel-hotel mewah guna menarik sebanyak mungkin wisatawan mancanegara",
      "E": "Memusatkan permukiman padat penduduk tepat di garis pantai terluar untuk memudahkan akses transportasi laut antarpulau"
    },
    "jawaban": "C",
    "pembahasan": "Pulau kecil memiliki ekosistem rentan serta keterbatasan cadangan air tawar dan ruang daratan. Oleh karena itu, tata ruang pulau kecil wajib membatasi pembangunan berdasarkan daya dukung dan daya tampung lingkungan, menjaga ketat sempadan pantai, serta mengembangkan ekowisata bahari rendah dampak.",
    "whyRight": "Pulau kecil memiliki ekosistem rentan serta keterbatasan cadangan air tawar dan ruang daratan. Oleh karena itu, tata ruang pulau kecil wajib membatasi pembangunan berdasarkan daya dukung dan daya tampung lingkungan, menjaga ketat sempadan pantai, serta mengembangkan ekowisata bahari rendah dampak."
  },
  {
    "id": 34,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Dalam model tata guna lahan pertanian Von Thunen, biaya transportasi berbanding lurus dengan jarak dari pusat pasar dan berat/kerentanan komoditas. Suatu wilayah memiliki empat cincin konsentris di sekitar pusat kota dengan kondisi topografi dan kesuburan tanah yang seragam.",
    "pertanyaan": "Urutan pemanfaatan lahan yang paling rasional mulai dari cincin terdekat hingga terjauh dari pusat kota menurut teori Von Thunen adalah...",
    "pilihan": {
      "A": "Pertanian tanaman pangan ekstensif, pertanian intensif hortikultura, peternakan penggembalaan luas, serta hutan penghasil kayu bakar",
      "B": "Hutan penghasil kayu bakar, peternakan penggembalaan luas, pertanian intensif hortikultura, serta pertanian tanaman pangan ekstensif",
      "C": "Pertanian intensif hortikultura dan peternakan sapi perah, hutan penghasil kayu bakar, pertanian tanaman pangan ekstensif, serta peternakan penggembalaan luas",
      "D": "Peternakan sapi perah, pertanian tanaman pangan ekstensif, pertanian intensif hortikultura, serta kawasan industri pengolahan berat",
      "E": "Peternakan penggembalaan luas, pertanian tanaman pangan ekstensif, hutan penghasil kayu bakar, serta pertanian intensif hortikultura"
    },
    "jawaban": "C",
    "pembahasan": "Urutan cincin konsentris Von Thunen dari pusat pasar ke arah luar didasarkan pada biaya angkut dan kerentanan barang: (1) pertanian intensif hortikultura & sapi perah yang mudah rusak, (2) hutan penghasil kayu bakar yang berat dan mahal diangkut, (3) pertanian tanaman pangan ekstensif (biji-bijian) yang tahan lama, dan (4) peternakan penggembalaan luas.",
    "whyRight": "Urutan cincin konsentris Von Thunen dari pusat pasar ke arah luar didasarkan pada biaya angkut dan kerentanan barang: (1) pertanian intensif hortikultura & sapi perah yang mudah rusak, (2) hutan penghasil kayu bakar yang berat dan mahal diangkut, (3) pertanian tanaman pangan ekstensif (biji-bijian) yang tahan lama, dan (4) peternakan penggembalaan luas."
  },
  {
    "id": 35,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Pemerintah menetapkan pengembangan wilayah metropolitan baru yang menghubungkan satu kota inti dengan empat kota satelit di sekitarnya melalui jaringan kereta komuter dan jalan tol lingkar.",
    "pertanyaan": "Dampak keruangan jangka panjang yang perlu diantisipasi oleh pemerintah daerah melalui pengendalian tata ruang di sepanjang koridor transportasi tersebut adalah...",
    "pilihan": {
      "A": "Terjadinya gejala urban sprawl dan konversi lahan sawah beririgasi teknis di sepanjang jalur penghubung menjadi kawasan permukiman dan komersial",
      "B": "Terhentinya pertumbuhan sektor jasa dan perdagangan di kota inti karena seluruh penduduk pindah ke kawasan hutan lindung",
      "C": "Berkurangnya interaksi ekonomi dan mobilitas harian penduduk antara kota inti dan keempat kota satelit di sekitarnya",
      "D": "Menurunnya nilai lahan di sekitar stasiun kereta komuter akibat meningkatnya aksesibilitas transportasi massal",
      "E": "Hilangnya fungsi wilayah fungsional dan berubahnya seluruh kawasan metropolitan menjadi wilayah homogen agraris tradisional"
    },
    "jawaban": "A",
    "pembahasan": "Pembangunan jalan tol lingkar dan kereta komuter meningkatkan aksesibilitas koridor pinggiran kota inti, sehingga memicu kenaikan harga lahan dan tekanan alih fungsi lahan pertanian beririgasi teknis menjadi perumahan maupun kawasan komersial secara melebar (urban sprawl) jika tidak dikendalikan dengan zonasi ketat.",
    "whyRight": "Pembangunan jalan tol lingkar dan kereta komuter meningkatkan aksesibilitas koridor pinggiran kota inti, sehingga memicu kenaikan harga lahan dan tekanan alih fungsi lahan pertanian beririgasi teknis menjadi perumahan maupun kawasan komersial secara melebar (urban sprawl) jika tidak dikendalikan dengan zonasi ketat."
  },
  {
    "id": 36,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Dalam penyusunan Rencana Detail Tata Ruang (RDTR) kawasan perkotaan, ditetapkan aturan Koefisien Dasar Bangunan (KDB) dan Koefisien Dasar Hijau (KDH) pada setiap blok peruntukan lahan.",
    "pertanyaan": "Fungsi ekologis utama dari penerapan batasan KDB maksimal dan KDH minimal pada setiap persil bangunan perkotaan adalah...",
    "pilihan": {
      "A": "Meningkatkan harga jual properti komersial di pusat kota sehingga hanya dapat dijangkau oleh perusahaan multinasional",
      "B": "Menyeragamkan tinggi dan bentuk arsitektur seluruh bangunan di sepanjang jalan protokol demi estetika visual kota",
      "C": "Membatasi jumlah penduduk yang boleh tinggal di kawasan perkotaan agar tidak melebihi kapasitas gedung perkantoran",
      "D": "Mempercepat aliran limpasan air permukaan (run-off) menuju saluran drainase kota agar tidak menggenangi halaman rumah",
      "E": "Menjamin tersedianya bidang resapan air hujan langsung ke dalam tanah dan menjaga sirkulasi udara mikro di lingkungan permukiman"
    },
    "jawaban": "E",
    "pembahasan": "Koefisien Dasar Bangunan (KDB) membatasi persentase luas lantai dasar bangunan terhadap luas persil, sedangkan Koefisien Dasar Hijau (KDH) mewajibkan proporsi minimal lahan terbuka hijau pada persil tersebut. Secara ekologis, aturan ini menjamin bidang resapan air hujan langsung ke tanah dan menjaga sirkulasi udara mikro.",
    "whyRight": "Koefisien Dasar Bangunan (KDB) membatasi persentase luas lantai dasar bangunan terhadap luas persil, sedangkan Koefisien Dasar Hijau (KDH) mewajibkan proporsi minimal lahan terbuka hijau pada persil tersebut. Secara ekologis, aturan ini menjamin bidang resapan air hujan langsung ke tanah dan menjaga sirkulasi udara mikro."
  },
  {
    "id": 37,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Teori Kutub Pertumbuhan Francois Perroux pada awalnya dirumuskan dalam ruang ekonomi abstrak sebelum diterapkan ke dalam perencanaan ruang geografis oleh Boudeville.",
    "pertanyaan": "Implikasi utama penerapan konsep kutub pertumbuhan dalam perencanaan pembangunan wilayah di Indonesia adalah...",
    "pilihan": {
      "A": "Pemerintah memfokuskan investasi infrastruktur dan industri unggulan pada kota-kota strategis tertentu agar memicu efek penjalaran ekonomi ke wilayah belakangnya",
      "B": "Seluruh aktivitas perdagangan antarwilayah dibatasi hanya pada satu provinsi induk untuk mencegah persaingan ekonomi antardaerah",
      "C": "Pengembangan wilayah hanya mengandalkan sektor pertanian subsisten tanpa memerlukan dukungan jaringan transportasi dan telekomunikasi",
      "D": "Pemerintah membagi anggaran pembangunan secara sama rata ke seluruh desa terpencil tanpa membangun pusat pelayanan kota mana pun",
      "E": "Pembangunan industri berat wajib ditempatkan di kawasan taman nasional agar dekat dengan sumber keanekaragaman hayati"
    },
    "jawaban": "A",
    "pembahasan": "Dalam perencanaan pembangunan wilayah di Indonesia, konsep kutub pertumbuhan diterapkan dengan memusatkan investasi infrastruktur dan sektor unggulan pada pusat-pusat pertumbuhan strategis (seperti kawasan industri atau kota pusat kegiatan nasional) dengan harapan memicu efek penjalaran (spread effect) ke wilayah belakangnya.",
    "whyRight": "Dalam perencanaan pembangunan wilayah di Indonesia, konsep kutub pertumbuhan diterapkan dengan memusatkan investasi infrastruktur dan sektor unggulan pada pusat-pusat pertumbuhan strategis (seperti kawasan industri atau kota pusat kegiatan nasional) dengan harapan memicu efek penjalaran (spread effect) ke wilayah belakangnya."
  },
  {
    "id": 38,
    "level": "Sedang",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Konsep pembangunan wilayah berkelanjutan tidak hanya mengejar pertumbuhan Produk Domestik Regional Bruto (PDRB), tetapi juga mengintegrasikan aspek kesejahteraan masyarakat dan kelestarian ruang hidup (well-being).",
    "pertanyaan": "Indikator keruangan berikut ini yang paling mencerminkan keberhasilan tata ruang dalam mendukung kebahagiaan masyarakat perkotaan adalah...",
    "pilihan": {
      "A": "Meningkatnya rasio kepemilikan mobil pribadi per rumah tangga akibat tidak tersedianya angkutan umum massal",
      "B": "Terkonsentrasinya seluruh fasilitas pendidikan dan kesehatan unggulan hanya di satu kawasan elit berpagar tertutup",
      "C": "Aksesibilitas warga yang merata terhadap taman publik, transportasi massal yang aman, permukiman layak huni, dan udara yang bersih",
      "D": "Bertambahnya panjang ruas jalan tol berbayar yang membelah kawasan permukiman padat tanpa fasilitas penyeberangan warga",
      "E": "Meningkatnya jumlah pusat perbelanjaan mewah yang menggantikan seluruh taman kota dan lapangan olahraga umum"
    },
    "jawaban": "C",
    "pembahasan": "Tata ruang yang mendukung kebahagiaan warga perkotaan ditandai oleh keadilan spasial dan kualitas lingkungan hidup, yakni kemudahan warga dari berbagai lapisan untuk mengakses taman publik, transportasi massal yang aman dan terjangkau, permukiman layak huni, serta udara bersih.",
    "whyRight": "Tata ruang yang mendukung kebahagiaan warga perkotaan ditandai oleh keadilan spasial dan kualitas lingkungan hidup, yakni kemudahan warga dari berbagai lapisan untuk mengakses taman publik, transportasi massal yang aman dan terjangkau, permukiman layak huni, serta udara bersih."
  },
  {
    "id": 39,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Kawasan karst memiliki peran hidrologis yang sangat vital karena menyimpan cadangan air bawah tanah melalui sistem sungai bawah tanah dan ponor, sekaligus memiliki bentang alam eksokarst yang unik.",
    "pertanyaan": "Kebijakan penataan ruang yang paling tepat untuk menjaga fungsi strategis kawasan bentang alam karst tersebut adalah...",
    "pilihan": {
      "A": "Mengubah seluruh kawasan perbukitan karst menjadi lahan perkebunan monokultur dengan sistem irigasi pompa air tanah dalam",
      "B": "Menetapkannya sebagai Kawasan Lindung Geologi dan membatasi aktivitas penambangan batu gamping di zona inti resapan air bawah tanah",
      "C": "Mengizinkan pembukaan pabrik semen berskala besar tepat di atas jaringan sungai bawah tanah untuk mendorong pertumbuhan ekonomi lokal",
      "D": "Membangun kawasan permukiman padat penduduk di atas lembah dolina yang berfungsi sebagai titik masuk utama air hujan",
      "E": "Menjadikan gua-gua karst alami sebagai lokasi pembuangan akhir limbah industri agar tidak mencemari sungai permukaan"
    },
    "jawaban": "B",
    "pembahasan": "Bentang alam karst berfungsi sebagai tandon air bawah tanah alami yang menopang kehidupan masyarakat sekitar. Kebijakan tata ruang yang tepat adalah menetapkannya sebagai Kawasan Lindung Geologi dan melarang/membatasi penambangan batu gamping di zona inti resapan air bawah tanah.",
    "whyRight": "Bentang alam karst berfungsi sebagai tandon air bawah tanah alami yang menopang kehidupan masyarakat sekitar. Kebijakan tata ruang yang tepat adalah menetapkannya sebagai Kawasan Lindung Geologi dan melarang/membatasi penambangan batu gamping di zona inti resapan air bawah tanah."
  },
  {
    "id": 40,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Sebuah wilayah pesisir berkembang pesat menjadi pusat industri pengolahan ikan, galangan kapal, dan pelabuhan perikanan samudra. Seiring waktu, banyak penduduk dari wilayah pedalaman bermigrasi ke pesisir tersebut untuk bekerja.",
    "pertanyaan": "Berdasarkan teori tempat sentral dan interaksi wilayah, perubahan struktur keruangan yang terjadi pada kawasan pesisir tersebut adalah...",
    "pilihan": {
      "A": "Peningkatan orde pusat pelayanan kawasan pesisir karena bertambahnya ambang batas penduduk (threshold) dan jangkauan pelayanan (range)",
      "B": "Hilangnya fungsi transportasi laut karena seluruh distribusi komoditas perikanan beralih menggunakan jalur transportasi udara",
      "C": "Terjadinya pemerataan kepadatan penduduk secara otomatis antara wilayah pesisir dan wilayah pegunungan pedalaman",
      "D": "Penurunan hierarki pusat pelayanan kawasan pesisir akibat berkurangnya jumlah penduduk yang bekerja di sektor pertanian daratan",
      "E": "Berubahnya wilayah pesisir menjadi wilayah formal tertutup yang tidak lagi membutuhkan pasokan barang dari wilayah pedalaman"
    },
    "jawaban": "A",
    "pembahasan": "Berkembangnya industri pengolahan ikan, galangan kapal, dan pelabuhan memicu migrasi masuk penduduk sehingga meningkatkan jumlah populasi pendukung (threshold) dan memperluas jangkauan layanan (range) kawasan pesisir tersebut. Akibatnya, hierarki atau orde pusat pelayanan kawasan pesisir naik menjadi lebih tinggi.",
    "whyRight": "Berkembangnya industri pengolahan ikan, galangan kapal, dan pelabuhan memicu migrasi masuk penduduk sehingga meningkatkan jumlah populasi pendukung (threshold) dan memperluas jangkauan layanan (range) kawasan pesisir tersebut. Akibatnya, hierarki atau orde pusat pelayanan kawasan pesisir naik menjadi lebih tinggi."
  },
  {
    "id": 41,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Dalam sistem perencanaan tata ruang di Indonesia, terdapat hierarki rencana tata ruang mulai dari tingkat nasional, provinsi, hingga kabupaten/kota yang bersifat saling mengacu dan tidak boleh bertentangan.",
    "pertanyaan": "Apabila pemerintah kabupaten hendak menerbitkan izin pemanfaatan ruang bagi kawasan industri baru, dokumen teknis operasional yang menjadi acuan langsung lokasi dan zonasi detailnya adalah...",
    "pilihan": {
      "A": "Rencana Strategis Kementerian Perindustrian tentang target ekspor komoditas manufaktur nasional",
      "B": "Rencana Detail Tata Ruang (RDTR) kabupaten yang telah terintegrasi dengan sistem perizinan berusaha elektronik",
      "C": "Peta Rupa Bumi Indonesia skala tinjau yang hanya menampilkan batas administrasi provinsi",
      "D": "Rencana Tata Ruang Wilayah Nasional (RTRWN) yang memuat arahan struktur ruang lintas pulau",
      "E": "Laporan hasil sensus penduduk sepuluh tahunan yang diterbitkan oleh Badan Pusat Statistik"
    },
    "jawaban": "B",
    "pembahasan": "Rencana Detail Tata Ruang (RDTR) merupakan rencana rinci tata ruang kabupaten/kota berketelitian skala 1:5.000 yang memuat peraturan zonasi (zoning regulation) per blok lahan dan terintegrasi langsung dengan sistem perizinan berusaha elektronik (OSS) sebagai dasar penerbitan Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR).",
    "whyRight": "Rencana Detail Tata Ruang (RDTR) merupakan rencana rinci tata ruang kabupaten/kota berketelitian skala 1:5.000 yang memuat peraturan zonasi (zoning regulation) per blok lahan dan terintegrasi langsung dengan sistem perizinan berusaha elektronik (OSS) sebagai dasar penerbitan Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR)."
  },
  {
    "id": 42,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Konsep 'Desakota' yang diperkenalkan oleh Terry McGee menggambarkan fenomena khas di Asia Tenggara, termasuk di Pulau Jawa, di mana batas antara ciri fisik serta aktivitas ekonomi kota dan desa menjadi kabur.",
    "pertanyaan": "Karakteristik keruangan utama yang menandai terbentuknya zona desakota di koridor antara dua kota besar adalah...",
    "pilihan": {
      "A": "Hilangnya seluruh aktivitas pertanian karena 100 persen lahan telah berubah menjadi gedung pencakar langit perkantoran",
      "B": "Terisolasinya masyarakat perdesaan dari akses jaringan transportasi jalan raya dan telekomunikasi modern",
      "C": "Berpindahnya seluruh penduduk kota besar ke desa untuk bekerja sebagai petani subsisten tradisional",
      "D": "Terbentuknya batas dinding fisik yang memisahkan kawasan permukiman perkotaan dengan lahan pertanian desa",
      "E": "Bercampurnya lahan pertanian sawah intensif dengan kawasan industri ringan, permukiman komuter, dan aktivitas jasa nonpertanian secara berdampingan"
    },
    "jawaban": "E",
    "pembahasan": "Zona desakota (Terry McGee) merupakan wilayah peralihan di koridor antara dua kota besar yang ditandai oleh percampuran keruangan antara pertanian sawah intensif dengan kawasan industri ringan, permukiman pekerja komuter, pergudangan, dan jasa nonpertanian secara berdampingan.",
    "whyRight": "Zona desakota (Terry McGee) merupakan wilayah peralihan di koridor antara dua kota besar yang ditandai oleh percampuran keruangan antara pertanian sawah intensif dengan kawasan industri ringan, permukiman pekerja komuter, pergudangan, dan jasa nonpertanian secara berdampingan."
  },
  {
    "id": 43,
    "level": "Sedang",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Sebuah studi perencanaan kota membandingkan tingkat interaksi sosial warga di kompleks perumahan yang memiliki ruang komunal terbuka dengan perumahan yang seluruh unitnya tertutup tembok tinggi tanpa fasilitas umum.",
    "pertanyaan": "Kesimpulan geografis yang paling relevan terkait desain ruang permukiman dan kebahagiaan warga adalah...",
    "pilihan": {
      "A": "Peniadaan fasilitas umum dan ruang terbuka terbukti meningkatkan solidaritas antarwarga serta menurunkan tingkat isolasi sosial",
      "B": "Interaksi sosial antarwarga perkotaan tidak memiliki keterkaitan sama sekali dengan tata letak fisik lingkungan permukiman",
      "C": "Desain tata ruang yang menyediakan ruang interaksi sosial terbuka memperkuat modal sosial, rasa aman, dan kebahagiaan kolektif penghuninya",
      "D": "Ruang komunal terbuka di kawasan permukiman hanya berfungsi sebagai cadangan lahan parkir kendaraan komersial",
      "E": "Kualitas kebahagiaan warga perumahan hanya ditentukan oleh luas bangunan rumah pribadi tanpa dipengaruhi lingkungan sekitarnya"
    },
    "jawaban": "C",
    "pembahasan": "Ruang interaksi sosial terbuka di kawasan permukiman memfasilitasi pertemuan dan komunikasi sehari-hari antarwarga, sehingga memperkuat ikatan sosial (social capital), menumbuhkan rasa aman bersama, dan meningkatkan kebahagiaan kolektif penghuninya dibandingkan permukiman tertutup (gated).",
    "whyRight": "Ruang interaksi sosial terbuka di kawasan permukiman memfasilitasi pertemuan dan komunikasi sehari-hari antarwarga, sehingga memperkuat ikatan sosial (social capital), menumbuhkan rasa aman bersama, dan meningkatkan kebahagiaan kolektif penghuninya dibandingkan permukiman tertutup (gated)."
  },
  {
    "id": 44,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Wilayah bagian hilir sebuah Daerah Aliran Sungai (DAS) sering mengalami banjir rob dan intrusi air laut yang merusak lahan pertanian serta sumber air bersih penduduk pesisir.",
    "pertanyaan": "Upaya rehabilitasi tata ruang kawasan pesisir yang paling efektif untuk meredam dampak intrusi air laut dan abrasi adalah...",
    "pilihan": {
      "A": "Mengeruk pasir pantai secara besar-besaran untuk bahan baku reklamasi kawasan pusat perbelanjaan di tepi laut",
      "B": "Membangun permukiman padat penduduk tepat di atas lahan rawa pasang surut tanpa sistem tata air yang memadai",
      "C": "Membabat seluruh hutan mangrove untuk dijadikan tambak udang intensif guna meningkatkan pendapatan ekspor daerah",
      "D": "Melestarikan dan merehabilitasi sabuk hijau (green belt) hutan mangrove di zona sempadan pantai serta mengendalikan pengambilan air tanah dalam",
      "E": "Mengeksploitasi air tanah dalam secara masif di kawasan pesisir untuk memenuhi kebutuhan air bersih permukiman baru"
    },
    "jawaban": "D",
    "pembahasan": "Sabuk hijau (green belt) hutan mangrove di zona sempadan pantai meredam energi gelombang, menahan abrasi, dan menjaga keseimbangan ekosistem pesisir, sementara pengendalian pengambilan air tanah dalam mencegah penurunan muka air tanah tawar yang memicu intrusi air laut ke daratan.",
    "whyRight": "Sabuk hijau (green belt) hutan mangrove di zona sempadan pantai meredam energi gelombang, menahan abrasi, dan menjaga keseimbangan ekosistem pesisir, sementara pengendalian pengambilan air tanah dalam mencegah penurunan muka air tanah tawar yang memicu intrusi air laut ke daratan."
  },
  {
    "id": 45,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Sebuah daerah terpencil di wilayah perbatasan memiliki potensi sumber daya alam melimpah, tetapi tertinggal secara ekonomi karena biaya logistik sangat mahal dan minimnya infrastruktur dasar.",
    "pertanyaan": "Pendekatan pengembangan wilayah yang paling tepat diterapkan pemerintah untuk membuka keterisolasian daerah tersebut adalah...",
    "pilihan": {
      "A": "Menunggu hingga pihak swasta bersedia membangun seluruh jalan raya dan pelabuhan tanpa dukungan anggaran negara",
      "B": "Menerapkan pajak perdagangan yang tinggi bagi setiap komoditas lokal yang dikirim menuju pusat pelayanan kabupaten",
      "C": "Pembangunan infrastruktur konektivitas transportasi dan telekomunikasi sebagai prasyarat penggerak arus barang, jasa, dan investasi",
      "D": "Menutup seluruh akses keluar-masuk wilayah perbatasan agar sumber daya alamnya tidak dimanfaatkan oleh pihak mana pun",
      "E": "Memindahkan seluruh penduduk asli daerah perbatasan ke kota metropolitan di pulau lain secara permanen"
    },
    "jawaban": "C",
    "pembahasan": "Daerah perbatasan yang terisolasi akibat mahalnya biaya logistik membutuhkan pembangunan infrastruktur konektivitas dasar (jalan, pelabuhan/bandara perintis, dan jaringan telekomunikasi) terlebih dahulu sebagai prasyarat untuk memperlancar arus barang, jasa, mobilitas penduduk, dan masuknya investasi.",
    "whyRight": "Daerah perbatasan yang terisolasi akibat mahalnya biaya logistik membutuhkan pembangunan infrastruktur konektivitas dasar (jalan, pelabuhan/bandara perintis, dan jaringan telekomunikasi) terlebih dahulu sebagai prasyarat untuk memperlancar arus barang, jasa, mobilitas penduduk, dan masuknya investasi."
  },
  {
    "id": 46,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Dalam analisis pusat pertumbuhan, terdapat istilah 'ambang batas penduduk' (threshold) dan 'jangkauan pelayanan' (range) untuk menentukan kelayakan pendirian suatu fasilitas pelayanan jasa.",
    "pertanyaan": "Perbandingan karakteristik threshold dan range antara fasilitas warung kebutuhan harian dengan rumah sakit rujukan spesialis adalah...",
    "pilihan": {
      "A": "Baik warung kebutuhan harian maupun rumah sakit spesialis memiliki nilai threshold dan range yang identik di setiap desa",
      "B": "Warung kebutuhan harian memerlukan jumlah penduduk pendukung minimal (threshold) yang lebih besar daripada rumah sakit spesialis",
      "C": "Rumah sakit rujukan spesialis memiliki nilai threshold dan range yang jauh lebih besar dibandingkan warung kebutuhan harian",
      "D": "Fasilitas dengan threshold rendah hanya dapat bertahan apabila ditempatkan di ibu kota negara dengan jutaan penduduk",
      "E": "Jangkauan pelayanan (range) rumah sakit spesialis lebih sempit karena masyarakat hanya mau berobat dalam jarak kurang dari 500 meter"
    },
    "jawaban": "C",
    "pembahasan": "Ambang batas penduduk (threshold) adalah jumlah minimal penduduk yang diperlukan agar suatu layanan dapat beroperasi secara ekonomis, sedangkan jangkauan (range) adalah jarak maksimal yang bersedia ditempuh konsumen. Rumah sakit rujukan spesialis membutuhkan populasi pendukung jauh lebih besar dan melayani wilayah yang jauh lebih luas dibandingkan warung harian.",
    "whyRight": "Ambang batas penduduk (threshold) adalah jumlah minimal penduduk yang diperlukan agar suatu layanan dapat beroperasi secara ekonomis, sedangkan jangkauan (range) adalah jarak maksimal yang bersedia ditempuh konsumen. Rumah sakit rujukan spesialis membutuhkan populasi pendukung jauh lebih besar dan melayani wilayah yang jauh lebih luas dibandingkan warung harian."
  },
  {
    "id": 47,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Peta Rencana Pola Ruang dalam RTRW kabupaten membagi wilayah ke dalam berbagai zona peruntukan dengan kode warna tertentu, seperti zona hutan lindung, zona pertanian tanaman pangan, zona industri, dan zona permukiman.",
    "pertanyaan": "Manfaat utama kejelasan zonasi dalam peta rencana pola ruang bagi kepastian investasi dan kelestarian lingkungan adalah...",
    "pilihan": {
      "A": "Membatasi hak masyarakat lokal untuk memanfaatkan lahan pertaniannya sendiri sesuai dengan kearifan lokal",
      "B": "Menjadikan seluruh wilayah kabupaten sebagai kawasan komersial bebas tanpa memerlukan zona konservasi alam",
      "C": "Memberikan kepastian hukum lokasi usaha bagi investor sekaligus mencegah pembangunan fisik merambah kawasan lindung dan rawan bencana",
      "D": "Memungkinkan setiap pemilik modal membangun pabrik di zona mana pun asalkan bersedia membayar retribusi tambahan",
      "E": "Menghapus kewajiban penyusunan Analisis Mengenai Dampak Lingkungan (AMDAL) bagi seluruh kegiatan industri berskala besar"
    },
    "jawaban": "C",
    "pembahasan": "Kejelasan zonasi dalam Peta Rencana Pola Ruang memberikan kepastian hukum bagi pelaku usaha/investor mengenai lokasi yang diizinkan untuk kegiatan budi daya, sekaligus menjadi instrumen hukum untuk melindungi kawasan lindung dan zona rawan bencana dari ekspansi bangunan.",
    "whyRight": "Kejelasan zonasi dalam Peta Rencana Pola Ruang memberikan kepastian hukum bagi pelaku usaha/investor mengenai lokasi yang diizinkan untuk kegiatan budi daya, sekaligus menjadi instrumen hukum untuk melindungi kawasan lindung dan zona rawan bencana dari ekspansi bangunan."
  },
  {
    "id": 48,
    "level": "Sedang",
    "topik": "Pengembangan Wilayah",
    "narasi": "Pemerintah mengembangkan Koridor Ekonomi yang menghubungkan beberapa pusat pertumbuhan dalam satu pulau melalui jalur rel kereta api barang dan jalan tol trans-pulau.",
    "pertanyaan": "Tujuan utama pengembangan koridor ekonomi lintas wilayah tersebut dalam perspektif geografi pembangunan adalah...",
    "pilihan": {
      "A": "Memusatkan seluruh kegiatan industri hanya pada satu kota pelabuhan terbesar dan mematikan ekonomi kota-kota kecil di pedalaman",
      "B": "Mempercepat integrasi pasar domestik, menurunkan biaya logistik antarpusat produksi, dan meratakan sebaran pertumbuhan ekonomi wilayah",
      "C": "Membatasi mobilitas tenaga kerja antarprovinsi agar setiap daerah hanya mengandalkan tenaga kerja dari kecamatan setempat",
      "D": "Mengurangi ketergantungan wilayah terhadap jaringan telekomunikasi digital dalam kegiatan distribusi barang",
      "E": "Menggantikan seluruh jalur transportasi laut antarpulau dengan jaringan jalan darat meskipun membelah kawasan hutan lindung"
    },
    "jawaban": "B",
    "pembahasan": "Pengembangan koridor ekonomi yang menghubungkan beberapa pusat pertumbuhan melalui jaringan kereta barang dan jalan tol bertujuan mempercepat integrasi pasar domestik, menekan biaya logistik antarpusat produksi, dan mendorong pemerataan pertumbuhan ekonomi di sepanjang koridor wilayah.",
    "whyRight": "Pengembangan koridor ekonomi yang menghubungkan beberapa pusat pertumbuhan melalui jaringan kereta barang dan jalan tol bertujuan mempercepat integrasi pasar domestik, menekan biaya logistik antarpusat produksi, dan mendorong pemerataan pertumbuhan ekonomi di sepanjang koridor wilayah."
  },
  {
    "id": 49,
    "level": "Sedang",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Banyak kota modern mulai menerapkan konsep '15-Minute City' (Kota 15 Menit) dalam perencanaan tata ruang permukiman perkotaan.",
    "pertanyaan": "Prinsip utama konsep perencanaan ruang tersebut yang berdampak positif terhadap efisiensi energi dan kebahagiaan warga adalah...",
    "pilihan": {
      "A": "Mewajibkan seluruh warga menggunakan kendaraan bermotor pribadi berkecepatan tinggi agar dapat melintasi kota dalam waktu 15 menit",
      "B": "Memastikan warga dapat menjangkau kebutuhan dasar seperti kerja, sekolah, belanja, layanan kesehatan, dan taman dalam waktu 15 menit berjalan kaki atau bersepeda",
      "C": "Menghapus seluruh jalur pedestrian dan sepeda di pusat kota untuk memperlebar ruas jalan tol layang antarkota",
      "D": "Memindahkan seluruh fasilitas sekolah dan rumah sakit ke luar batas kota yang berjarak minimal 15 kilometer dari permukiman",
      "E": "Membatasi waktu operasional seluruh pusat layanan publik dan ruang terbuka hijau hanya selama 15 menit setiap harinya"
    },
    "jawaban": "B",
    "pembahasan": "Konsep 15-Minute City (Kota 15 Menit) merancang struktur tata ruang permukiman campuran sehingga setiap warga dapat memenuhi kebutuhan harian (bekerja, sekolah, belanja, layanan kesehatan, dan rekreasi taman) dalam waktu maksimal 15 menit berjalan kaki atau bersepeda, yang menekan emisi kendaraan sekaligus meningkatkan kebahagiaan warga.",
    "whyRight": "Konsep 15-Minute City (Kota 15 Menit) merancang struktur tata ruang permukiman campuran sehingga setiap warga dapat memenuhi kebutuhan harian (bekerja, sekolah, belanja, layanan kesehatan, dan rekreasi taman) dalam waktu maksimal 15 menit berjalan kaki atau bersepeda, yang menekan emisi kendaraan sekaligus meningkatkan kebahagiaan warga."
  },
  {
    "id": 50,
    "level": "Sedang",
    "topik": "Tata Ruang",
    "narasi": "Pelaksanaan penataan ruang mencakup empat tahapan siklus utama, yaitu pengaturan tata ruang, pembinaan tata ruang, pelaksanaan tata ruang, dan pengawasan tata ruang.",
    "pertanyaan": "Kegiatan pengendalian pemanfaatan ruang yang dilakukan melalui pemberian insentif dan disinsentif serta pengenaan sanksi termasuk dalam tahapan...",
    "pilihan": {
      "A": "Pembubaran lembaga pengawas tata ruang daerah setelah dokumen RTRW disahkan menjadi peraturan daerah",
      "B": "Pelaksanaan tata ruang agar pemanfaatan ruang di lapangan tetap selaras dengan rencana tata ruang yang telah ditetapkan",
      "C": "Inventarisasi peta dasar geospasial sebelum proses penyusunan dokumen rencana tata ruang dimulai",
      "D": "Penghapusan seluruh izin pemanfaatan ruang yang telah diterbitkan pada periode perencanaan lima tahun sebelumnya",
      "E": "Pengaturan tata ruang yang hanya berfokus pada perumusan undang-undang di tingkat lembaga legislatif pusat"
    },
    "jawaban": "B",
    "pembahasan": "Dalam siklus penataan ruang menurut UU No. 26 Tahun 2007, pengendalian pemanfaatan ruang—yang dilaksanakan melalui peraturan zonasi, perizinan, pemberian insentif dan disinsentif, serta pengenaan sanksi—merupakan bagian dari tahapan pelaksanaan penataan ruang agar realisasi di lapangan sesuai dengan rencana.",
    "whyRight": "Dalam siklus penataan ruang menurut UU No. 26 Tahun 2007, pengendalian pemanfaatan ruang—yang dilaksanakan melalui peraturan zonasi, perizinan, pemberian insentif dan disinsentif, serta pengenaan sanksi—merupakan bagian dari tahapan pelaksanaan penataan ruang agar realisasi di lapangan sesuai dengan rencana."
  },
  {
    "id": 51,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Perhatikan data kondisi keruangan tiga wilayah berikut:\n1) Kota P (penduduk 1,8 juta jiwa): memiliki pelabuhan samudra, bandara internasional, kawasan industri manufaktur terpadu, serta pusat jasa keuangan dan riset.\n2) Kabupaten Q (penduduk 650 ribu jiwa): berjarak 45 km dari Kota P, memiliki lahan pertanian sawah subur, perkebunan teh, dan industri pengolahan makanan skala menengah.\n3) Kabupaten R (penduduk 320 ribu jiwa): berjarak 160 km dari Kota P dengan medan pegunungan terjal, jalan penghubung sempit dan sering longsor, serta tingkat pendidikan tenaga kerja yang masih rendah.",
    "pertanyaan": "Evaluasi dinamika interaksi keruangan yang paling akurat berdasarkan teori kutub pertumbuhan dan interaksi wilayah pada ketiga daerah tersebut adalah...",
    "pilihan": {
      "A": "Kota P mengalami ketergantungan mutlak terhadap Kabupaten R dalam hal penyediaan jasa keuangan modern dan infrastruktur transportasi internasional",
      "B": "Pembangunan jalan tol langsung menuju Kabupaten R tanpa peningkatan kapasitas SDM lokal akan otomatis menghentikan arus migrasi keluar dari Kabupaten R",
      "C": "Interaksi keruangan antara Kota P dan Kabupaten Q tidak akan terjadi karena keduanya memiliki spesialisasi sektor ekonomi yang saling bertentangan",
      "D": "Kabupaten Q memperoleh spread effect lebih besar karena kedekatan jarak dan kelengkapan rantai pasok dengan Kota P, sedangkan Kabupaten R rentan mengalami backwash effect akibat hambatan aksesibilitas dan kualitas SDM",
      "E": "Kabupaten R akan tumbuh lebih cepat daripada Kabupaten Q karena jaraknya yang jauh melindunginya dari dampak negatif urbanisasi dan menarik seluruh modal industri dari Kota P"
    },
    "jawaban": "D",
    "pembahasan": "Kabupaten Q berjarak dekat (45 km) dari kutub pertumbuhan Kota P dan memiliki struktur ekonomi komplementer (pertanian dan industri pangan), sehingga menerima efek penjalaran positif (spread effect) yang kuat. Sebaliknya, Kabupaten R berjarak jauh (160 km) dengan infrastruktur buruk dan SDM rendah, sehingga kesulitan menangkap peluang ekonomi dan justru rentan mengalami pengurasan SDM/modal (backwash effect).",
    "whyRight": "Kabupaten Q berjarak dekat (45 km) dari kutub pertumbuhan Kota P dan memiliki struktur ekonomi komplementer (pertanian dan industri pangan), sehingga menerima efek penjalaran positif (spread effect) yang kuat. Sebaliknya, Kabupaten R berjarak jauh (160 km) dengan infrastruktur buruk dan SDM rendah, sehingga kesulitan menangkap peluang ekonomi dan justru rentan mengalami pengurasan SDM/modal (backwash effect)."
  },
  {
    "id": 52,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Sebuah kabupaten di Pulau Jawa mengalami dilema perencanaan tata ruang. Di satu sisi, pemerintah pusat menargetkan peningkatan investasi industri manufaktur untuk menyerap ribuan tenaga kerja. Di sisi lain, lahan datar yang tersedia merupakan Lahan Pertanian Pangan Berkelanjutan (LP2B) beririgasi teknis yang menyumbang 40 persen surplus beras provinsi, sementara wilayah bagian selatan merupakan kawasan karst lindung dan zona rawan gerakan tanah.",
    "pertanyaan": "Keputusan penataan ruang yang paling rasional dan berkelanjutan untuk menyelesaikan dilema multi-kepentingan tersebut adalah...",
    "pilihan": {
      "A": "Mengonversi 70 persen lahan sawah beririgasi teknis menjadi kawasan industri karena kontribusi nilai tambah sektor manufaktur selalu lebih tinggi daripada pertanian pangan",
      "B": "Membuka kawasan karst lindung di bagian selatan untuk lokasi kawasan industri berat guna menyelamatkan seluruh lahan pertanian sawah di bagian utara",
      "C": "Mempertahankan LP2B dan kawasan karst lindung, lalu mengarahkan pengembangan industri padat karya pada lahan non-produktif berlereng landai dengan menerapkan konsep kawasan industri vertikal/efisien ruang",
      "D": "Mengizinkan pembangunan pabrik secara tersebar di tengah area persawahan agar biaya pembebasan lahan menjadi lebih murah bagi investor",
      "E": "Menolak seluruh bentuk investasi industri dan jasa modern serta membatasi aktivitas ekonomi masyarakat hanya pada pertanian subsisten tradisional"
    },
    "jawaban": "C",
    "pembahasan": "Menjaga ketahanan pangan (LP2B) dan kelestarian hidrologi kawasan karst lindung tidak boleh dikorbankan. Solusi tata ruang berkelanjutan adalah mengarahkan industri padat karya ke lahan non-produktif berlereng landai dengan menerapkan desain kawasan industri vertikal/hemat lahan agar pertumbuhan ekonomi tetap tercapai tanpa merusak daya dukung lingkungan.",
    "whyRight": "Menjaga ketahanan pangan (LP2B) dan kelestarian hidrologi kawasan karst lindung tidak boleh dikorbankan. Solusi tata ruang berkelanjutan adalah mengarahkan industri padat karya ke lahan non-produktif berlereng landai dengan menerapkan desain kawasan industri vertikal/hemat lahan agar pertumbuhan ekonomi tetap tercapai tanpa merusak daya dukung lingkungan."
  },
  {
    "id": 53,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Dalam perencanaan sistem jaringan pusat pelayanan wilayah menggunakan model heksagonal Walter Christaller, pemerintah provinsi menetapkan satu ibu kota provinsi sebagai pusat pelayanan hierarki tertinggi (orde 1) yang dikelilingi oleh enam kota kabupaten (orde 2) dan delapan belas kota kecamatan (orde 3). Namun dalam realitas geografisnya, bagian barat provinsi tersebut berupa pegunungan curam dengan kepadatan penduduk sangat rendah, sedangkan bagian timur berupa dataran rendah pesisir yang padat penduduk.",
    "pertanyaan": "Modifikasi bentuk dan distribusi pusat pelayanan heksagonal ideal Christaller akibat variasi kondisi fisik dan kepadatan penduduk tersebut adalah...",
    "pilihan": {
      "A": "Bentuk jaringan pelayanan heksagonal tetap bertahan secara geometris sempurna tanpa terpengaruh oleh topografi pegunungan maupun sebaran jaringan jalan raya",
      "B": "Seluruh kota kecamatan di dataran rendah bagian timur harus digabungkan menjadi satu wilayah lindung agar kepadatan penduduknya sama dengan pegunungan barat",
      "C": "Ambang batas penduduk di bagian barat meningkat drastis sehingga setiap desa terpencil mampu mendirikan rumah sakit rujukan spesialis dan bandara internasional",
      "D": "Bentuk wilayah pelayanan di bagian timur menjadi lebih kecil dan rapat karena ambang batas penduduk (threshold) cepat terpenuhi, sedangkan di bagian barat wilayah pelayanannya memanjang dan luas mengikuti lembah dan jalur transportasi",
      "E": "Pusat pelayanan orde 1 harus dipindahkan ke puncak pegunungan bagian barat agar jarak geometris heksagonal ke seluruh batas provinsi menjadi simetris"
    },
    "jawaban": "D",
    "pembahasan": "Model heksagonal Walter Christaller mengasumsikan dataran homogen dengan kepadatan penduduk merata. Dalam realitas geografis, wilayah dataran rendah timur yang padat penduduk membuat ambang batas penduduk (threshold) cepat terpenuhi sehingga wilayah pelayanannya lebih kecil dan rapat; sebaliknya, wilayah pegunungan barat yang jarang penduduk membuat wilayah pelayanannya memanjang dan luas mengikuti lembah serta jalur transportasi.",
    "whyRight": "Model heksagonal Walter Christaller mengasumsikan dataran homogen dengan kepadatan penduduk merata. Dalam realitas geografis, wilayah dataran rendah timur yang padat penduduk membuat ambang batas penduduk (threshold) cepat terpenuhi sehingga wilayah pelayanannya lebih kecil dan rapat; sebaliknya, wilayah pegunungan barat yang jarang penduduk membuat wilayah pelayanannya memanjang dan luas mengikuti lembah serta jalur transportasi."
  },
  {
    "id": 54,
    "level": "Sulit",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Analisis komparatif terhadap dua wilayah perkotaan metropolitan menunjukkan fenomena paradoks: Wilayah Metropolitan X mencatat pertumbuhan ekonomi 7,2 persen per tahun dengan pembangunan gedung pencakar langit dan jalan layang yang masif, namun indeks kebahagiaan penduduknya justru stagnan pada angka 68,5. Sementara itu, Wilayah Metropolitan Y mencatat pertumbuhan ekonomi 5,4 persen per tahun tetapi indeks kebahagiaannya meningkat hingga 76,8 seiring revitalisasi bantaran sungai menjadi ruang publik, perluasan transportasi massal terintegrasi, dan penataan kampung kota tanpa penggusuran paksa.",
    "pertanyaan": "Sintesis paling tepat mengenai paradigma pengembangan wilayah berbasis kebahagiaan berdasarkan fenomena paradoks tersebut adalah...",
    "pilihan": {
      "A": "Pertumbuhan ekonomi yang melampaui angka 7 persen per tahun secara kausal selalu menurunkan tingkat kebahagiaan masyarakat akibat meningkatnya pendapatan rumah tangga",
      "B": "Penataan kampung kota secara partisipatif menghambat modernisasi tata ruang karena mempertahankan kepadatan bangunan di pusat kegiatan ekonomi",
      "C": "Revitalisasi ruang publik dan penyediaan transportasi massal hanya efektif meningkatkan indeks kebahagiaan apabila pemerintah menghentikan seluruh investasi sektor swasta",
      "D": "Keberhasilan pembangunan wilayah tidak cukup diukur dari akumulasi fisik dan pertumbuhan makroekonomi semata, melainkan dari keadilan spasial, kualitas ekologis lingkungan hidup, dan inklusivitas sosial warga",
      "E": "Indeks kebahagiaan masyarakat merupakan indikator yang sepenuhnya bersifat subjektif sehingga tidak memiliki keterkaitan dengan kebijakan penataan ruang wilayah"
    },
    "jawaban": "D",
    "pembahasan": "Paradoks antara Wilayah Metropolitan X dan Y menunjukkan bahwa pertumbuhan ekonomi tinggi dan pembangunan fisik masif tidak otomatis menciptakan kebahagiaan apabila mengabaikan kualitas lingkungan dan keadilan sosial. Pembangunan wilayah berbasis kebahagiaan menuntut keadilan spasial, pemulihan ekologis, transportasi publik inklusif, dan penataan permukiman yang manusiawi.",
    "whyRight": "Paradoks antara Wilayah Metropolitan X dan Y menunjukkan bahwa pertumbuhan ekonomi tinggi dan pembangunan fisik masif tidak otomatis menciptakan kebahagiaan apabila mengabaikan kualitas lingkungan dan keadilan sosial. Pembangunan wilayah berbasis kebahagiaan menuntut keadilan spasial, pemulihan ekologis, transportasi publik inklusif, dan penataan permukiman yang manusiawi."
  },
  {
    "id": 55,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Sebuah kota pesisir yang berada di zona subduksi aktif dan memiliki dataran aluvial rendah menyusun revisi Rencana Tata Ruang Wilayah (RTRW) pascabencana gempa bumi dan likuefaksi. Data geologi menunjukkan adanya jalur sesar aktif yang melintasi kawasan pusat bisnis lama serta potensi tsunami setinggi 8 meter di garis pantai.",
    "pertanyaan": "Strategi penataan ruang berbasis mitigasi bencana yang paling komprehensif untuk diterapkan dalam revisi RTRW kota tersebut adalah...",
    "pilihan": {
      "A": "Menghapus peraturan koefisien dasar bangunan di zona rawan likuefaksi agar proses rekonstruksi ekonomi dapat berjalan lebih cepat tanpa hambatan birokrasi",
      "B": "Memusatkan seluruh permukiman penduduk baru di dataran rendah aluvial pantai dengan syarat setiap rumah memiliki perahu penyelamat pribadi",
      "C": "Menutup seluruh aktivitas ekonomi di wilayah pesisir dan melarang pembangunan infrastruktur pelabuhan maupun perikanan di seluruh garis pantai kabupaten",
      "D": "Membangun kembali seluruh gedung perkantoran dan rumah sakit tepat di atas jalur sesar aktif menggunakan pondasi beton bertulang tanpa mengubah peta zonasi ruang",
      "E": "Menetapkan jalur sempadan sesar aktif sebagai ruang terbuka hijau bebas bangunan permanen, merelokasi fasilitas vital ke zona aman geologi, membangun sabuk hijau pesisir, dan menetapkan jalur evakuasi vertikal maupun horizontal"
    },
    "jawaban": "E",
    "pembahasan": "Mitigasi bencana dalam RTRW kota pesisir yang dilintasi sesar aktif dan rawan tsunami menuntut kombinasi pengendalian zonasi fisik dan kesiapsiagaan: menjadikan jalur sempadan sesar sebagai RTH bebas bangunan permanen, merelokasi fasilitas vital ke zona geologi aman, membangun sabuk hijau pesisir peredam tsunami, serta menyiapkan jalur dan tempat evakuasi vertikal maupun horizontal.",
    "whyRight": "Mitigasi bencana dalam RTRW kota pesisir yang dilintasi sesar aktif dan rawan tsunami menuntut kombinasi pengendalian zonasi fisik dan kesiapsiagaan: menjadikan jalur sempadan sesar sebagai RTH bebas bangunan permanen, merelokasi fasilitas vital ke zona geologi aman, membangun sabuk hijau pesisir peredam tsunami, serta menyiapkan jalur dan tempat evakuasi vertikal maupun horizontal."
  },
  {
    "id": 56,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Sebuah industri minuman kemasan berbahan baku air pegunungan murni menggunakan 85 persen air dari mata air lokal dan 15 persen bahan kemasan plastik ringan. Setelah dikemas, volume dan berat produk akhir nyaris sama dengan bahan baku air yang digunakan, tetapi produk akhir jauh lebih rentan pecah/rusak saat pengangkutan jarak jauh dibandingkan bahan baku kemasan plastik yang belum dirakit.",
    "pertanyaan": "Analisis lokasi industri yang paling tepat berdasarkan variabel biaya transportasi bahan baku dan produk akhir menurut teori Weber adalah...",
    "pilihan": {
      "A": "Biaya transportasi tidak memengaruhi pemilihan lokasi industri minuman kemasan sehingga pabrik dapat dibangun di kawasan gurun yang jauh dari sumber air",
      "B": "Lokasi pabrik sebaiknya ditempatkan di pelabuhan ekspor karena kemasan plastik ringan memiliki bobot yang lebih berat dibandingkan volume air minum di dalamnya",
      "C": "Lokasi pabrik harus ditempatkan di tengah pusat pasar kota metropolitan karena air pegunungan merupakan bahan baku ubikuitas yang tersedia di mana saja secara gratis",
      "D": "Lokasi pabrik tetap harus ditempatkan di dekat sumber mata air pegunungan karena komponen bahan baku utama (air) bersifat terlokalisasi (localized material) dengan biaya angkut bahan mentah cair yang sangat mahal",
      "E": "Pabrik harus dipisahkan menjadi dua unit di pulau yang berbeda antara unit pengisian air dan unit pemasangan tutup botol untuk menekan upah buruh"
    },
    "jawaban": "D",
    "pembahasan": "Air pegunungan murni merupakan bahan baku terlokalisasi (localized material) dengan bobot dominan (85 persen) yang biaya pengangkutan bahan mentah cairnya dalam jumlah besar sangat mahal dan rentan kontaminasi. Oleh karena itu, berdasarkan teori lokasi industri Weber, pabrik paling rasional ditempatkan di dekat sumber mata air pegunungan.",
    "whyRight": "Air pegunungan murni merupakan bahan baku terlokalisasi (localized material) dengan bobot dominan (85 persen) yang biaya pengangkutan bahan mentah cairnya dalam jumlah besar sangat mahal dan rentan kontaminasi. Oleh karena itu, berdasarkan teori lokasi industri Weber, pabrik paling rasional ditempatkan di dekat sumber mata air pegunungan."
  },
  {
    "id": 57,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Dalam implementasi kebijakan Satu Peta (One Map Policy) untuk sinkronisasi tata ruang nasional, ditemukan bahwa batas kawasan hutan, izin hak guna usaha perkebunan, dan wilayah administrasi desa di sebuah kabupaten mengalami tumpang tindih spasial hingga 28 persen dari luas wilayah.",
    "pertanyaan": "Dampak paling krusial dari ketidaksinkronan data geospasial tersebut terhadap tata kelola ruang dan pembangunan wilayah adalah...",
    "pilihan": {
      "A": "Menurunnya kebutuhan terhadap survei pemetaan lapangan karena seluruh batas fisik di permukaan bumi telah seragam dengan sendirinya",
      "B": "Terhapusnya batas wilayah administrasi antarprovinsi secara otomatis sehingga pengelolaan anggaran daerah dapat digabungkan menjadi satu",
      "C": "Percepatan konversi kawasan hutan lindung menjadi kawasan permukiman transmigran tanpa memerlukan persetujuan kementerian terkait",
      "D": "Timbulnya ketidakpastian hukum pemanfaatan ruang, konflik agraria berkepanjangan antara masyarakat dan pemegang izin, serta lemahnya pengendalian kerusakan kawasan lindung",
      "E": "Meningkatnya efisiensi penerbitan izin berusaha karena investor dapat memilih peta mana pun yang paling menguntungkan bagi proyeknya"
    },
    "jawaban": "D",
    "pembahasan": "Tumpang tindih spasial hingga 28 persen antara batas kawasan hutan, HGU perkebunan, dan wilayah desa mengakibatkan ketidakpastian hukum pemanfaatan ruang, memicu sengketa agraria berkepanjangan antara masyarakat dan pemegang izin, serta melemahkan penegakan hukum terhadap perambahan kawasan lindung.",
    "whyRight": "Tumpang tindih spasial hingga 28 persen antara batas kawasan hutan, HGU perkebunan, dan wilayah desa mengakibatkan ketidakpastian hukum pemanfaatan ruang, memicu sengketa agraria berkepanjangan antara masyarakat dan pemegang izin, serta melemahkan penegakan hukum terhadap perambahan kawasan lindung."
  },
  {
    "id": 58,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Konsep pembangunan wilayah di Indonesia mengalami pergeseran paradigma dari pendekatan berbasis pertumbuhan sektoral yang terpusat di Pulau Jawa menuju pendekatan pembangunan berbasis kewilayahan yang inklusif dan berkelanjutan di luar Pulau Jawa.",
    "pertanyaan": "Alasan geografis dan ekonomis utama yang mendasari pentingnya pergeseran paradigma pembangunan wilayah tersebut adalah...",
    "pilihan": {
      "A": "Sumber daya manusia terdidik di Pulau Jawa telah habis seluruhnya sehingga seluruh pabrik manufaktur terpaksa ditutup secara permanen",
      "B": "Kontribusi Pulau Jawa terhadap Produk Domestik Bruto nasional telah turun di bawah 10 persen dalam dua dekade terakhir",
      "C": "Potensi bencana alam geologis maupun hidrometeorologis hanya terdapat di Pulau Jawa sehingga pulau-pulau lain bebas dari risiko bencana",
      "D": "Ketimpangan kapasitas daya dukung lingkungan Pulau Jawa yang mulai terlampaui sementara potensi sumber daya alam dan posisi strategis geoekonomi luar Jawa belum teroptimalkan secara merata",
      "E": "Pulau Jawa tidak lagi memiliki akses jaringan transportasi laut dan udara untuk mendistribusikan barang ke wilayah kepulauan lainnya"
    },
    "jawaban": "D",
    "pembahasan": "Pergeseran paradigma pembangunan dari Jawa-sentris menuju Indonesia-sentris didasari oleh realitas geografis bahwa daya dukung dan daya tampung lingkungan Pulau Jawa sudah semakin terlampaui (kepadatan tinggi, krisis air, penurunan muka tanah, alih fungsi lahan), sementara potensi sumber daya alam dan posisi geoekonomi luar Jawa sangat besar untuk pemerataan nasional.",
    "whyRight": "Pergeseran paradigma pembangunan dari Jawa-sentris menuju Indonesia-sentris didasari oleh realitas geografis bahwa daya dukung dan daya tampung lingkungan Pulau Jawa sudah semakin terlampaui (kepadatan tinggi, krisis air, penurunan muka tanah, alih fungsi lahan), sementara potensi sumber daya alam dan posisi geoekonomi luar Jawa sangat besar untuk pemerataan nasional."
  },
  {
    "id": 59,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Sebuah kawasan agropolitan di dataran tinggi berhasil meningkatkan produksi sayuran dan buah-buahan secara signifikan dalam lima tahun terakhir. Namun, keberhasilan tersebut disertai dengan pembukaan hutan lindung di lereng curam di atas ketinggian 1.500 mdpl oleh petani untuk memperluas kebun sayuran semusim, yang memicu peningkatan sedimentasi waduk di bagian hilir sebesar 300 persen.",
    "pertanyaan": "Evaluasi kritis terhadap perencanaan pengembangan wilayah agropolitan pada kasus tersebut adalah...",
    "pilihan": {
      "A": "Peningkatan sedimentasi waduk di bagian hilir merupakan fenomena alami yang tidak memiliki hubungan kausal dengan alih fungsi hutan lindung di bagian hulu",
      "B": "Pengembangan fungsi ekonomi budi daya agropolitan telah melampaui daya dukung ekologis kawasan hulu karena tidak diimbangi penegakan batas kawasan lindung dan teknik konservasi tanah lereng",
      "C": "Program agropolitan terbukti selalu merusak lingkungan sehingga seluruh aktivitas pertanian hortikultura di dataran tinggi harus dilarang total",
      "D": "Konsep agropolitan hanya cocok diterapkan di kawasan pesisir pantai datar dan tidak dapat dijalankan di wilayah pegunungan mana pun",
      "E": "Solusi terbaik adalah mengeruk sedimentasi waduk setiap bulan sambil terus mengizinkan pembukaan hutan lindung hingga ke puncak gunung"
    },
    "jawaban": "B",
    "pembahasan": "Keberhasilan ekonomi agropolitan di dataran tinggi menjadi tidak berkelanjutan karena ekspansi lahan pertanian telah melanggar batas kawasan lindung pada lereng curam (>1.500 mdpl) tanpa teknik konservasi tanah, sehingga melampaui daya dukung ekologis hulu dan memicu erosi serta sedimentasi waduk sebesar 300 persen di hilir.",
    "whyRight": "Keberhasilan ekonomi agropolitan di dataran tinggi menjadi tidak berkelanjutan karena ekspansi lahan pertanian telah melanggar batas kawasan lindung pada lereng curam (>1.500 mdpl) tanpa teknik konservasi tanah, sehingga melampaui daya dukung ekologis hulu dan memicu erosi serta sedimentasi waduk sebesar 300 persen di hilir."
  },
  {
    "id": 60,
    "level": "Sulit",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Dalam perspektif geografi manusia dan perencanaan wilayah, kualitas ruang publik perkotaan sangat memengaruhi kohesi sosial. Fenomena privatisasi ruang kota (gated communities dan pusat perbelanjaan eksklusif) yang menggantikan ruang-ruang publik terbuka sering kali memicu segregasi spasial antar-kelompok sosial ekonomi.",
    "pertanyaan": "Konsekuensi jangka panjang dari segregasi spasial tersebut terhadap ketahanan sosial dan kebahagiaan masyarakat kota adalah...",
    "pilihan": {
      "A": "Hilangnya kemacetan lalu lintas di jalan utama kota karena seluruh warga hanya beraktivitas di dalam kompleks perumahan masing-masing",
      "B": "Menurunnya rasa saling percaya (social trust) dan empati lintas kelas sosial, meningkatnya kerentanan konflik horizontal, serta berkurangnya kualitas ruang hidup bersama",
      "C": "Terciptanya efisiensi pengelolaan ruang terbuka hijau publik karena seluruh taman kota telah dialihkan kepemilikannya kepada pengembang swasta",
      "D": "Meningkatnya solidaritas sosial antarwarga karena setiap kelompok ekonomi memiliki kawasan tertutup yang terpisah dari kelompok lainnya",
      "E": "Meningkatnya indeks kebahagiaan seluruh lapisan masyarakat secara merata akibat berkurangnya interaksi antara warga kaya dan warga miskin"
    },
    "jawaban": "B",
    "pembahasan": "Privatisasi ruang kota dan maraknya kawasan tertutup eksklusif (gated communities) menciptakan segregasi spasial antarkelas sosial ekonomi. Dalam jangka panjang, minimnya ruang pertemuan publik lintas kelompok menurunkan rasa saling percaya sosial (social trust), mengurangi empati, dan meningkatkan kerentanan konflik horizontal.",
    "whyRight": "Privatisasi ruang kota dan maraknya kawasan tertutup eksklusif (gated communities) menciptakan segregasi spasial antarkelas sosial ekonomi. Dalam jangka panjang, minimnya ruang pertemuan publik lintas kelompok menurunkan rasa saling percaya sosial (social trust), mengurangi empati, dan meningkatkan kerentanan konflik horizontal."
  },
  {
    "id": 61,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Teori pusat pertumbuhan sering dikritik karena dalam praktiknya di banyak negara berkembang justru memperlebar kesenjangan antara kota inti dan wilayah pinggiran akibat dominannya backwash effect dibandingkan spread effect.",
    "pertanyaan": "Intervensi kebijakan keruangan yang paling efektif untuk membalikkan dominasi backwash effect menjadi spread effect yang kuat adalah...",
    "pilihan": {
      "A": "Membatasi pembangunan fasilitas listrik dan internet di daerah pinggiran agar masyarakat tetap mempertahankan pola ekonomi subsisten tradisional",
      "B": "Membangun pusat-pusat pertumbuhan sekunder (sub-centers), memperkuat rantai nilai industri pengolahan lokal di daerah pinggiran, serta meningkatkan pendidikan dan kesehatan masyarakat hinterland",
      "C": "Memusatkan seluruh anggaran pendidikan tinggi, rumah sakit rujukan, dan infrastruktur digital hanya di ibu kota negara agar mencapai skala ekonomi maksimal",
      "D": "Memberikan pembebasan pajak sepenuhnya bagi perusahaan yang memindahkan seluruh bahan baku mentah dari daerah pinggiran ke kota inti tanpa pengolahan lokal",
      "E": "Menghapus jaringan jalan penghubung antara kota inti dan desa pinggiran agar penduduk desa tidak dapat berpindah ke kawasan perkotaan"
    },
    "jawaban": "B",
    "pembahasan": "Untuk mengatasi dominasi backwash effect dari kota inti terhadap wilayah pinggiran, intervensi keruangan tidak cukup hanya membangun jalan penghubung, melainkan harus membangun pusat-pusat pertumbuhan sekunder (sub-centers) di daerah pinggiran, memperkuat industri pengolahan lokal agar nilai tambah tetap di daerah, serta meningkatkan kualitas pendidikan dan kesehatan warga hinterland.",
    "whyRight": "Untuk mengatasi dominasi backwash effect dari kota inti terhadap wilayah pinggiran, intervensi keruangan tidak cukup hanya membangun jalan penghubung, melainkan harus membangun pusat-pusat pertumbuhan sekunder (sub-centers) di daerah pinggiran, memperkuat industri pengolahan lokal agar nilai tambah tetap di daerah, serta meningkatkan kualitas pendidikan dan kesehatan warga hinterland."
  },
  {
    "id": 62,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Penerapan instrumen Kajian Lingkungan Hidup Strategis (KLHS) menjadi wajib dalam penyusunan maupun evaluasi Rencana Tata Ruang Wilayah (RTRW) di seluruh tingkatan pemerintahan.",
    "pertanyaan": "Perbedaan mendasar antara fungsi KLHS dalam penyusunan tata ruang dengan AMDAL dalam perizinan proyek adalah...",
    "pilihan": {
      "A": "KLHS mengintegrasikan prinsip pembangunan berkelanjutan sejak tahap perumusan kebijakan dan rencana tata ruang makro, sedangkan AMDAL menilai kelayakan dampak lingkungan suatu rencana usaha atau proyek spesifik",
      "B": "KLHS hanya berlaku untuk proyek pembangunan gedung komersial swasta, sedangkan AMDAL digunakan untuk menyusun undang-undang tata ruang nasional",
      "C": "KLHS disusun setelah seluruh kawasan industri selesai dibangun, sedangkan AMDAL dilakukan sebelum peta administrasi kabupaten ditetapkan",
      "D": "KLHS menggantikan sepenuhnya fungsi RTRW sehingga pemerintah daerah tidak lagi memerlukan peta zonasi pola ruang dan struktur ruang",
      "E": "KLHS berfokus pada perhitungan keuntungan finansial investor, sedangkan AMDAL hanya mengevaluasi aspek estetika arsitektur bangunan"
    },
    "jawaban": "A",
    "pembahasan": "Kajian Lingkungan Hidup Strategis (KLHS) merupakan instrumen pencegahan kerusakan lingkungan pada tingkat makro (kebijakan, rencana, dan program seperti penyusunan RTRW) untuk memastikan prinsip pembangunan berkelanjutan terintegrasi sejak awal. Sementara itu, AMDAL adalah kajian kelayakan lingkungan pada tingkat mikro untuk suatu rencana usaha atau proyek fisik spesifik.",
    "whyRight": "Kajian Lingkungan Hidup Strategis (KLHS) merupakan instrumen pencegahan kerusakan lingkungan pada tingkat makro (kebijakan, rencana, dan program seperti penyusunan RTRW) untuk memastikan prinsip pembangunan berkelanjutan terintegrasi sejak awal. Sementara itu, AMDAL adalah kajian kelayakan lingkungan pada tingkat mikro untuk suatu rencana usaha atau proyek fisik spesifik."
  },
  {
    "id": 63,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Sebuah pulau kecil terluar memiliki potensi pariwisata bahari kelas dunia, tetapi tidak memiliki sumber air tanah tawar permanen dan seluruh kebutuhan energi listriknya masih dipasok oleh pembangkit listrik tenaga diesel berbahan bakar fosil impor.",
    "pertanyaan": "Rancangan pengembangan wilayah kepulauan yang paling adaptif terhadap keterbatasan sumber daya tersebut adalah...",
    "pilihan": {
      "A": "Membangun puluhan resor mewah bertingkat dengan kolam renang air tawar luas guna memaksimalkan penerimaan devisa pariwisata dalam waktu singkat",
      "B": "Mengebor lapisan batuan dasar pulau hingga kedalaman ekstrem meskipun memicu intrusi air laut yang merusak seluruh ekosistem daratan pulau",
      "C": "Mengubah status pulau kecil tersebut menjadi kawasan industri galangan kapal berat agar tidak lagi bergantung pada sektor pariwisata",
      "D": "Mengembangkan sistem pemanenan air hujan, desalinasi air laut bertenaga surya, pembangkit listrik energi terbarukan lokal, serta pembatasan kuota wisatawan sesuai daya dukung pulau",
      "E": "Mendatangkan seluruh kebutuhan air tawar dan bahan bakar fosil menggunakan kapal tanker raksasa setiap hari tanpa membatasi jumlah wisatawan"
    },
    "jawaban": "D",
    "pembahasan": "Pulau kecil terluar memiliki keterbatasan air tanah tawar dan ketergantungan pada bahan bakar fosil impor. Strategi pengembangan yang paling adaptif adalah kemandirian sumber daya melalui pemanenan air hujan, desalinasi air laut bertenaga surya, pembangkit energi terbarukan lokal, serta pembatasan kuota wisatawan sesuai daya dukung ekosistem pulau.",
    "whyRight": "Pulau kecil terluar memiliki keterbatasan air tanah tawar dan ketergantungan pada bahan bakar fosil impor. Strategi pengembangan yang paling adaptif adalah kemandirian sumber daya melalui pemanenan air hujan, desalinasi air laut bertenaga surya, pembangkit energi terbarukan lokal, serta pembatasan kuota wisatawan sesuai daya dukung ekosistem pulau."
  },
  {
    "id": 64,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Dalam perencanaan tata ruang wilayah metropolitan, konsep Transit Oriented Development (TOD) diterapkan di sekitar simpul-simpul stasiun kereta api cepat, MRT, dan terminal bus terpadu.",
    "pertanyaan": "Dampak struktural penerapan konsep TOD terhadap pola mobilitas dan efisiensi ruang perkotaan adalah...",
    "pilihan": {
      "A": "Menghilangkan kebutuhan terhadap jalur pejalan kaki dan ruang terbuka publik di sekitar stasiun karena seluruh penumpang langsung berpindah menggunakan kendaraan pribadi",
      "B": "Memisahkan secara tegas antara zona permukiman, zona perkantoran, dan zona perdagangan dengan jarak minimal 20 kilometer antar-zona",
      "C": "Mendorong kepadatan bangunan vertikal campuran (hunian, kantor, komersial) di sekitar simpul transit sehingga mengurangi ketergantungan pada kendaraan pribadi dan menekan fenomena urban sprawl",
      "D": "Memperluas penyebaran perumahan tapak berdensitas rendah ke wilayah pinggiran jauh karena warga semakin mudah menggunakan mobil pribadi melalui jalan tol",
      "E": "Menurunkan nilai ekonomi lahan di sekitar stasiun transit akibat meningkatnya kepadatan aktivitas komersial dan hunian vertikal"
    },
    "jawaban": "C",
    "pembahasan": "Konsep Transit Oriented Development (TOD) memusatkan pembangunan hunian vertikal, perkantoran, dan area komersial secara campuran (mixed-use) dalam radius berjalan kaki dari simpul transportasi massal (stasiun MRT/kereta/BRT), sehingga mengurangi ketergantungan pada kendaraan pribadi, menekan kemacetan, dan mencegah pemekaran kota acak (urban sprawl).",
    "whyRight": "Konsep Transit Oriented Development (TOD) memusatkan pembangunan hunian vertikal, perkantoran, dan area komersial secara campuran (mixed-use) dalam radius berjalan kaki dari simpul transportasi massal (stasiun MRT/kereta/BRT), sehingga mengurangi ketergantungan pada kendaraan pribadi, menekan kemacetan, dan mencegah pemekaran kota acak (urban sprawl)."
  },
  {
    "id": 65,
    "level": "Sulit",
    "topik": "Kebahagiaan dan Wilayah",
    "narasi": "Badan Pusat Statistik (BPS) mengukur Indeks Kebahagiaan melalui tiga dimensi utama: Kepuasan Hidup (personal dan sosial), Perasaan (affect), dan Makna Hidup (eudaimonia). Dalam kajian geografi pembangunan, perbedaan skor antarprovinsi sering kali menunjukkan pola yang menarik di mana beberapa provinsi dengan tingkat urbanisasi dan pendapatan menengah memiliki skor makna hidup dan keharmonisan sosial yang lebih tinggi dibandingkan provinsi metropolitan.",
    "pertanyaan": "Penjelasan geografis-sosiologis yang paling tepat terhadap temuan disparitas spasial indeks kebahagiaan tersebut adalah...",
    "pilihan": {
      "A": "Pengukuran indeks kebahagiaan hanya valid dilakukan di wilayah perdesaan terpencil dan tidak dapat diterapkan pada penduduk kawasan perkotaan padat",
      "B": "Tingginya pendapatan ekonomi dan kelengkapan fasilitas modern di provinsi metropolitan secara alami selalu merusak keharmonisan keluarga dan makna hidup warga",
      "C": "Masyarakat di wilayah non-metropolitan tidak memiliki kebutuhan ekonomi maupun fasilitas pelayanan publik sehingga tingkat kepuasan hidupnya selalu sempurna",
      "D": "Ketimpangan infrastruktur antarprovinsi tidak memengaruhi dimensi kepuasan hidup personal karena kebahagiaan sepenuhnya terlepas dari kondisi fisik ruang",
      "E": "Kuatnya modal sosial, kearifan lokal, gotong royong, serta keseimbangan antara ritme kerja dan kualitas lingkungan hidup di wilayah non-metropolitan mampu mengompensasi keterbatasan materi"
    },
    "jawaban": "E",
    "pembahasan": "Indeks Kebahagiaan mencakup dimensi kepuasan hidup sosial, perasaan, dan makna hidup. Provinsi non-metropolitan sering mencatat skor makna hidup dan keharmonisan sosial tinggi karena kuatnya modal sosial, tradisi gotong royong, kedekatan kekerabatan, serta ritme kerja yang lebih seimbang dengan kualitas lingkungan alam.",
    "whyRight": "Indeks Kebahagiaan mencakup dimensi kepuasan hidup sosial, perasaan, dan makna hidup. Provinsi non-metropolitan sering mencatat skor makna hidup dan keharmonisan sosial tinggi karena kuatnya modal sosial, tradisi gotong royong, kedekatan kekerabatan, serta ritme kerja yang lebih seimbang dengan kualitas lingkungan alam."
  },
  {
    "id": 66,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Dalam analisis gravitasi interaksi wilayah (Reilly's Law of Retail Gravitation), kekuatan interaksi dan titik henti (breaking point) antara dua kota dipengaruhi oleh jumlah penduduk masing-masing kota serta jarak yang memisahkan keduanya.",
    "pertanyaan": "Apabila Kota A berpenduduk 900.000 jiwa dan Kota B berpenduduk 100.000 jiwa terpisah oleh jarak lurus sejauh 40 kilometer, maka letak lokasi strategis pembangunan fasilitas pelayanan bersama (titik henti) yang paling tepat adalah...",
    "pilihan": {
      "A": "20 kilometer tepat di titik tengah antara Kota A dan Kota B",
      "B": "5 kilometer dari Kota B atau 35 kilometer dari Kota A",
      "C": "15 kilometer dari Kota A atau 25 kilometer dari Kota B",
      "D": "10 kilometer dari Kota B atau 30 kilometer dari Kota A",
      "E": "10 kilometer dari Kota A atau 30 kilometer dari Kota B"
    },
    "jawaban": "D",
    "pembahasan": "Berdasarkan rumus Titik Henti (Breaking Point) Reilly: DAB = d / (1 + √(PA / PB)), di mana d = 40 km, PA = 900.000, dan PB = 100.000. Maka DAB = 40 / (1 + √(900.000 / 100.000)) = 40 / (1 + √9) = 40 / (1 + 3) = 40 / 4 = 10 km diukur dari kota yang jumlah penduduknya lebih kecil (Kota B), atau 30 km dari Kota A.",
    "whyRight": "Berdasarkan rumus Titik Henti (Breaking Point) Reilly: DAB = d / (1 + √(PA / PB)), di mana d = 40 km, PA = 900.000, dan PB = 100.000. Maka DAB = 40 / (1 + √(900.000 / 100.000)) = 40 / (1 + √9) = 40 / (1 + 3) = 40 / 4 = 10 km diukur dari kota yang jumlah penduduknya lebih kecil (Kota B), atau 30 km dari Kota A."
  },
  {
    "id": 67,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Penerapan prinsip keadilan iklim (climate justice) dalam penataan ruang kota menjadi isu krusial karena kelompok masyarakat berpenghasilan rendah sering kali tinggal di kawasan paling rentan terhadap dampak perubahan iklim, seperti bantaran sungai rawan banjir, pesisir rawan rob, dan kawasan padat tanpa tutupan vegetasi (urban heat island).",
    "pertanyaan": "Kebijakan penataan ruang perkotaan yang mencerminkan integrasi prinsip keadilan iklim dan mitigasi risiko bencana adalah...",
    "pilihan": {
      "A": "Memusatkan pembangunan taman kota dan sistem pendingin iklim mikro hanya di kawasan permukiman elit untuk menjaga daya tarik investasi properti mewah",
      "B": "Menggusur seluruh permukiman warga berpenghasilan rendah ke wilayah pinggiran terpencil yang tidak memiliki akses transportasi umum maupun fasilitas kesehatan",
      "C": "Membebaskan pengembang komersial dari kewajiban menyediakan RTH asalkan bersedia membayar kompensasi tunai ke kas pemerintah daerah",
      "D": "Memprioritaskan perluasan RTH, sistem drainase berkelanjutan, dan peremajaan permukiman layak huni yang aman bencana bagi warga berpenghasilan rendah tanpa menggusur mereka jauh dari akses mata pencaharian",
      "E": "Mengizinkan pembangunan permukiman baru di zona sempadan pantai dan bantaran sungai asalkan bangunan dibuat bertingkat lebih dari tiga lantai"
    },
    "jawaban": "D",
    "pembahasan": "Keadilan iklim (climate justice) dalam tata ruang perkotaan berarti melindungi kelompok masyarakat rentan/berpenghasilan rendah yang paling terdampak risiko banjir dan gelombang panas kota melalui perluasan RTH, perbaikan drainase berkelanjutan, dan peremajaan permukiman layak huni yang aman bencana tanpa menggusur mereka jauh dari akses sumber penghidupan.",
    "whyRight": "Keadilan iklim (climate justice) dalam tata ruang perkotaan berarti melindungi kelompok masyarakat rentan/berpenghasilan rendah yang paling terdampak risiko banjir dan gelombang panas kota melalui perluasan RTH, perbaikan drainase berkelanjutan, dan peremajaan permukiman layak huni yang aman bencana tanpa menggusur mereka jauh dari akses sumber penghidupan."
  },
  {
    "id": 68,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Konsep 'Smart Growth' (Pertumbuhan Cerdas) muncul sebagai antitesis terhadap pola pengembangan wilayah suburbanisasi tradisional yang boros lahan dan energi.",
    "pertanyaan": "Kombinasi kebijakan keruangan berikut yang paling sesuai dengan prinsip Smart Growth dalam pengembangan kawasan perkotaan adalah...",
    "pilihan": {
      "A": "Pengurangan rute angkutan umum massal di pusat kota untuk memberi ruang parkir lebih luas bagi kendaraan bermotor pribadi",
      "B": "Pemisahan mutlak antara kawasan hunian, kawasan perkantoran, dan kawasan belanja agar warga menggunakan kendaraan pribadi untuk setiap keperluan",
      "C": "Penghapusan batasan luas lahan terbangun di wilayah pinggiran kota guna mempercepat konversi lahan sawah menjadi kompleks pergudangan",
      "D": "Pemanfaatan kembali lahan telantar di dalam kota (infill development), tata guna lahan campuran (mixed-use), pelestarian lahan pertanian pinggiran, dan penguatan transportasi publik",
      "E": "Pembukaan jalan tol baru menembus kawasan hutan lindung untuk memfasilitasi pembangunan perumahan tapak berdensitas rendah di pinggiran kota"
    },
    "jawaban": "D",
    "pembahasan": "Prinsip Smart Growth (Pertumbuhan Cerdas) menekankan efisiensi pemanfaatan ruang kota yang sudah terbangun (infill development), tata guna lahan campuran (mixed-use) yang mendekatkan hunian dengan tempat kerja, pelestarian lahan pertanian dan ruang terbuka di pinggiran kota, serta penguatan jaringan transportasi publik massal.",
    "whyRight": "Prinsip Smart Growth (Pertumbuhan Cerdas) menekankan efisiensi pemanfaatan ruang kota yang sudah terbangun (infill development), tata guna lahan campuran (mixed-use) yang mendekatkan hunian dengan tempat kerja, pelestarian lahan pertanian dan ruang terbuka di pinggiran kota, serta penguatan jaringan transportasi publik massal."
  },
  {
    "id": 69,
    "level": "Sulit",
    "topik": "Tata Ruang",
    "narasi": "Sebuah wilayah cekungan antarpegunungan (intermontane basin) mengalami pertumbuhan penduduk dan industri yang sangat pesat. Kondisi topografi cekungan menyebabkan sirkulasi angin permukaan sering terperangkap (inversi suhu), sehingga emisi gas buang kendaraan dan industri terakumulasi di lapisan udara bawah.",
    "pertanyaan": "Penyesuaian kebijakan tata ruang dan pengendalian pencemaran yang paling tepat untuk kondisi geomorfologi dan klimatologi wilayah cekungan tersebut adalah...",
    "pilihan": {
      "A": "Mendorong penggunaan kendaraan bermotor berbahan bakar fosil di pusat cekungan karena angin lembah akan membersihkan polusi setiap malam",
      "B": "Memusatkan seluruh kawasan industri berat di titik terdalam cekungan agar polusi udara tidak menyebar ke wilayah kabupaten tetangga",
      "C": "Menebang pepohonan di lereng perbukitan sekeliling cekungan dengan harapan angin pegunungan dapat bertiup lebih kencang ke dasar lembah",
      "D": "Meningkatkan ketinggian cerobong asap pabrik di dasar cekungan tanpa memasang alat penyaring emisi gas buang industri",
      "E": "Membatasi izin industri beremisi tinggi di dasar cekungan, mewajibkan koridor hijau penyaring polutan, serta mempercepat transisi transportasi massal rendah emisi"
    },
    "jawaban": "E",
    "pembahasan": "Topografi cekungan antarpegunungan (intermontane basin) sangat rentan mengalami fenomena inversi suhu yang memerangkap polutan udara di lapisan bawah. Penyesuaian tata ruang yang tepat adalah membatasi izin industri beremisi tinggi di dasar cekungan, membangun sabuk/koridor hijau penyaring polutan, dan mempercepat transisi menuju transportasi massal rendah emisi.",
    "whyRight": "Topografi cekungan antarpegunungan (intermontane basin) sangat rentan mengalami fenomena inversi suhu yang memerangkap polutan udara di lapisan bawah. Penyesuaian tata ruang yang tepat adalah membatasi izin industri beremisi tinggi di dasar cekungan, membangun sabuk/koridor hijau penyaring polutan, dan mempercepat transisi menuju transportasi massal rendah emisi."
  },
  {
    "id": 70,
    "level": "Sulit",
    "topik": "Pengembangan Wilayah",
    "narasi": "Pembangunan Ibu Kota Nusantara (IKN) di Kalimantan Timur dirancang dengan konsep 'Forest City' (Kota Hutan) dan 'Smart Sustainable City' sebagai upaya menciptakan kutub pertumbuhan baru di luar Pulau Jawa.",
    "pertanyaan": "Analisis geografis mengenai tantangan terbesar yang harus dikelola agar pengembangan kutub pertumbuhan baru tersebut tidak memicu kerusakan ekologis di wilayah sekitarnya adalah...",
    "pilihan": {
      "A": "Menghentikan seluruh aktivitas ekonomi lokal di kota-kota sekitar seperti Balikpapan dan Samarinda agar seluruh sumber daya terpusat di kawasan inti pemerintahan",
      "B": "Mengandalkan pembangkit listrik tenaga uap berbahan bakar batu bara mentah sebagai satu-satunya sumber energi utama di seluruh kawasan kota baru",
      "C": "Menutup akses transportasi laut dan sungai di sekitar Teluk Balikpapan agar ekosistem pesisir tidak terganggu oleh aktivitas logistik pembangunan",
      "D": "Memastikan seluruh lahan di Kalimantan Timur dikonversi menjadi kawasan perkotaan padat penduduk agar setara dengan kepadatan Pulau Jawa dalam sepuluh tahun",
      "E": "Mengendalikan spekulasi lahan dan migrasi masuk yang tidak terkendali di wilayah penyangga sekitar agar tidak memicu deforestasi hutan hujan tropis dan pembukaan lahan gambut ilegal"
    },
    "jawaban": "E",
    "pembahasan": "Pembangunan ibu kota baru sebagai kutub pertumbuhan baru berpotensi memicu daya tarik migrasi besar-besaran dan spekulasi lahan di wilayah sekitarnya. Tantangan ekologis terbesarnya adalah mengendalikan tata ruang dan pertumbuhan permukiman di wilayah penyangga sekitar agar tidak memicu deforestasi hutan hujan tropis dan pembukaan lahan gambut ilegal.",
    "whyRight": "Pembangunan ibu kota baru sebagai kutub pertumbuhan baru berpotensi memicu daya tarik migrasi besar-besaran dan spekulasi lahan di wilayah sekitarnya. Tantangan ekologis terbesarnya adalah mengendalikan tata ruang dan pertumbuhan permukiman di wilayah penyangga sekitar agar tidak memicu deforestasi hutan hujan tropis dan pembukaan lahan gambut ilegal."
  },
  {
    "id": 71,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Tahapan perkembangan industri yang ditandai dengan integrasi antara dunia fisik, digital, dan biologis melalui teknologi kecerdasan buatan (AI), Internet of Things (IoT), dan mahadata (big data) disebut...",
    "pilihan": {
      "A": "Revolusi Industri 2.0",
      "B": "Revolusi Industri 3.0",
      "C": "Revolusi Industri 1.0",
      "D": "Revolusi Hijau Agraris",
      "E": "Revolusi Industri 4.0"
    },
    "jawaban": "E",
    "pembahasan": "Revolusi Industri 4.0 ditandai oleh penggabungan teknologi fisik, digital, dan biologis melalui sistem siber-fisik, kecerdasan buatan (AI), Internet of Things (IoT), robotika canggih, serta mahadata (big data).",
    "whyRight": "Revolusi Industri 4.0 ditandai oleh penggabungan teknologi fisik, digital, dan biologis melalui sistem siber-fisik, kecerdasan buatan (AI), Internet of Things (IoT), robotika canggih, serta mahadata (big data)."
  },
  {
    "id": 72,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Penemuan mesin uap oleh James Watt pada akhir abad ke-18 yang mengubah sistem produksi dari tenaga manusia dan hewan menjadi tenaga mekanis menandai dimulainya...",
    "pilihan": {
      "A": "Era Masyarakat 5.0",
      "B": "Revolusi Industri 4.0",
      "C": "Revolusi Industri 2.0",
      "D": "Revolusi Industri 1.0",
      "E": "Revolusi Industri 3.0"
    },
    "jawaban": "D",
    "pembahasan": "Revolusi Industri 1.0 dimulai pada akhir abad ke-18 di Inggris ditandai dengan penemuan dan penyempurnaan mesin uap oleh James Watt yang menggantikan tenaga otot manusia, hewan, angin, dan air dalam proses mekanisasi produksi.",
    "whyRight": "Revolusi Industri 1.0 dimulai pada akhir abad ke-18 di Inggris ditandai dengan penemuan dan penyempurnaan mesin uap oleh James Watt yang menggantikan tenaga otot manusia, hewan, angin, dan air dalam proses mekanisasi produksi."
  },
  {
    "id": 73,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Pemanfaatan jaringan sensor fisik yang terhubung dengan internet untuk memantau suhu lahan pertanian, debit air irigasi, atau arus lalu lintas kota secara waktu nyata (real-time) dikenal dengan istilah...",
    "pilihan": {
      "A": "Teknologi Analog",
      "B": "Internet of Things (IoT)",
      "C": "Mekanisasi Uap",
      "D": "Produksi Lini Perakitan",
      "E": "Cloud Storage Offline"
    },
    "jawaban": "B",
    "pembahasan": "Internet of Things (IoT) adalah konsep jaringan perangkat fisik yang dilengkapi sensor, perangkat lunak, dan konektivitas internet sehingga mampu mengumpulkan serta bertukar data lingkungan maupun operasional secara waktu nyata (real-time).",
    "whyRight": "Internet of Things (IoT) adalah konsep jaringan perangkat fisik yang dilengkapi sensor, perangkat lunak, dan konektivitas internet sehingga mampu mengumpulkan serta bertukar data lingkungan maupun operasional secara waktu nyata (real-time)."
  },
  {
    "id": 74,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Konsep masyarakat yang berpusat pada manusia (human-centered) dan berbasis teknologi untuk menyelesaikan berbagai persoalan sosial serta menyeimbangkan kemajuan ekonomi dengan kualitas hidup diperkenalkan pertama kali oleh negara...",
    "pilihan": {
      "A": "Jepang",
      "B": "Inggris",
      "C": "Jerman",
      "D": "Amerika Serikat",
      "E": "Tiongkok"
    },
    "jawaban": "A",
    "pembahasan": "Konsep Masyarakat 5.0 (Society 5.0) pertama kali digagas dan diperkenalkan oleh Pemerintah Jepang pada tahun 2016 dalam Rencana Dasar Sains dan Teknologi ke-5 sebagai visi masyarakat masa depan yang berpusat pada manusia (human-centered).",
    "whyRight": "Konsep Masyarakat 5.0 (Society 5.0) pertama kali digagas dan diperkenalkan oleh Pemerintah Jepang pada tahun 2016 dalam Rencana Dasar Sains dan Teknologi ke-5 sebagai visi masyarakat masa depan yang berpusat pada manusia (human-centered)."
  },
  {
    "id": 75,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Perbedaan mendasar antara fokus utama Revolusi Industri 4.0 dengan konsep Masyarakat 5.0 (Society 5.0) terletak pada...",
    "pilihan": {
      "A": "Revolusi Industri 4.0 bertujuan mengembalikan sistem produksi ke tenaga uap manual, sedangkan Masyarakat 5.0 berfokus pada eksploitasi bahan bakar fosil",
      "B": "Revolusi Industri 4.0 hanya diterapkan pada sektor pertanian tradisional, sedangkan Masyarakat 5.0 hanya berlaku pada industri pertambangan berat",
      "C": "Revolusi Industri 4.0 digagas oleh negara-negara Asia Tenggara, sedangkan Masyarakat 5.0 merupakan kebijakan ekonomi tertutup dari kawasan Eropa Timur",
      "D": "Revolusi Industri 4.0 berfokus pada efisiensi otomatisasi produksi industri, sedangkan Masyarakat 5.0 berfokus pada pemanfaatan teknologi untuk kesejahteraan dan pemecahan masalah sosial manusia",
      "E": "Revolusi Industri 4.0 melarang penggunaan kecerdasan buatan, sedangkan Masyarakat 5.0 mewajibkan penghapusan seluruh interaksi sosial langsung antarmanusia"
    },
    "jawaban": "D",
    "pembahasan": "Revolusi Industri 4.0 berfokus pada efisiensi dan otomatisasi proses produksi melalui integrasi teknologi digital dan mesin pintar, sedangkan Masyarakat 5.0 menempatkan manusia sebagai pusatnya (human-centered) dengan memanfaatkan teknologi 4.0 untuk memecahkan masalah sosial dan meningkatkan kualitas hidup.",
    "whyRight": "Revolusi Industri 4.0 berfokus pada efisiensi dan otomatisasi proses produksi melalui integrasi teknologi digital dan mesin pintar, sedangkan Masyarakat 5.0 menempatkan manusia sebagai pusatnya (human-centered) dengan memanfaatkan teknologi 4.0 untuk memecahkan masalah sosial dan meningkatkan kualitas hidup."
  },
  {
    "id": 76,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Tolok ukur keberhasilan pembangunan manusia yang mencakup tiga dimensi dasar yaitu umur panjang dan hidup sehat, pengetahuan, serta standar hidup layak disebut...",
    "pilihan": {
      "A": "Indeks Pembangunan Manusia (IPM)",
      "B": "Indeks Kualitas Lingkungan Hidup (IKLH)",
      "C": "Indeks Persepsi Korupsi (IPK)",
      "D": "Rasio Ketergantungan (Dependency Ratio)",
      "E": "Produk Domestik Bruto (PDB)"
    },
    "jawaban": "A",
    "pembahasan": "Indeks Pembangunan Manusia (IPM) yang diperkenalkan UNDP mengukur capaian pembangunan manusia berbasis sejumlah komponen dasar kualitas hidup, meliputi tiga dimensi: umur panjang dan hidup sehat, pengetahuan, serta standar hidup layak.",
    "whyRight": "Indeks Pembangunan Manusia (IPM) yang diperkenalkan UNDP mengukur capaian pembangunan manusia berbasis sejumlah komponen dasar kualitas hidup, meliputi tiga dimensi: umur panjang dan hidup sehat, pengetahuan, serta standar hidup layak."
  },
  {
    "id": 77,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Pembangunan yang memenuhi kebutuhan generasi masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhannya sendiri dikenal sebagai...",
    "pilihan": {
      "A": "Pertumbuhan ekonomi sentralistik",
      "B": "Ekspansi ruang perkotaan tanpa batas",
      "C": "Pembangunan berkelanjutan (sustainable development)",
      "D": "Pembangunan eksploitatif jangka pendek",
      "E": "Industrialisasi berbasis bahan bakar fosil"
    },
    "jawaban": "C",
    "pembahasan": "Berdasarkan Laporan Brundtland (1987), pembangunan berkelanjutan (sustainable development) didefinisikan sebagai pembangunan yang memenuhi kebutuhan generasi masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhannya sendiri.",
    "whyRight": "Berdasarkan Laporan Brundtland (1987), pembangunan berkelanjutan (sustainable development) didefinisikan sebagai pembangunan yang memenuhi kebutuhan generasi masa kini tanpa mengorbankan kemampuan generasi mendatang untuk memenuhi kebutuhannya sendiri."
  },
  {
    "id": 78,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Teknologi pemetaan digital dan penginderaan jauh yang dipadukan dengan analisis big data geospasial untuk memantau perubahan tutupan lahan dan titik panas kebakaran hutan secara cepat merupakan penerapan Geografi dalam era...",
    "pilihan": {
      "A": "Era transportasi tenaga hewan dan layar angin",
      "B": "Revolusi Industri 4.0 dan Masyarakat 5.0",
      "C": "Revolusi Industri 1.0 berbasis mekanisasi uap",
      "D": "Sistem kartografi manual berbasis lukisan tangan",
      "E": "Masa pra-industri agraris tradisional"
    },
    "jawaban": "B",
    "pembahasan": "Pemanfaatan citra satelit penginderaan jauh yang diintegrasikan dengan komputasi awan dan analisis big data geospasial untuk pemantauan tutupan lahan serta titik panas kebakaran hutan secara cepat merupakan ciri penerapan Geografi di era Revolusi Industri 4.0 dan Masyarakat 5.0.",
    "whyRight": "Pemanfaatan citra satelit penginderaan jauh yang diintegrasikan dengan komputasi awan dan analisis big data geospasial untuk pemantauan tutupan lahan serta titik panas kebakaran hutan secara cepat merupakan ciri penerapan Geografi di era Revolusi Industri 4.0 dan Masyarakat 5.0."
  },
  {
    "id": 79,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Dalam evolusi peradaban manusia menurut kerangka konsep Masyarakat 5.0, tahapan Masyarakat 1.0 hingga Masyarakat 4.0 secara berurutan adalah...",
    "pilihan": {
      "A": "Masyarakat informasi, masyarakat industri, masyarakat agraris, dan masyarakat berburu-meramu",
      "B": "Masyarakat berburu-meramu, masyarakat informasi, masyarakat industri, dan masyarakat agraris",
      "C": "Masyarakat industri berat, masyarakat pastoral nomaden, masyarakat jasa, dan masyarakat informasi",
      "D": "Masyarakat agraris, masyarakat digital, masyarakat uap, dan masyarakat maritim tradisional",
      "E": "Masyarakat berburu-meramu, masyarakat agraris, masyarakat industri, dan masyarakat informasi"
    },
    "jawaban": "E",
    "pembahasan": "Dalam kerangka evolusi peradaban Masyarakat 5.0, tahapan perkembangan masyarakat dimulai dari Masyarakat 1.0 (berburu dan meramu), Masyarakat 2.0 (agraris/pertanian), Masyarakat 3.0 (industri), Masyarakat 4.0 (informasi), hingga menuju Masyarakat 5.0 (masyarakat super cerdas berpusat pada manusia).",
    "whyRight": "Dalam kerangka evolusi peradaban Masyarakat 5.0, tahapan perkembangan masyarakat dimulai dari Masyarakat 1.0 (berburu dan meramu), Masyarakat 2.0 (agraris/pertanian), Masyarakat 3.0 (industri), Masyarakat 4.0 (informasi), hingga menuju Masyarakat 5.0 (masyarakat super cerdas berpusat pada manusia)."
  },
  {
    "id": 80,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Tiga pilar utama yang harus berjalan seimbang dalam konsep pembangunan berkelanjutan (Sustainable Development Goals/SDGs) adalah...",
    "pilihan": {
      "A": "Pilar sentralisasi, pilar privatisasi, dan pilar eksploitasi sumber daya",
      "B": "Pilar ekonomi, pilar sosial, dan pilar lingkungan hidup",
      "C": "Pilar urbanisasi, pilar industrialisasi, dan pilar komersialisasi ruang",
      "D": "Pilar pertambangan, pilar industri berat, dan pilar reklamasi pantai",
      "E": "Pilar militer, pilar moneter, dan pilar ekspansi teritorial"
    },
    "jawaban": "B",
    "pembahasan": "Konsep pembangunan berkelanjutan (Sustainable Development Goals/SDGs) bertumpu pada keseimbangan tiga pilar utama yang saling terkait, yaitu pilar pembangunan ekonomi, pilar pembangunan sosial, dan pilar perlindungan lingkungan hidup.",
    "whyRight": "Konsep pembangunan berkelanjutan (Sustainable Development Goals/SDGs) bertumpu pada keseimbangan tiga pilar utama yang saling terkait, yaitu pilar pembangunan ekonomi, pilar pembangunan sosial, dan pilar perlindungan lingkungan hidup."
  },
  {
    "id": 81,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Pemanfaatan teknologi pesawat tanpa awak (drone) yang dilengkapi sensor multispektral untuk memetakan tingkat kesuburan tanaman dan menyemprotkan pupuk secara presisi di lahan pertanian disebut...",
    "pilihan": {
      "A": "Pertanian terasering manual tradisional",
      "B": "Pertanian monokultur non-teknologi",
      "C": "Pertanian subsisten tadah hujan",
      "D": "Pertanian ladang berpindah (shifting cultivation)",
      "E": "Pertanian presisi (precision agriculture)"
    },
    "jawaban": "E",
    "pembahasan": "Pertanian presisi (precision agriculture) memanfaatkan teknologi modern seperti drone bersensor multispektral, GPS, dan sensor tanah untuk memantau kondisi tanaman secara spesifik sehingga pemberian air, pupuk, dan pestisida dilakukan tepat dosis dan tepat lokasi.",
    "whyRight": "Pertanian presisi (precision agriculture) memanfaatkan teknologi modern seperti drone bersensor multispektral, GPS, dan sensor tanah untuk memantau kondisi tanaman secara spesifik sehingga pemberian air, pupuk, dan pestisida dilakukan tepat dosis dan tepat lokasi."
  },
  {
    "id": 82,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Salah satu indikator kesehatan yang digunakan dalam penghitungan dimensi umur panjang dan hidup sehat pada Indeks Pembangunan Manusia (IPM) adalah...",
    "pilihan": {
      "A": "Angka Harapan Hidup saat lahir (AHH)",
      "B": "Rasio jumlah apotek terhadap luas wilayah kecamatan",
      "C": "Jumlah kunjungan wisata medis ke luar negeri",
      "D": "Tingkat konsumsi obat-obatan impor per kapita",
      "E": "Jumlah kepemilikan polis asuransi kesehatan swasta"
    },
    "jawaban": "A",
    "pembahasan": "Dalam penghitungan Indeks Pembangunan Manusia (IPM), dimensi umur panjang dan hidup sehat diukur menggunakan indikator Angka Harapan Hidup saat lahir (AHH) yang mencerminkan derajat kesehatan masyarakat suatu wilayah.",
    "whyRight": "Dalam penghitungan Indeks Pembangunan Manusia (IPM), dimensi umur panjang dan hidup sehat diukur menggunakan indikator Angka Harapan Hidup saat lahir (AHH) yang mencerminkan derajat kesehatan masyarakat suatu wilayah."
  },
  {
    "id": 83,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Indikator yang digunakan untuk mengukur dimensi pengetahuan dalam penghitungan Indeks Pembangunan Manusia (IPM) di Indonesia adalah...",
    "pilihan": {
      "A": "Jumlah gedung sekolah bertingkat dan luas lapangan olahraga",
      "B": "Jumlah buku cetak yang diterbitkan oleh penerbit swasta nasional",
      "C": "Persentase kelulusan ujian masuk perguruan tinggi luar negeri",
      "D": "Rasio kepemilikan gawai pintar pada siswa sekolah dasar",
      "E": "Harapan Lama Sekolah (HLS) dan Rata-rata Lama Sekolah (RLS)"
    },
    "jawaban": "E",
    "pembahasan": "Dimensi pengetahuan dalam penghitungan Indeks Pembangunan Manusia (IPM) metode baru di Indonesia diukur melalui dua indikator utama, yaitu Harapan Lama Sekolah (HLS) bagi penduduk usia 7 tahun ke atas dan Rata-rata Lama Sekolah (RLS) bagi penduduk usia 25 tahun ke atas.",
    "whyRight": "Dimensi pengetahuan dalam penghitungan Indeks Pembangunan Manusia (IPM) metode baru di Indonesia diukur melalui dua indikator utama, yaitu Harapan Lama Sekolah (HLS) bagi penduduk usia 7 tahun ke atas dan Rata-rata Lama Sekolah (RLS) bagi penduduk usia 25 tahun ke atas."
  },
  {
    "id": 84,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Penerapan sistem transportasi cerdas (Intelligent Transport System) yang mengatur lampu lalu lintas secara otomatis berdasarkan kepadatan kendaraan dari sensor kamera merupakan bagian dari konsep...",
    "pilihan": {
      "A": "Slum Area (Kawasan Permukiman Kumuh)",
      "B": "Ghost City (Kota Tanpa Penghuni)",
      "C": "Smart City (Kota Cerdas)",
      "D": "Forest City (Kota Hutan Alami)",
      "E": "Garden City (Kota Taman Klasik)"
    },
    "jawaban": "C",
    "pembahasan": "Sistem transportasi cerdas (Intelligent Transport System) yang mengatur lampu lalu lintas secara adaptif berbasis sensor kepadatan kendaraan merupakan bagian dari pilar mobilitas cerdas dalam konsep Smart City (Kota Cerdas).",
    "whyRight": "Sistem transportasi cerdas (Intelligent Transport System) yang mengatur lampu lalu lintas secara adaptif berbasis sensor kepadatan kendaraan merupakan bagian dari pilar mobilitas cerdas dalam konsep Smart City (Kota Cerdas)."
  },
  {
    "id": 85,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Dalam konsep Masyarakat 5.0, penyediaan layanan telemedisin (konsultasi kesehatan jarak jauh) dan pengiriman obat menggunakan drone ke daerah terpencil bertujuan utama untuk...",
    "pilihan": {
      "A": "Menggantikan peran dokter dan perawat manusia secara menyeluruh dengan mesin robotik tanpa pengawasan",
      "B": "Meningkatkan biaya pengobatan masyarakat desa agar setara dengan tarif rumah sakit internasional",
      "C": "Mengatasi kesenjangan akses layanan kesehatan akibat hambatan jarak geografis dan kekurangan tenaga medis lokal",
      "D": "Membatasi mobilitas penduduk perdesaan agar tidak pernah berkunjung ke fasilitas kesehatan kota",
      "E": "Menutup seluruh pusat kesehatan masyarakat dan rumah sakit daerah di wilayah kepulauan terpencil"
    },
    "jawaban": "C",
    "pembahasan": "Dalam kerangka Masyarakat 5.0, pemanfaatan layanan telemedisin dan pengiriman logistik medis menggunakan drone bertujuan meruntuhkan hambatan jarak geografis dan keterbatasan tenaga spesialis agar masyarakat di wilayah terpencil tetap memperoleh layanan kesehatan yang adil.",
    "whyRight": "Dalam kerangka Masyarakat 5.0, pemanfaatan layanan telemedisin dan pengiriman logistik medis menggunakan drone bertujuan meruntuhkan hambatan jarak geografis dan keterbatasan tenaga spesialis agar masyarakat di wilayah terpencil tetap memperoleh layanan kesehatan yang adil."
  },
  {
    "id": 86,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Kumpulan data dalam volume sangat besar, beragam, dan bergerak sangat cepat yang diolah untuk membaca pola mobilitas penduduk maupun tren konsumsi masyarakat disebut...",
    "pilihan": {
      "A": "Big data (mahadata)",
      "B": "Peta topografi analog",
      "C": "Data sensus statis dekade lalu",
      "D": "Catatan pembukuan tertulis",
      "E": "Arsip cetak manual"
    },
    "jawaban": "A",
    "pembahasan": "Big data (mahadata) merujuk pada himpunan data dalam volume sangat besar, kecepatan pertumbuhan tinggi (velocity), dan variasi format beragam (variety) yang dianalisis secara komputasional untuk mengungkap pola spasial maupun perilaku masyarakat.",
    "whyRight": "Big data (mahadata) merujuk pada himpunan data dalam volume sangat besar, kecepatan pertumbuhan tinggi (velocity), dan variasi format beragam (variety) yang dianalisis secara komputasional untuk mengungkap pola spasial maupun perilaku masyarakat."
  },
  {
    "id": 87,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Pembangunan wilayah yang berorientasi pada pelestarian fungsi ekosistem sekaligus peningkatan kesejahteraan ekonomi masyarakat pesisir dan kelautan secara berkelanjutan dikenal dengan istilah...",
    "pilihan": {
      "A": "Ekonomi ekstraktif karbon tinggi",
      "B": "Ekonomi biru (blue economy)",
      "C": "Ekonomi linier sekali pakai",
      "D": "Ekonomi spekulatif properti",
      "E": "Ekonomi subsisten tertutup"
    },
    "jawaban": "B",
    "pembahasan": "Ekonomi biru (blue economy) adalah model pembangunan berkelanjutan yang memanfaatkan sumber daya kelautan dan pesisir secara bijak untuk mendorong pertumbuhan ekonomi, peningkatan kesejahteraan masyarakat pesisir, serta pelestarian ekosistem laut.",
    "whyRight": "Ekonomi biru (blue economy) adalah model pembangunan berkelanjutan yang memanfaatkan sumber daya kelautan dan pesisir secara bijak untuk mendorong pertumbuhan ekonomi, peningkatan kesejahteraan masyarakat pesisir, serta pelestarian ekosistem laut."
  },
  {
    "id": 88,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Model ekonomi yang berupaya meminimalkan limbah dan memaksimalkan penggunaan kembali sumber daya melalui proses daur ulang, perbaikan, dan pemanfaatan ulang disebut...",
    "pilihan": {
      "A": "Ekonomi ekstraktif primer",
      "B": "Ekonomi linier (ambil-pakai-buang)",
      "C": "Ekonomi merkantilis klasik",
      "D": "Ekonomi autarki tertutup",
      "E": "Ekonomi sirkular (circular economy)"
    },
    "jawaban": "E",
    "pembahasan": "Ekonomi sirkular (circular economy) merupakan sistem ekonomi yang dirancang untuk meminimalkan timbulan limbah dan mempertahankan nilai sumber daya selama mungkin melalui proses pengurangan (reduce), penggunaan kembali (reuse), perbaikan, dan daur ulang (recycle).",
    "whyRight": "Ekonomi sirkular (circular economy) merupakan sistem ekonomi yang dirancang untuk meminimalkan timbulan limbah dan mempertahankan nilai sumber daya selama mungkin melalui proses pengurangan (reduce), penggunaan kembali (reuse), perbaikan, dan daur ulang (recycle)."
  },
  {
    "id": 89,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Kemajuan teknologi perdagangan elektronik (e-commerce) dan sistem pembayaran digital dalam era Revolusi Industri 4.0 berdampak terhadap geografi ekonomi berupa...",
    "pilihan": {
      "A": "Meningkatnya ketergantungan masyarakat pada transaksi barter barang tanpa menggunakan mata uang",
      "B": "Terkonsentrasinya seluruh konsumen hanya pada toko fisik yang berada di pusat ibu kota negara",
      "C": "Menurunnya hambatan jarak fisik antara produsen UMKM di daerah dengan pasar konsumen di berbagai wilayah",
      "D": "Menghilangnya kebutuhan terhadap jaringan infrastruktur logistik, pelabuhan, dan pergudangan",
      "E": "Terhentinya seluruh aktivitas pengiriman barang fisik antarprovinsi dan antarpulau di Indonesia"
    },
    "jawaban": "C",
    "pembahasan": "Platform perdagangan elektronik (e-commerce) dan sistem pembayaran digital memperluas jangkauan pasar (range) pelaku UMKM daerah sehingga hambatan jarak fisik menuju konsumen di wilayah lain berkurang secara signifikan.",
    "whyRight": "Platform perdagangan elektronik (e-commerce) dan sistem pembayaran digital memperluas jangkauan pasar (range) pelaku UMKM daerah sehingga hambatan jarak fisik menuju konsumen di wilayah lain berkurang secara signifikan."
  },
  {
    "id": 90,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Pemanfaatan teknologi kecerdasan buatan (AI) dan robotika dalam membantu aktivitas harian penduduk lanjut usia (lansia) serta penyandang disabilitas merupakan wujud nyata dari prinsip Masyarakat 5.0, yaitu...",
    "pilihan": {
      "A": "Otomatisasi industri berat untuk memaksimalkan keuntungan perusahaan multinasional",
      "B": "Kompetisi bebas yang menyingkirkan kelompok masyarakat rentan dari ruang publik",
      "C": "Inklusivitas sosial dan peningkatan kualitas hidup seluruh kelompok masyarakat",
      "D": "Sentralisasi seluruh fasilitas pelayanan publik hanya bagi penduduk usia produktif",
      "E": "Pengurangan anggaran jaminan sosial dan pelayanan kesehatan bagi kelompok lansia"
    },
    "jawaban": "C",
    "pembahasan": "Pemanfaatan AI dan robotika pendamping untuk membantu penduduk lanjut usia (lansia) serta penyandang disabilitas mencerminkan prinsip inklusivitas sosial dalam Masyarakat 5.0, di mana teknologi hadir untuk memberdayakan seluruh lapisan masyarakat tanpa terkecuali.",
    "whyRight": "Pemanfaatan AI dan robotika pendamping untuk membantu penduduk lanjut usia (lansia) serta penyandang disabilitas mencerminkan prinsip inklusivitas sosial dalam Masyarakat 5.0, di mana teknologi hadir untuk memberdayakan seluruh lapisan masyarakat tanpa terkecuali."
  },
  {
    "id": 91,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Perbedaan antara konsep pertumbuhan ekonomi (economic growth) dengan pembangunan ekonomi (economic development) terletak pada...",
    "pilihan": {
      "A": "Pertumbuhan ekonomi hanya terjadi di negara berkembang, sedangkan pembangunan ekonomi hanya berlangsung di negara-negara maju",
      "B": "Pertumbuhan ekonomi diukur menggunakan Indeks Pembangunan Manusia, sedangkan pembangunan ekonomi diukur menggunakan jumlah pabrik",
      "C": "Pertumbuhan ekonomi selalu disertai pemerataan pendapatan, sedangkan pembangunan ekonomi pasti memperlebar kesenjangan sosial",
      "D": "Pertumbuhan ekonomi hanya mengukur kenaikan output/PDRB secara kuantitatif, sedangkan pembangunan ekonomi mencakup perubahan struktur ekonomi, pemerataan, dan peningkatan kualitas hidup masyarakat",
      "E": "Pertumbuhan ekonomi berfokus pada kelestarian lingkungan hidup, sedangkan pembangunan ekonomi hanya menghitung jumlah ekspor bahan mentah"
    },
    "jawaban": "D",
    "pembahasan": "Pertumbuhan ekonomi (economic growth) bersifat kuantitatif karena hanya mengukur kenaikan output barang/jasa atau PDRB dari tahun ke tahun, sedangkan pembangunan ekonomi (economic development) bersifat kualitatif dan struktural karena mencakup pemerataan pendapatan, transformasi struktur ekonomi, dan peningkatan kesejahteraan masyarakat.",
    "whyRight": "Pertumbuhan ekonomi (economic growth) bersifat kuantitatif karena hanya mengukur kenaikan output barang/jasa atau PDRB dari tahun ke tahun, sedangkan pembangunan ekonomi (economic development) bersifat kualitatif dan struktural karena mencakup pemerataan pendapatan, transformasi struktur ekonomi, dan peningkatan kesejahteraan masyarakat."
  },
  {
    "id": 92,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Sistem komputasi yang memungkinkan penyimpanan dan pengolahan data geospasial dalam skala besar melalui jaringan internet tanpa harus menyimpannya di perangkat keras lokal disebut...",
    "pilihan": {
      "A": "Mesin hitung mekanis analog",
      "B": "Disket penyimpanan magnetik",
      "C": "Kartografi meja gambar manual",
      "D": "Jaringan telegraf kabel tunggal",
      "E": "Cloud computing (komputasi awan)"
    },
    "jawaban": "E",
    "pembahasan": "Cloud computing (komputasi awan) memungkinkan penyimpanan, pemrosesan, dan analisis data geospasial berukuran raksasa melalui server jaringan internet tanpa bergantung pada kapasitas perangkat keras komputer lokal.",
    "whyRight": "Cloud computing (komputasi awan) memungkinkan penyimpanan, pemrosesan, dan analisis data geospasial berukuran raksasa melalui server jaringan internet tanpa bergantung pada kapasitas perangkat keras komputer lokal."
  },
  {
    "id": 93,
    "level": "Mudah",
    "topik": "Pembangunan Wilayah",
    "narasi": "",
    "pertanyaan": "Salah satu target utama dalam Tujuan Pembangunan Berkelanjutan (SDGs) ke-11 adalah mewujudkan kota dan permukiman yang...",
    "pilihan": {
      "A": "Terpusat hanya di kawasan pesisir reklamasi tanpa ruang hijau",
      "B": "Bebas dari aturan zonasi tata ruang dan mitigasi bencana",
      "C": "Eksklusif, padat industri berat, dan tertutup bagi pendatang",
      "D": "Berbasis eksploitasi air tanah dalam dan bahan bakar batu bara",
      "E": "Inklusif, aman, tangguh, dan berkelanjutan"
    },
    "jawaban": "E",
    "pembahasan": "Tujuan Pembangunan Berkelanjutan (SDGs) ke-11 secara khusus berfokus pada kota dan permukiman berkelanjutan dengan target menjadikan kota dan permukiman inklusif, aman, tangguh, dan berkelanjutan.",
    "whyRight": "Tujuan Pembangunan Berkelanjutan (SDGs) ke-11 secara khusus berfokus pada kota dan permukiman berkelanjutan dengan target menjadikan kota dan permukiman inklusif, aman, tangguh, dan berkelanjutan."
  },
  {
    "id": 94,
    "level": "Mudah",
    "topik": "Revolusi Industri 4.0",
    "narasi": "",
    "pertanyaan": "Penggunaan teknologi pencetakan tiga dimensi (3D printing) dalam industri manufaktur dan konstruksi memberikan keunggulan keruangan berupa...",
    "pilihan": {
      "A": "Kewajiban memusatkan seluruh pabrik manufaktur dunia hanya di satu kawasan industri terpadu",
      "B": "Ketergantungan mutlak pada tenaga kerja manual dalam jumlah ribuan orang untuk setiap unit mesin",
      "C": "Penghapusan seluruh standar keselamatan konstruksi bangunan di wilayah rawan gempa bumi",
      "D": "Kemampuan memproduksi komponen secara terdesentralisasi di dekat lokasi kebutuhan sehingga mengurangi biaya pengiriman barang jarak jauh",
      "E": "Peningkatan limbah sisa potongan bahan baku logam dan plastik hingga lebih dari 80 persen"
    },
    "jawaban": "D",
    "pembahasan": "Teknologi pencetakan tiga dimensi (3D printing) atau manufaktur aditif memungkinkan produksi suku cadang maupun komponen konstruksi dilakukan secara terdesentralisasi di dekat lokasi kebutuhan, sehingga memotong rantai pasok panjang dan biaya transportasi antarwilayah.",
    "whyRight": "Teknologi pencetakan tiga dimensi (3D printing) atau manufaktur aditif memungkinkan produksi suku cadang maupun komponen konstruksi dilakukan secara terdesentralisasi di dekat lokasi kebutuhan, sehingga memotong rantai pasok panjang dan biaya transportasi antarwilayah."
  },
  {
    "id": 95,
    "level": "Mudah",
    "topik": "Masyarakat 5.0",
    "narasi": "",
    "pertanyaan": "Integrasi antara ruang siber (cyberspace) dan ruang fisik (physical space) dalam Masyarakat 5.0 bekerja melalui siklus...",
    "pilihan": {
      "A": "Teknologi kecerdasan buatan menggantikan seluruh proses pengambilan keputusan politik dan budaya masyarakat lokal",
      "B": "Sensor di ruang fisik mengumpulkan data menuju ruang siber untuk dianalisis oleh AI, lalu hasilnya dikembalikan ke ruang fisik sebagai solusi nyata bagi manusia",
      "C": "Ruang siber memutus seluruh hubungan dengan ruang fisik agar manusia hidup sepenuhnya di dunia virtual tanpa aktivitas ekonomi nyata",
      "D": "Data dari ruang siber dicetak menjadi arsip kertas manual untuk disimpan di gudang arsip pemerintah daerah tanpa dianalisis",
      "E": "Ruang fisik dikosongkan dari aktivitas pertanian dan permukiman agar seluruh permukaan bumi diisi pusat data komputer"
    },
    "jawaban": "B",
    "pembahasan": "Mekanisme kerja Masyarakat 5.0 memadukan ruang fisik dan ruang siber secara terintegrasi: sensor di ruang fisik mengumpulkan data lingkungan dan sosial ke ruang siber, kecerdasan buatan menganalisis big data tersebut, lalu hasilnya dikembalikan ke ruang fisik dalam bentuk layanan dan solusi nyata bagi manusia.",
    "whyRight": "Mekanisme kerja Masyarakat 5.0 memadukan ruang fisik dan ruang siber secara terintegrasi: sensor di ruang fisik mengumpulkan data lingkungan dan sosial ke ruang siber, kecerdasan buatan menganalisis big data tersebut, lalu hasilnya dikembalikan ke ruang fisik dalam bentuk layanan dan solusi nyata bagi manusia."
  },
  {
    "id": 96,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Sebuah kawasan sentra pertanian bawang merah di Kabupaten B sering mengalami fluktuasi harga ekstrem dan kerugian akibat serangan hama mendadak serta ketidakpastian pola hujan. Pemerintah daerah bersama perguruan tinggi kemudian memasang stasiun cuaca otomatis berbasis IoT, sensor kelembapan tanah, dan aplikasi informasi harga pasar waktu nyata bagi kelompok tani.",
    "pertanyaan": "Dampak paling signifikan dari adopsi teknologi Revolusi Industri 4.0 tersebut terhadap ketahanan wilayah dan kesejahteraan petani adalah...",
    "pilihan": {
      "A": "Hilangnya seluruh peran pengetahuan lokal petani karena seluruh keputusan bercocok tanam diambil alih oleh robot otomatis tanpa keterlibatan manusia",
      "B": "Terputusnya hubungan perdagangan antara petani bawang merah dengan pasar induk kota akibat transparansi informasi harga",
      "C": "Meningkatnya efisiensi penggunaan air dan pupuk, berkurangnya risiko gagal panen akibat anomali cuaca, serta membaiknya posisi tawar petani dalam rantai distribusi",
      "D": "Menurunnya luas lahan pertanian produktif akibat pemasangan sensor cuaca yang memakan lebih dari separuh area persawahan desa",
      "E": "Meningkatnya ketergantungan petani terhadap tengkulak lokal karena informasi harga pasar hanya dapat diakses oleh pedagang besar"
    },
    "jawaban": "C",
    "pembahasan": "Integrasi stasiun cuaca IoT, sensor kelembapan tanah, dan aplikasi informasi harga waktu nyata memungkinkan petani bawang merah mengatur irigasi serta pemupukan secara presisi, mengantisipasi serangan hama/cuaca ekstrem lebih dini, dan mengetahui harga pasar yang wajar sehingga posisi tawarnya meningkat.",
    "whyRight": "Integrasi stasiun cuaca IoT, sensor kelembapan tanah, dan aplikasi informasi harga waktu nyata memungkinkan petani bawang merah mengatur irigasi serta pemupukan secara presisi, mengantisipasi serangan hama/cuaca ekstrem lebih dini, dan mengetahui harga pasar yang wajar sehingga posisi tawarnya meningkat."
  },
  {
    "id": 97,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Wilayah kepulauan di Provinsi M memiliki puluhan pulau berpenghuni yang tersebar berjauhan dengan gelombang laut tinggi pada musim tertentu. Akibatnya, distribusi dokter spesialis dan guru berkualitas ke pulau-pulau kecil sering terkendala biaya dan aksesibilitas.",
    "pertanyaan": "Implementasi konsep Masyarakat 5.0 yang paling tepat untuk menjawab tantangan keruangan wilayah kepulauan tersebut adalah...",
    "pilihan": {
      "A": "Memindahkan secara paksa seluruh penduduk dari puluhan pulau kecil ke satu pulau induk agar pemerintah tidak perlu membangun jaringan komunikasi",
      "B": "Mengganti seluruh kurikulum pendidikan dan layanan medis masyarakat pulau dengan siaran hiburan satu arah tanpa interaksi",
      "C": "Membangun infrastruktur konektivitas satelit/internet berkecepatan tinggi untuk menyelenggarakan layanan telemedisin, pendidikan jarak jauh interaktif, dan logistik drone antar-pulau",
      "D": "Membatasi penggunaan teknologi digital hanya di ibu kota provinsi agar jaringan internet tidak terbebani oleh penduduk pulau kecil",
      "E": "Menunggu hingga seluruh pulau kecil terhubung oleh jembatan fisik beton sebelum memberikan layanan pendidikan dan kesehatan modern"
    },
    "jawaban": "C",
    "pembahasan": "Kondisi geografis kepulauan dengan jarak antar-pulau berjauhan dan gelombang laut tinggi membutuhkan solusi konektivitas digital (internet satelit/nirkabel) untuk menghadirkan telemedisin, pendidikan jarak jauh interaktif, dan pengiriman obat/logistik ringan berbasis drone tanpa harus menunggu pembangunan jembatan fisik.",
    "whyRight": "Kondisi geografis kepulauan dengan jarak antar-pulau berjauhan dan gelombang laut tinggi membutuhkan solusi konektivitas digital (internet satelit/nirkabel) untuk menghadirkan telemedisin, pendidikan jarak jauh interaktif, dan pengiriman obat/logistik ringan berbasis drone tanpa harus menunggu pembangunan jembatan fisik."
  },
  {
    "id": 98,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Perhatikan data indikator pembangunan dua kabupaten di provinsi yang sama berikut ini:\n- Kabupaten K: Pertumbuhan PDRB 6,8%, Indeks Pembangunan Manusia (IPM) 66,4, Rasio Gini 0,43, tingkat pengangguran terbuka 7,9%.\n- Kabupaten L: Pertumbuhan PDRB 5,3%, Indeks Pembangunan Manusia (IPM) 75,8, Rasio Gini 0,31, tingkat pengangguran terbuka 3,8%.",
    "pertanyaan": "Kesimpulan analitis yang paling tepat mengenai kualitas pembangunan wilayah pada kedua kabupaten tersebut adalah...",
    "pilihan": {
      "A": "Tingginya Rasio Gini di Kabupaten K menunjukkan bahwa pendapatan daerah telah terdistribusi secara sangat merata kepada seluruh warga",
      "B": "Kabupaten L memiliki kualitas pembangunan wilayah yang lebih inklusif dan merata dibandingkan Kabupaten K meskipun laju pertumbuhan PDRB-nya sedikit lebih rendah",
      "C": "Rendahnya angka IPM di Kabupaten L membuktikan bahwa pemerataan pendapatan tidak berkorelasi dengan kualitas pendidikan dan kesehatan",
      "D": "Kabupaten L mengalami kemunduran ekonomi karena tingkat pengangguran terbukanya lebih rendah daripada Kabupaten K",
      "E": "Kabupaten K lebih berhasil dalam meningkatkan kesejahteraan seluruh lapisan penduduknya karena memiliki angka pertumbuhan PDRB lebih tinggi"
    },
    "jawaban": "B",
    "pembahasan": "Meskipun laju pertumbuhan PDRB Kabupaten L (5,3%) sedikit lebih rendah daripada Kabupaten K (6,8%), Kabupaten L memiliki capaian IPM jauh lebih tinggi (75,8 vs 66,4), ketimpangan pendapatan jauh lebih rendah (Rasio Gini 0,31 vs 0,43), serta tingkat pengangguran lebih rendah (3,8% vs 7,9%), yang menunjukkan pembangunan yang jauh lebih inklusif dan berkualitas.",
    "whyRight": "Meskipun laju pertumbuhan PDRB Kabupaten L (5,3%) sedikit lebih rendah daripada Kabupaten K (6,8%), Kabupaten L memiliki capaian IPM jauh lebih tinggi (75,8 vs 66,4), ketimpangan pendapatan jauh lebih rendah (Rasio Gini 0,31 vs 0,43), serta tingkat pengangguran lebih rendah (3,8% vs 7,9%), yang menunjukkan pembangunan yang jauh lebih inklusif dan berkualitas."
  },
  {
    "id": 99,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Perkembangan platform ekonomi digital (ride-hailing, e-commerce, dan layanan pesan-antar) di kawasan perkotaan besar mengubah pola pemanfaatan ruang komersial. Banyak pelaku usaha kuliner dan ritel beralih menggunakan konsep 'cloud kitchen' atau toko daring dari lokasi permukiman yang biaya sewanya lebih murah daripada ruko di jalan protokol.",
    "pertanyaan": "Perubahan struktur keruangan perkotaan yang muncul akibat fenomena digitalisasi ekonomi tersebut adalah...",
    "pilihan": {
      "A": "Menghilangnya seluruh kebutuhan terhadap jaringan jalan raya dan transportasi darat karena barang dikirim secara digital melalui jaringan internet",
      "B": "Berpindahnya seluruh gudang logistik ke kawasan hutan lindung pegunungan untuk menghindari kepadatan lalu lintas kota",
      "C": "Terhentinya aktivitas ekonomi usaha mikro dan kecil karena hanya perusahaan multinasional yang dapat memanfaatkan platform digital",
      "D": "Berkurangnya ketergantungan mutlak usaha ritel pada lokasi strategis tepi jalan utama (CBD) serta meningkatnya mobilitas logistik jarak pendek di kawasan permukiman",
      "E": "Meningkatnya harga sewa lahan pusat perbelanjaan konvensional hingga sepuluh kali lipat akibat seluruh transaksi beralih ke toko fisik"
    },
    "jawaban": "D",
    "pembahasan": "Kemunculan cloud kitchen dan toko daring memungkinkan pelaku usaha kuliner maupun ritel beroperasi dari kawasan permukiman berbiaya sewa rendah tanpa harus menyewa ruko mahal di pusat bisnis (CBD), sekaligus meningkatkan frekuensi pergerakan kurir logistik jarak pendek di lingkungan permukiman.",
    "whyRight": "Kemunculan cloud kitchen dan toko daring memungkinkan pelaku usaha kuliner maupun ritel beroperasi dari kawasan permukiman berbiaya sewa rendah tanpa harus menyewa ruko mahal di pusat bisnis (CBD), sekaligus meningkatkan frekuensi pergerakan kurir logistik jarak pendek di lingkungan permukiman."
  },
  {
    "id": 100,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Kota S menerapkan sistem peringatan dini bencana banjir berbasis kecerdasan buatan yang mengintegrasikan data curah hujan hulu dari radar cuaca, sensor tinggi muka air sungai, serta peta kepadatan penduduk secara real-time untuk mengirimkan rute evakuasi personal ke ponsel warga yang berada di zona terdampak.",
    "pertanyaan": "Alasan utama sistem tersebut mencerminkan perwujudan Masyarakat 5.0 dalam bidang kebencanaan adalah...",
    "pilihan": {
      "A": "Sistem tersebut memadukan analisis big data ruang siber dengan kondisi ruang fisik secara presisi untuk melindungi keselamatan jiwa manusia secara inklusif dan cepat",
      "B": "Sistem tersebut sepenuhnya menghilangkan fenomena hujan lebat di bagian hulu sungai sehingga banjir tidak akan pernah terjadi lagi",
      "C": "Teknologi kecerdasan buatan menggantikan kewajiban pemerintah kota untuk menjaga kebersihan sungai dan kawasan resapan air",
      "D": "Masyarakat di zona rawan banjir tidak lagi memerlukan jalur evakuasi fisik karena seluruh penyelamatan dilakukan secara virtual",
      "E": "Informasi peringatan dini hanya dibagikan kepada pengelola gedung komersial besar agar tidak menimbulkan kepanikan di permukiman warga"
    },
    "jawaban": "A",
    "pembahasan": "Sistem peringatan dini banjir berbasis AI tersebut mencerminkan esensi Masyarakat 5.0 karena menggabungkan pengumpulan data dari sensor fisik dan radar cuaca ke ruang siber, mengolahnya dengan kecerdasan buatan, dan mengembalikannya menjadi informasi rute evakuasi personal yang menyelamatkan jiwa manusia secara cepat.",
    "whyRight": "Sistem peringatan dini banjir berbasis AI tersebut mencerminkan esensi Masyarakat 5.0 karena menggabungkan pengumpulan data dari sensor fisik dan radar cuaca ke ruang siber, mengolahnya dengan kecerdasan buatan, dan mengembalikannya menjadi informasi rute evakuasi personal yang menyelamatkan jiwa manusia secara cepat."
  },
  {
    "id": 101,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Sebuah daerah pertambangan batu bara mencatat lonjakan pendapatan daerah dan pertumbuhan ekonomi sangat tinggi selama sepuluh tahun terakhir. Namun, setelah cadangan batu bara menipis, daerah tersebut mengalami kemerosotan ekonomi tajam, tingginya pengangguran, serta meninggalkan ratusan lubang bekas tambang yang mencemari sumber air warga.",
    "pertanyaan": "Kegagalan utama strategi pembangunan wilayah pada daerah pertambangan tersebut ditinjau dari prinsip pembangunan berkelanjutan adalah...",
    "pilihan": {
      "A": "Ketergantungan tunggal pada sumber daya alam tak terbarukan tanpa melakukan diversifikasi ekonomi hijau dan reklamasi lingkungan sejak masa eksploitasi",
      "B": "Penerapan aturan reklamasi lahan bekas tambang yang terlalu ketat sehingga menghambat investasi baru di sektor pertanian berkelanjutan",
      "C": "Terlalu cepatnya peralihan tenaga kerja lokal dari sektor pertambangan menuju sektor pariwisata berbasis konservasi alam",
      "D": "Kurangnya jumlah izin pertambangan yang diterbitkan pemerintah daerah sehingga cadangan mineral tidak habis dieksploitasi",
      "E": "Terlalu besarnya alokasi anggaran daerah untuk sektor pendidikan vokasi dan pengembangan ekonomi sirkular di luar sektor pertambangan"
    },
    "jawaban": "A",
    "pembahasan": "Daerah pertambangan tersebut terjebak dalam ketergantungan tunggal pada sumber daya alam tak terbarukan (resource curse) tanpa menyiapkan diversifikasi ekonomi hijau dan tanpa melaksanakan kewajiban reklamasi lahan pascatambang, sehingga memicu krisis ekonomi dan kerusakan ekologis begitu cadangan habis.",
    "whyRight": "Daerah pertambangan tersebut terjebak dalam ketergantungan tunggal pada sumber daya alam tak terbarukan (resource curse) tanpa menyiapkan diversifikasi ekonomi hijau dan tanpa melaksanakan kewajiban reklamasi lahan pascatambang, sehingga memicu krisis ekonomi dan kerusakan ekologis begitu cadangan habis."
  },
  {
    "id": 102,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Dalam industri manufaktur modern berbasis Revolusi Industri 4.0, konsep 'Smart Factory' memungkinkan pabrik memproduksi barang sesuai pesanan spesifik pelanggan (mass customization) secara otomatis dengan tingkat kesalahan sangat rendah.",
    "pertanyaan": "Dampak sosial-ekonomi yang perlu segera diantisipasi oleh pemerintah daerah dalam mempersiapkan angkatan kerja lokal menghadapi tren Smart Factory adalah...",
    "pilihan": {
      "A": "Melarang masuknya seluruh teknologi mesin otomatis dan komputer ke kawasan industri agar perusahaan tetap menggunakan tenaga kerja manual tradisional",
      "B": "Menutup seluruh kawasan industri manufaktur dan mengembalikan seluruh tenaga kerja perkotaan ke sektor pertanian subsisten",
      "C": "Membatasi akses pendidikan tinggi hanya bagi penduduk di kota metropolitan agar tenaga kerja di daerah fokus pada pekerjaan kasar",
      "D": "Melakukan transformasi pendidikan vokasi dan pelatihan ulang (reskilling/upskilling) tenaga kerja menuju literasi digital, analisis data, dan pemeliharaan sistem otomasi",
      "E": "Mengurangi jam pelajaran sains, teknologi, dan literasi digital di sekolah menengah kejuruan demi memperbanyak pekerjaan administratif manual"
    },
    "jawaban": "D",
    "pembahasan": "Tren Smart Factory mengotomatisasi pekerjaan rutin dan meningkatkan permintaan tenaga kerja terampil di bidang digital. Oleh karena itu, pemerintah daerah perlu segera mentransformasi pendidikan vokasi dan menyelenggarakan pelatihan ulang (reskilling/upskilling) menuju literasi digital, analisis data, dan pemeliharaan sistem otomasi.",
    "whyRight": "Tren Smart Factory mengotomatisasi pekerjaan rutin dan meningkatkan permintaan tenaga kerja terampil di bidang digital. Oleh karena itu, pemerintah daerah perlu segera mentransformasi pendidikan vokasi dan menyelenggarakan pelatihan ulang (reskilling/upskilling) menuju literasi digital, analisis data, dan pemeliharaan sistem otomasi."
  },
  {
    "id": 103,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Penerapan prinsip ekonomi sirkular pada kawasan industri pengolahan hasil pertanian (agroindustri) dilakukan dengan memanfaatkan limbah kulit buah dan ampas tebu menjadi bahan baku pakan ternak, pupuk organik, serta pembangkit listrik biomassa untuk operasional pabrik itu sendiri.",
    "pertanyaan": "Manfaat ganda dari penerapan model ekonomi sirkular tersebut bagi keberlanjutan wilayah adalah...",
    "pilihan": {
      "A": "Menekan pencemaran limbah industri ke lingkungan sekitar sekaligus menciptakan nilai tambah ekonomi baru dan efisiensi energi operasional",
      "B": "Menghilangkan kebutuhan terhadap kawasan pertanian di sekitar pabrik karena seluruh bahan baku dihasilkan dari limbah plastik",
      "C": "Mengurangi penyerapan tenaga kerja lokal karena seluruh bahan baku pertanian diimpor dari luar negeri dalam bentuk barang jadi",
      "D": "Menaikkan biaya produksi secara drastis sehingga produk pangan lokal tidak mampu bersaing di pasar domestik",
      "E": "Meningkatkan ketergantungan pabrik terhadap pasokan bahan bakar fosil impor dan memperluas lahan tempat pembuangan akhir sampah"
    },
    "jawaban": "A",
    "pembahasan": "Pemanfaatan limbah kulit buah dan ampas tebu menjadi pakan ternak, pupuk organik, dan energi biomassa mencerminkan ekonomi sirkular yang memberikan manfaat ganda: mengurangi pencemaran limbah di lingkungan sekitar sekaligus menciptakan nilai tambah ekonomi dan menghemat biaya energi pabrik.",
    "whyRight": "Pemanfaatan limbah kulit buah dan ampas tebu menjadi pakan ternak, pupuk organik, dan energi biomassa mencerminkan ekonomi sirkular yang memberikan manfaat ganda: mengurangi pencemaran limbah di lingkungan sekitar sekaligus menciptakan nilai tambah ekonomi dan menghemat biaya energi pabrik."
  },
  {
    "id": 104,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Jepang mengembangkan konsep Masyarakat 5.0 salah satunya untuk merespons tantangan demografis berupa menyusutnya jumlah penduduk usia produktif dan meningkatnya proporsi penduduk lanjut usia (aging population) di wilayah perdesaan.",
    "pertanyaan": "Pelajaran strategis yang dapat diadaptasi oleh Indonesia dari konsep Masyarakat 5.0 untuk menghadapi dinamika demografis wilayah perdesaan adalah...",
    "pilihan": {
      "A": "Mengosongkan seluruh wilayah perdesaan dari aktivitas pertanian dan memusatkan seluruh penduduk Indonesia di satu kota megapolitan",
      "B": "Menggantikan seluruh tradisi gotong royong masyarakat desa dengan interaksi robotik tanpa pertemuan tatap muka antarwarga",
      "C": "Membatasi akses generasi muda desa terhadap teknologi informasi agar mereka tidak tertarik mengembangkan usaha kreatif berbasis lokal",
      "D": "Menunda pembangunan infrastruktur internet di perdesaan hingga seluruh penduduk lanjut usia berpindah ke kawasan perkotaan",
      "E": "Memanfaatkan teknologi tepat guna, pertanian cerdas, dan layanan publik digital agar produktivitas desa tetap tinggi dan menarik minat generasi muda untuk berinovasi di daerahnya"
    },
    "jawaban": "E",
    "pembahasan": "Indonesia dapat mengadaptasi prinsip Masyarakat 5.0 di wilayah perdesaan dengan menghadirkan teknologi pertanian cerdas, konektivitas internet, dan layanan publik digital agar produktivitas desa meningkat sekaligus menciptakan ekosistem kewirausahaan inovatif yang menarik minat generasi muda untuk berkarya di desa.",
    "whyRight": "Indonesia dapat mengadaptasi prinsip Masyarakat 5.0 di wilayah perdesaan dengan menghadirkan teknologi pertanian cerdas, konektivitas internet, dan layanan publik digital agar produktivitas desa meningkat sekaligus menciptakan ekosistem kewirausahaan inovatif yang menarik minat generasi muda untuk berkarya di desa."
  },
  {
    "id": 105,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Teknologi penginderaan jauh satelit resolusi tinggi yang dipadukan dengan algoritma pembelajaran mesin (machine learning) kini mampu memprediksi potensi hasil panen padi nasional beberapa bulan sebelum masa panen tiba.",
    "pertanyaan": "Manfaat strategis informasi geospasial prediktif tersebut bagi kebijakan ketahanan pangan dan tata kelola wilayah adalah...",
    "pilihan": {
      "A": "Membantu pemerintah merencanakan distribusi cadangan pangan antarwilayah secara akurat, menstabilkan harga pasar, dan mencegah kelangkaan pasokan di daerah defisit",
      "B": "Menghentikan seluruh kegiatan perdagangan komoditas pangan antarprovinsi karena setiap desa telah memiliki surplus beras",
      "C": "Menghilangkan kebutuhan petani untuk melakukan perawatan tanaman dan pengendalian hama di lahan sawah masing-masing",
      "D": "Menggantikan peran penyuluh pertanian lapangan dengan sistem satelit yang secara otomatis memanen padi dari luar angkasa",
      "E": "Membuat seluruh lahan pertanian di Indonesia menghasilkan jumlah panen yang sama persis tanpa dipengaruhi jenis tanah dan iklim"
    },
    "jawaban": "A",
    "pembahasan": "Prediksi produksi padi berbasis citra satelit dan machine learning memberikan informasi geospasial dini bagi pemerintah untuk merencanakan distribusi cadangan beras dari wilayah surplus ke wilayah defisit secara tepat waktu, menjaga stabilitas harga, dan mencegah kelangkaan pangan.",
    "whyRight": "Prediksi produksi padi berbasis citra satelit dan machine learning memberikan informasi geospasial dini bagi pemerintah untuk merencanakan distribusi cadangan beras dari wilayah surplus ke wilayah defisit secara tepat waktu, menjaga stabilitas harga, dan mencegah kelangkaan pangan."
  },
  {
    "id": 106,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Pengembangan kawasan pariwisata super prioritas sering kali meningkatkan pendapatan asli daerah dari sektor perhotelan dan transportasi, tetapi di sisi lain berisiko memicu lonjakan harga tanah, krisis air bersih lokal, dan penumpukan sampah plastik jika tidak dikelola dengan baik.",
    "pertanyaan": "Pendekatan pembangunan pariwisata berkelanjutan (sustainable tourism) yang paling tepat untuk mencegah dampak negatif tersebut adalah...",
    "pilihan": {
      "A": "Menyerahkan seluruh pengelolaan lahan kawasan wisata kepada investor asing dan melarang masyarakat lokal berjualan di sekitar objek wisata",
      "B": "Menerapkan manajemen daya dukung wisatawan, mewajibkan pengelolaan limbah terpadu dan konservasi air oleh pelaku usaha, serta memberdayakan UMKM dan budaya lokal sebagai pelaku utama",
      "C": "Membangun hotel dan pusat hiburan sebanyak mungkin di sepanjang garis pantai tanpa membatasi jumlah pengunjung maupun penggunaan air tanah",
      "D": "Membuang seluruh sampah plastik dan limbah cair perhotelan ke laut lepas pada malam hari agar tidak terlihat oleh wisatawan",
      "E": "Mengganti seluruh atraksi seni budaya dan kuliner tradisional masyarakat setempat dengan budaya impor agar lebih modern"
    },
    "jawaban": "B",
    "pembahasan": "Pembangunan pariwisata berkelanjutan (sustainable tourism) mencegah degradasi lingkungan dan marginalisasi warga lokal melalui pembatasan daya dukung wisatawan, kewajiban pengelolaan limbah dan konservasi air bagi hotel/usaha wisata, serta pelibatan UMKM dan budaya lokal sebagai pelaku utama.",
    "whyRight": "Pembangunan pariwisata berkelanjutan (sustainable tourism) mencegah degradasi lingkungan dan marginalisasi warga lokal melalui pembatasan daya dukung wisatawan, kewajiban pengelolaan limbah dan konservasi air bagi hotel/usaha wisata, serta pelibatan UMKM dan budaya lokal sebagai pelaku utama."
  },
  {
    "id": 107,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Dalam sistem logistik modern era Revolusi Industri 4.0, penggunaan teknologi pelacakan berbasis GPS, sensor suhu kontainer, dan manajemen rantai pasok digital sangat krusial bagi negara kepulauan seperti Indonesia.",
    "pertanyaan": "Kontribusi utama digitalisasi sistem logistik maritim tersebut terhadap konektivitas dan pemerataan harga antarwilayah di Indonesia adalah...",
    "pilihan": {
      "A": "Membatasi pengiriman komoditas pertanian dari wilayah kepulauan timur menuju pusat konsumsi di kawasan perkotaan",
      "B": "Meningkatkan biaya penyimpanan barang di gudang pelabuhan akibat lamanya proses pemeriksaan dokumen kertas secara manual",
      "C": "Mempercepat waktu bongkar muat di pelabuhan, menekan biaya logistik pelayaran antarpulau, dan mengurangi disparitas harga barang pokok antara kawasan barat dan timur",
      "D": "Menghapus kebutuhan terhadap armada kapal laut dan pelabuhan pengumpan karena seluruh barang berat dikirim menggunakan jaringan nirkabel",
      "E": "Memusatkan seluruh arus perdagangan ekspor dan impor hanya pada satu pelabuhan di Pulau Jawa agar pengawasannya lebih sederhana"
    },
    "jawaban": "C",
    "pembahasan": "Digitalisasi logistik maritim melalui pelacakan GPS, sensor kontainer, dan manajemen pelabuhan digital mempercepat proses bongkar muat dan transparansi jadwal kapal, sehingga menurunkan biaya logistik pelayaran antarpulau dan mempersempit selisih harga barang antara Indonesia bagian barat dan timur.",
    "whyRight": "Digitalisasi logistik maritim melalui pelacakan GPS, sensor kontainer, dan manajemen pelabuhan digital mempercepat proses bongkar muat dan transparansi jadwal kapal, sehingga menurunkan biaya logistik pelayaran antarpulau dan mempersempit selisih harga barang antara Indonesia bagian barat dan timur."
  },
  {
    "id": 108,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Sebuah pemerintah kota meluncurkan aplikasi layanan publik terpadu yang memungkinkan warga melaporkan kerusakan infrastruktur jalan, lampu penerangan, atau tumpukan sampah dengan mengunggah foto berkoordinat GPS yang langsung diteruskan ke unit reaksi cepat terdekat.",
    "pertanyaan": "Perubahan pola tata kelola ruang kota yang tercermin dari inovasi partisipatif berbasis teknologi tersebut adalah...",
    "pilihan": {
      "A": "Meningkatnya birokrasi perizinan karena setiap laporan warga harus melalui verifikasi berjenjang selama beberapa bulan",
      "B": "Berkurangnya partisipasi masyarakat dalam menjaga kebersihan lingkungan karena seluruh masalah kota dianggap selesai setelah difoto",
      "C": "Menghilangnya tanggung jawab dinas pekerjaan umum dan kebersihan kota untuk melakukan pemeliharaan rutin infrastruktur perkotaan",
      "D": "Terwujudnya kolaborasi aktif antara pemerintah dan warga (citizen-centric governance) dalam memelihara kualitas ruang kota secara transparan dan responsif",
      "E": "Terbatasnya akses pelayanan publik hanya bagi warga yang tinggal di sekitar kantor balai kota dan gedung pemerintahan pusat"
    },
    "jawaban": "D",
    "pembahasan": "Aplikasi pelaporan warga berbasis koordinat GPS yang terhubung langsung dengan unit reaksi cepat pemerintah kota mewujudkan tata kelola pemerintahan yang berpusat pada warga (citizen-centric governance), di mana masyarakat berpartisipasi aktif mengawasi kualitas ruang kota secara transparan.",
    "whyRight": "Aplikasi pelaporan warga berbasis koordinat GPS yang terhubung langsung dengan unit reaksi cepat pemerintah kota mewujudkan tata kelola pemerintahan yang berpusat pada warga (citizen-centric governance), di mana masyarakat berpartisipasi aktif mengawasi kualitas ruang kota secara transparan."
  },
  {
    "id": 109,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Indeks Pembangunan Manusia (IPM) suatu provinsi menunjukkan peningkatan konsisten selama lima tahun terakhir, namun analisis spasial per kabupaten memperlihatkan bahwa peningkatan tersebut hanya terkonsentrasi di dua kota besar, sementara lima kabupaten pedalaman mengalami stagnasi.",
    "pertanyaan": "Implikasi kebijakan perencanaan pembangunan wilayah yang paling tepat diambil oleh pemerintah provinsi berdasarkan temuan ketimpangan spasial IPM tersebut adalah...",
    "pilihan": {
      "A": "Melakukan afirmasi alokasi anggaran infrastruktur pendidikan, layanan kesehatan dasar, dan konektivitas ekonomi yang difokuskan pada lima kabupaten pedalaman",
      "B": "Mendorong seluruh penduduk dari lima kabupaten pedalaman untuk pindah secara permanen ke dua kota besar tersebut",
      "C": "Mengubah metode perhitungan statistik IPM agar angka ketimpangan antar-kabupaten tidak terlihat dalam laporan tahunan",
      "D": "Mengurangi anggaran pendidikan dan kesehatan di dua kota besar tanpa mengalihkannya ke kabupaten pedalaman",
      "E": "Memusatkan kembali seluruh pembangunan sekolah unggulan dan rumah sakit modern di dua kota besar agar rata-rata IPM provinsi terus naik"
    },
    "jawaban": "A",
    "pembahasan": "Ketimpangan spasial IPM di mana kemajuan hanya terpusat di dua kota besar sementara lima kabupaten pedalaman stagnan menuntut kebijakan afirmasi (keberpihakan anggaran dan program) untuk mempercepat pembangunan sarana pendidikan, layanan kesehatan dasar, dan aksesibilitas ekonomi di kabupaten pedalaman.",
    "whyRight": "Ketimpangan spasial IPM di mana kemajuan hanya terpusat di dua kota besar sementara lima kabupaten pedalaman stagnan menuntut kebijakan afirmasi (keberpihakan anggaran dan program) untuk mempercepat pembangunan sarana pendidikan, layanan kesehatan dasar, dan aksesibilitas ekonomi di kabupaten pedalaman."
  },
  {
    "id": 110,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Munculnya ruang kerja bersama (coworking space) dan tren kerja jarak jauh (remote working) yang didukung jaringan internet berkecepatan tinggi mulai mengubah preferensi lokasi tinggal sebagian pekerja sektor kreatif dan teknologi informasi.",
    "pertanyaan": "Dampak keruangan potensial dari fenomena remote working terhadap dinamika hubungan antara kota besar dan daerah penyangga atau kota kecil yang nyaman huni adalah...",
    "pilihan": {
      "A": "Terhentinya seluruh kebutuhan akan infrastruktur internet dan listrik di kota-kota kecil karena pekerja hanya bekerja dari gedung perkantoran pusat",
      "B": "Meningkatnya kemacetan lalu lintas harian di jalan protokol pusat kota akibat seluruh pekerja wajib hadir secara fisik setiap pagi",
      "C": "Terjadinya peluang desentralisasi aktivitas ekonomi dan masuknya pekerja berpenghasilan menengah ke kota-kota kecil atau kawasan wisata yang memiliki kualitas lingkungan baik",
      "D": "Hilangnya seluruh pusat kegiatan bisnis di kota besar dalam waktu singkat akibat ditutupnya seluruh sektor jasa keuangan dan logistik",
      "E": "Menurunnya minat masyarakat terhadap hunian yang memiliki ruang terbuka hijau dan kualitas udara bersih di luar kota metropolitan"
    },
    "jawaban": "C",
    "pembahasan": "Tren kerja jarak jauh (remote working) yang didukung internet cepat melepaskan sebagian pekerja sektor digital dan kreatif dari keharusan tinggal di pusat kota metropolitan yang padat, sehingga membuka peluang desentralisasi ekonomi ke kota-kota kecil atau kawasan penyangga yang memiliki lingkungan nyaman dan asri.",
    "whyRight": "Tren kerja jarak jauh (remote working) yang didukung internet cepat melepaskan sebagian pekerja sektor digital dan kreatif dari keharusan tinggal di pusat kota metropolitan yang padat, sehingga membuka peluang desentralisasi ekonomi ke kota-kota kecil atau kawasan penyangga yang memiliki lingkungan nyaman dan asri."
  },
  {
    "id": 111,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Konsep pembangunan rendah karbon (Low Carbon Development) mulai diintegrasikan ke dalam rencana pembangunan jangka menengah nasional dan daerah di Indonesia.",
    "pertanyaan": "Strategi lintas sektor yang paling mencerminkan penerapan pembangunan rendah karbon dalam pengembangan wilayah adalah...",
    "pilihan": {
      "A": "Moratorium pembukaan lahan gambut dan hutan primer, percepatan transisi energi surya dan panas bumi, serta pengembangan transportasi publik massal berbasis listrik",
      "B": "Perluasan kawasan industri beremisi karbon tinggi di wilayah pesisir yang rentan terhadap kenaikan muka air laut",
      "C": "Pemberian subsidi bahan bakar fosil bagi kendaraan pribadi dan penghapusan kewajiban reklamasi lahan pascatambang",
      "D": "Peningkatan pembukaan lahan gambut untuk perkebunan monokultur berskala besar yang didukung pembangkit listrik tenaga batu bara",
      "E": "Penggantian seluruh kawasan hutan lindung dengan kawasan permukiman padat penduduk untuk mendorong pertumbuhan konsumsi energi"
    },
    "jawaban": "A",
    "pembahasan": "Pembangunan rendah karbon (Low Carbon Development) memadukan perlindungan penyerap karbon alami (moratorium pembukaan gambut dan hutan primer) dengan pengurangan emisi sektor energi dan transportasi (transisi energi surya/panas bumi serta transportasi massal berbasis listrik).",
    "whyRight": "Pembangunan rendah karbon (Low Carbon Development) memadukan perlindungan penyerap karbon alami (moratorium pembukaan gambut dan hutan primer) dengan pengurangan emisi sektor energi dan transportasi (transisi energi surya/panas bumi serta transportasi massal berbasis listrik)."
  },
  {
    "id": 112,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Dalam kerangka Masyarakat 5.0, teknologi finansial (fintech) dan sistem pembayaran digital inklusif diperluas hingga ke pelaku usaha mikro, petani, dan nelayan di wilayah perdesaan yang sebelumnya tidak terjangkau layanan perbankan konvensional (unbanked).",
    "pertanyaan": "Dampak utama inklusi keuangan digital tersebut terhadap pemberdayaan ekonomi masyarakat perdesaan adalah...",
    "pilihan": {
      "A": "Memusatkan seluruh perputaran uang masyarakat desa ke bank-bank luar negeri tanpa memberikan manfaat bagi ekonomi lokal",
      "B": "Mempermudah akses permodalan usaha mikro, mempercepat transaksi pemasaran produk lokal, dan mengurangi ketergantungan warga pada pinjaman informal berbunga tinggi",
      "C": "Meningkatkan biaya administrasi transaksi harian sehingga keuntungan pelaku usaha mikro di desa menyusut drastis",
      "D": "Memaksa seluruh pedagang pasar tradisional menutup usahanya karena transaksi tunai dilarang sepenuhnya di wilayah perdesaan",
      "E": "Menghilangkan kebutuhan masyarakat desa terhadap hasil produksi pertanian dan perikanan karena seluruh kebutuhan pangan terpenuhi secara digital"
    },
    "jawaban": "B",
    "pembahasan": "Inklusi keuangan digital bagi pelaku usaha mikro, petani, dan nelayan desa mempermudah pencatatan transaksi, memperluas akses permodalan resmi yang aman, mempercepat pembayaran hasil panen/tangkapan, serta membebaskan warga desa dari jeratan rentenir berbunga tinggi.",
    "whyRight": "Inklusi keuangan digital bagi pelaku usaha mikro, petani, dan nelayan desa mempermudah pencatatan transaksi, memperluas akses permodalan resmi yang aman, mempercepat pembayaran hasil panen/tangkapan, serta membebaskan warga desa dari jeratan rentenir berbunga tinggi."
  },
  {
    "id": 113,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Pemanfaatan teknologi Digital Twin (kembaran digital) dalam perencanaan tata kota memungkinkan perencana wilayah membuat replika virtual tiga dimensi suatu kota yang terhubung dengan data sensor lalu lintas, konsumsi energi, dan hidrologi secara waktu nyata.",
    "pertanyaan": "Keunggulan utama penggunaan teknologi Digital Twin bagi pengambilan keputusan tata ruang perkotaan adalah...",
    "pilihan": {
      "A": "Menghapus kewajiban pemerintah kota untuk melakukan konsultasi publik dengan masyarakat terdampak pembangunan",
      "B": "Mengurangi kebutuhan tenaga ahli geografi dan perencanaan wilayah karena kota dapat mengatur tata ruangnya sendiri tanpa manusia",
      "C": "Memungkinkan simulasi skenario dampak pembangunan gedung baru, rekayasa lalu lintas, atau antisipasi banjir sebelum proyek fisik benar-benar dibangun di lapangan",
      "D": "Menjamin bahwa suatu kota tidak akan pernah mengalami gempa bumi maupun perubahan iklim global di masa depan",
      "E": "Menggantikan seluruh kebutuhan pembangunan infrastruktur fisik di dunia nyata sehingga warga kota cukup tinggal di dalam simulasi komputer"
    },
    "jawaban": "C",
    "pembahasan": "Teknologi Digital Twin (kembaran digital) memungkinkan perencana wilayah melakukan simulasi dampak tata ruang—seperti pengaruh pembangunan gedung tinggi terhadap kemacetan lalu lintas, aliran angin, atau genangan banjir—di dunia virtual sebelum proyek fisik dibangun, sehingga meminimalkan kesalahan perencanaan.",
    "whyRight": "Teknologi Digital Twin (kembaran digital) memungkinkan perencana wilayah melakukan simulasi dampak tata ruang—seperti pengaruh pembangunan gedung tinggi terhadap kemacetan lalu lintas, aliran angin, atau genangan banjir—di dunia virtual sebelum proyek fisik dibangun, sehingga meminimalkan kesalahan perencanaan."
  },
  {
    "id": 114,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Sebuah kabupaten pesisir mengembangkan konsep Ekonomi Biru dengan menetapkan zonasi perairan yang memisahkan secara jelas antara zona inti konservasi terumbu karang, zona perikanan tangkap berkelanjutan bagi nelayan tradisional, zona budi daya rumput laut, dan jalur pelayaran.",
    "pertanyaan": "Alasan utama penataan zonasi ruang laut tersebut mampu menjaga keberlanjutan ekonomi dan ekologi wilayah pesisir adalah...",
    "pilihan": {
      "A": "Zona inti konservasi berfungsi sebagai daerah pemijahan alami (spawning ground) yang menjaga kelimpahan stok ikan di zona tangkap nelayan secara berkelanjutan",
      "B": "Penggabungan jalur pelayaran kapal tanker dengan zona budi daya rumput laut mempercepat pertumbuhan ekosistem terumbu karang alami",
      "C": "Penetapan zona konservasi bertujuan melarang seluruh masyarakat pesisir memanfaatkan sumber daya laut untuk memenuhi kebutuhan pangan",
      "D": "Perikanan tangkap berkelanjutan mewajibkan penggunaan pukat harimau berukuran raksasa agar hasil tangkapan meningkat dalam satu hari",
      "E": "Ekonomi biru berfokus pada penambangan pasir laut secara besar-besaran untuk memperluas daratan pulau-pulau kecil"
    },
    "jawaban": "A",
    "pembahasan": "Dalam konsep Ekonomi Biru, zona inti konservasi terumbu karang berperan sebagai daerah pemijahan dan pembesaran alami (spawning and nursery ground) bagi berbagai spesies ikan. Kelestarian zona inti ini secara ekologis akan melimpahkan stok ikan ke zona perikanan tangkap nelayan di sekitarnya secara berkelanjutan.",
    "whyRight": "Dalam konsep Ekonomi Biru, zona inti konservasi terumbu karang berperan sebagai daerah pemijahan dan pembesaran alami (spawning and nursery ground) bagi berbagai spesies ikan. Kelestarian zona inti ini secara ekologis akan melimpahkan stok ikan ke zona perikanan tangkap nelayan di sekitarnya secara berkelanjutan."
  },
  {
    "id": 115,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Salah satu tantangan besar dalam mewujudkan Masyarakat 5.0 di negara berkembang seperti Indonesia adalah kesenjangan digital (digital divide) antara wilayah perkotaan besar dengan wilayah perdesaan maupun kawasan terluar.",
    "pertanyaan": "Langkah komprehensif yang paling tepat untuk mengatasi kesenjangan digital tersebut agar transformasi Masyarakat 5.0 berjalan inklusif adalah...",
    "pilihan": {
      "A": "Membatasi pengembangan teknologi kecerdasan buatan dan internet cepat hanya di pulau-pulau yang sudah memiliki pendapatan per kapita tinggi",
      "B": "Menghentikan seluruh program digitalisasi pelayanan publik pemerintah agar masyarakat perkotaan dan perdesaan sama-sama menggunakan layanan manual",
      "C": "Menyerahkan seluruh pembangunan jaringan telekomunikasi di daerah terpencil sepenuhnya kepada mekanisme pasar bebas tanpa subsidi pemerintah",
      "D": "Memeratakan pembangunan infrastruktur jaringan telekomunikasi hingga wilayah terluar sekaligus meningkatkan literasi digital dan keamanan siber masyarakat secara merata",
      "E": "Membagikan perangkat gawai mahal secara massal ke daerah terpencil tanpa membangun menara pemancar sinyal maupun jaringan listrik"
    },
    "jawaban": "D",
    "pembahasan": "Mengatasi kesenjangan digital (digital divide) memerlukan pendekatan dua sisi secara bersamaan: pemerataan infrastruktur fisik jaringan telekomunikasi dan listrik hingga wilayah terluar (3T), serta peningkatan literasi digital dan kesadaran keamanan siber masyarakat agar teknologi dimanfaatkan secara produktif.",
    "whyRight": "Mengatasi kesenjangan digital (digital divide) memerlukan pendekatan dua sisi secara bersamaan: pemerataan infrastruktur fisik jaringan telekomunikasi dan listrik hingga wilayah terluar (3T), serta peningkatan literasi digital dan kesadaran keamanan siber masyarakat agar teknologi dimanfaatkan secara produktif."
  },
  {
    "id": 116,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Dalam rantai pasok komoditas ekspor seperti kopi, kakao, dan kelapa sawit, penerapan teknologi blockchain mulai digunakan untuk mencatat jejak asal-usul produk (traceability) dari kebun petani hingga ke konsumen akhir.",
    "pertanyaan": "Manfaat strategis penerapan teknologi blockchain terhadap keberlanjutan lingkungan dan daya saing produk perkebunan wilayah adalah...",
    "pilihan": {
      "A": "Meningkatkan jumlah perantara perdagangan (tengkulak) dalam rantai distribusi sehingga harga jual di tingkat petani menjadi lebih rendah",
      "B": "Membuktikan secara transparan bahwa komoditas dihasilkan secara legal dan bebas dari deforestasi kawasan hutan lindung sehingga memenuhi standar pasar global",
      "C": "Menggantikan proses budi daya tanaman di kebun dengan produksi biji kopi sintetis yang dicetak menggunakan komputer",
      "D": "Menyembunyikan lokasi asal kebun perkebunan agar perusahaan bebas membuka lahan baru di dalam kawasan taman nasional",
      "E": "Menghapus kewajiban sertifikasi kelestarian lingkungan bagi seluruh perusahaan perkebunan skala besar"
    },
    "jawaban": "B",
    "pembahasan": "Teknologi blockchain mencatat seluruh riwayat rantai pasok komoditas secara transparan dan tidak dapat dimanipulasi, sehingga produsen dapat membuktikan secara sah bahwa kopi, kakao, atau sawit dihasilkan secara legal tanpa merambah kawasan hutan lindung (deforestation-free), yang menjadi syarat utama pasar global.",
    "whyRight": "Teknologi blockchain mencatat seluruh riwayat rantai pasok komoditas secara transparan dan tidak dapat dimanipulasi, sehingga produsen dapat membuktikan secara sah bahwa kopi, kakao, atau sawit dihasilkan secara legal tanpa merambah kawasan hutan lindung (deforestation-free), yang menjadi syarat utama pasar global."
  },
  {
    "id": 117,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Pembangunan infrastruktur jalan tol yang menghubungkan antarkota sering kali mempercepat waktu tempuh perjalanan, namun dapat mematikan usaha mikro dan kuliner lokal di sepanjang jalan arteri lama apabila tidak disertai strategi integrasi wilayah.",
    "pertanyaan": "Kebijakan pengembangan wilayah yang paling efektif untuk menjaga kelangsungan ekonomi lokal di sekitar koridor jalan tol baru adalah...",
    "pilihan": {
      "A": "Membangun akses gerbang keluar (exit toll) yang terhubung dengan sentra ekonomi lokal serta mengalokasikan ruang strategis di rest area khusus bagi UMKM daerah setempat",
      "B": "Menutup seluruh jalan arteri lama agar seluruh kendaraan lokal maupun jarak jauh terpaksa membayar tarif jalan tol setiap hari",
      "C": "Membangun jalan tol tanpa satu pun pintu keluar di sepanjang wilayah kabupaten agar kendaraan melaju tanpa berhenti menuju ibu kota",
      "D": "Menggusur seluruh pasar tradisional di sekitar jalan arteri lama untuk dijadikan lahan parkir kendaraan logistik berat",
      "E": "Melarang seluruh pelaku UMKM lokal berjualan di kawasan rest area jalan tol dan hanya mengizinkan waralaba makanan asing beroperasi"
    },
    "jawaban": "A",
    "pembahasan": "Agar pembangunan jalan tol tidak mematikan ekonomi lokal di sepanjang jalan arteri lama, pemerintah perlu membangun akses gerbang keluar (exit toll) yang terhubung ke sentra ekonomi lokal serta menyediakan ruang strategis yang terjangkau bagi UMKM dan kuliner khas daerah di kawasan rest area.",
    "whyRight": "Agar pembangunan jalan tol tidak mematikan ekonomi lokal di sepanjang jalan arteri lama, pemerintah perlu membangun akses gerbang keluar (exit toll) yang terhubung ke sentra ekonomi lokal serta menyediakan ruang strategis yang terjangkau bagi UMKM dan kuliner khas daerah di kawasan rest area."
  },
  {
    "id": 118,
    "level": "Sedang",
    "topik": "Masyarakat 5.0",
    "narasi": "Konsep 'Smart Village' (Desa Cerdas) merupakan turunan operasional dari gagasan Masyarakat 5.0 pada skala wilayah perdesaan yang memadukan potensi kearifan lokal dengan pemanfaatan teknologi informasi.",
    "pertanyaan": "Indikator keberhasilan pengembangan Desa Cerdas yang mencerminkan keseimbangan antara kemajuan teknologi dan pemberdayaan masyarakat desa adalah...",
    "pilihan": {
      "A": "Penggunaan aplikasi digital hanya untuk permainan daring tanpa memberikan dampak pada peningkatan pelayanan publik dan ekonomi warga",
      "B": "Ketergantungan penuh warga desa terhadap impor pangan dari kota besar karena tidak ada lagi pemuda yang mau mengelola potensi lokal",
      "C": "Transparansi tata kelola dana desa berbasis digital, pemasaran produk unggulan BUMDes ke pasar luas, serta pelestarian budaya dan lingkungan desa secara partisipatif",
      "D": "Berubahnya seluruh lahan pertanian desa menjadi kawasan perkantoran bertingkat dan hilangnya lembaga adat serta gotong royong warga",
      "E": "Penyerahan seluruh aset tanah kas desa kepada perusahaan teknologi swasta sebagai imbalan pemasangan jaringan internet gratis"
    },
    "jawaban": "C",
    "pembahasan": "Desa Cerdas (Smart Village) dalam kerangka Masyarakat 5.0 memadukan inovasi digital dengan pemberdayaan komunitas: meningkatkan transparansi tata kelola pemerintahan/dana desa, memperluas pemasaran produk BUMDes melalui e-commerce, serta menjaga kearifan budaya dan lingkungan desa secara partisipatif.",
    "whyRight": "Desa Cerdas (Smart Village) dalam kerangka Masyarakat 5.0 memadukan inovasi digital dengan pemberdayaan komunitas: meningkatkan transparansi tata kelola pemerintahan/dana desa, memperluas pemasaran produk BUMDes melalui e-commerce, serta menjaga kearifan budaya dan lingkungan desa secara partisipatif."
  },
  {
    "id": 119,
    "level": "Sedang",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Automasi dan penggunaan robotika dalam sektor manufaktur dan logistik berpotensi menggeser jenis pekerjaan yang bersifat rutin dan berulang, namun secara bersamaan menciptakan kebutuhan jenis pekerjaan baru.",
    "pertanyaan": "Strategi adaptasi pembangunan sumber daya manusia yang paling relevan bagi wilayah dengan bonus demografi besar dalam menghadapi pergeseran pasar kerja tersebut adalah...",
    "pilihan": {
      "A": "Mempertahankan kurikulum pendidikan yang hanya berfokus pada hafalan prosedural manual tanpa pengenalan teknologi informasi",
      "B": "Melarang perusahaan memanfaatkan teknologi otomasi dan mewajibkan penggunaan peralatan kerja manual abad ke-19",
      "C": "Mengintegrasikan keterampilan berpikir kritis, pemecahan masalah kompleks, literasi data, dan kewirausahaan kreatif ke dalam sistem pendidikan formal maupun pelatihan kerja",
      "D": "Mengurangi kuota pendidikan menengah dan tinggi agar angkatan kerja muda segera masuk ke sektor pekerjaan kasar berupah rendah",
      "E": "Memusatkan seluruh balai latihan kerja hanya di satu provinsi dan menutup akses pelatihan bagi pencari kerja di luar daerah"
    },
    "jawaban": "C",
    "pembahasan": "Otomatisasi memang menggantikan pekerjaan fisik yang berulang, tetapi meningkatkan permintaan terhadap keahlian yang tidak mudah digantikan mesin. Oleh karena itu, wilayah dengan bonus demografi harus memperkuat pendidikan berbasis berpikir kritis, pemecahan masalah kompleks, literasi data, dan kewirausahaan kreatif.",
    "whyRight": "Otomatisasi memang menggantikan pekerjaan fisik yang berulang, tetapi meningkatkan permintaan terhadap keahlian yang tidak mudah digantikan mesin. Oleh karena itu, wilayah dengan bonus demografi harus memperkuat pendidikan berbasis berpikir kritis, pemecahan masalah kompleks, literasi data, dan kewirausahaan kreatif."
  },
  {
    "id": 120,
    "level": "Sedang",
    "topik": "Pembangunan Wilayah",
    "narasi": "Dalam evaluasi pembangunan wilayah berkelanjutan, sering ditemukan fenomena 'pertumbuhan tanpa pemerataan' di mana kekayaan alam suatu daerah menghasilkan nilai ekonomi besar tetapi tingkat kemiskinan penduduk lokal tetap tinggi.",
    "pertanyaan": "Mekanisme kebijakan pembangunan daerah yang paling tepat untuk mengubah kekayaan sumber daya alam menjadi kesejahteraan inklusif masyarakat lokal adalah...",
    "pilihan": {
      "A": "Mengekspor seluruh bahan mentah hasil tambang dan perkebunan secara langsung ke luar negeri tanpa proses pengolahan di dalam negeri",
      "B": "Menghapus kewajiban tanggung jawab sosial dan lingkungan perusahaan (CSR) agar biaya operasional investasi menjadi seminimal mungkin",
      "C": "Mendatangkan seluruh tenaga kerja operasional maupun manajerial dari luar daerah tanpa memberikan pelatihan kepada masyarakat lokal",
      "D": "Membagikan seluruh pendapatan daerah dalam bentuk bantuan tunai habis pakai tanpa membangun infrastruktur pendidikan maupun layanan kesehatan",
      "E": "Pengembangan industri hilirisasi di daerah penghasil, kemitraan rantai pasok dengan pengusaha lokal, serta alokasi dana bagi hasil untuk pendidikan dan kesehatan warga setempat"
    },
    "jawaban": "E",
    "pembahasan": "Untuk mengubah kekayaan sumber daya alam menjadi kesejahteraan inklusif masyarakat lokal (menghindari fenomena pertumbuhan tanpa pemerataan), pemerintah perlu mendorong hilirisasi industri di daerah penghasil, mewajibkan kemitraan rantai pasok dengan pengusaha lokal, dan mengalokasikan dana bagi hasil untuk pendidikan serta kesehatan warga setempat.",
    "whyRight": "Untuk mengubah kekayaan sumber daya alam menjadi kesejahteraan inklusif masyarakat lokal (menghindari fenomena pertumbuhan tanpa pemerataan), pemerintah perlu mendorong hilirisasi industri di daerah penghasil, mewajibkan kemitraan rantai pasok dengan pengusaha lokal, dan mengalokasikan dana bagi hasil untuk pendidikan serta kesehatan warga setempat."
  },
  {
    "id": 121,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Sebuah provinsi kepulauan yang memiliki potensi besar pada sektor perikanan tangkap, pariwisata bahari, dan perkebunan rempah mengalami ketertinggalan pertumbuhan ekonomi dibandingkan provinsi-provinsi di Pulau Jawa. Kendala utamanya adalah tingginya biaya logistik antarpulau (high logistics cost), ketimpangan infrastruktur digital, serta rendahnya kapasitas pengolahan pascapanen di tingkat lokal.",
    "pertanyaan": "Rancangan strategi transformasi wilayah terpadu yang memadukan prinsip Revolusi Industri 4.0 dan konektivitas maritim untuk provinsi tersebut adalah...",
    "pilihan": {
      "A": "Menunda seluruh program digitalisasi UMKM dan logistik maritim hingga tingkat kepadatan penduduk provinsi kepulauan tersebut menyamai kepadatan penduduk Pulau Jawa",
      "B": "Mengembangkan kawasan industri manufaktur berat berbasis batu bara di seluruh pulau kecil untuk menggantikan sektor perikanan dan perkebunan rempah tradisional",
      "C": "Memusatkan seluruh anggaran provinsi untuk membangun jalan tol darat di pulau utama dan menghentikan seluruh subsidi pelayaran perintis menuju pulau-pulau kecil penghasil komoditas",
      "D": "Membangun hub logistik maritim terintegrasi dengan sistem pelacakan rantai pasok digital, fasilitas cold storage bertenaga surya di sentra produksi, serta platform perdagangan digital yang menghubungkan langsung nelayan dan petani dengan pasar nasional maupun ekspor",
      "E": "Mewajibkan seluruh nelayan dan petani menjual hasil panen mentahnya kepada satu perusahaan monopoli terpusat di Pulau Jawa agar biaya pengolahan di daerah dapat dihilangkan"
    },
    "jawaban": "D",
    "pembahasan": "Transformasi wilayah kepulauan membutuhkan sinergi antara infrastruktur fisik dan digital era 4.0: membangun hub logistik maritim yang terintegrasi dengan pelacakan rantai pasok digital, menyediakan cold storage bertenaga surya di sentra produksi perikanan/rempah untuk menjaga mutu, serta menghadirkan platform niaga digital yang memotong rantai tengkulak.",
    "whyRight": "Transformasi wilayah kepulauan membutuhkan sinergi antara infrastruktur fisik dan digital era 4.0: membangun hub logistik maritim yang terintegrasi dengan pelacakan rantai pasok digital, menyediakan cold storage bertenaga surya di sentra produksi perikanan/rempah untuk menjaga mutu, serta menghadirkan platform niaga digital yang memotong rantai tengkulak."
  },
  {
    "id": 122,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Dalam wacana pengembangan kota cerdas (Smart City) menuju Masyarakat 5.0, beberapa pengamat mengkritik bahwa banyak kota di negara berkembang terjebak pada pendekatan 'techno-centric'—yakni membeli perangkat lunak canggih, kamera pengawas, dan pusat komando digital berbiaya mahal—namun gagal menyelesaikan masalah mendasar warga seperti banjir, kemacetan transportasi publik, dan ketimpangan akses ruang hijau.",
    "pertanyaan": "Evaluasi kritis yang paling tepat terhadap fenomena kegagalan implementasi Smart City pada kasus tersebut adalah...",
    "pilihan": {
      "A": "Kegagalan tersebut disebabkan oleh terlalu banyaknya partisipasi masyarakat dalam perencanaan kota sehingga anggaran pemerintah habis untuk kegiatan musyawarah warga",
      "B": "Solusi terbaik untuk mewujudkan Masyarakat 5.0 adalah mengganti seluruh jaringan pipa air bersih dan transportasi massal fisik dengan aplikasi layanan warga di ponsel pintar",
      "C": "Teknologi digital hanyalah instrumen pendukung sehingga tanpa pembenahan tata ruang fisik, integrasi transportasi massal, dan keberpihakan kebijakan pada kebutuhan dasar warga, kota cerdas hanya menjadi etalase teknologi yang tidak meningkatkan kualitas hidup",
      "D": "Pembangunan ruang terbuka hijau dan sistem drainase perkotaan tidak memiliki keterkaitan dengan konsep kota cerdas karena keduanya termasuk teknologi tradisional",
      "E": "Konsep Smart City dan Masyarakat 5.0 memang tidak dirancang untuk menyelesaikan permasalahan lingkungan fisik dan sosial perkotaan melainkan hanya untuk meningkatkan pendapatan perusahaan perangkat lunak"
    },
    "jawaban": "C",
    "pembahasan": "Banyak proyek Smart City terjebak pada pendekatan 'techno-centric' yang hanya membeli perangkat digital mahal tanpa membenahi masalah struktural ruang kota. Dalam paradigma Masyarakat 5.0, teknologi hanyalah alat bantu yang harus dipadukan dengan pembenahan tata ruang fisik, drainase, transportasi massal, dan ruang hijau demi kualitas hidup warga.",
    "whyRight": "Banyak proyek Smart City terjebak pada pendekatan 'techno-centric' yang hanya membeli perangkat digital mahal tanpa membenahi masalah struktural ruang kota. Dalam paradigma Masyarakat 5.0, teknologi hanyalah alat bantu yang harus dipadukan dengan pembenahan tata ruang fisik, drainase, transportasi massal, dan ruang hijau demi kualitas hidup warga."
  },
  {
    "id": 123,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Perhatikan dinamika tiga indikator utama pada suatu wilayah kabupaten selama periode 2018–2025:\n1) PDRB per kapita meningkat sebesar 42 persen didorong oleh ekspansi perkebunan monokultur dan pertambangan terbuka.\n2) Indeks Pembangunan Manusia (IPM) meningkat moderat dari 68,2 menjadi 70,5.\n3) Indeks Kualitas Lingkungan Hidup (IKLH) turun tajam dari 74,0 menjadi 56,8 disertai meningkatnya frekuensi banjir bandang dan penurunan debit air sungai pada musim kemarau.",
    "pertanyaan": "Sintesis paling komprehensif mengenai trajektori pembangunan wilayah kabupaten tersebut berdasarkan kerangka pembangunan berkelanjutan adalah...",
    "pilihan": {
      "A": "Kenaikan frekuensi banjir bandang dan kekeringan tidak memiliki hubungan dengan ekspansi pertambangan terbuka melainkan sepenuhnya disebabkan oleh peningkatan angka IPM masyarakat",
      "B": "Wilayah tersebut mengalami pertumbuhan ekonomi semu berbasis ekstraksi sumber daya (unsustainable growth) karena mengorbankan modal alam dan daya dukung ekologis yang justru akan mengancam keberlanjutan ekonomi dan keselamatan warga di masa depan",
      "C": "Wilayah tersebut telah mencapai keberhasilan pembangunan berkelanjutan yang ideal karena kenaikan PDRB per kapita dan IPM secara otomatis mengompensasi penurunan kualitas lingkungan hidup",
      "D": "Penurunan tajam Indeks Kualitas Lingkungan Hidup merupakan indikator positif yang menunjukkan bahwa seluruh lahan tidak produktif telah berhasil dimaksimalkan untuk pertumbuhan industri",
      "E": "Strategi terbaik bagi pemerintah kabupaten adalah mempercepat pembukaan sisa hutan lindung untuk meningkatkan laju kenaikan PDRB per kapita hingga 100 persen"
    },
    "jawaban": "B",
    "pembahasan": "Lonjakan PDRB per kapita sebesar 42 persen yang disertai anjloknya Indeks Kualitas Lingkungan Hidup (IKLH) dari 74,0 menjadi 56,8 serta meningkatnya banjir bandang menunjukkan pola pertumbuhan ekonomi semu berbasis ekstraksi sumber daya (unsustainable growth). Kerusakan modal alam tersebut pada akhirnya akan memicu biaya pemulihan bencana yang mahal dan mengancam keberlanjutan ekonomi wilayah.",
    "whyRight": "Lonjakan PDRB per kapita sebesar 42 persen yang disertai anjloknya Indeks Kualitas Lingkungan Hidup (IKLH) dari 74,0 menjadi 56,8 serta meningkatnya banjir bandang menunjukkan pola pertumbuhan ekonomi semu berbasis ekstraksi sumber daya (unsustainable growth). Kerusakan modal alam tersebut pada akhirnya akan memicu biaya pemulihan bencana yang mahal dan mengancam keberlanjutan ekonomi wilayah."
  },
  {
    "id": 124,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Penerapan otomatisasi berbasis kecerdasan buatan dan robotika dalam industri manufaktur global memicu fenomena 'reshoring'—yaitu kembalinya pabrik-pabrik perusahaan multinasional dari negara berkembang berupah buruh rendah menuju negara asal mereka yang berteknologi tinggi karena biaya tenaga kerja tidak lagi menjadi faktor penentu utama lokasi industri.",
    "pertanyaan": "Analisis implikasi geostrategis dan geoekonomi fenomena reshoring tersebut bagi strategi industrialisasi negara berkembang seperti Indonesia adalah...",
    "pilihan": {
      "A": "Fenomena reshoring membuktikan bahwa teknologi otomasi Revolusi Industri 4.0 hanya berdampak pada sektor pertanian subsisten dan tidak memengaruhi peta lokasi industri manufaktur dunia",
      "B": "Strategi terbaik bagi negara berkembang adalah menutup diri dari perdagangan internasional dan menghentikan seluruh kerja sama transfer teknologi dengan negara-negara industri maju",
      "C": "Negara berkembang harus menurunkan standar upah minimum pekerja hingga mendekati nol serta menghapus seluruh perlindungan lingkungan agar perusahaan multinasional batal melakukan reshoring",
      "D": "Negara berkembang harus menghentikan seluruh program hilirisasi mineral dan kembali mengekspor bahan mentah secara utuh karena industri pengolahan tidak lagi dibutuhkan dunia",
      "E": "Negara berkembang tidak lagi dapat mengandalkan keunggulan komparatif upah buruh murah semata, melainkan harus membangun ekosistem inovasi teknologi, hilirisasi sumber daya alam bernilai tambah tinggi, dan kualitas SDM unggul agar tetap kompetitif dalam rantai pasok global"
    },
    "jawaban": "E",
    "pembahasan": "Fenomena reshoring membuktikan bahwa otomatisasi dan robotika membuat keunggulan upah buruh murah di negara berkembang tidak lagi menjadi daya tarik utama investasi manufaktur. Negara berkembang seperti Indonesia harus bertransformasi membangun ekosistem inovasi teknologi, hilirisasi sumber daya bernilai tambah tinggi, dan peningkatan kualitas SDM terampil.",
    "whyRight": "Fenomena reshoring membuktikan bahwa otomatisasi dan robotika membuat keunggulan upah buruh murah di negara berkembang tidak lagi menjadi daya tarik utama investasi manufaktur. Negara berkembang seperti Indonesia harus bertransformasi membangun ekosistem inovasi teknologi, hilirisasi sumber daya bernilai tambah tinggi, dan peningkatan kualitas SDM terampil."
  },
  {
    "id": 125,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Sebuah daerah pegunungan yang menjadi sentra produksi kopi spesialti menghadapi tantangan perubahan iklim berupa bergesernya zona kesesuaian ketinggian tanaman kopi akibat kenaikan suhu rata-rata permukaan bumi, serta rendahnya regenerasi petani muda.",
    "pertanyaan": "Rancangan intervensi wilayah berbasis Masyarakat 5.0 yang memadukan sains geografi, teknologi digital, dan pemberdayaan sosial untuk menjaga keberlanjutan sentra kopi tersebut adalah...",
    "pilihan": {
      "A": "Pemetaan mikro-klimat berbasis SIG dan sensor IoT untuk adaptasi varietas kopi tahan suhu hangat, pendampingan agroforestri ramah lingkungan, serta inkubasi wirausaha muda kopi melalui pemasaran digital dan agrowisata edukatif",
      "B": "Pemberian bantuan pupuk kimia sintetis dalam jumlah berlipat ganda tanpa melakukan pemetaan iklim mikro maupun melibatkan generasi muda dalam rantai nilai pascapanen",
      "C": "Pembukaan seluruh kawasan hutan lindung di puncak gunung tertinggi secara serentak untuk memindahkan seluruh kebun kopi ke ketinggian di atas 2.500 mdpl tanpa kajian ekologis",
      "D": "Penggantian seluruh tanaman kopi arabika lokal dengan pabrik manufaktur elektronik berat karena perubahan iklim membuat seluruh sektor pertanian di Indonesia tidak lagi dapat dijalankan",
      "E": "Pelarangan penggunaan teknologi informasi di desa penghasil kopi agar petani muda tidak terpengaruh oleh gaya hidup perkotaan dan tetap bertani secara tradisional"
    },
    "jawaban": "A",
    "pembahasan": "Menghadapi pergeseran zona ketinggian kopi akibat perubahan iklim dan krisis regenerasi petani muda memerlukan pendekatan Masyarakat 5.0 yang utuh: pemetaan mikro-klimat dengan SIG dan sensor IoT untuk adaptasi varietas tahan suhu hangat, penerapan agroforestri konservasi, serta inkubasi wirausaha muda melalui pemasaran digital dan agrowisata.",
    "whyRight": "Menghadapi pergeseran zona ketinggian kopi akibat perubahan iklim dan krisis regenerasi petani muda memerlukan pendekatan Masyarakat 5.0 yang utuh: pemetaan mikro-klimat dengan SIG dan sensor IoT untuk adaptasi varietas tahan suhu hangat, penerapan agroforestri konservasi, serta inkubasi wirausaha muda melalui pemasaran digital dan agrowisata."
  },
  {
    "id": 126,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Konsep 'Donut Economics' (Ekonomi Donat) yang dikembangkan oleh Kate Raworth merumuskan ruang pembangunan manusia yang aman dan adil berada di antara dua batas konsentris: batas dalam berupa fondasi sosial (pangan, air, kesehatan, pendidikan, kesetaraan) dan batas luar berupa pagu ekologis (perubahan iklim, kehilangan keanekaragaman hayati, pencemaran air tawar, perubahan tata guna lahan).",
    "pertanyaan": "Keterkaitan konseptual antara kerangka Ekonomi Donat tersebut dengan perencanaan pembangunan wilayah berkelanjutan di Indonesia adalah...",
    "pilihan": {
      "A": "Batas ekologis hanya relevan diterapkan pada wilayah negara-negara kepulauan kecil dan tidak berlaku bagi negara-negara industri besar dengan luas daratan luas",
      "B": "Fondasi sosial masyarakat seperti pendidikan dan kesehatan baru boleh dibangun setelah seluruh cadangan sumber daya alam tidak terbarukan di wilayah tersebut habis dieksploitasi",
      "C": "Pembangunan wilayah dinyatakan berhasil hanya apabila mampu mengentaskan seluruh penduduk melampaui batas minimum kesejahteraan sosial tanpa melampaui batas daya dukung dan daya tampung ekologis ekosistem lokal maupun global",
      "D": "Kerangka Ekonomi Donat menyarankan penghapusan seluruh kawasan lindung di wilayah perkotaan agar pertumbuhan ekonomi fisik dapat berlangsung tanpa batasan ruang",
      "E": "Pembangunan wilayah harus memaksimalkan eksploitasi pagu ekologis hingga melampaui batas kritis agar seluruh fondasi sosial masyarakat dapat dipenuhi melalui impor barang konsumsi"
    },
    "jawaban": "C",
    "pembahasan": "Kerangka Ekonomi Donat (Donut Economics) dari Kate Raworth menempatkan ruang pembangunan yang aman dan adil di antara fondasi sosial minimum (agar tidak ada warga yang tertinggal dalam kemiskinan) dan batas luar pagu ekologis (agar aktivitas ekonomi tidak melampaui daya dukung lingkungan).",
    "whyRight": "Kerangka Ekonomi Donat (Donut Economics) dari Kate Raworth menempatkan ruang pembangunan yang aman dan adil di antara fondasi sosial minimum (agar tidak ada warga yang tertinggal dalam kemiskinan) dan batas luar pagu ekologis (agar aktivitas ekonomi tidak melampaui daya dukung lingkungan)."
  },
  {
    "id": 127,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Ledakan pembangunan pusat data (data center) berskala raksasa (hyperscale) sebagai tulang punggung kecerdasan buatan dan komputasi awan dalam Revolusi Industri 4.0 memunculkan pertimbangan lokasi geografis yang sangat spesifik, karena fasilitas ini membutuhkan pasokan listrik berkapasitas sangat besar, stabilitas jaringan serat optik, keamanan dari bencana geologis, serta kebutuhan air pendingin yang masif.",
    "pertanyaan": "Evaluasi keruangan yang paling kritis dalam menentukan lokasi pembangunan pusat data hyperscale agar selaras dengan prinsip pembangunan berkelanjutan adalah...",
    "pilihan": {
      "A": "Menempatkannya di wilayah yang aman dari sesar aktif dan banjir, terintegrasi dengan sumber energi baru terbarukan (seperti panas bumi atau tenaga surya), serta menerapkan sistem pendinginan sirkular hemat air agar tidak memicu krisis air warga sekitar",
      "B": "Memusatkan seluruh pembangunan pusat data nasional hanya di pulau-pulau kecil terluar yang belum memiliki jaringan listrik maupun kabel serat optik bawah laut",
      "C": "Membangun pusat data tepat di atas jalur sesar aktif pegunungan dengan mengandalkan pembangkit listrik tenaga batu bara beremisi tinggi demi menekan biaya investasi awal",
      "D": "Menggunakan seluruh cadangan air tanah dangkal masyarakat pedesaan sebagai sistem pendingin terbuka yang langsung dibuang ke sungai dalam kondisi bersuhu tinggi",
      "E": "Menempatkannya di kawasan padat penduduk yang sering mengalami defisit listrik dan krisis air bersih agar dekat dengan pengguna aplikasi media sosial harian"
    },
    "jawaban": "A",
    "pembahasan": "Pusat data hyperscale mengonsumsi energi listrik dan air pendingin dalam jumlah sangat besar serta sensitif terhadap guncangan geologis. Lokasi yang berkelanjutan harus bebas dari jalur sesar aktif dan banjir, terintegrasi dengan pembangkit energi baru terbarukan (panas bumi/surya), serta memakai sistem pendinginan sirkular hemat air.",
    "whyRight": "Pusat data hyperscale mengonsumsi energi listrik dan air pendingin dalam jumlah sangat besar serta sensitif terhadap guncangan geologis. Lokasi yang berkelanjutan harus bebas dari jalur sesar aktif dan banjir, terintegrasi dengan pembangkit energi baru terbarukan (panas bumi/surya), serta memakai sistem pendinginan sirkular hemat air."
  },
  {
    "id": 128,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Dalam transisi menuju Masyarakat 5.0, pemanfaatan big data mobilitas penduduk dari sinyal menara telekomunikasi seluler dan aplikasi transportasi mulai digunakan oleh perencana wilayah untuk memetakan pola komuter harian, mengidentifikasi titik kemacetan kronis, dan merancang rute angkutan umum massal baru.",
    "pertanyaan": "Tantangan etis dan tata kelola spasial utama yang harus dijamin oleh pemerintah dalam pemanfaatan big data mobilitas warga tersebut adalah...",
    "pilihan": {
      "A": "Penggunaan data mobilitas warga untuk membatasi hak berpindah penduduk dari wilayah perdesaan menuju kawasan perkotaan yang memiliki fasilitas pendidikan lebih baik",
      "B": "Pemusatan rute transportasi publik hanya pada kawasan yang penghuninya menggunakan telepon seluler pintar berharga mahal",
      "C": "Penjualan data lokasi pergerakan harian setiap individu warga secara terbuka kepada perusahaan asuransi dan periklanan komersial untuk menambah kas pendapatan daerah",
      "D": "Perlindungan privasi dan keamanan data pribadi warga melalui anonimisasi data geospasial secara ketat serta jaminan bahwa hasil analisis digunakan untuk layanan publik yang inklusif bagi seluruh lapisan masyarakat",
      "E": "Penghapusan seluruh survei lapangan langsung dan konsultasi masyarakat karena data sinyal telepon seluler dianggap sudah mewakili seluruh kelompok rentan termasuk yang tidak memiliki gawai"
    },
    "jawaban": "D",
    "pembahasan": "Pemanfaatan big data mobilitas warga dari sinyal telekomunikasi untuk perencanaan kota membawa risiko pelanggaran privasi dan bias data (karena kelompok rentan tertentu mungkin tidak memiliki gawai). Oleh sebab itu, pemerintah wajib menjamin anonimisasi data pribadi secara ketat serta melengkapinya dengan pendekatan inklusif bagi seluruh lapisan masyarakat.",
    "whyRight": "Pemanfaatan big data mobilitas warga dari sinyal telekomunikasi untuk perencanaan kota membawa risiko pelanggaran privasi dan bias data (karena kelompok rentan tertentu mungkin tidak memiliki gawai). Oleh sebab itu, pemerintah wajib menjamin anonimisasi data pribadi secara ketat serta melengkapinya dengan pendekatan inklusif bagi seluruh lapisan masyarakat."
  },
  {
    "id": 129,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Banyak negara mulai beralih dari indikator Produk Domestik Bruto (PDB) konvensional menuju 'Green GDP' (PDB Hijau) dalam mengevaluasi kinerja pembangunan wilayah dan nasional.",
    "pertanyaan": "Perbedaan fundamental dalam perhitungan Green GDP dibandingkan PDB konvensional yang sangat berdampak pada penilaian kinerja wilayah penghasil sumber daya alam adalah...",
    "pilihan": {
      "A": "Green GDP mengurangkan nilai penyusutan sumber daya alam dan biaya kerusakan lingkungan (eksternalitas negatif) dari total nilai output ekonomi sehingga mencerminkan keberlanjutan kekayaan wilayah secara riil",
      "B": "Green GDP menghapus seluruh komponen belanja kesehatan dan pendidikan masyarakat dari perhitungan kinerja ekonomi pemerintah daerah",
      "C": "Green GDP meningkatkan angka pertumbuhan ekonomi wilayah yang melakukan deforestasi besar-besaran karena penjualan kayu hutan dianggap sebagai pendapatan bersih tanpa biaya ekologis",
      "D": "Green GDP menambahkan seluruh nilai kerugian akibat bencana banjir dan pencemaran limbah industri sebagai komponen penambah pertumbuhan ekonomi daerah",
      "E": "Green GDP hanya menghitung nilai produksi dari sektor pertanian organik dan mengecualikan seluruh kontribusi sektor jasa, pendidikan, serta teknologi informasi"
    },
    "jawaban": "A",
    "pembahasan": "Berbeda dengan PDB konvensional yang hanya menjumlahkan seluruh nilai output ekonomi tanpa menghitung kerusakan lingkungan, Green GDP mengurangkan nilai deplesi (penyusutan) sumber daya alam dan biaya degradasi lingkungan (eksternalitas negatif) sehingga mencerminkan pertumbuhan kekayaan wilayah yang berkelanjutan.",
    "whyRight": "Berbeda dengan PDB konvensional yang hanya menjumlahkan seluruh nilai output ekonomi tanpa menghitung kerusakan lingkungan, Green GDP mengurangkan nilai deplesi (penyusutan) sumber daya alam dan biaya degradasi lingkungan (eksternalitas negatif) sehingga mencerminkan pertumbuhan kekayaan wilayah yang berkelanjutan."
  },
  {
    "id": 130,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Integrasi antara Sistem Informasi Geografis (SIG), kecerdasan buatan (GeoAI), dan citra satelit multitemporal kini memungkinkan pemantauan perubahan tutupan lahan perkotaan dan deteksi dini alih fungsi lahan sawah secara otomatis.",
    "pertanyaan": "Peran strategis teknologi GeoAI tersebut dalam memperkuat penegakan hukum tata ruang wilayah adalah...",
    "pilihan": {
      "A": "Menyediakan bukti geospasial objektif yang cepat dan akurat atas pelanggaran pemanfaatan ruang sebelum bangunan liar berkembang masif dan sulit ditertibkan",
      "B": "Menghapus kebutuhan terhadap verifikasi lapangan (ground check) dan batas persil tanah yang terdaftar di badan pertanahan",
      "C": "Memungkinkan pemilik lahan mengubah status zona hutan lindung menjadi kawasan komersial secara otomatis melalui aplikasi ponsel tanpa persetujuan pemerintah",
      "D": "Menggantikan sepenuhnya peran pengadilan tata usaha negara dan aparat penegak hukum dalam menjatuhkan sanksi pidana pelanggaran tata ruang",
      "E": "Membatasi akses informasi peta tata ruang hanya bagi perusahaan pengembang properti besar agar tidak diketahui oleh masyarakat umum"
    },
    "jawaban": "A",
    "pembahasan": "Integrasi kecerdasan buatan dengan citra satelit multitemporal (GeoAI) mampu mendeteksi perubahan tutupan lahan dan indikasi pelanggaran zonasi tata ruang secara otomatis, cepat, dan objektif, sehingga aparat pemerintah dapat melakukan penertiban dini sebelum pelanggaran bangunan berkembang masif.",
    "whyRight": "Integrasi kecerdasan buatan dengan citra satelit multitemporal (GeoAI) mampu mendeteksi perubahan tutupan lahan dan indikasi pelanggaran zonasi tata ruang secara otomatis, cepat, dan objektif, sehingga aparat pemerintah dapat melakukan penertiban dini sebelum pelanggaran bangunan berkembang masif."
  },
  {
    "id": 131,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Sebuah kabupaten dengan wilayah perdesaan luas mengembangkan platform logistik pertanian kolaboratif yang mengintegrasikan jadwal tanam ribuan petani kecil dengan kebutuhan pasokan bahan pangan hotel, rumah sakit, dan pasar modern di kota terdekat menggunakan algoritma prediksi permintaan.",
    "pertanyaan": "Analisis dampak struktural sistem kolaboratif berbasis Masyarakat 5.0 tersebut terhadap ketahanan ekonomi lokal dan stabilitas wilayah adalah...",
    "pilihan": {
      "A": "Mengurangi pemborosan pangan (food loss) akibat kelebihan pasokan saat panen serentak, menstabilkan pendapatan petani kecil, dan memperpendek rantai distribusi sehingga menurunkan jejak karbon transportasi",
      "B": "Menghilangkan peran koperasi desa dan kelompok tani karena seluruh petani bekerja secara terpisah tanpa koordinasi sosial",
      "C": "Meningkatkan ketergantungan wilayah terhadap impor bahan pangan dari luar negeri karena jadwal tanam petani menjadi terlalu seragam",
      "D": "Menaikkan harga jual bahan pangan di pasar lokal hingga melampaui daya beli masyarakat berpenghasilan rendah",
      "E": "Menciptakan monopoli tunggal oleh jaringan hotel mewah yang memaksa seluruh petani kecil menyerahkan hak kepemilikan tanah pertanian mereka"
    },
    "jawaban": "A",
    "pembahasan": "Platform logistik pertanian kolaboratif yang menyelaraskan jadwal tanam petani dengan prediksi kebutuhan pasar kota mengatasi masalah klasik kelebihan pasokan saat panen raya, menekan pemborosan pangan (food loss), menstabilkan harga di tingkat petani kecil, serta memangkas jarak dan emisi karbon distribusi.",
    "whyRight": "Platform logistik pertanian kolaboratif yang menyelaraskan jadwal tanam petani dengan prediksi kebutuhan pasar kota mengatasi masalah klasik kelebihan pasokan saat panen raya, menekan pemborosan pangan (food loss), menstabilkan harga di tingkat petani kecil, serta memangkas jarak dan emisi karbon distribusi."
  },
  {
    "id": 132,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Transisi energi global menuju energi terbarukan meningkatkan permintaan dunia terhadap mineral kritis seperti nikel, tembaga, bauksit, dan logam tanah jarang untuk komponen baterai kendaraan listrik serta panel surya, yang banyak terdapat di wilayah Indonesia bagian tengah dan timur.",
    "pertanyaan": "Dilema geostrategis dan ekologis utama dalam pengembangan wilayah berbasis hilirisasi mineral kritis tersebut yang harus dikelola secara cermat adalah...",
    "pilihan": {
      "A": "Mengekspor seluruh bijih mineral mentah tanpa pengolahan di dalam negeri agar ekosistem hutan dan pesisir di Indonesia tetap lestari tanpa aktivitas industri sama sekali",
      "B": "Mewujudkan nilai tambah ekonomi hilirisasi dan transfer teknologi di daerah penghasil sekaligus mencegah deforestasi hutan tropis, pencemaran pesisir akibat limbah tailing, serta konflik ruang dengan masyarakat adat",
      "C": "Menggunakan pembangkit listrik tenaga batu bara beremisi tinggi secara eksklusif untuk memproses mineral baterai kendaraan listrik tanpa aturan pengelolaan limbah B3",
      "D": "Memusatkan seluruh pabrik pemurnian mineral (smelter) di Pulau Jawa dan mengangkut jutaan ton bijih mentah melintasi lautan untuk mengurangi biaya investasi di luar Jawa",
      "E": "Menghapus seluruh kawasan konservasi laut dan hutan lindung di sekitar lokasi tambang mineral kritis demi mempercepat target produksi baterai dunia"
    },
    "jawaban": "B",
    "pembahasan": "Hilirisasi mineral kritis (nikel, bauksit, tembaga, logam tanah jarang) memberikan nilai tambah ekonomi strategis bagi Indonesia dalam rantai pasok energi bersih dunia, namun berisiko menimbulkan deforestasi, pencemaran pesisir akibat limbah tailing, dan konflik lahan adat jika tidak dikelola dengan standar lingkungan ketat serta transisi energi bersih.",
    "whyRight": "Hilirisasi mineral kritis (nikel, bauksit, tembaga, logam tanah jarang) memberikan nilai tambah ekonomi strategis bagi Indonesia dalam rantai pasok energi bersih dunia, namun berisiko menimbulkan deforestasi, pencemaran pesisir akibat limbah tailing, dan konflik lahan adat jika tidak dikelola dengan standar lingkungan ketat serta transisi energi bersih."
  },
  {
    "id": 133,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Dalam industri konstruksi dan arsitektur modern era Revolusi Industri 4.0, penerapan Building Information Modeling (BIM) yang terintegrasi dengan data geospasial memungkinkan perancangan bangunan hemat energi yang menyesuaikan orientasi gedung terhadap lintasan matahari, arah angin lokal, dan topografi mikro.",
    "pertanyaan": "Kontribusi penerapan teknologi BIM berbasis analisis geospasial mikro tersebut terhadap mitigasi perubahan iklim di kawasan perkotaan adalah...",
    "pilihan": {
      "A": "Memungkinkan pembangunan gedung pencakar langit di atas zona sempadan sungai tanpa memperhitungkan daya dukung tanah",
      "B": "Menghilangkan kebutuhan terhadap vegetasi peneduh dan ruang terbuka hijau di sekitar kawasan perkantoran modern",
      "C": "Mempercepat pengeringan air tanah dangkal di kawasan perkotaan akibat penggunaan material beton kedap air di seluruh permukaan lahan",
      "D": "Meningkatkan kebutuhan penggunaan pendingin udara berdaya listrik tinggi di seluruh gedung perkantoran karena bangunan dirancang tertutup total dari sirkulasi angin alami",
      "E": "Menurunkan konsumsi energi listrik untuk pendinginan ruangan dan pencahayaan buatan secara signifikan sehingga menekan emisi gas rumah kaca perkotaan serta mengurangi efek pulau bahang (urban heat island)"
    },
    "jawaban": "E",
    "pembahasan": "Building Information Modeling (BIM) yang dipadukan dengan analisis iklim mikro dan geospasial memungkinkan arsitek merancang orientasi bangunan dan ventilasi alami yang optimal terhadap lintasan matahari serta arah angin lokal, sehingga menurunkan kebutuhan listrik pendingin ruangan (AC), mengurangi emisi karbon, dan meredam efek pulau bahang perkotaan (urban heat island).",
    "whyRight": "Building Information Modeling (BIM) yang dipadukan dengan analisis iklim mikro dan geospasial memungkinkan arsitek merancang orientasi bangunan dan ventilasi alami yang optimal terhadap lintasan matahari serta arah angin lokal, sehingga menurunkan kebutuhan listrik pendingin ruangan (AC), mengurangi emisi karbon, dan meredam efek pulau bahang perkotaan (urban heat island)."
  },
  {
    "id": 134,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Penerapan konsep Masyarakat 5.0 di sektor pendidikan tinggi dan riset wilayah mendorong terbentuknya ekosistem 'Living Lab' (Laboratorium Hidup) di mana perguruan tinggi, pemerintah daerah, industri, dan komunitas warga berkolaborasi menguji solusi teknologi tepat guna langsung di lingkungan masyarakat.",
    "pertanyaan": "Keunggulan pendekatan ekosistem Living Lab tersebut dibandingkan model riset laboratorium tertutup konvensional bagi pembangunan wilayah adalah...",
    "pilihan": {
      "A": "Inovasi hanya difokuskan pada teknologi berbiaya sangat mahal yang tidak dapat dipelihara secara mandiri oleh komunitas warga lokal",
      "B": "Masyarakat lokal dijadikan objek eksperimen pasif tanpa dilibatkan dalam perumusan masalah maupun pemanfaatan hasil inovasi yang dikembangkan",
      "C": "Perguruan tinggi menggantikan fungsi pemerintah daerah dalam menerbitkan peraturan daerah dan menarik pajak bumi serta bangunan warga",
      "D": "Inovasi teknologi yang dihasilkan langsung teruji kesesuaiannya dengan kondisi geografis, sosial budaya, dan kebutuhan riil masyarakat setempat sehingga tingkat adopsi dan keberlanjutannya jauh lebih tinggi",
      "E": "Seluruh anggaran pembangunan infrastruktur fisik pemerintah daerah dialihkan sepenuhnya untuk membiayai publikasi jurnal ilmiah internasional tanpa implementasi lapangan"
    },
    "jawaban": "D",
    "pembahasan": "Ekosistem Living Lab melibatkan masyarakat secara langsung dalam merancang dan menguji inovasi di lingkungan kehidupan nyata mereka. Pendekatan ini memastikan solusi teknologi sesuai dengan karakteristik geografis, sosial budaya, dan kemampuan pemeliharaan warga lokal sehingga tingkat adopsinya jauh lebih berkelanjutan.",
    "whyRight": "Ekosistem Living Lab melibatkan masyarakat secara langsung dalam merancang dan menguji inovasi di lingkungan kehidupan nyata mereka. Pendekatan ini memastikan solusi teknologi sesuai dengan karakteristik geografis, sosial budaya, dan kemampuan pemeliharaan warga lokal sehingga tingkat adopsinya jauh lebih berkelanjutan."
  },
  {
    "id": 135,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Dalam kajian geografi pembangunan, konsep 'Resiliensi Wilayah' (Regional Resilience) merujuk pada kemampuan suatu sistem wilayah untuk mengantisipasi, menyerap, beradaptasi, dan pulih secara cepat dari guncangan eksternal seperti krisis ekonomi global, pandemi, maupun bencana alam ekstrem.",
    "pertanyaan": "Karakteristik struktur ekonomi dan keruangan yang membuat suatu wilayah memiliki tingkat resiliensi tinggi terhadap guncangan multidimensi adalah...",
    "pilihan": {
      "A": "Lemahnya koordinasi antarlembaga daerah serta rendahnya tingkat literasi mitigasi bencana dan literasi digital di kalangan masyarakat",
      "B": "Diversifikasi struktur ekonomi lokal, kemandirian rantai pasok pangan dan energi dasar, tata ruang tangguh bencana, serta modal sosial masyarakat yang kuat dan adaptif",
      "C": "Pemusatan seluruh fasilitas logistik, pembangkit listrik, dan pusat pemerintahan pada satu titik dataran rendah pesisir yang rawan tsunami",
      "D": "Spesialisasi ekonomi ekstrem pada satu komoditas ekspor tunggal yang harganya sangat bergantung pada fluktuasi pasar keuangan internasional",
      "E": "Ketergantungan mutlak pada impor bahan pangan pokok dan energi dari luar negeri karena seluruh lahan lokal dialihfungsikan menjadi kawasan properti mewah"
    },
    "jawaban": "B",
    "pembahasan": "Resiliensi wilayah (ketangguhan wilayah) terhadap guncangan ekonomi, pandemi, maupun bencana alam ditentukan oleh struktur ekonomi yang terdiversifikasi (tidak bergantung pada satu sektor), kemandirian rantai pasok pangan dan energi lokal, tata ruang tangguh bencana, serta kohesi sosial masyarakat yang kuat.",
    "whyRight": "Resiliensi wilayah (ketangguhan wilayah) terhadap guncangan ekonomi, pandemi, maupun bencana alam ditentukan oleh struktur ekonomi yang terdiversifikasi (tidak bergantung pada satu sektor), kemandirian rantai pasok pangan dan energi lokal, tata ruang tangguh bencana, serta kohesi sosial masyarakat yang kuat."
  },
  {
    "id": 136,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Perkembangan teknologi kendaraan otonom (autonomous vehicles) dan sistem mobilitas berbagi (Mobility as a Service / MaaS) dalam jangka panjang diprediksi akan mengubah kebutuhan ruang parkir di pusat-pusat kota modern.",
    "pertanyaan": "Peluang transformasi tata ruang perkotaan yang dapat dimanfaatkan oleh perencana kota apabila penggunaan kendaraan pribadi digantikan oleh armada mobilitas berbagi otonom terintegrasi transportasi massal adalah...",
    "pilihan": {
      "A": "Mengonversi lahan-lahan parkir luas di pusat kota menjadi ruang terbuka hijau publik, jalur pedestrian ramah pesepeda, dan hunian vertikal terjangkau bagi warga",
      "B": "Memperluas jalan tol hingga sepuluh lajur di setiap kawasan permukiman bersejarah dengan menggusur taman kota dan bangunan cagar budaya",
      "C": "Membongkar seluruh jalur kereta api komuter dan bus raya terpadu karena seluruh warga kota dapat menggunakan mobil pribadi masing-masing secara bersamaan",
      "D": "Menghapus seluruh zona pejalan kaki di kawasan pusat bisnis karena kendaraan otonom memerlukan seluruh lebar jalan raya untuk beroperasi",
      "E": "Meningkatkan kepadatan tempat parkir bertingkat di seluruh tepi pantai dan bantaran sungai guna menampung kendaraan yang tidak beroperasi"
    },
    "jawaban": "A",
    "pembahasan": "Apabila mobilitas berbagi otonom dan transportasi massal menggantikan dominasi mobil pribadi, kebutuhan ruang parkir yang selama ini menyita luas lahan strategis di pusat kota akan menurun drastis. Lahan bekas parkir tersebut dapat direvitalisasi menjadi ruang terbuka hijau publik, jalur pedestrian/sepeda, dan hunian vertikal terjangkau.",
    "whyRight": "Apabila mobilitas berbagi otonom dan transportasi massal menggantikan dominasi mobil pribadi, kebutuhan ruang parkir yang selama ini menyita luas lahan strategis di pusat kota akan menurun drastis. Lahan bekas parkir tersebut dapat direvitalisasi menjadi ruang terbuka hijau publik, jalur pedestrian/sepeda, dan hunian vertikal terjangkau."
  },
  {
    "id": 137,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Dalam upaya mewujudkan Masyarakat 5.0 yang berkeadilan, sejumlah negara menerapkan kebijakan 'Data Commons' (Tata Kelola Data Bersama) untuk data lingkungan, kualitas udara, risiko bencana, dan transportasi publik.",
    "pertanyaan": "Manfaat strategis keterbukaan data publik tersebut bagi pemberdayaan komunitas warga dan akademisi dalam mengawasi pembangunan wilayah adalah...",
    "pilihan": {
      "A": "Membuka akses bebas bagi peretas untuk mengubah data catatan kependudukan dan rekening perbankan pribadi milik seluruh warga negara",
      "B": "Memungkinkan peneliti, jurnalis, dan komunitas warga melakukan analisis independen terhadap kualitas lingkungan dan efektivitas kebijakan tata ruang sehingga mendorong akuntabilitas publik",
      "C": "Mengurangi transparansi pengelolaan anggaran daerah karena data proyek infrastruktur disembunyikan di balik sistem komputer terenkripsi",
      "D": "Menghilangkan kewajiban instansi pemerintah untuk melakukan pemantauan kualitas lingkungan karena seluruh tugas pengukuran diserahkan kepada warga",
      "E": "Memungkinkan perusahaan swasta mematenkan data curah hujan dan peta kebencanaan nasional sehingga masyarakat harus membayar untuk mengakses informasi peringatan dini"
    },
    "jawaban": "B",
    "pembahasan": "Kebijakan Data Commons (keterbukaan data lingkungan, kualitas udara, kebencanaan, dan transportasi) memberdayakan akademisi, komunitas warga, dan jurnalis untuk melakukan pemantauan independen terhadap efektivitas kebijakan tata ruang dan kualitas lingkungan, sehingga memperkuat akuntabilitas publik dan partisipasi warga.",
    "whyRight": "Kebijakan Data Commons (keterbukaan data lingkungan, kualitas udara, kebencanaan, dan transportasi) memberdayakan akademisi, komunitas warga, dan jurnalis untuk melakukan pemantauan independen terhadap efektivitas kebijakan tata ruang dan kualitas lingkungan, sehingga memperkuat akuntabilitas publik dan partisipasi warga."
  },
  {
    "id": 138,
    "level": "Sulit",
    "topik": "Pembangunan Wilayah",
    "narasi": "Fenomena 'Middle Income Trap' (Jebakan Pendapatan Menengah) terjadi ketika suatu negara atau wilayah berhasil keluar dari tingkat pendapatan rendah berkat pemanfaatan sumber daya alam dan tenaga kerja murah, namun gagal naik ke kelas pendapatan tinggi karena produktivitas dan inovasinya stagnan.",
    "pertanyaan": "Strategi pembangunan wilayah berbasis inovasi dan kualitas manusia yang paling krusial untuk melampaui jebakan pendapatan menengah tersebut adalah...",
    "pilihan": {
      "A": "Mengandalkan utang luar negeri jangka pendek untuk membiayai konsumsi barang mewah tanpa membangun kapasitas produksi domestik",
      "B": "Menekan upah pekerja terdidik serendah mungkin dan mengurangi anggaran pendidikan tinggi demi menarik industri padat karya berteknologi rendah",
      "C": "Mempertahankan dominasi ekspor bahan mentah pertanian dan pertambangan tanpa pengolahan agar biaya investasi industri di dalam negeri tetap rendah",
      "D": "Meningkatkan investasi riset dan pengembangan (R&D), memperkuat keterkaitan antara universitas dan industri lokal, membangun rantai nilai teknologi tinggi, serta memperbaiki kualitas kelembagaan dan tata kelola",
      "E": "Membatasi penggunaan teknologi otomasi dan digitalisasi pada seluruh sektor jasa keuangan, logistik, dan manufaktur nasional"
    },
    "jawaban": "D",
    "pembahasan": "Untuk melampaui jebakan pendapatan menengah (Middle Income Trap), suatu negara tidak dapat lagi mengandalkan eksploitasi sumber daya mentah dan upah murah, melainkan harus meningkatkan investasi riset dan pengembangan (R&D), memperkuat kolaborasi universitas-industri, mengembangkan industri berteknologi tinggi, dan memperbaiki tata kelola kelembagaan.",
    "whyRight": "Untuk melampaui jebakan pendapatan menengah (Middle Income Trap), suatu negara tidak dapat lagi mengandalkan eksploitasi sumber daya mentah dan upah murah, melainkan harus meningkatkan investasi riset dan pengembangan (R&D), memperkuat kolaborasi universitas-industri, mengembangkan industri berteknologi tinggi, dan memperbaiki tata kelola kelembagaan."
  },
  {
    "id": 139,
    "level": "Sulit",
    "topik": "Revolusi Industri 4.0",
    "narasi": "Penggunaan sensor akustik bawah air, citra satelit penginderaan jauh, dan sistem identifikasi otomatis (AIS) berbasis AI dalam pengawasan wilayah laut Indonesia memberikan terobosan besar dalam tata kelola kelautan.",
    "pertanyaan": "Dampak langsung pemanfaatan teknologi geospasial kelautan era Revolusi Industri 4.0 tersebut terhadap kedaulatan dan ekonomi wilayah perairan adalah...",
    "pilihan": {
      "A": "Mendeteksi aktivitas penangkapan ikan ilegal (IUU Fishing) dan pencemaran tumpahan minyak secara waktu nyata sehingga melindungi stok sumber daya ikan bagi nelayan nasional",
      "B": "Menghentikan seluruh aktivitas pelayaran niaga domestik di alur laut kepulauan Indonesia demi menjaga ketenangan sinyal sensor bawah air",
      "C": "Menghapus kebutuhan terhadap kapal patroli penjaga pantai karena pelanggaran wilayah laut dapat dihentikan secara otomatis oleh sinyal satelit dari luar angkasa",
      "D": "Menggantikan seluruh ekosistem terumbu karang alami dengan jaringan kabel sensor bawah laut di sepanjang garis pantai kepulauan",
      "E": "Memungkinkan kapal penangkap ikan asing berukuran raksasa beroperasi bebas di zona ekonomi eksklusif tanpa terdeteksi oleh otoritas maritim"
    },
    "jawaban": "A",
    "pembahasan": "Integrasi sensor akustik bawah air, citra satelit, dan sistem identifikasi otomatis (AIS) berbasis AI memungkinkan otoritas maritim mendeteksi kapal pelaku penangkapan ikan ilegal (IUU Fishing) dan pencemaran minyak secara real-time, sehingga memperkuat kedaulatan perairan dan menjaga kelestarian stok ikan bagi nelayan nasional.",
    "whyRight": "Integrasi sensor akustik bawah air, citra satelit, dan sistem identifikasi otomatis (AIS) berbasis AI memungkinkan otoritas maritim mendeteksi kapal pelaku penangkapan ikan ilegal (IUU Fishing) dan pencemaran minyak secara real-time, sehingga memperkuat kedaulatan perairan dan menjaga kelestarian stok ikan bagi nelayan nasional."
  },
  {
    "id": 140,
    "level": "Sulit",
    "topik": "Masyarakat 5.0",
    "narasi": "Paradigma Masyarakat 5.0 menekankan bahwa kemajuan teknologi tinggi harus berjalan beriringan dengan pelestarian nilai-nilai kemanusiaan, etika, dan keberagaman budaya lokal agar manusia tidak teralienasi oleh mesin.",
    "pertanyaan": "Implementasi konkret yang mencerminkan harmoni antara teknologi canggih dan pelestarian kearifan lokal dalam pembangunan wilayah di Indonesia adalah...",
    "pilihan": {
      "A": "Pelarangan penggunaan internet dan perangkat digital di seluruh kawasan cagar budaya dan desa wisata agar tetap terlihat kuno bagi wisatawan",
      "B": "Penghapusan seluruh mata pelajaran seni budaya dan bahasa daerah di sekolah untuk digantikan sepenuhnya dengan bahasa pemrograman komputer asing",
      "C": "Digitalisasi arsip bahasa daerah, pemetaan partisipatif wilayah adat menggunakan drone dan SIG untuk perlindungan hutan adat, serta pemasaran global produk kerajinan tradisional melalui platform digital",
      "D": "Penggantian seluruh upacara adat dan musyawarah desa dengan sistem pemungutan suara robotik yang menghapus interaksi tatap muka antarwarga",
      "E": "Penggusuran kawasan permukiman adat bersejarah untuk dibangun pusat perbelanjaan modern dan menara telekomunikasi tanpa persetujuan masyarakat adat"
    },
    "jawaban": "C",
    "pembahasan": "Masyarakat 5.0 menyeimbangkan kemajuan teknologi dengan pelestarian identitas budaya. Pemanfaatan drone dan SIG untuk pemetaan partisipatif wilayah adat guna melindungi hutan adat, digitalisasi bahasa daerah, serta pemasaran produk kerajinan tradisional melalui platform digital menunjukkan harmoni nyata antara teknologi tinggi dan kearifan lokal.",
    "whyRight": "Masyarakat 5.0 menyeimbangkan kemajuan teknologi dengan pelestarian identitas budaya. Pemanfaatan drone dan SIG untuk pemetaan partisipatif wilayah adat guna melindungi hutan adat, digitalisasi bahasa daerah, serta pemasaran produk kerajinan tradisional melalui platform digital menunjukkan harmoni nyata antara teknologi tinggi dan kearifan lokal."
  },
  {
    "id": 141,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Kerja sama yang dilakukan antara dua negara yang memiliki kepentingan bersama dalam bidang tertentu, seperti perjanjian perdagangan atau pengelolaan batas wilayah antara Indonesia dan Malaysia, disebut...",
    "pilihan": {
      "A": "Kerja sama subregional",
      "B": "Kerja sama multilateral",
      "C": "Kerja sama lintas benua",
      "D": "Kerja sama bilateral",
      "E": "Kerja sama regional"
    },
    "jawaban": "D",
    "pembahasan": "Kerja sama bilateral adalah bentuk kerja sama internasional yang dilakukan antara dua negara berdaulat untuk mencapai tujuan dan kepentingan bersama di berbagai bidang seperti perdagangan, keamanan batas, maupun kebudayaan.",
    "whyRight": "Kerja sama bilateral adalah bentuk kerja sama internasional yang dilakukan antara dua negara berdaulat untuk mencapai tujuan dan kepentingan bersama di berbagai bidang seperti perdagangan, keamanan batas, maupun kebudayaan."
  },
  {
    "id": 142,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Organisasi kerja sama regional negara-negara di kawasan Asia Tenggara yang didirikan melalui Deklarasi Bangkok pada tanggal 8 Agustus 1967 adalah...",
    "pilihan": {
      "A": "OPEC (Organization of the Petroleum Exporting Countries)",
      "B": "SAARC (South Asian Association for Regional Cooperation)",
      "C": "ASEAN (Association of Southeast Asian Nations)",
      "D": "NAFTA (North American Free Trade Agreement)",
      "E": "APEC (Asia-Pacific Economic Cooperation)"
    },
    "jawaban": "C",
    "pembahasan": "ASEAN (Association of Southeast Asian Nations) didirikan pada tanggal 8 Agustus 1967 di Bangkok, Thailand melalui penandatanganan Deklarasi Bangkok oleh lima negara pendiri: Indonesia, Malaysia, Filipina, Singapura, dan Thailand.",
    "whyRight": "ASEAN (Association of Southeast Asian Nations) didirikan pada tanggal 8 Agustus 1967 di Bangkok, Thailand melalui penandatanganan Deklarasi Bangkok oleh lima negara pendiri: Indonesia, Malaysia, Filipina, Singapura, dan Thailand."
  },
  {
    "id": 143,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Kemampuan dan ketangguhan suatu negara untuk menjamin kelangsungan hidupnya menuju kejayaan bangsa dan negara melalui pengelolaan potensi geografis, demografis, dan sumber daya nasional disebut...",
    "pilihan": {
      "A": "Asimilasi budaya global tunggal",
      "B": "Isolasionisme ekonomi tertutup",
      "C": "Sentralisasi kekuasaan mutlak",
      "D": "Ketahanan nasional (ketahanan wilayah)",
      "E": "Ekspansi teritorial luar negeri"
    },
    "jawaban": "D",
    "pembahasan": "Ketahanan nasional (ketahanan wilayah) adalah kondisi dinamis suatu bangsa yang berisi keuletan dan ketangguhan yang mengandung kemampuan mengembangkan kekuatan nasional dalam menghadapi segala ancaman, tantangan, hambatan, dan gangguan demi menjamin kelangsungan hidup bangsa dan negara.",
    "whyRight": "Ketahanan nasional (ketahanan wilayah) adalah kondisi dinamis suatu bangsa yang berisi keuletan dan ketangguhan yang mengandung kemampuan mengembangkan kekuatan nasional dalam menghadapi segala ancaman, tantangan, hambatan, dan gangguan demi menjamin kelangsungan hidup bangsa dan negara."
  },
  {
    "id": 144,
    "level": "Mudah",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "",
    "pertanyaan": "Secara geografis, posisi silang Indonesia yang sangat strategis dalam jalur perdagangan dan pelayaran dunia berada di antara dua benua dan dua samudra, yaitu...",
    "pilihan": {
      "A": "Benua Asia dan Benua Afrika serta Samudra Atlantik dan Samudra Hindia",
      "B": "Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik",
      "C": "Benua Eropa dan Benua Asia serta Samudra Atlantik dan Samudra Pasifik",
      "D": "Benua Afrika dan Benua Australia serta Samudra Hindia dan Samudra Selatan",
      "E": "Benua Amerika dan Benua Australia serta Samudra Pasifik dan Samudra Arktik"
    },
    "jawaban": "B",
    "pembahasan": "Secara geografis, Indonesia berada pada posisi silang dunia yang sangat strategis karena terletak di antara dua benua (Benua Asia di barat laut dan Benua Australia di tenggara) serta dua samudra (Samudra Hindia di barat-selatan dan Samudra Pasifik di timur-utara).",
    "whyRight": "Secara geografis, Indonesia berada pada posisi silang dunia yang sangat strategis karena terletak di antara dua benua (Benua Asia di barat laut dan Benua Australia di tenggara) serta dua samudra (Samudra Hindia di barat-selatan dan Samudra Pasifik di timur-utara)."
  },
  {
    "id": 145,
    "level": "Mudah",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "",
    "pertanyaan": "Tiga jalur alur laut internasional yang melintasi wilayah perairan Indonesia dan menjadi jalur pelayaran vital perdagangan dunia (ALKI) terdiri atas...",
    "pilihan": {
      "A": "ALKI I (Samudra Hindia–Teluk Tomini), ALKI II (Selat Madura–Laut Bali), dan ALKI III (Selat Berhala–Laut Natuna)",
      "B": "ALKI I (Laut Timor–Laut Arafura), ALKI II (Selat Sunda–Selat Bangka), dan ALKI III (Selat Lombok–Selat Alas)",
      "C": "ALKI I (Selat Malaka–Selat Karimata), ALKI II (Selat Bali–Laut Jawa), dan ALKI III (Selat Makassar–Laut Flores)",
      "D": "ALKI I (Selat Sunda–Laut Natuna), ALKI II (Selat Lombok–Selat Makassar), dan ALKI III (Laut Sawu–Laut Banda–Laut Maluku)",
      "E": "ALKI I (Selat Dampier–Teluk Cenderawasih), ALKI II (Selat Alas–Laut Sawu), dan ALKI III (Selat Malaka–Samudra Pasifik)"
    },
    "jawaban": "D",
    "pembahasan": "Berdasarkan Peraturan Pemerintah Nomor 37 Tahun 2002, Indonesia menetapkan tiga jalur Alur Laut Kepulauan Indonesia (ALKI): ALKI I (Selat Sunda–Selat Karimata–Laut Natuna–Laut Tiongkok Selatan), ALKI II (Selat Lombok–Selat Makassar–Laut Sulawesi), dan ALKI III (Laut Sawu/Selat Ombai/Laut Timor–Laut Banda–Laut Seram–Laut Maluku–Samudra Pasifik).",
    "whyRight": "Berdasarkan Peraturan Pemerintah Nomor 37 Tahun 2002, Indonesia menetapkan tiga jalur Alur Laut Kepulauan Indonesia (ALKI): ALKI I (Selat Sunda–Selat Karimata–Laut Natuna–Laut Tiongkok Selatan), ALKI II (Selat Lombok–Selat Makassar–Laut Sulawesi), dan ALKI III (Laut Sawu/Selat Ombai/Laut Timor–Laut Banda–Laut Seram–Laut Maluku–Samudra Pasifik)."
  },
  {
    "id": 146,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Bentuk kerja sama subregional yang melibatkan wilayah pertumbuhan ekonomi bersama antara Indonesia, Malaysia, dan Thailand untuk memajukan kawasan di sekitar Selat Malaka adalah...",
    "pilihan": {
      "A": "IMT-GT (Indonesia–Malaysia–Thailand Growth Triangle)",
      "B": "BIMP-EAGA (Brunei–Indonesia–Malaysia–Philippines East ASEAN Growth Area)",
      "C": "RCEP (Regional Comprehensive Economic Partnership)",
      "D": "G20 (Group of Twenty)",
      "E": "Mekong River Commission (MRC)"
    },
    "jawaban": "A",
    "pembahasan": "IMT-GT (Indonesia–Malaysia–Thailand Growth Triangle) merupakan kerja sama subregional yang dibentuk tahun 1993 untuk mempercepat pertumbuhan ekonomi dan integrasi wilayah di kawasan sekitar Selat Malaka (Sumatra di Indonesia, negara bagian utara Malaysia, dan provinsi selatan Thailand).",
    "whyRight": "IMT-GT (Indonesia–Malaysia–Thailand Growth Triangle) merupakan kerja sama subregional yang dibentuk tahun 1993 untuk mempercepat pertumbuhan ekonomi dan integrasi wilayah di kawasan sekitar Selat Malaka (Sumatra di Indonesia, negara bagian utara Malaysia, dan provinsi selatan Thailand)."
  },
  {
    "id": 147,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Kerja sama subregional kawasan timur ASEAN yang bertujuan mempercepat pembangunan ekonomi dan konektivitas wilayah perbatasan antara Brunei Darussalam, Indonesia, Malaysia, dan Filipina adalah...",
    "pilihan": {
      "A": "BIMP-EAGA",
      "B": "ASEM",
      "C": "IMT-GT",
      "D": "IORA",
      "E": "APEC"
    },
    "jawaban": "A",
    "pembahasan": "BIMP-EAGA (Brunei Darussalam–Indonesia–Malaysia–Philippines East ASEAN Growth Area) merupakan kerja sama subregional yang berfokus pada percepatan pembangunan ekonomi, konektivitas, dan perdagangan wilayah perbatasan di kawasan timur ASEAN.",
    "whyRight": "BIMP-EAGA (Brunei Darussalam–Indonesia–Malaysia–Philippines East ASEAN Growth Area) merupakan kerja sama subregional yang berfokus pada percepatan pembangunan ekonomi, konektivitas, dan perdagangan wilayah perbatasan di kawasan timur ASEAN."
  },
  {
    "id": 148,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Batas wilayah laut Indonesia yang diukur sejauh 12 mil laut dari garis pangkal kepulauan di mana negara memiliki kedaulatan penuh atas ruang udara, perairan, dasar laut, dan tanah di bawahnya disebut...",
    "pilihan": {
      "A": "Zona Ekonomi Eksklusif (ZEE)",
      "B": "Zona Tambahan",
      "C": "Laut Teritorial",
      "D": "Laut Lepas (High Seas)",
      "E": "Landas Kontinen"
    },
    "jawaban": "C",
    "pembahasan": "Laut Teritorial adalah jalur laut selebar 12 mil laut yang diukur dari garis pangkal kepulauan Indonesia, di mana Indonesia memiliki kedaulatan penuh atas air, ruang udara di atasnya, dasar laut, serta tanah di bawahnya dengan tetap menghormati hak lintas damai kapal asing.",
    "whyRight": "Laut Teritorial adalah jalur laut selebar 12 mil laut yang diukur dari garis pangkal kepulauan Indonesia, di mana Indonesia memiliki kedaulatan penuh atas air, ruang udara di atasnya, dasar laut, serta tanah di bawahnya dengan tetap menghormati hak lintas damai kapal asing."
  },
  {
    "id": 149,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Batas wilayah perairan Indonesia yang diukur sejauh 200 mil laut dari garis pangkal di mana Indonesia memiliki hak berdaulat untuk mengeksplorasi dan mengeksploitasi sumber daya alam hayati maupun nonhayati adalah...",
    "pilihan": {
      "A": "Zona Ekonomi Eksklusif (ZEE)",
      "B": "Perairan Pedalaman",
      "C": "Zona Inti Konservasi",
      "D": "Alur Laut Kepulauan",
      "E": "Laut Teritorial"
    },
    "jawaban": "A",
    "pembahasan": "Zona Ekonomi Eksklusif (ZEE) adalah jalur perairan di luar dan berbatasan dengan laut teritorial selebar 200 mil laut dari garis pangkal kepulauan, di mana Indonesia memiliki hak berdaulat untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati maupun nonhayati.",
    "whyRight": "Zona Ekonomi Eksklusif (ZEE) adalah jalur perairan di luar dan berbatasan dengan laut teritorial selebar 200 mil laut dari garis pangkal kepulauan, di mana Indonesia memiliki hak berdaulat untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati maupun nonhayati."
  },
  {
    "id": 150,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Konsep wawasan geopolitik bangsa Indonesia yang memandang wilayah daratan, lautan, dan ruang udara sebagai satu kesatuan ruang hidup yang utuh dan tidak terpisahkan adalah...",
    "pilihan": {
      "A": "Federalisme Maritim Terpisah",
      "B": "Teori Heartland Daratan",
      "C": "Wawasan Nusantara",
      "D": "Politik Pintu Tertutup",
      "E": "Doktrin Ruang Hidup Ekspansionis"
    },
    "jawaban": "C",
    "pembahasan": "Wawasan Nusantara adalah cara pandang dan sikap bangsa Indonesia mengenai diri dan lingkungannya yang serba beragam dan bernilai strategis dengan mengutamakan persatuan dan kesatuan bangsa serta kesatuan wilayah (daratan, lautan, dan ruang udara) dalam penyelenggaraan kehidupan bermasyarakat, berbangsa, dan bernegara.",
    "whyRight": "Wawasan Nusantara adalah cara pandang dan sikap bangsa Indonesia mengenai diri dan lingkungannya yang serba beragam dan bernilai strategis dengan mengutamakan persatuan dan kesatuan bangsa serta kesatuan wilayah (daratan, lautan, dan ruang udara) dalam penyelenggaraan kehidupan bermasyarakat, berbangsa, dan bernegara."
  },
  {
    "id": 151,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Forum kerja sama ekonomi negara-negara di kawasan lingkar Samudra Hindia di mana Indonesia berperan aktif mendorong kerja sama maritim, ekonomi biru, dan mitigasi bencana kelautan adalah...",
    "pilihan": {
      "A": "IORA (Indian Ocean Rim Association)",
      "B": "MERCOSUR (Pasar Bersama Amerika Selatan)",
      "C": "CIS (Persemakmuran Negara-Negara Merdeka)",
      "D": "OPEC (Organization of the Petroleum Exporting Countries)",
      "E": "EFTA (Asosiasi Perdagangan Bebas Eropa)"
    },
    "jawaban": "A",
    "pembahasan": "IORA (Indian Ocean Rim Association) adalah organisasi antarpemerintah negara-negara di kawasan lingkar Samudra Hindia yang mendorong kerja sama maritim, perdagangan, investasi, ekonomi biru, dan mitigasi risiko bencana di kawasan Samudra Hindia.",
    "whyRight": "IORA (Indian Ocean Rim Association) adalah organisasi antarpemerintah negara-negara di kawasan lingkar Samudra Hindia yang mendorong kerja sama maritim, perdagangan, investasi, ekonomi biru, dan mitigasi risiko bencana di kawasan Samudra Hindia."
  },
  {
    "id": 152,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Salah satu tujuan utama terbentuknya Kawasan Perdagangan Bebas ASEAN atau AFTA (ASEAN Free Trade Area) adalah...",
    "pilihan": {
      "A": "Meningkatkan daya saing ekonomi kawasan ASEAN sebagai basis produksi pasar dunia melalui penghapusan hambatan tarif dan nontarif antaranggota",
      "B": "Menghapus mata uang nasional setiap negara anggota ASEAN dan menggantinya dengan sistem barter komoditas pertanian",
      "C": "Membatasi mobilitas tenaga kerja terampil dan investasi lintas batas antarnegara anggota ASEAN secara permanen",
      "D": "Menutup seluruh pelabuhan negara anggota ASEAN dari kapal dagang yang berasal dari luar kawasan Asia Tenggara",
      "E": "Memusatkan seluruh industri manufaktur Asia Tenggara hanya di satu negara anggota dengan wilayah terluas"
    },
    "jawaban": "A",
    "pembahasan": "AFTA (ASEAN Free Trade Area) bertujuan meningkatkan daya saing ekonomi kawasan ASEAN sebagai basis produksi pasar dunia melalui penghapusan bea masuk (tarif) dan hambatan nontarif antarnegara anggota sehingga arus perdagangan intra-ASEAN semakin efisien.",
    "whyRight": "AFTA (ASEAN Free Trade Area) bertujuan meningkatkan daya saing ekonomi kawasan ASEAN sebagai basis produksi pasar dunia melalui penghapusan bea masuk (tarif) dan hambatan nontarif antarnegara anggota sehingga arus perdagangan intra-ASEAN semakin efisien."
  },
  {
    "id": 153,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Unsur-unsur kekuatan nasional dalam konsepsi Ketahanan Nasional Indonesia yang bersifat alamiah (Trigatra) meliputi tiga aspek geografis mendasar, yaitu...",
    "pilihan": {
      "A": "Hubungan diplomatik luar negeri, kekuatan militer laut, dan jaringan telekomunikasi",
      "B": "Sistem pendidikan nasional, pelayanan kesehatan publik, dan infrastruktur transportasi",
      "C": "Ideologi negara, sistem politik nasional, dan kebijakan pertahanan keamanan",
      "D": "Pertumbuhan ekonomi makro, stabilitas moneter, dan ketahanan sosial budaya",
      "E": "Letak geografis negara, keadaan dan kekayaan alam, serta keadaan dan kemampuan penduduk"
    },
    "jawaban": "E",
    "pembahasan": "Dalam konsepsi Ketahanan Nasional Indonesia (Astagatra), Trigatra merupakan tiga aspek alamiah yang bersifat relatif statis, terdiri atas: (1) letak dan bentuk geografis negara, (2) keadaan dan kekayaan alam, serta (3) keadaan dan kemampuan penduduk.",
    "whyRight": "Dalam konsepsi Ketahanan Nasional Indonesia (Astagatra), Trigatra merupakan tiga aspek alamiah yang bersifat relatif statis, terdiri atas: (1) letak dan bentuk geografis negara, (2) keadaan dan kekayaan alam, serta (3) keadaan dan kemampuan penduduk."
  },
  {
    "id": 154,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Aspek dinamis dalam konsepsi Ketahanan Nasional Indonesia yang mencakup lima bidang kehidupan bermasyarakat, berbangsa, dan bernegara (Pancagatra) terdiri atas...",
    "pilihan": {
      "A": "Perdagangan bilateral, ekspor mineral, impor pangan, investasi asing, dan pariwisata",
      "B": "Transportasi darat, pelayaran laut, penerbangan udara, telekomunikasi, dan energi",
      "C": "Pertanian pangan, perkebunan, perikanan tangkap, kehutanan, dan pertambangan",
      "D": "Ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan",
      "E": "Topografi, iklim, hidrologi, jenis tanah, serta keanekaragaman hayati"
    },
    "jawaban": "D",
    "pembahasan": "Pancagatra merupakan lima aspek kehidupan sosial kemasyarakatan yang bersifat dinamis dalam konsepsi Ketahanan Nasional Indonesia, yaitu bidang Ideologi, Politik, Ekonomi, Sosial Budaya, serta Pertahanan dan Keamanan (Ipoleksosbudhankam).",
    "whyRight": "Pancagatra merupakan lima aspek kehidupan sosial kemasyarakatan yang bersifat dinamis dalam konsepsi Ketahanan Nasional Indonesia, yaitu bidang Ideologi, Politik, Ekonomi, Sosial Budaya, serta Pertahanan dan Keamanan (Ipoleksosbudhankam)."
  },
  {
    "id": 155,
    "level": "Mudah",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "",
    "pertanyaan": "Visi pembangunan kelautan Indonesia yang bertujuan menjadikan Indonesia sebagai pusat gravitasi perdagangan maritim, ketahanan kelautan, dan diplomasi maritim di kawasan Indo-Pasifik dikenal sebagai...",
    "pilihan": {
      "A": "Benteng Kontinental Tertutup",
      "B": "Zona Penyangga Daratan",
      "C": "Jaluran Sutra Darat Utara",
      "D": "Federasi Agraris Pedalaman",
      "E": "Poros Maritim Dunia"
    },
    "jawaban": "E",
    "pembahasan": "Poros Maritim Dunia adalah visi strategis pembangunan Indonesia yang bertujuan menjadikan Indonesia sebagai negara maritim yang besar, kuat, dan makmur melalui pengembalian identitas maritim, pengamanan kepentingan kelautan, serta pemberdayaan potensi maritim di kawasan Indo-Pasifik.",
    "whyRight": "Poros Maritim Dunia adalah visi strategis pembangunan Indonesia yang bertujuan menjadikan Indonesia sebagai negara maritim yang besar, kuat, dan makmur melalui pengembalian identitas maritim, pengamanan kepentingan kelautan, serta pemberdayaan potensi maritim di kawasan Indo-Pasifik."
  },
  {
    "id": 156,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Deklarasi Djuanda tanggal 13 Desember 1957 memiliki arti geopolitik yang sangat fundamental bagi ketahanan wilayah Indonesia karena...",
    "pilihan": {
      "A": "Membatasi wilayah laut Indonesia hanya sejauh 3 mil laut dari garis pantai masing-masing pulau secara terpisah",
      "B": "Menegaskan bahwa laut di antara pulau-pulau Indonesia bukan pemisah, melainkan penghubung yang menyatukan seluruh wilayah NKRI sebagai negara kepulauan",
      "C": "Menyerahkan pengelolaan selat-selat strategis internasional di Indonesia kepada lembaga perwalian maritim asing",
      "D": "Membuka seluruh perairan pedalaman Indonesia sebagai laut bebas yang dapat dieksploitasi oleh kapal penangkap ikan asing tanpa izin",
      "E": "Menghapus hak lintas damai bagi seluruh kapal dagang internasional yang melintasi perairan Samudra Hindia dan Pasifik"
    },
    "jawaban": "B",
    "pembahasan": "Deklarasi Djuanda tanggal 13 Desember 1957 menyatakan bahwa segala perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau yang termasuk daratan NKRI merupakan bagian yang wajar dari wilayah daratan negara, sehingga menegaskan asas negara kepulauan (archipelagic state) yang menyatukan seluruh wilayah Indonesia.",
    "whyRight": "Deklarasi Djuanda tanggal 13 Desember 1957 menyatakan bahwa segala perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau yang termasuk daratan NKRI merupakan bagian yang wajar dari wilayah daratan negara, sehingga menegaskan asas negara kepulauan (archipelagic state) yang menyatukan seluruh wilayah Indonesia."
  },
  {
    "id": 157,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Pulau-pulau kecil terluar Indonesia yang berbatasan langsung dengan negara tetangga memiliki fungsi strategis bagi ketahanan wilayah sebagai...",
    "pilihan": {
      "A": "Kawasan tertutup yang dilarang memiliki infrastruktur energi, air bersih, maupun telekomunikasi",
      "B": "Zona bebas pajak yang seluruh kepemilikan lahannya dapat diperjualbelikan secara permanen kepada pihak asing",
      "C": "Wilayah penyangga yang tidak memerlukan kehadiran aparat keamanan maupun pelayanan publik negara",
      "D": "Lokasi pembuangan akhir limbah industri berat dan bahan berbahaya dari kawasan metropolitan",
      "E": "Titik pangkal penarikan garis batas maritim negara serta garda terdepan kedaulatan dan pertahanan wilayah"
    },
    "jawaban": "E",
    "pembahasan": "Pulau-pulau kecil terluar berfungsi sebagai titik-titik dasar (base points) penarikan garis pangkal kepulauan dalam penetapan batas wilayah maritim negara dengan negara tetangga, sekaligus menjadi beranda terdepan kedaulatan dan pertahanan negara.",
    "whyRight": "Pulau-pulau kecil terluar berfungsi sebagai titik-titik dasar (base points) penarikan garis pangkal kepulauan dalam penetapan batas wilayah maritim negara dengan negara tetangga, sekaligus menjadi beranda terdepan kedaulatan dan pertahanan negara."
  },
  {
    "id": 158,
    "level": "Mudah",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "",
    "pertanyaan": "Forum kerja sama ekonomi bagi 21 entitas ekonomi di kawasan lingkar Samudra Pasifik yang bertujuan mendorong pertumbuhan ekonomi inklusif dan fasilitasi perdagangan bebas terbuka adalah...",
    "pilihan": {
      "A": "NATO (North Atlantic Treaty Organization)",
      "B": "APEC (Asia-Pacific Economic Cooperation)",
      "C": "EU (European Union)",
      "D": "AU (African Union)",
      "E": "OPEC (Organization of the Petroleum Exporting Countries)"
    },
    "jawaban": "B",
    "pembahasan": "APEC (Asia-Pacific Economic Cooperation) adalah forum kerja sama ekonomi bagi 21 entitas ekonomi di kawasan lingkar Samudra Pasifik yang bertujuan mendorong pertumbuhan ekonomi inklusif dan memfasilitasi perdagangan serta investasi bebas dan terbuka.",
    "whyRight": "APEC (Asia-Pacific Economic Cooperation) adalah forum kerja sama ekonomi bagi 21 entitas ekonomi di kawasan lingkar Samudra Pasifik yang bertujuan mendorong pertumbuhan ekonomi inklusif dan memfasilitasi perdagangan serta investasi bebas dan terbuka."
  },
  {
    "id": 159,
    "level": "Mudah",
    "topik": "Ketahanan Wilayah",
    "narasi": "",
    "pertanyaan": "Upaya membangun kawasan perbatasan darat negara melalui pembangunan Pos Lintas Batas Negara (PLBN) terpadu, akses jalan paralel perbatasan, dan pasar rakyat bertujuan untuk...",
    "pilihan": {
      "A": "Memutus seluruh hubungan sosial budaya dan perdagangan tradisional masyarakat adat lintas batas negara",
      "B": "Mempermudah masuknya barang selundupan ilegal tanpa melalui pemeriksaan kepabeanan dan karantina",
      "C": "Mendorong penduduk asli wilayah perbatasan berpindah ke kota-kota besar di pulau lain secara permanen",
      "D": "Menjadikan seluruh wilayah perbatasan darat sebagai zona tertutup tanpa aktivitas ekonomi masyarakat sipil",
      "E": "Mengubah kawasan perbatasan dari halaman belakang yang tertinggal menjadi beranda depan negara yang berdaulat dan sejahtera"
    },
    "jawaban": "E",
    "pembahasan": "Pembangunan Pos Lintas Batas Negara (PLBN) terpadu beserta infrastruktur jalan paralel perbatasan, pasar rakyat, dan pelayanan dasar bertujuan mengubah paradigma pengelolaan perbatasan dari sekadar halaman belakang yang terisolasi menjadi beranda depan negara yang berdaulat, maju, dan sejahtera.",
    "whyRight": "Pembangunan Pos Lintas Batas Negara (PLBN) terpadu beserta infrastruktur jalan paralel perbatasan, pasar rakyat, dan pelayanan dasar bertujuan mengubah paradigma pengelolaan perbatasan dari sekadar halaman belakang yang terisolasi menjadi beranda depan negara yang berdaulat, maju, dan sejahtera."
  },
  {
    "id": 160,
    "level": "Mudah",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "",
    "pertanyaan": "Keuntungan geografis posisi silang Indonesia di bidang ekonomi perdagangan internasional adalah...",
    "pilihan": {
      "A": "Memiliki iklim kutub yang memungkinkan produksi gandum dan buah-buahan subtropis sepanjang tahun",
      "B": "Terhindar dari seluruh dampak krisis ekonomi global maupun fluktuasi harga energi dunia",
      "C": "Menjadi jalur transit utama pelayaran dan penerbangan global yang berpotensi meningkatkan pendapatan jasa kepelabuhanan, logistik, dan pariwisata",
      "D": "Terbebas sepenuhnya dari ancaman kejahatan transnasional seperti penyelundupan dan pencurian ikan",
      "E": "Tidak memerlukan pembangunan armada kapal niaga nasional karena seluruh distribusi ditangani negara tetangga"
    },
    "jawaban": "C",
    "pembahasan": "Posisi silang Indonesia di antara dua benua dan dua samudra menempatkan wilayah Indonesia pada jalur utama pelayaran dan penerbangan internasional, yang memberikan keuntungan geoekonomi berupa potensi pengembangan jasa kepelabuhanan, pusat logistik maritim, perdagangan, dan pariwisata.",
    "whyRight": "Posisi silang Indonesia di antara dua benua dan dua samudra menempatkan wilayah Indonesia pada jalur utama pelayaran dan penerbangan internasional, yang memberikan keuntungan geoekonomi berupa potensi pengembangan jasa kepelabuhanan, pusat logistik maritim, perdagangan, dan pariwisata."
  },
  {
    "id": 161,
    "level": "Sedang",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Indonesia terletak pada pertemuan tiga lempeng tektonik besar dunia (Indo-Australia, Eurasia, dan Pasifik) sekaligus berada di jalur perdagangan maritim tersibuk antara Samudra Hindia dan Samudra Pasifik.",
    "pertanyaan": "Konsekuensi ganda dari kondisi geografis tersebut terhadap perencanaan pembangunan dan ketahanan wilayah Indonesia adalah...",
    "pilihan": {
      "A": "Tingginya risiko bencana geologis membuat wilayah Indonesia tidak layak dikembangkan sebagai pusat logistik dan perdagangan maritim internasional",
      "B": "Pertemuan tiga lempeng tektonik hanya berdampak pada wilayah daratan pegunungan tinggi dan tidak pernah memengaruhi kawasan pesisir",
      "C": "Indonesia dapat mengabaikan mitigasi bencana gempa bumi karena posisi silang perdagangan otomatis menjamin stabilitas ekonomi nasional",
      "D": "Indonesia memiliki potensi sumber daya mineral, panas bumi, dan jasa maritim yang sangat besar, namun wajib membangun tata ruang tangguh bencana geologis serta sistem keamanan maritim yang kuat",
      "E": "Posisi di antara dua samudra menghilangkan pengaruh angin muson sehingga seluruh wilayah kepulauan memiliki curah hujan seragam setiap bulan"
    },
    "jawaban": "D",
    "pembahasan": "Pertemuan tiga lempeng tektonik memberikan kekayaan sumber daya mineral dan energi panas bumi sekaligus kerentanan bencana gempa bumi, tsunami, dan letusan gunung api. Sementara itu, posisi silang maritim memberikan peluang ekonomi kelautan sekaligus tuntutan pengamanan laut. Oleh karena itu, Indonesia harus memadukan optimalisasi potensi dengan tata ruang tangguh bencana dan keamanan maritim.",
    "whyRight": "Pertemuan tiga lempeng tektonik memberikan kekayaan sumber daya mineral dan energi panas bumi sekaligus kerentanan bencana gempa bumi, tsunami, dan letusan gunung api. Sementara itu, posisi silang maritim memberikan peluang ekonomi kelautan sekaligus tuntutan pengamanan laut. Oleh karena itu, Indonesia harus memadukan optimalisasi potensi dengan tata ruang tangguh bencana dan keamanan maritim."
  },
  {
    "id": 162,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam kerja sama subregional BIMP-EAGA, wilayah Kalimantan, Sulawesi, Maluku, dan Papua menjalin konektivitas transportasi laut-udara, perdagangan lintas batas, serta pengelolaan sumber daya alam dengan wilayah Sabah-Sarawak (Malaysia), Mindanao-Palawan (Filipina), dan Brunei Darussalam.",
    "pertanyaan": "Manfaat strategis kerja sama subregional BIMP-EAGA bagi pemerataan pembangunan wilayah di Indonesia adalah...",
    "pilihan": {
      "A": "Menghapus batas kedaulatan negara di wilayah perbatasan darat dan laut sehingga warga negara bebas menetap tanpa dokumen keimigrasian",
      "B": "Menghentikan seluruh perdagangan antarpulau domestik di Indonesia dan menggantinya sepenuhnya dengan impor pangan dari negara tetangga",
      "C": "Memusatkan seluruh pembangunan pelabuhan internasional hanya di ibu kota negara masing-masing anggota",
      "D": "Membuka akses pasar regional langsung bagi kawasan timur Indonesia sehingga tidak selalu bergantung pada jalur distribusi terpusat melalui Pulau Jawa",
      "E": "Memindahkan seluruh pusat pemerintahan dan industri manufaktur Pulau Jawa ke wilayah perbatasan Kalimantan dalam jangka waktu satu tahun"
    },
    "jawaban": "D",
    "pembahasan": "Kerja sama subregional BIMP-EAGA membuka jalur konektivitas transportasi dan perdagangan langsung antara wilayah Kalimantan, Sulawesi, Maluku, dan Papua dengan negara tetangga di kawasan timur ASEAN, sehingga mendorong pemerataan ekonomi dan mengurangi ketergantungan distribusi barang melalui Pulau Jawa.",
    "whyRight": "Kerja sama subregional BIMP-EAGA membuka jalur konektivitas transportasi dan perdagangan langsung antara wilayah Kalimantan, Sulawesi, Maluku, dan Papua dengan negara tetangga di kawasan timur ASEAN, sehingga mendorong pemerataan ekonomi dan mengurangi ketergantungan distribusi barang melalui Pulau Jawa."
  },
  {
    "id": 163,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Banyak penduduk di wilayah perbatasan darat Indonesia pada masa lalu lebih memilih berbelanja kebutuhan pokok dan menjual hasil kebun ke negara tetangga karena jaraknya lebih dekat dan infrastruktur jalan menuju pusat kabupaten di wilayah sendiri masih rusak berat.",
    "pertanyaan": "Strategi pembangunan wilayah perbatasan yang paling tepat untuk memperkuat ketahanan ekonomi dan nasionalisme warga di kawasan tersebut adalah...",
    "pilihan": {
      "A": "Membangun infrastruktur jalan penghubung menuju pusat pelayanan domestik, menghadirkan pasar rakyat berharga terjangkau, serta meningkatkan kualitas layanan pendidikan dan kesehatan lokal",
      "B": "Menutup seluruh pos perbatasan secara permanen dan melarang masyarakat perbatasan melakukan transaksi ekonomi apa pun tanpa menyediakan pasokan barang pengganti",
      "C": "Mengurangi anggaran pembangunan infrastruktur perdesaan di perbatasan dan memusatkannya di ibu kota provinsi",
      "D": "Membebaskan mata uang asing digunakan sebagai alat pembayaran utama di seluruh wilayah kabupaten perbatasan",
      "E": "Memindahkan secara paksa seluruh penduduk desa perbatasan ke kawasan industri di Pulau Jawa agar tidak lagi berinteraksi dengan negara tetangga"
    },
    "jawaban": "A",
    "pembahasan": "Ketergantungan warga perbatasan terhadap produk dan pasar negara tetangga umumnya disebabkan oleh keterisolasian akses menuju pusat ekonomi domestik. Solusi yang tepat adalah membangun infrastruktur jalan penghubung ke pusat layanan dalam negeri, menyediakan pasar rakyat dengan harga terjangkau, dan meningkatkan kualitas pendidikan serta kesehatan lokal.",
    "whyRight": "Ketergantungan warga perbatasan terhadap produk dan pasar negara tetangga umumnya disebabkan oleh keterisolasian akses menuju pusat ekonomi domestik. Solusi yang tepat adalah membangun infrastruktur jalan penghubung ke pusat layanan dalam negeri, menyediakan pasar rakyat dengan harga terjangkau, dan meningkatkan kualitas pendidikan serta kesehatan lokal."
  },
  {
    "id": 164,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Pemberlakuan Masyarakat Ekonomi ASEAN (MEA) menciptakan pasar tunggal dan basis produksi regional yang memungkinkan arus bebas barang, jasa, investasi, dan tenaga kerja terampil antarnegara anggota ASEAN.",
    "pertanyaan": "Langkah persiapan strategis yang harus dilakukan Indonesia agar tidak hanya menjadi pasar konsumsi pasif dalam skema MEA adalah...",
    "pilihan": {
      "A": "Menghentikan program pelatihan vokasi dan sertifikasi profesi karena tenaga kerja asing tidak diizinkan bekerja di negara anggota ASEAN mana pun",
      "B": "Menerapkan bea masuk impor sebesar 100 persen terhadap seluruh produk dari negara anggota ASEAN agar barang asing tidak masuk ke pasar domestik",
      "C": "Menutup akses informasi investasi lintas negara dan menghentikan kerja sama pariwisata terpadu di kawasan Asia Tenggara",
      "D": "Membatasi ekspor produk unggulan nasional hanya untuk konsumsi pasar dalam negeri guna mencegah persaingan harga di tingkat regional",
      "E": "Meningkatkan kualitas sertifikasi kompetensi tenaga kerja, memperkuat daya saing inovasi industri hilir domestik, serta memfasilitasi UMKM lokal menembus rantai pasok regional"
    },
    "jawaban": "E",
    "pembahasan": "Agar Indonesia tidak hanya menjadi pasar konsumsi barang dan tenaga kerja asing dalam Masyarakat Ekonomi ASEAN (MEA), Indonesia harus meningkatkan kualitas sertifikasi kompetensi tenaga kerja lokal, memperkuat daya saing industri hilir domestik, dan memfasilitasi UMKM agar mampu masuk ke rantai pasok regional.",
    "whyRight": "Agar Indonesia tidak hanya menjadi pasar konsumsi barang dan tenaga kerja asing dalam Masyarakat Ekonomi ASEAN (MEA), Indonesia harus meningkatkan kualitas sertifikasi kompetensi tenaga kerja lokal, memperkuat daya saing industri hilir domestik, dan memfasilitasi UMKM agar mampu masuk ke rantai pasok regional."
  },
  {
    "id": 165,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Pengelolaan Daerah Aliran Sungai (DAS) lintas negara, seperti di Pulau Kalimantan yang hulunya berada di Indonesia dan hilirnya mengalir ke negara tetangga atau sebaliknya, sering kali memerlukan koordinasi tata ruang dan lingkungan antarnegara.",
    "pertanyaan": "Bentuk kerja sama pengelolaan lingkungan lintas batas yang paling tepat untuk menjaga ketahanan ekologis dan mencegah konflik antarnegara pada kasus tersebut adalah...",
    "pilihan": {
      "A": "Penghentian seluruh aktivitas pertanian dan permukiman tradisional masyarakat adat di sepanjang aliran sungai lintas batas",
      "B": "Pembangunan bendungan raksasa yang memutus total aliran air sungai menuju negara hilir tanpa pemberitahuan maupun kesepakatan bilateral",
      "C": "Penyerahan seluruh kedaulatan pengelolaan hutan dan tambang di wilayah perbatasan kepada perusahaan swasta asing tanpa pengawasan negara",
      "D": "Pembentukan komisi bersama pengelolaan DAS lintas batas untuk menyelaraskan konservasi hutan hulu, pemantauan kualitas air, dan sistem peringatan dini banjir",
      "E": "Eksploitasi hutan lindung secara maksimal di bagian hulu perbatasan karena dampak banjir dan sedimentasi hanya akan dirasakan oleh negara di bagian hilir"
    },
    "jawaban": "D",
    "pembahasan": "Daerah Aliran Sungai (DAS) lintas negara merupakan satu kesatuan hidrologis yang tidak mengenal batas politik. Pengelolaan yang berkelanjutan memerlukan pembentukan komisi bersama antarnegara untuk menyelaraskan konservasi hutan di hulu, pemantauan kualitas air, dan sistem peringatan dini banjir di hilir.",
    "whyRight": "Daerah Aliran Sungai (DAS) lintas negara merupakan satu kesatuan hidrologis yang tidak mengenal batas politik. Pengelolaan yang berkelanjutan memerlukan pembentukan komisi bersama antarnegara untuk menyelaraskan konservasi hutan di hulu, pemantauan kualitas air, dan sistem peringatan dini banjir di hilir."
  },
  {
    "id": 166,
    "level": "Sedang",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Penetapan tiga Alur Laut Kepulauan Indonesia (ALKI) merupakan kewajiban Indonesia berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) untuk menjamin hak lintas alur laut kepulauan bagi kapal dan pesawat udara asing dari satu bagian laut lepas/ZEE ke bagian laut lepas/ZEE lainnya.",
    "pertanyaan": "Tantangan keamanan dan ketahanan maritim utama yang harus diantisipasi Indonesia di sepanjang koridor pelayaran ALKI tersebut adalah...",
    "pilihan": {
      "A": "Meningkatnya pembekuan air laut di selat-selat sempit Indonesia akibat tingginya frekuensi lalu lintas kapal kontainer internasional",
      "B": "Hilangnya hak berdaulat Indonesia untuk mengelola sumber daya perikanan dan mineral di seluruh wilayah Zona Ekonomi Eksklusif",
      "C": "Potensi pelanggaran jalur lintas oleh kapal asing, pencemaran tumpahan minyak di selat sempit, kejahatan transnasional laut, serta ancaman terhadap ekosistem terumbu karang",
      "D": "Berkurangnya jumlah kapal dagang internasional yang melintasi perairan Asia Tenggara akibat dibukanya jalur pelayaran ALKI",
      "E": "Terhentinya aktivitas pelayaran nelayan lokal karena seluruh perairan Indonesia berubah menjadi pangkalan militer asing"
    },
    "jawaban": "C",
    "pembahasan": "Sebagai jalur pelayaran internasional yang padat, koridor ALKI menghadapi ancaman keamanan non-tradisional dan ekologis seperti penyimpangan jalur lintas kapal asing, risiko pencemaran tumpahan minyak di selat-selat sempit, kejahatan transnasional laut (penyelundupan, perompakan), serta kerusakan ekosistem terumbu karang.",
    "whyRight": "Sebagai jalur pelayaran internasional yang padat, koridor ALKI menghadapi ancaman keamanan non-tradisional dan ekologis seperti penyimpangan jalur lintas kapal asing, risiko pencemaran tumpahan minyak di selat-selat sempit, kejahatan transnasional laut (penyelundupan, perompakan), serta kerusakan ekosistem terumbu karang."
  },
  {
    "id": 167,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam kerja sama ekonomi internasional, Indonesia aktif mendorong perjanjian kemitraan ekonomi komprehensif (CEPA) dengan berbagai mitra dagang utama dunia, yang tidak hanya mengatur penurunan tarif perdagangan tetapi juga mencakup fasilitasi investasi dan transfer teknologi.",
    "pertanyaan": "Keunggulan strategis perjanjian kemitraan ekonomi komprehensif dibandingkan perjanjian perdagangan bebas konvensional (FTA) bagi pembangunan wilayah adalah...",
    "pilihan": {
      "A": "Menghapus kewajiban membayar pajak bagi seluruh perusahaan multinasional yang beroperasi di kawasan ekonomi khusus",
      "B": "Menggantikan seluruh produk UMKM domestik dengan barang konsumsi impor berharga murah di seluruh pasar tradisional",
      "C": "Membatasi ekspor Indonesia hanya pada bahan mentah yang belum diolah agar tidak bersaing dengan industri negara mitra",
      "D": "Memungkinkan negara mitra mengeksploitasi seluruh sumber daya alam Indonesia tanpa kewajiban mematuhi peraturan lingkungan hidup nasional",
      "E": "Mendorong masuknya investasi asing langsung yang disertai alih teknologi dan peningkatan kapasitas SDM industri lokal sehingga memperkuat struktur ekonomi jangka panjang"
    },
    "jawaban": "E",
    "pembahasan": "Perjanjian Kemitraan Ekonomi Komprehensif (CEPA) memiliki cakupan lebih luas daripada FTA konvensional karena tidak hanya menurunkan tarif bea masuk, tetapi juga mencakup perlindungan investasi, kerja sama peningkatan kapasitas SDM, serta alih teknologi yang memperkuat struktur industri nasional.",
    "whyRight": "Perjanjian Kemitraan Ekonomi Komprehensif (CEPA) memiliki cakupan lebih luas daripada FTA konvensional karena tidak hanya menurunkan tarif bea masuk, tetapi juga mencakup perlindungan investasi, kerja sama peningkatan kapasitas SDM, serta alih teknologi yang memperkuat struktur industri nasional."
  },
  {
    "id": 168,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Ketahanan pangan nasional merupakan komponen vital dalam ketahanan ekonomi dan stabilitas sosial wilayah. Ketergantungan tinggi pada impor komoditas pangan tertentu membuat suatu wilayah rentan terhadap gangguan rantai pasok global akibat konflik geopolitik maupun perubahan iklim.",
    "pertanyaan": "Strategi penguatan ketahanan pangan berbasis potensi geografis lokal Indonesia yang paling berkelanjutan adalah...",
    "pilihan": {
      "A": "Diversifikasi sumber pangan lokal sesuai karakteristik agroekosistem daerah (seperti sagu, sorgum, singkong, dan jagung), perlindungan lahan sawah berkelanjutan, serta penguatan cadangan pangan regional",
      "B": "Mengonversi seluruh lahan hutan hujan tropis dan gambut menjadi perkebunan monokultur tunggal tanpa memperhatikan kesesuaian tanah",
      "C": "Memusatkan seluruh gudang penyimpanan cadangan pangan nasional hanya di satu pelabuhan utama di ibu kota negara",
      "D": "Menghapus subsidi irigasi dan pupuk bagi petani kecil di daerah serta menyerahkan seluruh pasokan pangan nasional kepada mekanisme impor",
      "E": "Menyeragamkan konsumsi pangan seluruh penduduk Indonesia dari Sabang sampai Merauke hanya pada beras impor dan gandum luar negeri"
    },
    "jawaban": "A",
    "pembahasan": "Ketahanan pangan berkelanjutan di negara kepulauan yang beragam agroekosistemnya dicapai melalui diversifikasi sumber pangan lokal sesuai potensi tiap daerah (sagu di timur, jagung/sorgum di wilayah kering, singkong, dan beras), perlindungan lahan pertanian berkelanjutan (LP2B), serta penguatan cadangan pangan regional.",
    "whyRight": "Ketahanan pangan berkelanjutan di negara kepulauan yang beragam agroekosistemnya dicapai melalui diversifikasi sumber pangan lokal sesuai potensi tiap daerah (sagu di timur, jagung/sorgum di wilayah kering, singkong, dan beras), perlindungan lahan pertanian berkelanjutan (LP2B), serta penguatan cadangan pangan regional."
  },
  {
    "id": 169,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Indonesia menjadi tuan rumah sekaligus pemegang presidensi KTT G20 dan Keketuaan ASEAN dengan mengusung agenda transisi energi berkeadilan, arsitektur kesehatan global, dan transformasi digital inklusif.",
    "pertanyaan": "Relevansi diplomatik dan ekonomis dari kepemimpinan aktif Indonesia dalam forum multilateral tersebut terhadap ketahanan wilayah nasional adalah...",
    "pilihan": {
      "A": "Mewajibkan negara-negara berkembang menanggung seluruh biaya pengurangan emisi karbon negara-negara industri maju tanpa bantuan pendanaan",
      "B": "Menjadikan Indonesia sebagai negara tertutup yang memutus hubungan perdagangan dengan negara-negara di luar kawasan Asia Tenggara",
      "C": "Menghapus kebijakan hilirisasi sumber daya alam nasional demi memenuhi kepentingan industri negara-negara anggota G20",
      "D": "Mengalihkan seluruh anggaran pembangunan infrastruktur desa untuk membiayai proyek pembangunan di negara-negara maju",
      "E": "Memperkuat posisi tawar Indonesia dalam menarik pendanaan hijau, transfer teknologi bersih, dan menjaga stabilitas geopolitik kawasan Indo-Pasifik sebagai syarat kelancaran pembangunan"
    },
    "jawaban": "E",
    "pembahasan": "Kepemimpinan aktif Indonesia dalam forum global dan regional seperti G20 dan ASEAN memperkuat posisi tawar diplomatik Indonesia untuk menarik investasi hijau, memfasilitasi transfer teknologi bersih, serta menjaga stabilitas geopolitik kawasan Indo-Pasifik sebagai prasyarat kelancaran pembangunan nasional.",
    "whyRight": "Kepemimpinan aktif Indonesia dalam forum global dan regional seperti G20 dan ASEAN memperkuat posisi tawar diplomatik Indonesia untuk menarik investasi hijau, memfasilitasi transfer teknologi bersih, serta menjaga stabilitas geopolitik kawasan Indo-Pasifik sebagai prasyarat kelancaran pembangunan nasional."
  },
  {
    "id": 170,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Wilayah perairan Laut Natuna Utara memiliki nilai geostrategis dan geoekonomis yang sangat tinggi karena kaya akan cadangan gas alam, potensi perikanan tangkap melimpah, serta berbatasan langsung dengan jalur pelayaran internasional yang rawan sengketa klaim maritim.",
    "pertanyaan": "Kebijakan terpadu yang paling efektif untuk menegaskan kedaulatan dan meningkatkan ketahanan wilayah Indonesia di kawasan Laut Natuna Utara adalah...",
    "pilihan": {
      "A": "Mengosongkan wilayah perairan Natuna dari aktivitas nelayan tradisional Indonesia agar tidak terjadi gesekan dengan kapal ikan asing",
      "B": "Menghentikan seluruh pembangunan infrastruktur komunikasi dan pelabuhan di pulau-pulau sekitar Natuna untuk menghemat anggaran negara",
      "C": "Menyerahkan hak pengelolaan zona penangkapan ikan di Laut Natuna Utara kepada perusahaan perikanan asing demi menghindari biaya pengawasan",
      "D": "Memperkuat kehadiran armada patroli keamanan laut terpadu, mengembangkan sentra perikanan terpadu dan infrastruktur ekonomi bagi nelayan lokal, serta mengoptimalkan eksplorasi energi nasional di zona ZEE",
      "E": "Menarik mundur batas Zona Ekonomi Eksklusif Indonesia sejauh 100 mil laut ke arah selatan agar menjauh dari jalur pelayaran internasional"
    },
    "jawaban": "D",
    "pembahasan": "Penegasan kedaulatan dan ketahanan wilayah di Laut Natuna Utara memerlukan sinergi antara pendekatan keamanan dan kesejahteraan (prosperity and security approach): memperkuat patroli keamanan laut terpadu, membangun sentra kelautan dan perikanan terpadu bagi nelayan nasional, serta mengoptimalkan pemanfaatan energi di zona ZEE.",
    "whyRight": "Penegasan kedaulatan dan ketahanan wilayah di Laut Natuna Utara memerlukan sinergi antara pendekatan keamanan dan kesejahteraan (prosperity and security approach): memperkuat patroli keamanan laut terpadu, membangun sentra kelautan dan perikanan terpadu bagi nelayan nasional, serta mengoptimalkan pemanfaatan energi di zona ZEE."
  },
  {
    "id": 171,
    "level": "Sedang",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Sebagai negara kepulauan terbesar dengan lebih dari 17.000 pulau, kesenjangan harga barang kebutuhan pokok dan bahan konstruksi antara kawasan Indonesia bagian barat dan Indonesia bagian timur pernah menjadi hambatan serius pemerataan pembangunan.",
    "pertanyaan": "Peran strategis penyelenggaraan program Tol Laut dalam memperkuat konektivitas dan ketahanan ekonomi wilayah kepulauan Indonesia adalah...",
    "pilihan": {
      "A": "Menjamin jadwal pelayaran kapal logistik secara rutin dan terjadwal hingga pelabuhan terpencil dengan subsidi angkutan barang sehingga menurunkan disparitas harga antarpulau",
      "B": "Mengganti seluruh fungsi pelabuhan laut dengan pengiriman kargo udara berbiaya tinggi untuk komoditas semen dan bahan pangan",
      "C": "Membangun jalan raya beton di atas permukaan laut yang menghubungkan seluruh 17.000 pulau di Indonesia secara fisik",
      "D": "Melarang kapal-kapal pelayaran rakyat dan swasta beroperasi di kawasan timur Indonesia agar seluruh angkutan dimonopoli kapal pemerintah",
      "E": "Memusatkan pengiriman barang hanya dari kawasan timur menuju Pulau Jawa tanpa membawa muatan balik ke pelabuhan terpencil"
    },
    "jawaban": "A",
    "pembahasan": "Program Tol Laut menghadirkan konektivitas pelayaran logistik secara rutin dan terjadwal dari pelabuhan utama hingga pelabuhan terpencil di kawasan timur Indonesia dengan dukungan subsidi angkutan barang, sehingga menekan biaya logistik dan menurunkan disparitas harga kebutuhan pokok antarpulau.",
    "whyRight": "Program Tol Laut menghadirkan konektivitas pelayaran logistik secara rutin dan terjadwal dari pelabuhan utama hingga pelabuhan terpencil di kawasan timur Indonesia dengan dukungan subsidi angkutan barang, sehingga menekan biaya logistik dan menurunkan disparitas harga kebutuhan pokok antarpulau."
  },
  {
    "id": 172,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Bencana kabut asap lintas batas (transboundary haze pollution) akibat kebakaran hutan dan lahan gambut sering kali berdampak pada kualitas udara, kesehatan masyarakat, dan transportasi penerbangan di beberapa negara tetangga di kawasan Asia Tenggara.",
    "pertanyaan": "Pendekatan kerja sama regional ASEAN yang paling efektif untuk mengatasi ancaman ekologis lintas batas tersebut adalah...",
    "pilihan": {
      "A": "Menutup seluruh ruang udara dan jalur perdagangan antarnegara anggota ASEAN secara permanen setiap kali memasuki musim kemarau",
      "B": "Menyerahkan seluruh pengelolaan kawasan hutan lindung nasional kepada lembaga militer asing untuk diawasi secara permanen",
      "C": "Saling menyalahkan antarnegara di forum internasional tanpa melakukan upaya pencegahan kebakaran lahan maupun penegakan hukum terhadap pembakar hutan",
      "D": "Mengeringkan seluruh kawasan lahan gambut tropis untuk diubah menjadi kawasan industri berat agar tidak lagi memiliki vegetasi yang mudah terbakar",
      "E": "Implementasi aktif Perjanjian ASEAN tentang Pencemaran Asap Lintas Batas melalui pertukaran data titik panas satelit, bantuan teknis pemadaman, dan restorasi ekosistem gambut bersama"
    },
    "jawaban": "E",
    "pembahasan": "Kabut asap lintas batas merupakan persoalan ekologis regional yang membutuhkan kerja sama kolektif melalui implementasi Perjanjian ASEAN tentang Pencemaran Asap Lintas Batas (AATHP), mencakup pertukaran data titik panas satelit secara cepat, bantuan teknis pemadaman, penegakan hukum, dan restorasi lahan gambut.",
    "whyRight": "Kabut asap lintas batas merupakan persoalan ekologis regional yang membutuhkan kerja sama kolektif melalui implementasi Perjanjian ASEAN tentang Pencemaran Asap Lintas Batas (AATHP), mencakup pertukaran data titik panas satelit secara cepat, bantuan teknis pemadaman, penegakan hukum, dan restorasi lahan gambut."
  },
  {
    "id": 173,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Ketahanan energi merupakan salah satu pilar utama ketahanan nasional. Indonesia memiliki potensi energi baru terbarukan (EBT) yang sangat besar dan tersebar secara geografis, seperti panas bumi di jalur vulkanik, tenaga surya di kawasan timur, tenaga air di Kalimantan dan Papua, serta arus laut di selat-selat sempit.",
    "pertanyaan": "Keunggulan strategis pengembangan sistem energi terbarukan berbasis potensi lokal tiap wilayah (desentralisasi energi) bagi ketahanan wilayah Indonesia adalah...",
    "pilihan": {
      "A": "Menaikkan tarif listrik masyarakat di daerah terpencil hingga berkali-kali lipat dibandingkan tarif di kawasan perkotaan besar",
      "B": "Mengurangi ketergantungan pada impor bahan bakar fosil dan pengiriman energi jarak jauh sehingga setiap wilayah memiliki kemandirian pasokan listrik yang tangguh terhadap krisis global",
      "C": "Memusatkan seluruh pembangkit listrik nasional hanya di satu provinsi di Pulau Jawa lalu menyalurkannya melalui kabel bawah laut ke seluruh kepulauan",
      "D": "Meningkatkan emisi karbon nasional secara drastis akibat pembakaran batu bara berkalori rendah di setiap pulau kecil terluar",
      "E": "Menghapus seluruh kawasan konservasi sungai dan pegunungan vulkanik untuk dibangun waduk raksasa tanpa kajian analisis dampak lingkungan"
    },
    "jawaban": "B",
    "pembahasan": "Desentralisasi pembangkitan energi terbarukan berbasis potensi lokal (panas bumi, surya, hidro, arus laut) mengurangi ketergantungan wilayah terhadap pasokan bahan bakar fosil impor dan distribusi energi jarak jauh, sehingga meningkatkan kemandirian dan ketahanan pasokan listrik di setiap pulau.",
    "whyRight": "Desentralisasi pembangkitan energi terbarukan berbasis potensi lokal (panas bumi, surya, hidro, arus laut) mengurangi ketergantungan wilayah terhadap pasokan bahan bakar fosil impor dan distribusi energi jarak jauh, sehingga meningkatkan kemandirian dan ketahanan pasokan listrik di setiap pulau."
  },
  {
    "id": 174,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam kerja sama internasional bidang penanggulangan bencana, negara-negara di kawasan Asia-Pasifik membentuk mekanisme koordinasi tanggap darurat regional seperti AHA Centre (ASEAN Coordinating Centre for Humanitarian Assistance on disaster management).",
    "pertanyaan": "Manfaat utama keberadaan mekanisme kerja sama kemanusiaan regional tersebut bagi ketahanan wilayah negara-negara di kawasan rawan bencana seperti Indonesia adalah...",
    "pilihan": {
      "A": "Menggantikan sepenuhnya tanggung jawab pemerintah nasional dan daerah dalam menyusun rencana tata ruang tangguh bencana",
      "B": "Mempercepat mobilisasi bantuan logistik, tim penyelamat terlatih, dan pertukaran informasi kebencanaan secara terkoordinasi saat terjadi bencana berskala besar",
      "C": "Membatasi bantuan kemanusiaan hanya untuk kawasan pusat bisnis dan mengabaikan wilayah perdesaan terpencil yang terdampak bencana",
      "D": "Menghapus kewajiban masyarakat lokal untuk memiliki pengetahuan mitigasi bencana dasar karena tim internasional akan selalu datang seketika",
      "E": "Mewajibkan negara terdampak bencana menyerahkan pengelolaan sumber daya alamnya sebagai kompensasi atas bantuan logistik yang diterima"
    },
    "jawaban": "B",
    "pembahasan": "Keberadaan AHA Centre mempercepat koordinasi tanggap darurat regional ASEAN ketika terjadi bencana berskala besar melalui mobilisasi bantuan logistik terstandar, pengiriman tim penyelamat terlatih, dan pertukaran informasi kebencanaan lintas negara.",
    "whyRight": "Keberadaan AHA Centre mempercepat koordinasi tanggap darurat regional ASEAN ketika terjadi bencana berskala besar melalui mobilisasi bantuan logistik terstandar, pengiriman tim penyelamat terlatih, dan pertukaran informasi kebencanaan lintas negara."
  },
  {
    "id": 175,
    "level": "Sedang",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Perkembangan geopolitik kawasan Indo-Pasifik ditandai oleh meningkatnya persaingan pengaruh kekuatan-kekuatan besar dunia di jalur pelayaran strategis yang menghubungkan Samudra Hindia dan Samudra Pasifik.",
    "pertanyaan": "Sikap politik luar negeri dan strategi geopolitik Indonesia yang paling tepat untuk menjaga stabilitas kawasan dan ketahanan wilayah nasional dalam dinamika tersebut adalah...",
    "pilihan": {
      "A": "Mengabaikan penguatan pertahanan maritim dan diplomasi regional karena konflik kekuatan besar tidak akan pernah memengaruhi stabilitas ekonomi Indonesia",
      "B": "Menerapkan politik luar negeri bebas aktif dan memperkuat sentralitas ASEAN untuk menjaga Indo-Pasifik sebagai kawasan damai, terbuka, inklusif, dan bebas dari hegemoni militer blok mana pun",
      "C": "Bergabung secara penuh ke dalam salah satu aliansi pakta pertahanan militer blok besar dan mengizinkan pembangunan pangkalan militer asing di pulau-pulau strategis",
      "D": "Memutus seluruh hubungan diplomatik dan perdagangan maritim dengan negara-negara di luar kawasan Asia Tenggara demi menghindari persaingan global",
      "E": "Menutup seluruh selat strategis di wilayah perairan Indonesia bagi kapal-kapal dagang dari negara yang terlibat persaingan geopolitik"
    },
    "jawaban": "B",
    "pembahasan": "Menghadapi persaingan geopolitik kekuatan besar di kawasan Indo-Pasifik, Indonesia menerapkan politik luar negeri bebas aktif dan memperkuat sentralitas ASEAN untuk menjaga Indo-Pasifik tetap menjadi kawasan yang damai, terbuka, inklusif, dan bebas dari dominasi militer blok mana pun.",
    "whyRight": "Menghadapi persaingan geopolitik kekuatan besar di kawasan Indo-Pasifik, Indonesia menerapkan politik luar negeri bebas aktif dan memperkuat sentralitas ASEAN untuk menjaga Indo-Pasifik tetap menjadi kawasan yang damai, terbuka, inklusif, dan bebas dari dominasi militer blok mana pun."
  },
  {
    "id": 176,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Bonus demografi yang dialami Indonesia—di mana proporsi penduduk usia produktif (15–64 tahun) mencapai sekitar 70 persen dari total populasi—dapat menjadi modal besar ketahanan nasional, namun berisiko menjadi beban sosial apabila tidak dikelola dengan tepat.",
    "pertanyaan": "Kebijakan pembangunan sumber daya manusia dan tata ruang ekonomi yang paling krusial untuk mengubah bonus demografi menjadi pilar ketahanan wilayah adalah...",
    "pilihan": {
      "A": "Pelarangan penggunaan teknologi digital di dunia usaha agar perusahaan merekrut tenaga kerja dalam jumlah besar tanpa memperhatikan produktivitas",
      "B": "Pembatasan akses pendidikan tinggi dan pelatihan kerja bagi pemuda di luar Pulau Jawa agar mereka fokus pada sektor pertanian subsisten",
      "C": "Peningkatan kualitas pendidikan vokasi dan kesehatan, penciptaan lapangan kerja produktif berbasis potensi daerah, serta penguatan ekosistem kewirausahaan muda",
      "D": "Pengurangan anggaran kesehatan ibu dan anak serta gizi masyarakat karena fokus pembangunan hanya diarahkan pada infrastruktur jalan tol",
      "E": "Pendorongan migrasi massal seluruh angkatan kerja muda dari seluruh provinsi ke satu kota metropolitan untuk bekerja di sektor informal"
    },
    "jawaban": "C",
    "pembahasan": "Bonus demografi akan menjadi modal ketahanan wilayah apabila penduduk usia produktif memiliki kualitas kesehatan dan keterampilan yang tinggi. Kebijakan kuncinya adalah penguatan pendidikan vokasi sesuai kebutuhan pasar kerja, peningkatan layanan kesehatan, penciptaan lapangan kerja berbasis potensi daerah, dan dukungan kewirausahaan muda.",
    "whyRight": "Bonus demografi akan menjadi modal ketahanan wilayah apabila penduduk usia produktif memiliki kualitas kesehatan dan keterampilan yang tinggi. Kebijakan kuncinya adalah penguatan pendidikan vokasi sesuai kebutuhan pasar kerja, peningkatan layanan kesehatan, penciptaan lapangan kerja berbasis potensi daerah, dan dukungan kewirausahaan muda."
  },
  {
    "id": 177,
    "level": "Sedang",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Indonesia menjalin kerja sama pertukaran karbon (carbon trading) dan pendanaan konservasi hutan tropis dengan mitra internasional sebagai bagian dari komitmen penurunan emisi gas rumah kaca global (NDC).",
    "pertanyaan": "Prinsip utama yang harus dijaga Indonesia dalam kerja sama pendanaan iklim dan karbon internasional tersebut agar tetap mendukung kedaulatan dan kesejahteraan wilayah adalah...",
    "pilihan": {
      "A": "Menghentikan seluruh program perhutanan sosial dan melarang masyarakat adat memanfaatkan hasil hutan bukan kayu secara lestari",
      "B": "Mengizinkan negara mitra terus meningkatkan emisi industri beratnya secara bebas tanpa upaya penurunan emisi di negara asal mereka",
      "C": "Mengalihkan seluruh dana konservasi iklim untuk membangun pembangkit listrik tenaga batu bara baru di wilayah perbatasan",
      "D": "Menyerahkan hak kepemilikan tanah kawasan hutan lindung secara permanen kepada negara pemberi dana sebagai imbalan atas bantuan keuangan iklim",
      "E": "Memastikan mekanisme pendanaan transparan, menghormati hak masyarakat hukum adat penjaga hutan, serta tidak menghambat hak pembangunan berkelanjutan bagi masyarakat lokal"
    },
    "jawaban": "E",
    "pembahasan": "Dalam kerja sama pendanaan iklim dan perdagangan karbon internasional, Indonesia harus menjaga kedaulatan dan keadilan sosial dengan memastikan transparansi tata kelola dana, mengakui dan melindungi hak masyarakat hukum adat penjaga hutan, serta menjaga ruang bagi pembangunan berkelanjutan masyarakat lokal.",
    "whyRight": "Dalam kerja sama pendanaan iklim dan perdagangan karbon internasional, Indonesia harus menjaga kedaulatan dan keadilan sosial dengan memastikan transparansi tata kelola dana, mengakui dan melindungi hak masyarakat hukum adat penjaga hutan, serta menjaga ruang bagi pembangunan berkelanjutan masyarakat lokal."
  },
  {
    "id": 178,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Ancaman keamanan non-tradisional seperti serangan siber terhadap infrastruktur vital nasional (jaringan listrik, perbankan, pelabuhan, dan pusat data pemerintah) semakin meningkat seiring digitalisasi tata kelola wilayah.",
    "pertanyaan": "Langkah strategis untuk memperkuat ketahanan wilayah Indonesia dalam menghadapi ancaman keamanan siber lintas batas tersebut adalah...",
    "pilihan": {
      "A": "Menyimpan seluruh data strategis pertahanan dan kependudukan negara di server publik luar negeri tanpa sistem enkripsi",
      "B": "Menghentikan seluruh penggunaan jaringan internet dan layanan digital di instansi pemerintah maupun perbankan nasional dan kembali ke sistem arsip kertas",
      "C": "Membatasi akses literasi digital masyarakat agar warga tidak memahami cara kerja teknologi informasi dan jaringan internet",
      "D": "Membangun kedaulatan infrastruktur digital nasional, memperkuat sistem pertahanan siber terpadu, mencetak talenta keamanan siber, serta menjalin kerja sama intelijen siber internasional",
      "E": "Menyerahkan pengelolaan penuh keamanan siber infrastruktur vital negara kepada perusahaan swasta asing tanpa pengawasan otoritas nasional"
    },
    "jawaban": "D",
    "pembahasan": "Ancaman serangan siber terhadap infrastruktur vital negara membutuhkan penguatan kedaulatan infrastruktur digital nasional, sistem pertahanan siber yang terintegrasi antarlembaga, pengembangan sumber daya manusia keamanan siber, serta kerja sama intelijen siber internasional.",
    "whyRight": "Ancaman serangan siber terhadap infrastruktur vital negara membutuhkan penguatan kedaulatan infrastruktur digital nasional, sistem pertahanan siber yang terintegrasi antarlembaga, pengembangan sumber daya manusia keamanan siber, serta kerja sama intelijen siber internasional."
  },
  {
    "id": 179,
    "level": "Sedang",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Perubahan iklim global memicu pencairan es di kawasan Arktik yang berpotensi membuka jalur pelayaran baru Rute Laut Utara (Northern Sea Route) yang menghubungkan Asia Timur dan Eropa dengan jarak tempuh lebih pendek dibandingkan rute tradisional melalui Terusan Suez dan Selat Malaka.",
    "pertanyaan": "Antisipasi strategis yang perlu dilakukan Indonesia agar posisi strategis maritimnya tetap kompetitif dan tangguh terhadap dinamika perubahan rute pelayaran global tersebut adalah...",
    "pilihan": {
      "A": "Menghentikan pembangunan infrastruktur maritim di kawasan timur Indonesia dan memusatkan seluruh anggaran pada transportasi darat pedalaman",
      "B": "Menaikkan tarif jasa kepelabuhanan di seluruh pelabuhan Indonesia setinggi mungkin untuk menutup potensi penurunan jumlah kapal transit",
      "C": "Mengabaikan pengembangan pelabuhan nasional karena seluruh kapal dagang dunia dipastikan akan meninggalkan jalur pelayaran khatulistiwa secara permanen",
      "D": "Meningkatkan efisiensi dan modernisasi layanan pelabuhan hub internasional, mengembangkan ekonomi biru serta pusat industri logistik di koridor ALKI, dan memperkuat kerja sama maritim Indo-Pasifik",
      "E": "Menutup jalur pelayaran ALKI II dan ALKI III agar seluruh kapal pelayaran internasional terpaksa berputar melalui Selat Malaka"
    },
    "jawaban": "D",
    "pembahasan": "Untuk mengantisipasi potensi pergeseran rute pelayaran global akibat pencairan es Arktik, Indonesia perlu meningkatkan efisiensi dan daya saing pelabuhan hub internasional, mengembangkan kawasan industri logistik dan ekonomi biru di sepanjang koridor ALKI, serta memperkuat kerja sama maritim di kawasan Indo-Pasifik.",
    "whyRight": "Untuk mengantisipasi potensi pergeseran rute pelayaran global akibat pencairan es Arktik, Indonesia perlu meningkatkan efisiensi dan daya saing pelabuhan hub internasional, mengembangkan kawasan industri logistik dan ekonomi biru di sepanjang koridor ALKI, serta memperkuat kerja sama maritim di kawasan Indo-Pasifik."
  },
  {
    "id": 180,
    "level": "Sedang",
    "topik": "Ketahanan Wilayah",
    "narasi": "Kearifan lokal masyarakat di berbagai wilayah Indonesia—seperti sistem Subak di Bali, Sasi di Maluku dan Papua, serta Lubuk Larangan di Sumatra—terbukti mampu menjaga keseimbangan ekosistem sekaligus ketahanan pangan dan sumber daya air komunitas selama berabad-abad.",
    "pertanyaan": "Peran strategis integrasi kearifan lokal tersebut ke dalam kebijakan tata ruang dan ketahanan wilayah modern adalah...",
    "pilihan": {
      "A": "Menggantikan seluruh undang-undang tata ruang dan hukum lingkungan nasional dengan aturan adat yang berbeda-beda tanpa koordinasi antarwilayah",
      "B": "Memperkuat ketahanan sosial-ekologis berbasis partisipasi komunitas karena aturan pelestarian lingkungan menyatu dengan nilai budaya dan rasa memiliki masyarakat setempat",
      "C": "Menjadikan tradisi kearifan lokal sekadar tontonan festival wisata komersial tanpa mempertahankan fungsi ekologis pembagian air dan konservasi sumber daya",
      "D": "Menghapus pengakuan wilayah kelola masyarakat hukum adat agar seluruh hutan adat dan pesisir dapat dikonversi menjadi perkebunan monokultur",
      "E": "Membatasi penerapan kearifan lokal hanya pada generasi lanjut usia tanpa mewariskannya dalam kurikulum pendidikan generasi muda"
    },
    "jawaban": "B",
    "pembahasan": "Integrasi kearifan lokal seperti Subak, Sasi, dan Lubuk Larangan ke dalam kebijakan tata ruang modern memperkuat ketahanan sosial-ekologis karena norma pelestarian sumber daya alam dan air berakar pada nilai budaya, kesadaran kolektif, dan partisipasi aktif masyarakat setempat.",
    "whyRight": "Integrasi kearifan lokal seperti Subak, Sasi, dan Lubuk Larangan ke dalam kebijakan tata ruang modern memperkuat ketahanan sosial-ekologis karena norma pelestarian sumber daya alam dan air berakar pada nilai budaya, kesadaran kolektif, dan partisipasi aktif masyarakat setempat."
  },
  {
    "id": 181,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Indonesia memiliki tiga Alur Laut Kepulauan Indonesia (ALKI) yang melintasi perairan strategis dari utara ke selatan. Di satu sisi, keberadaan ALKI memfasilitasi kelancaran arus perdagangan maritim global dan mendukung visi Poros Maritim Dunia. Namun di sisi lain, Indonesia belum memiliki pelabuhan hub transshipment internasional yang mampu bersaing secara penuh dengan pelabuhan besar di negara tetangga, sehingga sebagian besar komoditas ekspor-impor Indonesia masih harus singgah (transshipment) di pelabuhan negara tetangga sebelum menuju pasar global.",
    "pertanyaan": "Evaluasi strategis yang paling komprehensif untuk mengubah posisi geografis ALKI dari sekadar 'jalur lintas pasif' menjadi pusat nilai tambah ekonomi maritim nasional adalah...",
    "pilihan": {
      "A": "Mengintegrasikan pelabuhan hub internasional modern dengan kawasan industri hilirisasi berorientasi ekspor, layanan bunkering/logistik kapal, konektivitas pelayaran pengumpan domestik, dan sistem navigasi maritim canggih di sepanjang koridor ALKI",
      "B": "Menghentikan ekspor melalui jalur laut dan mengalihkan seluruh pengiriman komoditas tambang serta pertanian Indonesia menggunakan transportasi kargo udara",
      "C": "Menutup seluruh jalur pelayaran ALKI bagi kapal-kapal asing dan memaksa seluruh kapal dagang dunia membongkar muatannya di pelabuhan-pelabuhan kecil yang belum memiliki fasilitas peti kemas",
      "D": "Membangun ratusan pelabuhan peti kemas berskala raksasa secara serentak di setiap pulau kecil tanpa mengintegrasikannya dengan kawasan industri maupun jaringan distribusi hinterland",
      "E": "Menyerahkan seluruh pengelolaan kepelabuhanan dan kedaulatan pengawasan navigasi di sepanjang selat-selat strategis Indonesia kepada perusahaan pelayaran asing"
    },
    "jawaban": "A",
    "pembahasan": "Agar koridor ALKI tidak sekadar menjadi jalur lintas kapal asing yang minim nilai tambah bagi ekonomi nasional, Indonesia perlu mengintegrasikan pelabuhan hub internasional berstandar global dengan kawasan industri hilirisasi berorientasi ekspor, layanan logistik dan pengisian bahan bakar kapal (bunkering), jaringan pelayaran pengumpan domestik, serta sistem navigasi maritim modern.",
    "whyRight": "Agar koridor ALKI tidak sekadar menjadi jalur lintas kapal asing yang minim nilai tambah bagi ekonomi nasional, Indonesia perlu mengintegrasikan pelabuhan hub internasional berstandar global dengan kawasan industri hilirisasi berorientasi ekspor, layanan logistik dan pengisian bahan bakar kapal (bunkering), jaringan pelayaran pengumpan domestik, serta sistem navigasi maritim modern."
  },
  {
    "id": 182,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Perhatikan situasi kompleks pada wilayah perbatasan darat dan laut Indonesia berikut:\n1) Sebagian pulau kecil terluar memiliki ekosistem terumbu karang bernilai ekologis tinggi, rentan terhadap abrasi akibat kenaikan muka air laut, dan minim cadangan air tawar.\n2) Kawasan perbatasan darat di pedalaman memiliki potensi hutan hujan tropis sebagai paru-paru dunia sekaligus ruang hidup masyarakat adat, namun menghadapi tekanan pembalakan liar dan penyelundupan lintas batas.\n3) Infrastruktur dasar dan peluang kerja formal bagi generasi muda lokal masih terbatas.",
    "pertanyaan": "Rancangan strategi ketahanan wilayah perbatasan yang memadukan pendekatan kesejahteraan (prosperity approach), kelestarian ekologis, dan keamanan (security approach) secara seimbang adalah...",
    "pilihan": {
      "A": "Membuka keran eksploitasi pasir laut dan penebangan kayu secara bebas di kawasan perbatasan agar pendapatan asli daerah melonjak dalam waktu singkat",
      "B": "Memfokuskan anggaran hanya pada pembangunan pangkalan militer tertutup dan melarang masyarakat sipil maupun nelayan tradisional beraktivitas di seluruh zona perbatasan",
      "C": "Membangun kawasan industri ekstraktif berat dan perkebunan monokultur berskala raksasa di seluruh pulau kecil terluar dan hutan perbatasan tanpa mempertimbangkan daya dukung ekosistem",
      "D": "Mengembangkan infrastruktur dasar ramah lingkungan (energi surya, pemanenan air hujan, konektivitas digital), pemberdayaan ekonomi lokal berbasis ekowisata dan hasil hutan bukan kayu, pengakuan wilayah adat, serta penguatan pos pengamanan terpadu",
      "E": "Merelokasi seluruh penduduk asli kawasan perbatasan darat dan pulau terluar ke kawasan industri di Pulau Jawa sehingga wilayah perbatasan dibiarkan kosong tanpa penghuni"
    },
    "jawaban": "D",
    "pembahasan": "Ketahanan wilayah perbatasan darat dan pulau terluar menuntut keterpaduan tiga aspek: kesejahteraan (infrastruktur energi surya, air bersih, konektivitas digital, dan ekonomi lokal), kelestarian ekologis (ekowisata, hasil hutan bukan kayu, dan pengakuan wilayah adat), serta keamanan (penguatan pos pengamanan terpadu lintas batas).",
    "whyRight": "Ketahanan wilayah perbatasan darat dan pulau terluar menuntut keterpaduan tiga aspek: kesejahteraan (infrastruktur energi surya, air bersih, konektivitas digital, dan ekonomi lokal), kelestarian ekologis (ekowisata, hasil hutan bukan kayu, dan pengakuan wilayah adat), serta keamanan (penguatan pos pengamanan terpadu lintas batas)."
  },
  {
    "id": 183,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam dinamika geoekonomi global, muncul kecenderungan proteksionisme hijau (green protectionism) dari beberapa blok ekonomi maju yang menerapkan regulasi ketat terhadap produk impor berbasis lahan, seperti aturan anti-deforestasi dan mekanisme penyesuaian batas karbon (Carbon Border Adjustment Mechanism).",
    "pertanyaan": "Respons kebijakan geostrategis dan tata kelola wilayah yang paling tepat bagi Indonesia untuk melindungi kepentingan ekspor sekaligus memperkuat ketahanan ekologis nasional adalah...",
    "pilihan": {
      "A": "Menghentikan seluruh kegiatan ekspor komoditas pertanian dan manufaktur nasional serta memutus hubungan diplomatik dengan seluruh negara yang menerapkan standar lingkungan",
      "B": "Memalsukan data asal-usul geospasial komoditas perkebunan yang berasal dari hasil pembukaan kawasan konservasi agar lolos pemeriksaan pasar internasional",
      "C": "Mempercepat sertifikasi keberlanjutan dan sistem ketertelusuran geospasial komoditas unggulan, memacu transisi energi bersih pada industri hilir, serta melakukan diplomasi dagang yang adil dengan negara mitra",
      "D": "Menghapus seluruh peraturan perlindungan kawasan hutan lindung dan lahan gambut agar biaya produksi komoditas ekspor menjadi jauh lebih murah",
      "E": "Mengalihkan seluruh lahan pertanian pangan nasional menjadi pabrik semen dan pembangkit listrik tenaga batu bara untuk pasar domestik"
    },
    "jawaban": "C",
    "pembahasan": "Menghadapi regulasi lingkungan ketat pasar global (seperti aturan anti-deforestasi dan pajak karbon lintas batas), Indonesia perlu memperkuat sistem sertifikasi keberlanjutan dan ketertelusuran geospasial komoditas unggulan, mendorong transisi energi bersih pada industri hilir, serta melakukan diplomasi dagang yang adil.",
    "whyRight": "Menghadapi regulasi lingkungan ketat pasar global (seperti aturan anti-deforestasi dan pajak karbon lintas batas), Indonesia perlu memperkuat sistem sertifikasi keberlanjutan dan ketertelusuran geospasial komoditas unggulan, mendorong transisi energi bersih pada industri hilir, serta melakukan diplomasi dagang yang adil."
  },
  {
    "id": 184,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Ketahanan pangan suatu negara kepulauan seperti Indonesia sering kali diuji oleh fenomena iklim ekstrem seperti El Nino kuat yang menyebabkan kekeringan panjang dan penurunan produksi beras di sentra-sentra pertanian Pulau Jawa, sementara wilayah lain memiliki potensi sumber pangan non-beras yang melimpah namun belum terintegrasi dalam sistem logistik nasional.",
    "pertanyaan": "Sintesis kebijakan ketahanan pangan berbasis geografi regional yang paling efektif untuk memitigasi risiko krisis pangan akibat anomali iklim tersebut adalah...",
    "pilihan": {
      "A": "Menghapus perlindungan lahan pertanian pangan berkelanjutan di Pulau Jawa karena ketahanan pangan cukup dipenuhi oleh sektor pertambangan dan industri",
      "B": "Memusatkan seluruh proyek pencetakan sawah baru hanya di satu pulau dengan mengonversi seluruh kawasan lahan gambut dalam tanpa memperhatikan hidrologi lokal",
      "C": "Mengandalkan sepenuhnya pada impor beras dari pasar internasional setiap kali terjadi El Nino tanpa melakukan diversifikasi konsumsi pangan lokal masyarakat",
      "D": "Melarang distribusi bahan pangan antarprovinsi agar setiap kabupaten dipaksa memproduksi seluruh jenis komoditas pangan meskipun tidak sesuai dengan iklim setempat",
      "E": "Membangun lumbung pangan terdesentralisasi berbasis keanekaragaman hayati lokal di setiap koridor pulau, memperkuat irigasi hemat air dan varietas tahan kering, serta mengintegrasikan jaringan logistik pangan antarpulau"
    },
    "jawaban": "E",
    "pembahasan": "Ketahanan pangan negara kepulauan dalam menghadapi anomali iklim seperti El Nino tidak dapat bertumpu pada satu jenis komoditas (beras) dan satu pulau (Jawa). Strategi yang tangguh adalah membangun lumbung pangan terdesentralisasi berbasis pangan lokal tiap koridor pulau, mengembangkan irigasi hemat air dan varietas tahan kering, serta mengintegrasikan logistik pangan antarpulau.",
    "whyRight": "Ketahanan pangan negara kepulauan dalam menghadapi anomali iklim seperti El Nino tidak dapat bertumpu pada satu jenis komoditas (beras) dan satu pulau (Jawa). Strategi yang tangguh adalah membangun lumbung pangan terdesentralisasi berbasis pangan lokal tiap koridor pulau, mengembangkan irigasi hemat air dan varietas tahan kering, serta mengintegrasikan logistik pangan antarpulau."
  },
  {
    "id": 185,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Pembangunan jembatan dan terowongan lintas selat strategis atau pengembangan jaringan kabel serat optik bawah laut di perairan kepulauan Indonesia memerlukan kajian geospasial multidimensi karena dasar laut kepulauan Indonesia memiliki topografi palung curam, jalur sesar aktif, aktivitas vulkanisme bawah laut, serta lalu lintas kapal selam dan kapal niaga internasional yang padat.",
    "pertanyaan": "Pertimbangan geoteknik dan geopolitik paling krusial dalam perencanaan infrastruktur dasar laut di perairan strategis Indonesia adalah...",
    "pilihan": {
      "A": "Pengabaian koordinasi dengan otoritas navigasi maritim internasional karena dasar laut berada di bawah permukaan air sehingga tidak terpengaruh lalu lintas kapal",
      "B": "Pembangunan infrastruktur kabel bawah laut secara lurus memotong puncak gunung api bawah laut aktif demi menghemat panjang kabel dan biaya investasi awal",
      "C": "Pemetaan batimetri dan sesar aktif resolusi tinggi untuk menghindari zona rawan gempa/longsor bawah laut, penetapan zona perlindungan kabel/pipa dari jangkar kapal, serta koordinasi lintas batas sesuai hukum laut internasional",
      "D": "Penempatan jaringan kabel serat optik utama tanpa perlindungan pada zona labuh jangkar pelabuhan internasional tersibuk agar mudah diperbaiki",
      "E": "Penghentian seluruh pembangunan jaringan telekomunikasi bawah laut antarpulau dan menggantinya sepenuhnya dengan kurir kapal kayu tradisional"
    },
    "jawaban": "C",
    "pembahasan": "Perencanaan infrastruktur dasar laut (kabel serat optik, pipa energi, maupun terowongan) di perairan Indonesia yang kompleks secara tektonik memerlukan survei batimetri dan pemetaan sesar aktif resolusi tinggi untuk menghindari zona rawan gempa/longsor bawah laut, penetapan koridor perlindungan dari jangkar kapal, serta koordinasi internasional sesuai hukum laut UNCLOS.",
    "whyRight": "Perencanaan infrastruktur dasar laut (kabel serat optik, pipa energi, maupun terowongan) di perairan Indonesia yang kompleks secara tektonik memerlukan survei batimetri dan pemetaan sesar aktif resolusi tinggi untuk menghindari zona rawan gempa/longsor bawah laut, penetapan koridor perlindungan dari jangkar kapal, serta koordinasi internasional sesuai hukum laut UNCLOS."
  },
  {
    "id": 186,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam forum kerja sama ASEAN maupun Indo-Pasifik, isu pengelolaan sumber daya perikanan bersama (shared fish stocks) dan pemberantasan Illegal, Unreported, and Unregulated (IUU) Fishing menjadi krusial karena ikan pelagis bermigrasi melintasi batas-batas Zona Ekonomi Eksklusif (ZEE) antarnegara tanpa mengenal garis batas politik.",
    "pertanyaan": "Mekanisme kerja sama regional berbasis ekosistem (Ecosystem Approach to Fisheries Management) yang paling tepat untuk menjaga keberlanjutan stok ikan lintas batas tersebut adalah...",
    "pilihan": {
      "A": "Penghapusan batas-batas Zona Ekonomi Eksklusif antarnegara di kawasan Asia Tenggara sehingga tidak diperlukan lagi pengawasan patroli maritim",
      "B": "Pelarangan total aktivitas penangkapan ikan bagi seluruh nelayan tradisional lokal sementara kapal-kapal industri asing diberikan izin bebas beroperasi",
      "C": "Penggunaan bahan peledak dan pukat harimau dasar laut di zona perbatasan untuk memaksimalkan tangkapan sebelum ikan bermigrasi ke perairan negara tetangga",
      "D": "Penerapan prinsip perlombaan tangkap bebas (open access race to fish) di mana setiap negara berlomba mengerahkan kapal penangkap ikan terbesar sebelum stok ikan habis",
      "E": "Penetapan kuota tangkap terukur berbasis riset stok bersama, pertukaran data pemantauan kapal perikanan waktu nyata, harmonisasi sanksi hukum terhadap pelaku IUU Fishing, dan perlindungan bersama zona pemijahan"
    },
    "jawaban": "E",
    "pembahasan": "Karena sumber daya ikan pelagis bermigrasi melintasi batas ZEE antarnegara, pengelolaan berkelanjutan menuntut pendekatan berbasis ekosistem (EAFM) melalui penetapan kuota tangkap terukur berbasis riset stok bersama, pertukaran data pemantauan kapal secara real-time, harmonisasi penegakan hukum terhadap IUU Fishing, dan perlindungan zona pemijahan bersama.",
    "whyRight": "Karena sumber daya ikan pelagis bermigrasi melintasi batas ZEE antarnegara, pengelolaan berkelanjutan menuntut pendekatan berbasis ekosistem (EAFM) melalui penetapan kuota tangkap terukur berbasis riset stok bersama, pertukaran data pemantauan kapal secara real-time, harmonisasi penegakan hukum terhadap IUU Fishing, dan perlindungan zona pemijahan bersama."
  },
  {
    "id": 187,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Konsep 'Smart Defense' dan ketahanan wilayah terpadu di era modern memandang bahwa ancaman terhadap kedaulatan dan keutuhan wilayah tidak selalu hadir dalam bentuk invasi militer konvensional, melainkan sering kali berbentuk penguasaan rantai pasok komoditas strategis, ketergantungan teknologi kritis, disinformasi digital yang memecah belah kohesi sosial, serta degradasi lingkungan hidup.",
    "pertanyaan": "Strategi penguatan Pancagatra dalam Ketahanan Nasional Indonesia yang paling relevan untuk merespons spektrum ancaman non-konvensional multidimensi tersebut adalah...",
    "pilihan": {
      "A": "Mengalokasikan seluruh anggaran negara hanya untuk pembelian alat utama sistem persenjataan berat dan menghapus anggaran pendidikan, riset, serta konservasi lingkungan",
      "B": "Memutus seluruh akses informasi global dan melarang kerja sama riset teknologi dengan perguruan tinggi internasional untuk mencegah masuknya pengaruh luar",
      "C": "Mengabaikan kerukunan sosial dan literasi digital masyarakat karena ketahanan nasional sepenuhnya hanya ditentukan oleh kekuatan fisik batas wilayah",
      "D": "Menyerahkan pengelolaan seluruh infrastruktur energi, telekomunikasi, dan cadangan pangan strategis nasional kepada perusahaan asing agar lebih efisien",
      "E": "Membangun kemandirian rantai pasok pangan-energi-teknologi nasional, memperkuat literasi digital dan kohesi sosial budaya berbasis kebinekaan, serta menegakkan tata kelola lingkungan berkelanjutan"
    },
    "jawaban": "E",
    "pembahasan": "Ancaman non-konvensional abad ke-21 menyasar kerentanan rantai pasok, teknologi, kohesi sosial, dan lingkungan. Penguatan Pancagatra Ketahanan Nasional dilakukan dengan membangun kemandirian rantai pasok pangan-energi-teknologi, memperkuat literasi digital dan kerukunan dalam kebinekaan, serta menegakkan tata kelola lingkungan berkelanjutan.",
    "whyRight": "Ancaman non-konvensional abad ke-21 menyasar kerentanan rantai pasok, teknologi, kohesi sosial, dan lingkungan. Penguatan Pancagatra Ketahanan Nasional dilakukan dengan membangun kemandirian rantai pasok pangan-energi-teknologi, memperkuat literasi digital dan kerukunan dalam kebinekaan, serta menegakkan tata kelola lingkungan berkelanjutan."
  },
  {
    "id": 188,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Indonesia berada pada posisi unik di mana bagian barat wilayahnya memiliki karakteristik biogeografi Oriental (Paparan Sunda) dengan keanekaragaman hayati mamalia besar dan hutan dipterokarpa, bagian timur memiliki karakteristik Australasia (Paparan Sahul), sedangkan bagian tengah merupakan zona peralihan Wallacea yang memiliki tingkat endemisitas spesies sangat tinggi.",
    "pertanyaan": "Nilai strategis keanekaragaman hayati dan posisi biogeografis unik tersebut bagi diplomasi sains, ekonomi hijau, dan ketahanan wilayah Indonesia adalah...",
    "pilihan": {
      "A": "Mendorong penangkapan dan perdagangan satwa endemik kawasan Wallacea secara bebas ke pasar kolektor internasional untuk meningkatkan pendapatan devisa cepat",
      "B": "Mengonversi seluruh kawasan hutan endemik di zona peralihan Wallacea menjadi perkebunan monokultur karena spesies endemik tidak memiliki nilai ekonomi",
      "C": "Menyerahkan seluruh sampel genetik tumbuhan dan satwa endemik Indonesia kepada lembaga asing tanpa perjanjian pembagian keuntungan (access and benefit sharing)",
      "D": "Menjadikan Indonesia sebagai pusat riset biodiversitas dan bioprospeksi global (obat-obatan dan pangan masa depan) yang bernilai ekonomi tinggi apabila dijaga melalui tata ruang konservasi dan perlindungan hak kekayaan intelektual hayati",
      "E": "Menyeragamkan seluruh ekosistem hutan di Papua dan Sulawesi dengan menanam spesies tumbuhan dari Sumatra agar pengelolaan kehutanan menjadi lebih seragam"
    },
    "jawaban": "D",
    "pembahasan": "Posisi biogeografis Indonesia yang mencakup Paparan Sunda (Oriental), zona peralihan Wallacea dengan spesies endemik tinggi, dan Paparan Sahul (Australasia) menjadikan Indonesia mega-biodiversitas global. Kekayaan ini bernilai strategis bagi diplomasi sains dan ekonomi hijau sebagai pusat riset bioprospeksi (farmasi dan pangan masa depan) yang dilindungi tata ruang konservasi dan perlindungan hak kekayaan intelektual hayati.",
    "whyRight": "Posisi biogeografis Indonesia yang mencakup Paparan Sunda (Oriental), zona peralihan Wallacea dengan spesies endemik tinggi, dan Paparan Sahul (Australasia) menjadikan Indonesia mega-biodiversitas global. Kekayaan ini bernilai strategis bagi diplomasi sains dan ekonomi hijau sebagai pusat riset bioprospeksi (farmasi dan pangan masa depan) yang dilindungi tata ruang konservasi dan perlindungan hak kekayaan intelektual hayati."
  },
  {
    "id": 189,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Kerja sama segitiga pertumbuhan ekonomi seperti IMT-GT dan BIMP-EAGA dirancang untuk memanfaatkan komplementaritas (saling melengkapi) keunggulan geografis dan ekonomi antarwilayah perbatasan negara anggota.",
    "pertanyaan": "Analisis kritis mengenai faktor utama yang sering membuat kerja sama segitiga pertumbuhan belum mencapai potensi optimalnya serta solusi keruangan yang tepat adalah...",
    "pilihan": {
      "A": "Terlalu kuatnya dominasi industri teknologi tinggi di wilayah perbatasan; solusinya adalah mengembalikan ekonomi perbatasan ke sektor pertanian subsisten",
      "B": "Terlalu tingginya perbedaan bahasa dan budaya antarnegara anggota; solusinya adalah menghapus seluruh kurikulum budaya lokal dan menggantinya dengan satu bahasa buatan",
      "C": "Kesamaan struktur komoditas primer antarwilayah sehingga lebih bersifat bersaing daripada saling melengkapi; solusinya adalah spesialisasi rantai nilai pengolahan, harmonisasi regulasi lintas batas, dan integrasi jaringan logistik regional",
      "D": "Tidak adanya minat pelaku usaha swasta untuk berinvestasi di wilayah perbatasan; solusinya adalah melarang perdagangan lintas batas secara permanen",
      "E": "Berlebihannya infrastruktur pelabuhan dan bandara internasional di wilayah perbatasan; solusinya adalah menutup sebagian infrastruktur transportasi lintas negara"
    },
    "jawaban": "C",
    "pembahasan": "Kerja sama segitiga pertumbuhan seperti IMT-GT dan BIMP-EAGA sering kurang optimal karena wilayah perbatasan yang terlibat menghasilkan komoditas primer sejenis (sehingga bersaing, bukan saling melengkapi) serta terhambat regulasi lintas batas. Solusinya adalah spesialisasi rantai nilai pengolahan, harmonisasi prosedur kepabeanan, dan integrasi logistik regional.",
    "whyRight": "Kerja sama segitiga pertumbuhan seperti IMT-GT dan BIMP-EAGA sering kurang optimal karena wilayah perbatasan yang terlibat menghasilkan komoditas primer sejenis (sehingga bersaing, bukan saling melengkapi) serta terhambat regulasi lintas batas. Solusinya adalah spesialisasi rantai nilai pengolahan, harmonisasi prosedur kepabeanan, dan integrasi logistik regional."
  },
  {
    "id": 190,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Dalam menghadapi perubahan iklim global dan transisi geopolitik abad ke-21, ketahanan wilayah Indonesia sebagai negara kepulauan sangat bergantung pada sinergi antara penataan ruang darat dan laut (integrasi RTRW dan RZWP3K).",
    "pertanyaan": "Alasan fundamental mengapa integrasi tata ruang darat dan laut menjadi kunci ketahanan ekologis dan ekonomi wilayah kepulauan Indonesia adalah...",
    "pilihan": {
      "A": "Tata ruang laut tidak memiliki keterkaitan dengan aktivitas ekonomi masyarakat daratan sehingga penyusunannya cukup dilakukan oleh satu instansi tanpa koordinasi",
      "B": "Integrasi tata ruang bertujuan mengubah seluruh wilayah perairan dangkal di antara pulau-pulau Indonesia menjadi daratan reklamasi untuk industri berat",
      "C": "Penggabungan rencana tata ruang memungkinkan seluruh limbah industri daratan dialirkan langsung ke laut dalam tanpa melalui instalasi pengolahan limbah",
      "D": "Ekosistem daratan (DAS) dan perairan pesisir-laut merupakan satu kesatuan hidrologis dan ekologis yang saling terhubung, sehingga kerusakan di darat langsung merusak produktivitas perikanan, terumbu karang, dan ketahanan pesisir",
      "E": "Integrasi tata ruang darat dan laut bertujuan menghapus batas antara zona lindung hutan dengan zona jalur pelayaran kapal tanker internasional"
    },
    "jawaban": "D",
    "pembahasan": "Di negara kepulauan, daratan (Daerah Aliran Sungai) dan perairan pesisir-laut merupakan satu kesatuan ekosistem hidrologis yang saling memengaruhi. Kerusakan hutan, erosi, dan pencemaran limbah di daratan akan terbawa aliran sungai ke pesisir dan merusak terumbu karang, padang lamun, serta stok perikanan, sehingga tata ruang darat (RTRW) dan laut (RZWP3K) wajib disinergikan.",
    "whyRight": "Di negara kepulauan, daratan (Daerah Aliran Sungai) dan perairan pesisir-laut merupakan satu kesatuan ekosistem hidrologis yang saling memengaruhi. Kerusakan hutan, erosi, dan pencemaran limbah di daratan akan terbawa aliran sungai ke pesisir dan merusak terumbu karang, padang lamun, serta stok perikanan, sehingga tata ruang darat (RTRW) dan laut (RZWP3K) wajib disinergikan."
  },
  {
    "id": 191,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Konsep 'Indo-Pasifik' yang berkembang dalam diskursus geopolitik kontemporer menempatkan kepulauan Indonesia tepat di titik simpul geografis antara Samudra Hindia dan Samudra Pasifik. Melalui dokumen ASEAN Outlook on the Indo-Pacific (AOIP) yang diprakarsai Indonesia, kawasan ini diarahkan untuk mengedepankan dialog, kerja sama maritim, konektivitas, dan pencapaian SDGs.",
    "pertanyaan": "Makna strategis prakarsa Indonesia dalam ASEAN Outlook on the Indo-Pacific bagi ketahanan wilayah dan posisi tawar global Indonesia adalah...",
    "pilihan": {
      "A": "Membentuk aliansi militer tertutup yang bertujuan menutup akses perdagangan seluruh negara di luar kawasan Asia Tenggara dan Pasifik Selatan",
      "B": "Menyerahkan kepemimpinan pengelolaan jalur pelayaran Selat Malaka dan Selat Sunda kepada kekuatan maritim ekstra-kawasan demi efisiensi keamanan",
      "C": "Menegaskan peran Indonesia sebagai kekuatan penengah (middle power) yang menjaga otonomi strategis kawasan agar tidak terseret konflik blok kekuatan besar sekaligus memajukan kerja sama ekonomi biru dan konektivitas",
      "D": "Menjadikan seluruh pulau-pulau kecil terluar Indonesia sebagai zona bebas militer dan bebas hukum yang terbuka bagi ekspansi negara lain",
      "E": "Mengisolasi perekonomian Indonesia dari investasi infrastruktur konektivitas lintas negara di kawasan Samudra Hindia dan Pasifik"
    },
    "jawaban": "C",
    "pembahasan": "Prakarsa Indonesia dalam ASEAN Outlook on the Indo-Pacific (AOIP) menegaskan posisi strategis Indonesia sebagai kekuatan penengah (middle power) yang menjaga sentralitas ASEAN, mencegah kawasan Indo-Pasifik terbelah oleh rivalitas blok kekuatan besar, serta mengarahkan kerja sama kawasan pada dialog inklusif, konektivitas, dan ekonomi biru.",
    "whyRight": "Prakarsa Indonesia dalam ASEAN Outlook on the Indo-Pacific (AOIP) menegaskan posisi strategis Indonesia sebagai kekuatan penengah (middle power) yang menjaga sentralitas ASEAN, mencegah kawasan Indo-Pasifik terbelah oleh rivalitas blok kekuatan besar, serta mengarahkan kerja sama kawasan pada dialog inklusif, konektivitas, dan ekonomi biru."
  },
  {
    "id": 192,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Urbanisasi yang sangat cepat menuju kawasan megapolitan di wilayah pesisir utara Pulau Jawa disertai dengan penurunan muka tanah (land subsidence) akibat eksploitasi air tanah berlebih serta kenaikan permukaan air laut global menimbulkan ancaman serius terhadap pusat gravitasi ekonomi nasional.",
    "pertanyaan": "Strategi komprehensif jangka panjang yang memadukan penataan ruang, teknologi, dan pemerataan wilayah untuk menjaga ketahanan nasional dari ancaman tersebut adalah...",
    "pilihan": {
      "A": "Memusatkan pembangunan kawasan industri dan permukiman baru di atas lahan reklamasi teluk tanpa sistem pengendalian penurunan muka tanah",
      "B": "Membiarkan seluruh kawasan pesisir utara Jawa tergenang secara alami tanpa upaya perlindungan infrastruktur maupun relokasi penduduk yang tinggal di zona rawan",
      "C": "Penghentian total pengambilan air tanah dalam melalui penyediaan jaringan air bersih perpipaan, rehabilitasi ekosistem pesisir dan sistem pengendalian banjir terpadu, serta pengembangan kutub-kutub pertumbuhan baru di luar Pulau Jawa",
      "D": "Menghentikan seluruh pembangunan infrastruktur transportasi dan energi di luar Pulau Jawa agar seluruh anggaran terfokus pada pengeringan air laut",
      "E": "Meningkatkan pemompaan air tanah dalam secara besar-besaran di kawasan industri pesisir untuk membiayai pembangunan tanggul laut raksasa tanpa memperbaiki tata ruang"
    },
    "jawaban": "C",
    "pembahasan": "Ancaman tenggelamnya pesisir utara Jawa akibat penurunan muka tanah (land subsidence) dan kenaikan muka air laut membutuhkan solusi jangka panjang yang menyeluruh: penghentian penyedotan air tanah dalam melalui penyediaan air bersih perpipaan, rehabilitasi sabuk hijau mangrove dan sistem pengendalian banjir terpadu, serta pengembangan kutub-kutub pertumbuhan baru di luar Pulau Jawa untuk mengurangi tekanan urbanisasi.",
    "whyRight": "Ancaman tenggelamnya pesisir utara Jawa akibat penurunan muka tanah (land subsidence) dan kenaikan muka air laut membutuhkan solusi jangka panjang yang menyeluruh: penghentian penyedotan air tanah dalam melalui penyediaan air bersih perpipaan, rehabilitasi sabuk hijau mangrove dan sistem pengendalian banjir terpadu, serta pengembangan kutub-kutub pertumbuhan baru di luar Pulau Jawa untuk mengurangi tekanan urbanisasi."
  },
  {
    "id": 193,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Perkembangan teknologi perdagangan lintas batas digital (cross-border e-commerce) membuka peluang besar bagi produk kreatif Indonesia menembus pasar global, namun juga memunculkan ancaman banjir produk impor murah yang dapat mematikan industri manufaktur dan UMKM dalam negeri.",
    "pertanyaan": "Kebijakan geoekonomi dan regulasi perdagangan yang paling seimbang untuk melindungi ketahanan industri domestik tanpa menutup diri dari ekosistem ekonomi digital global adalah...",
    "pilihan": {
      "A": "Membebaskan seluruh barang impor bernilai rendah dari pajak dan standar mutu nasional agar harga konsumsi domestik turun serendah mungkin",
      "B": "Menutup seluruh pabrik tekstil dan manufaktur padat karya nasional agar tenaga kerja beralih sepenuhnya menjadi importir barang konsumsi asing",
      "C": "Melarang pelaku UMKM Indonesia menjual produknya ke pasar luar negeri karena dikhawatirkan mengurangi stok barang konsumsi di dalam negeri",
      "D": "Memblokir seluruh jaringan internet internasional dan melarang warga negara mengakses platform perdagangan global secara permanen",
      "E": "Menerapkan standar mutu dan keamanan produk impor secara ketat, mengenakan bea masuk serta pajak digital yang adil, serta memberikan insentif inovasi dan akselerasi ekspor bagi UMKM lokal"
    },
    "jawaban": "E",
    "pembahasan": "Menghadapi arus perdagangan digital lintas batas (cross-border e-commerce), pemerintah perlu menjaga keseimbangan antara keterbukaan pasar dan perlindungan industri domestik dengan menerapkan standar mutu (SNI) dan keamanan produk impor secara ketat, mengenakan bea masuk serta pajak digital yang setara, serta memperkuat insentif inovasi dan ekspor bagi UMKM lokal.",
    "whyRight": "Menghadapi arus perdagangan digital lintas batas (cross-border e-commerce), pemerintah perlu menjaga keseimbangan antara keterbukaan pasar dan perlindungan industri domestik dengan menerapkan standar mutu (SNI) dan keamanan produk impor secara ketat, mengenakan bea masuk serta pajak digital yang setara, serta memperkuat insentif inovasi dan ekspor bagi UMKM lokal."
  },
  {
    "id": 194,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Dalam kajian geografi politik, bentuk wilayah negara terbagi atas negara kompak (compact), memanjang (elongated), terpecah-pecah/kepulauan (fragmented), berlubang (perforated), dan menjorok (prorupted). Indonesia merupakan contoh klasik negara berbentuk fragmented (kepulauan) dengan bentang geografis membentang lebih dari 5.000 kilometer dari barat ke timur.",
    "pertanyaan": "Tantangan utama negara berbentuk fragmented seperti Indonesia dalam menjaga keutuhan teritorial dan kohesi nasional serta strategi geopolitik yang tepat untuk mengatasinya adalah...",
    "pilihan": {
      "A": "Tidak adanya batas maritim dengan negara tetangga karena seluruh wilayah perairan Indonesia dikelilingi oleh daratan benua tunggal",
      "B": "Rendahnya potensi sumber daya kelautan sehingga strategi ketahanan nasional harus difokuskan sepenuhnya pada ekspansi wilayah daratan pedalaman",
      "C": "Tingginya biaya konektivitas fisik, potensi disparitas pembangunan antarpulau, dan kerentanan infiltrasi di perbatasan maritim; diatasi melalui penguatan transportasi laut-udara terpadu, desentralisasi pembangunan yang adil, dan penegakan Wawasan Nusantara",
      "D": "Terlalu mudahnya pergerakan transportasi darat antarpulau sehingga tidak diperlukan pembangunan armada pelayaran maupun penerbangan perintis",
      "E": "Keseragaman mutlak kondisi iklim, budaya, dan sumber daya alam di seluruh pulau sehingga setiap daerah tidak perlu melakukan perdagangan antarpulau"
    },
    "jawaban": "C",
    "pembahasan": "Sebagai negara berbentuk kepulauan terpisah (fragmented) dengan bentang lebih dari 5.000 km, tantangan utama Indonesia adalah tingginya biaya logistik antarpulau, ketimpangan pembangunan wilayah, dan kerentanan perbatasan maritim. Strategi geopolitik yang tepat adalah penguatan sistem transportasi laut-udara terpadu, pemerataan pembangunan antarkawasan, dan penegakan Wawasan Nusantara.",
    "whyRight": "Sebagai negara berbentuk kepulauan terpisah (fragmented) dengan bentang lebih dari 5.000 km, tantangan utama Indonesia adalah tingginya biaya logistik antarpulau, ketimpangan pembangunan wilayah, dan kerentanan perbatasan maritim. Strategi geopolitik yang tepat adalah penguatan sistem transportasi laut-udara terpadu, pemerataan pembangunan antarkawasan, dan penegakan Wawasan Nusantara."
  },
  {
    "id": 195,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Kawasan Segitiga Terumbu Karang Dunia (Coral Triangle) yang mencakup sebagian besar perairan Indonesia bagian tengah dan timur merupakan pusat keanekaragaman hayati laut tertinggi di bumi yang menopang ketahanan pangan dan mata pencaharian jutaan masyarakat pesisir.",
    "pertanyaan": "Sinergi antara kerja sama regional (Coral Triangle Initiative) dan kebijakan tata ruang laut nasional yang paling efektif untuk menjaga kelestarian sekaligus nilai ekonomi kawasan tersebut adalah...",
    "pilihan": {
      "A": "Mengizinkan penambangan terumbu karang secara besar-besaran untuk bahan baku konstruksi jalan raya di pulau-pulau kecil terluar",
      "B": "Memperluas jejaring kawasan konservasi perairan terkelola efektif, mengembangkan ekowisata bahari berkelanjutan, memerangi penangkapan ikan destruktif secara lintas batas, serta memberdayakan masyarakat pesisir sebagai penjaga ekosistem",
      "C": "Menyerahkan seluruh pengelolaan kawasan konservasi laut nasional kepada perusahaan wisata asing tanpa melibatkan nelayan dan masyarakat adat setempat",
      "D": "Membuka jalur pelayaran kapal tanker pengangkut bahan kimia berbahaya melintasi zona inti terumbu karang demi memperpendek waktu tempuh pelayaran",
      "E": "Menghentikan seluruh riset kelautan internasional dan menutup akses data kesehatan terumbu karang dari komunitas ilmiah nasional"
    },
    "jawaban": "B",
    "pembahasan": "Melalui kerja sama regional Coral Triangle Initiative dan kebijakan tata ruang laut nasional, kelestarian serta nilai ekonomi Segitiga Terumbu Karang dijaga dengan memperluas jejaring kawasan konservasi perairan yang dikelola efektif, mengembangkan ekowisata bahari berkelanjutan, memberantas penangkapan ikan destruktif lintas batas, dan memberdayakan masyarakat pesisir.",
    "whyRight": "Melalui kerja sama regional Coral Triangle Initiative dan kebijakan tata ruang laut nasional, kelestarian serta nilai ekonomi Segitiga Terumbu Karang dijaga dengan memperluas jejaring kawasan konservasi perairan yang dikelola efektif, mengembangkan ekowisata bahari berkelanjutan, memberantas penangkapan ikan destruktif lintas batas, dan memberdayakan masyarakat pesisir."
  },
  {
    "id": 196,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Dalam upaya mendorong hilirisasi industri mineral dan baterai kendaraan listrik, Indonesia menjalin kerja sama investasi dengan berbagai negara mitra yang memiliki teknologi pemrosesan mutakhir dan akses rantai pasok global.",
    "pertanyaan": "Syarat strategis yang harus ditegakkan dalam perjanjian kerja sama investasi hilirisasi tersebut agar memberikan dampak transformatif bagi ketahanan ekonomi dan teknologi wilayah adalah...",
    "pilihan": {
      "A": "Pembebasan penuh dari kewajiban pengelolaan limbah industri dan reklamasi lahan bekas tambang selama masa berlaku kontrak investasi",
      "B": "Pengiriman seluruh produk setengah jadi hasil pemurnian ke negara asal investor tanpa membangun ekosistem industri turunan di dalam negeri",
      "C": "Pemberian izin penggunaan tenaga kerja asing untuk seluruh posisi pekerjaan mulai dari pekerja kasar hingga manajerial tanpa batas waktu",
      "D": "Kewajiban transfer teknologi dan riset bersama, penyerapan serta peningkatan kapasitas tenaga kerja lokal, keterkaitan rantai pasok dengan industri domestik, dan kepatuhan ketat terhadap standar lingkungan berkelanjutan",
      "E": "Penghapusan kewajiban pembayaran royalti dan pajak daerah agar tingkat pengembalian modal investor tercapai dalam waktu kurang dari dua tahun"
    },
    "jawaban": "D",
    "pembahasan": "Kerja sama investasi hilirisasi mineral dan baterai kendaraan listrik akan memberikan dampak transformatif bagi ketahanan nasional apabila disertai syarat wajib transfer teknologi dan riset bersama, peningkatan kapasitas serta penyerapan tenaga kerja lokal, keterkaitan rantai pasok dengan industri domestik, dan kepatuhan ketat terhadap standar kelestarian lingkungan.",
    "whyRight": "Kerja sama investasi hilirisasi mineral dan baterai kendaraan listrik akan memberikan dampak transformatif bagi ketahanan nasional apabila disertai syarat wajib transfer teknologi dan riset bersama, peningkatan kapasitas serta penyerapan tenaga kerja lokal, keterkaitan rantai pasok dengan industri domestik, dan kepatuhan ketat terhadap standar kelestarian lingkungan."
  },
  {
    "id": 197,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Bencana hidrometeorologi seperti banjir bandang, tanah longsor, dan kekeringan mendominasi lebih dari 90 persen kejadian bencana di Indonesia setiap tahunnya, yang berdampak langsung pada kerusakan infrastruktur vital, gangguan distribusi logistik, dan penurunan produktivitas ekonomi daerah.",
    "pertanyaan": "Integrasi kebijakan penataan ruang dan adaptasi perubahan iklim yang paling efektif untuk meningkatkan ketahanan wilayah terhadap bencana hidrometeorologi adalah...",
    "pilihan": {
      "A": "Mengandalkan sepenuhnya pada penyaluran bantuan logistik tanggap darurat setelah bencana terjadi tanpa melakukan perubahan apa pun terhadap izin alih fungsi hutan di kawasan hulu",
      "B": "Menghapus peta kawasan rawan bencana dari dokumen Rencana Detail Tata Ruang agar nilai jual tanah di daerah rawan tidak mengalami penurunan",
      "C": "Membangun kawasan permukiman baru di dataran banjir sungai dan lereng curam dengan alasan keterbatasan lahan datar di pusat perkotaan",
      "D": "Menebang seluruh vegetasi di sekitar waduk dan sungai untuk mempermudah alat berat melakukan pengerukan sedimentasi setiap tahun",
      "E": "Restorasi ekosistem hulu DAS dan lahan gambut, penegakan sempadan sungai dan zona rawan longsor dalam RTRW, pembangunan infrastruktur hijau-abu-abu (sponge city), serta penguatan sistem peringatan dini berbasis komunitas"
    },
    "jawaban": "E",
    "pembahasan": "Mitigasi bencana hidrometeorologi (banjir bandang, longsor, kekeringan) menuntut integrasi tata ruang dan adaptasi iklim dari hulu ke hilir: restorasi hutan hulu DAS dan ekosistem gambut, penegakan batas sempadan sungai dan zona rawan longsor dalam RTRW, penerapan konsep kota spons (sponge city) yang memadukan infrastruktur hijau dan drainase, serta sistem peringatan dini berbasis komunitas.",
    "whyRight": "Mitigasi bencana hidrometeorologi (banjir bandang, longsor, kekeringan) menuntut integrasi tata ruang dan adaptasi iklim dari hulu ke hilir: restorasi hutan hulu DAS dan ekosistem gambut, penegakan batas sempadan sungai dan zona rawan longsor dalam RTRW, penerapan konsep kota spons (sponge city) yang memadukan infrastruktur hijau dan drainase, serta sistem peringatan dini berbasis komunitas."
  },
  {
    "id": 198,
    "level": "Sulit",
    "topik": "Posisi Strategis Indonesia",
    "narasi": "Keberadaan Indonesia sebagai negara demokrasi kepulauan terbesar di dunia yang memiliki populasi muslim terbesar sekaligus menjunjung tinggi kemajemukan budaya dalam bingkai Bhinneka Tunggal Ika menjadi modal 'soft power' (kekuatan lunak) yang unik dalam diplomasi internasional.",
    "pertanyaan": "Kontribusi strategis modal soft power tersebut terhadap penguatan ketahanan nasional dan peran Indonesia dalam kerja sama antarnegara adalah...",
    "pilihan": {
      "A": "Mengurangi pentingnya pembangunan ekonomi kerakyatan di daerah karena citra diplomatik luar negeri sudah cukup menjamin kesejahteraan warga",
      "B": "Meningkatkan kredibilitas dan kepercayaan internasional terhadap Indonesia sebagai mediator perdamaian kawasan, teladan harmoni sosial dalam keberagaman, serta mitra strategis kerja sama pembangunan global",
      "C": "Membatasi kerja sama internasional hanya dengan negara-negara yang memiliki kesamaan latar belakang budaya dan sistem pemerintahan yang identik",
      "D": "Menggantikan sepenuhnya kebutuhan terhadap kekuatan pertahanan maritim, ketahanan pangan, dan kemandirian teknologi nasional",
      "E": "Mendorong Indonesia untuk mencampuri urusan politik dalam negeri negara lain secara sepihak tanpa menghormati kedaulatan masing-masing negara"
    },
    "jawaban": "B",
    "pembahasan": "Modal soft power Indonesia sebagai negara demokrasi kepulauan yang majemuk dan menjunjung toleransi dalam bingkai Bhinneka Tunggal Ika meningkatkan kredibilitas serta kepercayaan komunitas internasional terhadap Indonesia sebagai mediator konflik kawasan, mitra strategis kerja sama Selatan-Selatan, dan teladan harmoni sosial global.",
    "whyRight": "Modal soft power Indonesia sebagai negara demokrasi kepulauan yang majemuk dan menjunjung toleransi dalam bingkai Bhinneka Tunggal Ika meningkatkan kredibilitas serta kepercayaan komunitas internasional terhadap Indonesia sebagai mediator konflik kawasan, mitra strategis kerja sama Selatan-Selatan, dan teladan harmoni sosial global."
  },
  {
    "id": 199,
    "level": "Sulit",
    "topik": "Kerja Sama Antarnegara",
    "narasi": "Pembangunan konektivitas infrastruktur regional lintas negara—seperti jaringan transmisi listrik lintas batas (ASEAN Power Grid) dan jaringan pipa gas regional—mulai dikembangkan untuk mengoptimalkan distribusi energi bersih antarnegara di Asia Tenggara.",
    "pertanyaan": "Manfaat geostrategis dan ekonomis keterlibatan Indonesia dalam integrasi jaringan energi regional tersebut apabila dikelola secara bijak adalah...",
    "pilihan": {
      "A": "Meningkatkan penggunaan pembangkit listrik tenaga batu bara beremisi tinggi di perbatasan untuk dijual sebagai energi hijau ke pasar regional",
      "B": "Membuka peluang ekspor energi terbarukan surplus dari wilayah kaya potensi alam (seperti tenaga air dan surya) sekaligus memperkuat keandalan pasokan energi dan kerja sama stabilitas kawasan",
      "C": "Menyerahkan kendali seluruh jaringan transmisi listrik nasional kepada operator asing sehingga pasokan listrik domestik dapat diputus sewaktu-waktu",
      "D": "Menghentikan pembangunan pembangkit listrik energi terbarukan di pulau-pulau kecil Indonesia karena seluruh kebutuhan listrik diimpor dari negara tetangga",
      "E": "Menguras seluruh cadangan energi domestik untuk dijual ke luar negeri sementara wilayah pedalaman Indonesia sendiri masih mengalami pemadaman listrik bergilir"
    },
    "jawaban": "B",
    "pembahasan": "Keterlibatan Indonesia dalam integrasi jaringan energi regional seperti ASEAN Power Grid memberikan peluang strategis untuk mengekspor surplus energi baru terbarukan (seperti pembangkit listrik tenaga air dan surya) dari wilayah kaya potensi alam, sekaligus memperkuat keandalan pasokan energi dan stabilitas kerja sama kawasan Asia Tenggara.",
    "whyRight": "Keterlibatan Indonesia dalam integrasi jaringan energi regional seperti ASEAN Power Grid memberikan peluang strategis untuk mengekspor surplus energi baru terbarukan (seperti pembangkit listrik tenaga air dan surya) dari wilayah kaya potensi alam, sekaligus memperkuat keandalan pasokan energi dan stabilitas kerja sama kawasan Asia Tenggara."
  },
  {
    "id": 200,
    "level": "Sulit",
    "topik": "Ketahanan Wilayah",
    "narasi": "Evaluasi menyeluruh terhadap keterkaitan antara Bab 1 (Tata Ruang dan Kebahagiaan), Bab 2 (Pembangunan Wilayah Era Industri 4.0 & Masyarakat 5.0), dan Bab 3 (Kerja Sama Antarnegara & Ketahanan Wilayah) menunjukkan bahwa ketiga aspek tersebut membentuk satu kesatuan sistem geografis yang saling memengaruhi.",
    "pertanyaan": "Sintesis paling komprehensif mengenai wujud ideal pembangunan wilayah Indonesia menuju Indonesia Emas 2045 berdasarkan integrasi ketiga bab tersebut adalah...",
    "pilihan": {
      "A": "Terpusatnya seluruh pertumbuhan ekonomi dan populasi di kawasan metropolitan Pulau Jawa dengan mengandalkan impor pangan dan energi yang dibiayai oleh ekspor bahan mentah tambang",
      "B": "Terwujudnya tata ruang kepulauan yang adil dan tangguh bencana, pemanfaatan teknologi Industri 4.0 yang berpusat pada kebahagiaan manusia (Masyarakat 5.0), serta kemandirian ekonomi biru-hijau yang berdaulat dalam kerja sama global",
      "C": "Penerapan otomatisasi industri berat tanpa regulasi lingkungan di seluruh kawasan lindung demi mengejar peringkat pertumbuhan produk domestik bruto tertinggi di dunia",
      "D": "Penutupan seluruh akses perdagangan dan kerja sama teknologi internasional agar Indonesia berkembang secara terisolasi tanpa pengaruh dinamika global",
      "E": "Penyerahan seluruh pengelolaan tata ruang kota dan desa kepada algoritma kecerdasan buatan tanpa melibatkan partisipasi masyarakat lokal maupun nilai kearifan budaya"
    },
    "jawaban": "B",
    "pembahasan": "Integrasi Bab 1, Bab 2, dan Bab 3 merumuskan visi pembangunan wilayah Indonesia menuju Indonesia Emas 2045 secara utuh: mewujudkan tata ruang kepulauan yang berkeadilan dan tangguh bencana untuk kebahagiaan warga (Bab 1), memanfaatkan teknologi Revolusi Industri 4.0 yang berpusat pada manusia/Masyarakat 5.0 (Bab 2), serta memperkuat kemandirian ekonomi biru-hijau dan kedaulatan wilayah dalam kerja sama global (Bab 3).",
    "whyRight": "Integrasi Bab 1, Bab 2, dan Bab 3 merumuskan visi pembangunan wilayah Indonesia menuju Indonesia Emas 2045 secara utuh: mewujudkan tata ruang kepulauan yang berkeadilan dan tangguh bencana untuk kebahagiaan warga (Bab 1), memanfaatkan teknologi Revolusi Industri 4.0 yang berpusat pada manusia/Masyarakat 5.0 (Bab 2), serta memperkuat kemandirian ekonomi biru-hijau dan kedaulatan wilayah dalam kerja sama global (Bab 3)."
  }
];

// Alias kompatibilitas untuk berbagai penamaan variabel di file HTML & ES Module
const bankSoalGeografiXII = bankSoal;
const FULL_BANK_GEOGRAFI = bankSoal;
const bankSoalGeografi = bankSoal;
const soalGeografi = bankSoal;
const questions = bankSoal;

if (typeof window !== "undefined") {
  window.bankSoal = bankSoal;
  window.bankSoalGeografiXII = bankSoal;
  window.FULL_BANK_GEOGRAFI = bankSoal;
  window.bankSoalGeografi = bankSoal;
  window.soalGeografi = bankSoal;
  window.questions = bankSoal;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    bankSoal,
    bankSoalGeografiXII,
    FULL_BANK_GEOGRAFI,
    bankSoalGeografi,
    soalGeografi,
    questions
  };
}

export {
  bankSoal,
  bankSoalGeografiXII,
  FULL_BANK_GEOGRAFI,
  bankSoalGeografi,
  soalGeografi,
  questions
};
export default bankSoal;

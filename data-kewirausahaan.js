/**
 * BANK SOAL PRAKARYA DAN KEWIRAUSAHAAN (PKWU) SMA/MA KELAS XII (KURIKULUM MERDEKA)
 * Total: 200 Soal Unik & Variatif (Tanpa Duplikasi)
 * Proporsi Tingkat Kesulitan: 70 Mudah | 70 Menengah | 60 Sulit
 * Distribusi Kunci Jawaban: Seimbang (40 A, 40 B, 40 C, 40 D, 40 E)
 *
 * Cakupan Materi (Semester Ganjil — Bab I s.d. Bab IV):
 *  - Bab I   : Wirausaha Produk Kerajinan untuk Pasar Lokal (50 Soal)
 *  - Bab II  : Wirausaha Rekayasa Jasa Profesi dan Profesionalisme (50 Soal)
 *  - Bab III : Wirausaha Produk Budi Daya Unggas Petelur (50 Soal)
 *  - Bab IV  : Wirausaha Pengolahan Makanan Khas Daerah yang Dimodifikasi (50 Soal)
 *
 * Fitur Kompatibilitas HTML (index_v2.5_alpha_pkwu.html):
 *  - Mendukung ES Module import: `import { FULL_BANK_KEWIRAUSAHAAN } from "./data-kewirausahaan.js"`
 *  - Mendukung Global Window & CommonJS (`FULL_BANK_KEWIRAUSAHAAN`, `bankSoalKewirausahaanXII`, `bankSoalPKWU`, `bankSoalKewirausahaan`)
 *  - Dilengkapi `whyRight` (pembahasan lengkap jawaban benar) dan `wrongDiag` (diagnosis spesifik tiap opsi pengecoh)
 *  - Setiap soal berbasis studi kasus/wacana memiliki properti `passage` mandiri sehingga aman diacak per sesi
 */

const FULL_BANK_KEWIRAUSAHAAN = [
  {
    "id": "PKWU_001",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Konsep Ekonomi & Pasar",
    "topic": "Bab I: Kerajinan Pasar Lokal • Konsep Ekonomi & Pasar",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam mekanisme pasar tradisional maupun modern, pertemuan antara kesediaan produsen menyediakan barang dan daya beli konsumen atas produk tertentu akan membentuk...",
    "opts": [
      "Penetapan upah minimum regional oleh pemerintah daerah berdasarkan tingkat inflasi tahunan",
      "Distribusi bahan baku industri dari wilayah pedesaan menuju pusat kawasan manufaktur besar",
      "Standardisasi sertifikat kompetensi tenaga kerja pada lembaga pendidikan kejuruan nasional",
      "Regulasi ekspor komoditas kerajinan tangan menuju negara mitra perdagangan bebas ASEAN",
      "Kesepakatan harga pasar melalui proses interaksi penawaran (supply) dan permintaan (demand)"
    ],
    "ans": 4,
    "whyRight": "Menurut prinsip dasar ekonomi, transaksi pasar terjadi ketika penawaran (supply) dari produsen bertemu dengan permintaan (demand) dari konsumen sehingga terbentuk kesepakatan harga.",
    "wrongDiag": {
      "0": "Upah minimum merupakan kebijakan ketenagakerjaan, bukan mekanisme pertemuan penawaran dan permintaan produk.",
      "1": "Distribusi bahan baku merupakan bagian dari rantai pasok produksi, bukan pertemuan penawaran dan permintaan.",
      "2": "Sertifikasi kompetensi berkaitan dengan kualitas SDM, bukan hukum penawaran dan permintaan.",
      "3": "Regulasi ekspor berkaitan dengan perdagangan lintas negara, sedangkan soal membahas mekanisme dasar pasar."
    }
  },
  {
    "id": "PKWU_002",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Karakter Produk Kerajinan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Karakter Produk Kerajinan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Produk kerajinan yang dibuat secara manual menggunakan keterampilan tangan manusia dengan jumlah produksi terbatas sehingga setiap unitnya memiliki keunikan tersendiri sering dipasarkan dengan istilah...",
    "opts": [
      "Limited edition karena memiliki keunikan detail pengerjaan yang sulit diseragamkan persis",
      "Commodity goods yang dijual curah dalam jumlah besar tanpa memperhatikan nilai estetika",
      "Fast moving consumer goods yang habis dikonsumsi dalam jangka waktu sangat singkat",
      "Mass customization yang diproduksi secara otomatis menggunakan robot industri berat",
      "Standardized spare parts yang komponennya dapat saling ditukar antarproduk pabrikan"
    ],
    "ans": 0,
    "whyRight": "Kerajinan tangan memiliki sentuhan artistik personal dan kapasitas produksi terbatas sehingga sering diposisikan sebagai produk limited edition yang bernilai eksklusif.",
    "wrongDiag": {
      "1": "Commodity goods adalah barang mentah seragam tanpa nilai tambah seni kerajinan.",
      "2": "FMCG merujuk pada produk kebutuhan harian cepat habis seperti sabun atau makanan ringan.",
      "3": "Mass customization mengandalkan otomasi pabrik berskala besar, bukan keterampilan tangan murni.",
      "4": "Spare parts standar adalah suku cadang mesin yang dibuat identik presisi oleh pabrik."
    }
  },
  {
    "id": "PKWU_003",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Sumber Daya Usaha 6M",
    "topic": "Bab I: Kerajinan Pasar Lokal • Sumber Daya Usaha 6M",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam manajemen sumber daya usaha kerajinan (6M), unsur yang dianggap paling menentukan karena berperan sebagai penggerak (mind power) yang merancang ide, mengelola modal, serta menjalankan proses produksi adalah...",
    "opts": [
      "Man atau sumber daya manusia yang memiliki kreativitas dan kemampuan manajerial",
      "Market atau luasnya jangkauan wilayah pemasaran yang dapat menyerap hasil produksi",
      "Money atau modal finansial untuk membiayai pembelian seluruh aset tetap perusahaan",
      "Machine atau kelengkapan peralatan modern untuk mempercepat tahapan pembentukan",
      "Material atau ketersediaan bahan baku alam maupun buatan di lingkungan sekitar"
    ],
    "ans": 0,
    "whyRight": "Man (sumber daya manusia) merupakan unsur utama dalam 6M karena manusialah yang memiliki mind power untuk merencanakan, mengorganisasikan, dan menggerakkan kelima sumber daya lainnya.",
    "wrongDiag": {
      "1": "Market adalah sasaran penjualan yang harus dianalisis terlebih dahulu oleh wirausahawan.",
      "2": "Money berfungsi sebagai alat pembiayaan, namun tidak dapat bergerak tanpa pengelolaan manusia.",
      "3": "Machine hanyalah alat bantu kerja yang dioperasikan oleh tenaga kerja.",
      "4": "Material adalah objek yang diolah, bergantung pada kreativitas perancang."
    }
  },
  {
    "id": "PKWU_004",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evolusi Gelombang Ekonomi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evolusi Gelombang Ekonomi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Setelah melewati gelombang ekonomi pertanian, gelombang ekonomi industri, dan gelombang ekonomi informasi, peradaban ekonomi dunia saat ini memasuki gelombang keempat yang bertumpu pada gagasan, seni, dan inovasi intelektual, yaitu...",
    "opts": [
      "Ekonomi ekstraktif yang mengandalkan eksploitasi sumber daya tambang mentah",
      "Ekonomi kreatif yang menempatkan kreativitas dan hak kekayaan intelektual sebagai aset utama",
      "Ekonomi subsisten tertutup yang membatasi pertukaran barang antarwilayah lokal",
      "Ekonomi agraris tradisional yang berfokus pada pemenuhan pangan subsisten desa",
      "Ekonomi merkantilisme yang menimbun logam mulia melalui monopoli pelayaran"
    ],
    "ans": 1,
    "whyRight": "Gelombang ekonomi keempat adalah Ekonomi Kreatif, di mana ide, kreativitas, keterampilan, dan bakat individu menjadi penggerak utama penciptaan nilai tambah ekonomi.",
    "wrongDiag": {
      "0": "Ekonomi ekstraktif bergantung pada pengambilan sumber daya alam mentah tanpa inovasi kreatif.",
      "2": "Ekonomi subsisten hanya memproduksi barang untuk kebutuhan sendiri.",
      "3": "Ekonomi agraris merupakan gelombang ekonomi pertama dalam sejarah peradaban.",
      "4": "Merkantilisme adalah paham ekonomi klasik abad ke-16 hingga ke-18."
    }
  },
  {
    "id": "PKWU_005",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Tahapan Kegiatan Wirausaha",
    "topic": "Bab I: Kerajinan Pasar Lokal • Tahapan Kegiatan Wirausaha",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kegiatan penciptaan ide produk, pembuatan desain awal, hingga pengujian purwarupa (prototyping) sebelum barang diproduksi secara komersial termasuk dalam tahap wirausaha...",
    "opts": [
      "Liquidation and Restructuring atau penutupan lini usaha yang tidak menguntungkan",
      "Research and Development (R&D) atau penelitian dan pengembangan produk",
      "Mass Retailing atau penjualan eceran langsung di pusat perbelanjaan modern",
      "Production and Distribution atau produksi massal dan penyaluran ke toko",
      "Evaluasi kinerja keuangan dan kepuasan pelanggan pascapenjualan"
    ],
    "ans": 1,
    "whyRight": "Tahap pertama kegiatan wirausaha adalah Research and Development (R&D), yang mencakup riset pasar, perancangan desain, serta pembuatan studi model/prototipe.",
    "wrongDiag": {
      "0": "Likuidasi adalah pembubaran aset usaha, bukan tahap awal perancangan produk.",
      "2": "Mass Retailing adalah bagian dari saluran distribusi penjualan akhir.",
      "3": "Production and Distribution adalah tahap kedua setelah desain purwarupa disetujui.",
      "4": "Evaluasi dilakukan setelah produk diproduksi dan dipasarkan kepada konsumen."
    }
  },
  {
    "id": "PKWU_006",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Segmentasi Pasar",
    "topic": "Bab I: Kerajinan Pasar Lokal • Segmentasi Pasar",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pengelompokan calon pembeli produk kerajinan berdasarkan usia, jenis kelamin, tingkat pendapatan, jenis pekerjaan, dan jenjang pendidikan merupakan bentuk segmentasi pasar secara...",
    "opts": [
      "Demografis yang memetakan karakteristik kependudukan dan kemampuan ekonomi",
      "Teknografis yang mengukur tingkat adopsi perangkat lunak dan media digital",
      "Psikografis yang meninjau gaya hidup, selera estetis, dan kepribadian pembeli",
      "Geografis yang membagi wilayah berdasarkan iklim dan kondisi topografi",
      "Behavioral yang mengelompokkan pelanggan menurut frekuensi kunjungan ke toko"
    ],
    "ans": 0,
    "whyRight": "Segmentasi demografis membagi pasar ke dalam kelompok-kelompok berdasarkan variabel kependudukan seperti usia, gender, pendidikan, pekerjaan, dan penghasilan.",
    "wrongDiag": {
      "1": "Teknografis berfokus pada perilaku penggunaan teknologi digital.",
      "2": "Segmentasi psikografis melihat kelas sosial, gaya hidup, dan nilai kepribadian konsumen.",
      "3": "Segmentasi geografis berfokus pada lokasi wilayah seperti kota, desa, pantai, atau pegunungan.",
      "4": "Behavioral berfokus pada loyalitas, status pemakai, dan respons terhadap produk."
    }
  },
  {
    "id": "PKWU_007",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Perancangan Produk Kerajinan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Perancangan Produk Kerajinan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Proses curah pendapat secara bebas dalam tim perancang untuk menghasilkan sebanyak mungkin gagasan alternatif produk kerajinan sebelum dilakukan penyaringan ide disebut...",
    "opts": [
      "Standardisasi mutu produk sesuai ketentuan lembaga sertifikasi nasional",
      "Prototyping atau pembuatan model tiga dimensi dari bahan pengganti murah",
      "Finishing permukaan produk menggunakan cat semprot atau pelapis pernis",
      "Brainstorming yang membebaskan setiap anggota menuangkan ide kreatifnya",
      "Rasionalisasi desain berdasarkan ketersediaan anggaran dan efisiensi alat"
    ],
    "ans": 3,
    "whyRight": "Brainstorming (curah pendapat) adalah tahap awal dalam proses perancangan untuk menggali berbagai ide kreatif sebanyak-banyaknya tanpa langsung menghakimi.",
    "wrongDiag": {
      "0": "Standardisasi dilakukan saat produk siap diproduksi secara konsisten.",
      "1": "Prototyping adalah pembuatan wujud model fisik setelah ide terpilih dirasionalisasi.",
      "2": "Finishing adalah tahap akhir dalam proses produksi kerajinan.",
      "4": "Rasionalisasi adalah tahap menyaring dan mengevaluasi kelayakan ide hasil brainstorming."
    }
  },
  {
    "id": "PKWU_008",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Tahapan Produksi Kerajinan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Tahapan Produksi Kerajinan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Tahapan paling awal dalam proses produksi kerajinan yang bertujuan mempersiapkan bahan baku agar siap dibentuk—seperti memotong bambu, mengeringkan rotan, atau menghaluskan lembaran kayu—adalah...",
    "opts": [
      "Tahap pembahanan guna menyiapkan material sesuai ukuran dan spesifikasi desain",
      "Tahap perakitan komponen menjadi satu kesatuan bentuk konstruksi utuh",
      "Tahap distribusi produk dari bengkel kerja menuju gerai mitra konsinyasi",
      "Tahap finishing untuk memberikan perlindungan dan memperindah tampilan akhir",
      "Tahap pengemasan primer agar produk terlindungi dari debu dan benturan"
    ],
    "ans": 0,
    "whyRight": "Urutan empat tahapan produksi kerajinan adalah Pembahanan -> Pembentukan -> Perakitan -> Finishing. Pembahanan menyiapkan bahan mentah agar siap dibentuk.",
    "wrongDiag": {
      "1": "Perakitan dilakukan setelah komponen-komponen bahan selesai dibentuk.",
      "2": "Distribusi adalah kegiatan pemasaran setelah produk dikemas siap jual.",
      "3": "Finishing adalah tahap keempat (terakhir) dalam pengerjaan fisik produk.",
      "4": "Pengemasan dilakukan setelah produk selesai melewati tahap finishing."
    }
  },
  {
    "id": "PKWU_009",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Keselamatan dan Kesehatan Kerja (K3)",
    "topic": "Bab I: Kerajinan Pasar Lokal • Keselamatan dan Kesehatan Kerja (K3)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Penggunaan masker pelindung pernapasan dan kacamata pengaman (safety goggles) saat mengamplas kayu atau memotong serat alam dalam produksi kerajinan bertujuan untuk...",
    "opts": [
      "Mencegah terhirupnya serbuk halus dan melindungi mata dari percikan serpihan",
      "Meningkatkan nilai jual produk di mata kolektor barang seni mancanegara",
      "Mempercepat waktu pengeringan cat pernis pada permukaan kerajinan kayu",
      "Menghemat konsumsi daya listrik pada mesin gerinda dan gergaji potong",
      "Menggantikan fungsi ventilasi udara dan pencahayaan alami di ruang kerja"
    ],
    "ans": 0,
    "whyRight": "Dalam penerapan K3 produksi kerajinan, masker mencegah gangguan pernapasan akibat debu/serbuk, sedangkan kacamata pelindung melindungi mata dari serpihan bahan.",
    "wrongDiag": {
      "1": "Nilai jual produk ditentukan oleh kualitas desain dan kerapian, bukan APD perajin.",
      "2": "APD tidak memengaruhi kecepatan pengeringan bahan pelapis cat.",
      "3": "Penggunaan alat pelindung diri tidak berhubungan dengan efisiensi daya listrik mesin.",
      "4": "Ventilasi dan pencahayaan ruang kerja tetap wajib tersedia meskipun memakai APD."
    }
  },
  {
    "id": "PKWU_010",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Fungsi dan Tingkatan Kemasan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Fungsi dan Tingkatan Kemasan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kemasan yang bersentuhan langsung dengan produk kerajinan untuk melindungi fisik barang dari goresan, kelembapan, maupun kotoran sekaligus menampilkan identitas merek disebut...",
    "opts": [
      "Kemasan transportasi curah yang terbuat dari palet kayu peti kemas",
      "Kemasan tersier yang berfungsi sebagai wadah pengangkutan dalam kontainer",
      "Kemasan display eksternal yang dipasang di papan reklame pinggir jalan",
      "Kemasan primer yang mewadahi dan melindungi langsung unit produk utama",
      "Kemasan sekunder yang menyatukan beberapa unit produk dalam satu kardus"
    ],
    "ans": 3,
    "whyRight": "Kemasan primer adalah kemasan yang langsung bersentuhan atau membungkus produk kerajinan tersebut secara langsung.",
    "wrongDiag": {
      "0": "Palet kayu peti kemas termasuk kategori kemasan tersier/distribusi.",
      "1": "Kemasan tersier digunakan untuk melindungi produk selama pengiriman jarak jauh.",
      "2": "Papan reklame adalah media promosi luar ruang, bukan kemasan produk.",
      "4": "Kemasan sekunder membungkus beberapa kemasan primer sekaligus."
    }
  },
  {
    "id": "PKWU_011",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Biaya Produksi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Biaya Produksi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Seluruh biaya yang dikeluarkan untuk memperoleh bahan baku utama, membayar upah tenaga kerja langsung, serta biaya pendukung lainnya untuk menghasilkan barang siap jual disebut...",
    "opts": [
      "Laba bersih operasional setelah dikurangi pajak penghasilan badan usaha",
      "Pendapatan kotor penjualan sebelum dikurangi retur dan potongan harga",
      "Harga Pokok Produksi (HPP) yang menjadi dasar perhitungan harga jual produk",
      "Biaya peluang yang hilang akibat memilih satu alternatif investasi usaha",
      "Modal pinjaman jangka panjang dari lembaga perbankan syariah maupun umum"
    ],
    "ans": 2,
    "whyRight": "Harga Pokok Produksi (HPP) adalah total biaya yang dikorbankan dalam proses produksi untuk menghasilkan suatu produk hingga siap dipasarkan.",
    "wrongDiag": {
      "0": "Laba bersih adalah selisih positif antara pendapatan penjualan dan seluruh beban usaha.",
      "1": "Pendapatan kotor adalah total nilai penjualan sebelum dikurangi biaya produksi.",
      "3": "Biaya peluang (opportunity cost) adalah nilai alternatif terbaik yang dikorbankan.",
      "4": "Modal pinjaman adalah sumber pendanaan, bukan akumulasi biaya produksi."
    }
  },
  {
    "id": "PKWU_012",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Bauran Pemasaran (4P)",
    "topic": "Bab I: Kerajinan Pasar Lokal • Bauran Pemasaran (4P)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam strategi pemasaran produk kerajinan, konsep bauran pemasaran (Marketing Mix) yang mencakup empat pilar utama dikenal dengan istilah 4P, yaitu...",
    "opts": [
      "People, Process, Physical Evidence, dan Productivity",
      "Positioning, Penetration, Partnership, dan Publicity",
      "Product, Price, Place, dan Promotion",
      "Planning, Production, Packaging, dan Profit",
      "Preparation, Prototyping, Polishing, dan Purchasing"
    ],
    "ans": 2,
    "whyRight": "Bauran pemasaran klasik 4P terdiri atas Product (produk), Price (harga), Place (tempat/distribusi), dan Promotion (promosi).",
    "wrongDiag": {
      "0": "People, Process, dan Physical Evidence merupakan perluasan 7P untuk industri jasa.",
      "1": "Positioning dan Penetration adalah strategi segmentasi dan penetrasi pasar.",
      "3": "Planning dan Production adalah fungsi manajemen operasional, bukan 4P pemasaran.",
      "4": "Preparation dan Prototyping adalah tahapan perancangan produk."
    }
  },
  {
    "id": "PKWU_013",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Model Respon Promosi AIDA",
    "topic": "Bab I: Kerajinan Pasar Lokal • Model Respon Promosi AIDA",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam merancang media promosi produk kerajinan, tahapan AIDA yang bertujuan membangkitkan ketertarikan calon pembeli setelah perhatiannya berhasil ditarik adalah...",
    "opts": [
      "Desire (keinginan kuat konsumen untuk memiliki produk yang ditawarkan)",
      "Action (tindakan nyata konsumen melakukan transaksi pembelian produk)",
      "Analysis (evaluasi efektivitas anggaran iklan setelah masa kampanye berakhir)",
      "Interest (rasa tertarik konsumen untuk mengetahui manfaat dan keunikan produk)",
      "Attention (perhatian awal konsumen saat melihat tampilan visual iklan)"
    ],
    "ans": 3,
    "whyRight": "AIDA merupakan akronim dari Attention (perhatian), Interest (ketertarikan), Desire (keinginan), dan Action (tindakan membeli). Setelah Attention, tahap berikutnya adalah Interest.",
    "wrongDiag": {
      "0": "Desire adalah tahap ketiga ketika ketertarikan berubah menjadi hasrat memiliki.",
      "1": "Action adalah tahap keempat berupa keputusan membeli.",
      "2": "Analysis bukan bagian dari empat huruf akronim AIDA.",
      "4": "Attention adalah tahap pertama untuk mencuri perhatian calon konsumen."
    }
  },
  {
    "id": "PKWU_014",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Sistem Penjualan Konsinyasi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Sistem Penjualan Konsinyasi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam sistem penjualan konsinyasi (titip jual) produk kerajinan di toko oleh-oleh atau galeri seni, pihak pemilik barang yang menitipkan produknya untuk dijualkan disebut...",
    "opts": [
      "Konsinyi (consignee) yang menerima titipan barang dan memperoleh komisi penjualan",
      "Konsinyor (consignor) yang menyerahkan barang dagangan dengan hak milik tetap padanya",
      "Distributor tunggal yang membeli putus seluruh stok barang dari pabrik",
      "Kreditur pembiayaan yang memberikan pinjaman modal kerja dengan bunga tetap",
      "Makelar perantara yang mempertemukan penjual dan pembeli tanpa memegang fisik barang"
    ],
    "ans": 1,
    "whyRight": "Konsinyor (consignor/pengamanat) adalah pihak pemilik barang yang menitipkan produknya kepada pihak lain (konsinyi) untuk dijualkan.",
    "wrongDiag": {
      "0": "Konsinyi adalah pihak toko/galeri yang menerima titipan barang untuk dijual.",
      "2": "Sistem beli putus memindahkan hak milik barang langsung saat transaksi awal, berbeda dengan konsinyasi.",
      "3": "Kreditur adalah pemberi pinjaman dana, bukan pemilik barang titipan.",
      "4": "Makelar hanya perantara transaksi tanpa menyimpan barang titipan."
    }
  },
  {
    "id": "PKWU_015",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Bahan Baku Kerajinan Lokal",
    "topic": "Bab I: Kerajinan Pasar Lokal • Bahan Baku Kerajinan Lokal",
    "difficulty": "mudah",
    "passage": "",
    "q": "Serat enceng gondok, pelepah pisang kering, bambu, dan rotan merupakan contoh bahan baku pembuatan produk kerajinan yang termasuk dalam kategori...",
    "opts": [
      "Bahan alam yang diperoleh langsung dari lingkungan sekitar dan dapat terurai",
      "Bahan limbah anorganik sintetis hasil sisa industri petrokimia modern",
      "Bahan komposit serat karbon yang digunakan pada industri komponen pesawat",
      "Bahan logam mulia yang memerlukan proses peleburan bersuhu sangat tinggi",
      "Bahan polimer buatan yang dicetak menggunakan mesin injeksi plastik otomatis"
    ],
    "ans": 0,
    "whyRight": "Enceng gondok, pelepah pisang, bambu, dan rotan berasal langsung dari alam (tumbuhan) sehingga diklasifikasikan sebagai bahan alam.",
    "wrongDiag": {
      "1": "Limbah anorganik sintetis contohnya plastik kemasan, kaleng, dan kaca.",
      "2": "Serat karbon komposit adalah material rekayasa teknologi tinggi.",
      "3": "Logam mulia seperti emas dan perak tidak berasal dari serat tumbuhan.",
      "4": "Polimer buatan dihasilkan dari proses sintesis kimia pabrik."
    }
  },
  {
    "id": "PKWU_016",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Metode Produksi Kerajinan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Metode Produksi Kerajinan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Sistem kerja dalam usaha kerajinan di mana satu orang perajin mengerjakan seluruh tahapan produksi mulai dari pembahanan, pembentukan, perakitan, hingga finishing disebut...",
    "opts": [
      "Metode tradisional yang mengandalkan keterampilan menyeluruh satu orang perajin",
      "Metode otomasi penuh yang menggantikan seluruh peran tangan manusia dengan mesin",
      "Metode modern atau sistem ban berjalan yang membagi tugas secara terspesialisasi",
      "Metode subkontrak komponen yang memesan seluruh bagian produk ke pabrik lain",
      "Metode waralaba (franchise) yang menyeragamkan standar operasional antar cabang"
    ],
    "ans": 0,
    "whyRight": "Metode tradisional adalah pola kerja di mana satu orang melakukan setiap tahapan produksi dari awal hingga selesai, sehingga kapasitas produksinya cenderung terbatas.",
    "wrongDiag": {
      "1": "Kerajinan tangan tidak menggunakan otomasi penuh yang menghilangkan sentuhan tangan.",
      "2": "Metode modern (ban berjalan) membagi setiap tahap produksi kepada pekerja spesialis berbeda.",
      "3": "Subkontrak adalah pengalihan sebagian pekerjaan kepada pihak ketiga.",
      "4": "Waralaba adalah model ekspansi bisnis, bukan metode teknis pengerjaan di bengkel."
    }
  },
  {
    "id": "PKWU_017",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Media Promosi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Media Promosi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pemasangan spanduk di depan galeri, penyebaran brosur pada pameran kerajinan lokal, serta penggunaan katalog cetak produk merupakan bentuk promosi yang tergolong dalam kategori...",
    "opts": [
      "Above The Line (ATL) yang menjangkau audiens luas melalui televisi nasional",
      "Viral Guerilla Marketing yang mengandalkan iklan berbayar di papan reklame bandara",
      "Public Relations korporat yang berfokus pada konferensi pers tingkat menteri",
      "Below The Line (BTL) yang menyasar segmen konsumen tertentu secara langsung",
      "Direct Telemarketing yang menghubungi nomor telepon pelanggan secara acak"
    ],
    "ans": 3,
    "whyRight": "Promosi Below The Line (BTL) menggunakan media yang menyasar kelompok konsumen tertentu secara lebih dekat dan terfokus, seperti brosur, katalog, spanduk toko, dan pameran.",
    "wrongDiag": {
      "0": "Above The Line (ATL) menggunakan media massa berskala nasional seperti TV, radio, dan surat kabar besar.",
      "1": "Papan reklame besar di bandara masuk kategori media lini atas (ATL).",
      "2": "Konferensi pers berskala nasional termasuk kegiatan kehumasan besar.",
      "4": "Telemarketing menggunakan panggilan telepon langsung."
    }
  },
  {
    "id": "PKWU_018",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evaluasi Usaha SWOT",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evaluasi Usaha SWOT",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam analisis SWOT untuk mengevaluasi usaha kerajinan pasar lokal, faktor internal yang menjadi keunggulan kompetitif usaha—seperti keterampilan perajin yang tinggi dan ketersediaan bahan baku melimpah—dikategorikan sebagai...",
    "opts": [
      "Weakness (kelemahan internal yang menghambat efisiensi proses produksi)",
      "Opportunities (peluang eksternal yang muncul dari perubahan tren gaya hidup)",
      "Constraints (kendala hukum perizinan lingkungan dari pemerintah daerah)",
      "Strength (kekuatan internal yang mendukung daya saing produk di pasar)",
      "Threats (ancaman eksternal berupa masuknya produk impor berharga murah)"
    ],
    "ans": 3,
    "whyRight": "Strength adalah faktor kekuatan yang berasal dari dalam (internal) organisasi/usaha, seperti keahlian SDM, keunikan desain, dan kemudahan akses bahan baku.",
    "wrongDiag": {
      "0": "Weakness adalah kekurangan internal, misalnya keterbatasan modal atau alat.",
      "1": "Opportunities adalah faktor positif dari lingkungan eksternal usaha.",
      "2": "Constraints bukan salah satu dari empat komponen akronim SWOT.",
      "4": "Threats adalah faktor risiko dari luar usaha, seperti kompetitor baru."
    }
  },
  {
    "id": "PKWU_019",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Pendekatan Riset Pasar",
    "topic": "Bab I: Kerajinan Pasar Lokal • Pendekatan Riset Pasar",
    "difficulty": "menengah",
    "passage": "Sebuah kelompok wirausaha muda di Kabupaten Kebumen mengamati bahwa banyak wisatawan lokal yang berkunjung ke kawasan pantai mencari suvenir khas yang ringan, fungsional, dan mencerminkan identitas lokal, namun toko suvenir di sekitar pantai hanya menjual kaus sablon biasa.",
    "q": "Berdasarkan ilustrasi tersebut, strategi perencanaan produk kerajinan yang diterapkan oleh kelompok wirausaha muda tersebut menggunakan pendekatan...",
    "opts": [
      "Pendekatan monopoli bahan baku dengan menguasai seluruh pasokan serat alam daerah",
      "Pendekatan penawaran (supply) dengan memanfaatkan limbah produksi yang tersedia",
      "Pendekatan substitusi impor dengan meniru persis desain suvenir dari mancanegara",
      "Pendekatan permintaan (demand) dengan mencari tahu kebutuhan nyata konsumen di pasar",
      "Pendekatan teknologi produksi dengan mengimpor mesin cetak otomatis berkapasitas besar"
    ],
    "ans": 3,
    "whyRight": "Pendekatan permintaan (demand) berawal dari pengamatan terhadap kebutuhan dan keinginan konsumen yang belum terpenuhi di pasar, lalu merancang produk untuk menjawab kebutuhan tersebut.",
    "wrongDiag": {
      "0": "Tidak ada praktik penguasaan/monopoli bahan baku dalam studi kasus tersebut.",
      "1": "Pendekatan penawaran berangkat dari potensi bahan baku atau keahlian yang dimiliki perajin terlebih dahulu.",
      "2": "Kelompok wirausaha justru ingin menonjolkan identitas lokal, bukan meniru desain asing.",
      "4": "Ilustrasi tidak membahas pengadaan mesin cetak impor, melainkan pengamatan kebutuhan wisatawan."
    }
  },
  {
    "id": "PKWU_020",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis Segmentasi Pasar",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis Segmentasi Pasar",
    "difficulty": "menengah",
    "passage": "Perajin tas anyaman pandan memproduksi dua lini desain berbeda. Lini pertama menggunakan warna alami dengan ukuran besar untuk ibu rumah tangga sebagai tas belanja harian. Lini kedua dipadukan dengan aksesori kulit sintetis bergaya minimalis untuk mahasiswa dan pekerja muda yang peduli tren fesyen ramah lingkungan.",
    "q": "Pembedaan target pembeli pada lini kedua berdasarkan gaya hidup, selera estetis, dan kepedulian terhadap isu lingkungan menunjukkan penerapan segmentasi pasar...",
    "opts": [
      "Segmentasi demografis semata yang hanya melihat perbedaan tingkat usia pembeli",
      "Segmentasi distribusi berdasarkan jarak tempuh pengiriman dari bengkel produksi",
      "Segmentasi geografis berdasarkan perbedaan wilayah perkotaan dan perdesaan",
      "Segmentasi kapasitas produksi berdasarkan jumlah tenaga kerja yang terlibat",
      "Segmentasi psikografis yang mengelompokkan pasar menurut gaya hidup dan nilai selera"
    ],
    "ans": 4,
    "whyRight": "Segmentasi psikografis mengelompokkan konsumen berdasarkan gaya hidup (lifestyle), kepribadian, selera estetis, serta nilai yang dianut seperti kepedulian terhadap produk ramah lingkungan.",
    "wrongDiag": {
      "0": "Usia (mahasiswa/pekerja muda) hanyalah sebagian kecil; fokus utamanya pada gaya hidup dan selera tren.",
      "1": "Segmentasi distribusi berkaitan dengan saluran logistik, bukan karakteristik konsumen.",
      "2": "Lini kedua tidak dibedakan berdasarkan lokasi geografis tempat tinggal.",
      "3": "Kapasitas produksi adalah aspek internal bengkel, bukan segmentasi pasar."
    }
  },
  {
    "id": "PKWU_021",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Rasionalisasi & Prototyping",
    "topic": "Bab I: Kerajinan Pasar Lokal • Rasionalisasi & Prototyping",
    "difficulty": "menengah",
    "passage": "Setelah menghasilkan sepuluh sketsa lampu hias dari tempurung kelapa melalui sesi brainstorming, tim desain menyadari bahwa tiga sketsa memiliki ukiran terlalu rumit sehingga waktu pengerjaannya sangat lama dan harganya akan terlalu mahal bagi pasar lokal. Tim kemudian memilih dua sketsa yang paling realistis untuk dibuatkan model contoh dari karton.",
    "q": "Dua tahapan berurutan yang dilakukan oleh tim perancang produk kerajinan pada kasus di atas adalah...",
    "opts": [
      "Penetapan harga jual produk dilanjutkan dengan kampanye iklan media sosial",
      "Evaluasi pascapenjualan dilanjutkan dengan penyusunan laporan keuangan tahunan",
      "Pembahanan material kayu dilanjutkan dengan proses finishing pelapisan pernis",
      "Rasionalisasi ide desain dilanjutkan dengan pembuatan studi model (prototyping)",
      "Pengemasan tersier produk dilanjutkan dengan pengiriman ke mitra konsinyasi"
    ],
    "ans": 3,
    "whyRight": "Menyaring ide sketsa berdasarkan pertimbangan teknis dan biaya disebut rasionalisasi, sedangkan membuat bentuk contoh 3D dari material sederhana disebut studi model/prototyping.",
    "wrongDiag": {
      "0": "Penetapan harga dan promosi dilakukan setelah prototipe lolos uji dan diproduksi.",
      "1": "Produk belum diproduksi dan dijual, sehingga belum masuk tahap evaluasi pascapenjualan.",
      "2": "Pembahanan dan finishing adalah tahapan produksi massal setelah desain final ditetapkan.",
      "4": "Pengemasan dan distribusi dilakukan setelah barang jadi selesai diproduksi."
    }
  },
  {
    "id": "PKWU_022",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Efisiensi Metode Produksi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Efisiensi Metode Produksi",
    "difficulty": "menengah",
    "passage": "Bengkel kerajinan tempat tisu bambu menerima pesanan 300 unit untuk suvenir seminar daerah dalam waktu dua minggu. Awalnya setiap perajin membuat satu unit dari awal hingga selesai, namun target harian tidak tercapai. Pemilik bengkel lalu membagi 6 perajin ke dalam pos khusus: 2 orang memotong bambu, 2 orang menganyam, 1 orang merakit, dan 1 orang melakukan finishing.",
    "q": "Perubahan sistem kerja yang diterapkan pemilik bengkel kerajinan tersebut bertujuan untuk...",
    "opts": [
      "Menerapkan metode modern (ban berjalan) guna meningkatkan kecepatan dan konsistensi mutu",
      "Mengurangi standar keselamatan kerja (K3) demi memangkas waktu persiapan peralatan",
      "Mengalihkan seluruh biaya tenaga kerja langsung menjadi biaya overhead pabrik",
      "Mengembalikan pola kerja tradisional agar setiap perajin memiliki gaya ukiran berbeda",
      "Menghilangkan tahap rasionalisasi desain agar seluruh pesanan selesai tanpa pengujian"
    ],
    "ans": 0,
    "whyRight": "Pembagian kerja berdasarkan spesialisasi tahapan (pos kerja) merupakan ciri metode modern/ban berjalan yang efektif mempercepat produksi dan menjaga keseragaman standar kualitas.",
    "wrongDiag": {
      "1": "Spesialisasi kerja tetap mewajibkan penerapan K3 di setiap pos kerja.",
      "2": "Upah perajin yang mengerjakan langsung produk tetap termasuk biaya tenaga kerja langsung.",
      "3": "Pola tradisional justru ditinggalkan karena tidak mampu mengejar target waktu pesanan.",
      "4": "Desain produk sudah ditetapkan untuk pesanan seminar, bukan menghilangkan rasionalisasi."
    }
  },
  {
    "id": "PKWU_023",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Desain Kemasan Multilevel",
    "topic": "Bab I: Kerajinan Pasar Lokal • Desain Kemasan Multilevel",
    "difficulty": "menengah",
    "passage": "Sebuah usaha kerajinan keramik hias membungkus setiap vas dengan kertas tisu lembut dan menempatkannya di dalam kotak karton bergambar merek usaha. Selanjutnya, setiap 12 kotak vas dimasukkan ke dalam kardus gelombang tebal berlapis styrofoam sebelum dikirim menggunakan ekspedisi antarkota.",
    "q": "Fungsi utama penggunaan kardus gelombang tebal yang menampung 12 kotak vas pada ilustrasi tersebut adalah sebagai...",
    "opts": [
      "Label promosi lini atas yang berfungsi menarik perhatian pembeli di etalase toko",
      "Kemasan sekunder yang menampilkan informasi komposisi bahan baku kepada pembeli",
      "Kemasan primer yang menempel langsung pada permukaan keramik untuk estetika",
      "Wadah pajang interaktif yang digunakan konsumen sebagai hiasan meja ruang tamu",
      "Kemasan tersier yang melindungi kumpulan produk dari guncangan selama distribusi"
    ],
    "ans": 4,
    "whyRight": "Kertas tisu adalah kemasan primer, kotak bermerek tiap unit adalah kemasan sekunder, dan kardus besar berisi 12 kotak untuk pengangkutan ekspedisi adalah kemasan tersier.",
    "wrongDiag": {
      "0": "Kardus pengiriman ekspedisi bukan media iklan lini atas (ATL).",
      "1": "Kemasan sekunder adalah kotak satuan bermerek yang membungkus masing-masing vas.",
      "2": "Kemasan primer pada kasus ini adalah kertas tisu yang langsung menyentuh keramik.",
      "3": "Kardus gelombang tebal dirancang untuk keamanan logistik, bukan pajangan meja."
    }
  },
  {
    "id": "PKWU_024",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Metode Penghitungan HPP",
    "topic": "Bab I: Kerajinan Pasar Lokal • Metode Penghitungan HPP",
    "difficulty": "menengah",
    "passage": "",
    "q": "Perbedaan mendasar antara metode Full Costing dan metode Variable Costing dalam penghitungan Harga Pokok Produksi (HPP) usaha kerajinan terletak pada...",
    "opts": [
      "Full Costing mengabaikan penyusutan mesin produksi, sedangkan Variable Costing mewajibkan perhitungan pajak pertambahan nilai",
      "Full Costing memperhitungkan seluruh unsur biaya tetap dan variabel, sedangkan Variable Costing hanya menghitung biaya yang berubah sesuai volume produksi",
      "Full Costing digunakan khusus untuk usaha jasa konsultan, sedangkan Variable Costing hanya berlaku pada usaha budi daya unggas",
      "Full Costing hanya menghitung biaya bahan baku langsung, sedangkan Variable Costing memasukkan gaji direktur dan biaya pemasaran tahunan",
      "Full Costing menetapkan harga jual berdasarkan survei pesaing, sedangkan Variable Costing menentukan harga berdasarkan daya beli konsumen"
    ],
    "ans": 1,
    "whyRight": "Metode Full Costing memasukkan semua unsur biaya produksi (bahan baku, tenaga kerja langsung, overhead variabel, dan overhead tetap), sedangkan Variable Costing hanya membebankan biaya produksi yang bersifat variabel.",
    "wrongDiag": {
      "0": "Justru Full Costing yang memasukkan penyusutan mesin (overhead tetap) ke dalam HPP.",
      "2": "Kedua metode penghitungan biaya ini berlaku umum pada berbagai jenis usaha manufaktur/kerajinan.",
      "3": "Gaji direktur dan biaya pemasaran merupakan biaya nonproduksi (operasional), bukan unsur HPP.",
      "4": "Survei pesaing dan daya beli adalah pendekatan penetapan harga jual, bukan metode perhitungan HPP."
    }
  },
  {
    "id": "PKWU_025",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Pendekatan Penetapan Harga Jual",
    "topic": "Bab I: Kerajinan Pasar Lokal • Pendekatan Penetapan Harga Jual",
    "difficulty": "menengah",
    "passage": "Perajin ukir kayu jati menghitung total biaya produksi per unit sebesar Rp120.000,00. Sebelum menentukan harga jual Rp165.000,00, ia terlebih dahulu mensurvei harga produk sejenis di tiga galeri kerajinan pesaing dan menyesuaikan dengan tingkat daya beli wisatawan lokal agar produknya tetap kompetitif.",
    "q": "Kombinasi pendekatan penetapan harga jual yang digunakan oleh perajin ukir kayu tersebut adalah...",
    "opts": [
      "Pendekatan biaya (cost oriented) dan pendekatan pasar (market approach)",
      "Pendekatan dumpingan harga ekspor dan pendekatan pembatasan kuota pasar",
      "Pendekatan lelang terbuka dan pendekatan diskon cuci gudang akhir tahun",
      "Pendekatan barter komoditas dan pendekatan pembayaran kredit tanpa bunga",
      "Pendekatan monopoli pemerintah dan pendekatan subsidi bahan baku lokal"
    ],
    "ans": 0,
    "whyRight": "Menghitung biaya produksi sebagai batas bawah harga merupakan cost oriented approach, sedangkan membandingkan harga pesaing dan daya beli konsumen merupakan market approach.",
    "wrongDiag": {
      "1": "Dumping adalah praktik menjual lebih murah di luar negeri, tidak relevan dengan pasar lokal.",
      "2": "Harga ditetapkan secara tetap untuk galeri, bukan melalui mekanisme lelang atau cuci gudang.",
      "3": "Transaksi menggunakan penetapan harga uang tunai, bukan sistem barter.",
      "4": "Tidak ada campur tangan monopoli maupun subsidi pemerintah dalam kasus ini."
    }
  },
  {
    "id": "PKWU_026",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Perjanjian Kerja Sama Konsinyasi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Perjanjian Kerja Sama Konsinyasi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Agar kerja sama konsinyasi antara perajin (konsinyor) dan pemilik toko oleh-oleh (konsinyi) berjalan adil dan meminimalkan risiko sengketa keuangan di kemudian hari, hal utama yang wajib dicantumkan dalam surat perjanjian konsinyasi adalah...",
    "opts": [
      "Penyerahan hak cipta desain kerajinan secara permanen kepada konsinyi sejak hari pertama barang dititipkan di gudang",
      "Daftar riwayat pendidikan seluruh anggota keluarga konsinyor beserta sertifikat kepemilikan tanah tempat tinggal perajin",
      "Rincian jumlah barang titipan, harga jual, besaran komisi, jangka waktu penitipan, serta mekanisme pelaporan dan pembayaran barang terjual",
      "Kewajiban konsinyi untuk mengganti seluruh biaya promosi media televisi nasional apabila produk tidak laku dalam tiga hari",
      "Larangan bagi konsinyi untuk menjual produk makanan atau minuman khas daerah di dalam ruang pamer toko yang sama"
    ],
    "ans": 2,
    "whyRight": "Perjanjian konsinyasi yang sehat harus memuat kejelasan identitas pihak, spesifikasi dan jumlah barang, harga jual, persentase komisi/bagi hasil, periode waktu, serta jadwal rekonsiliasi pembayaran.",
    "wrongDiag": {
      "0": "Hak milik barang dan hak cipta tetap melekat pada konsinyor sampai barang terjual.",
      "1": "Riwayat pendidikan dan sertifikat tanah pribadi tidak relevan dengan perjanjian titip jual.",
      "3": "Dalam konsinyasi, risiko barang tidak laku tetap berada pada konsinyor sebagai pemilik barang.",
      "4": "Toko oleh-oleh umumnya menjual beragam kategori produk, tidak ada larangan menjual pangan."
    }
  },
  {
    "id": "PKWU_027",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Implementasi Konsep AIDA",
    "topic": "Bab I: Kerajinan Pasar Lokal • Implementasi Konsep AIDA",
    "difficulty": "menengah",
    "passage": "Sebuah akun media sosial brand kerajinan rotan mengunggah video pendek berdurasi 15 detik yang menampilkan transformasi meja ruang tamu yang tampak kusam menjadi estetik setelah diletakkan keranjang rotan anyaman tangan. Di akhir video, tertera promo potongan harga 20% khusus pemesanan hari itu melalui tautan di bio.",
    "q": "Bagian video yang menampilkan potongan harga 20% khusus hari itu disertai tautan pemesanan langsung dirancang untuk memicu tahapan respon konsumen berupa...",
    "opts": [
      "Action karena memberikan dorongan mendesak dan kemudahan akses untuk segera membeli",
      "Awareness karena sekadar memperkenalkan nama merek kepada pengguna baru",
      "Interest karena penonton mulai penasaran dengan teknik penganyaman rotan",
      "Attention karena visual perubahan ruangan langsung menangkap pandangan mata",
      "Desire karena penonton membayangkan ruang tamunya terlihat lebih rapi"
    ],
    "ans": 0,
    "whyRight": "Penawaran batas waktu (urgensi promo hari itu) dan tautan pemesanan langsung (call to action) berfungsi menggerakkan konsumen ke tahap akhir AIDA, yaitu Action (tindakan pembelian).",
    "wrongDiag": {
      "1": "Awareness adalah kesadaran merek secara umum, bukan dorongan transaksi langsung.",
      "2": "Interest muncul saat penonton menyimak kegunaan dan keindahan keranjang rotan.",
      "3": "Attention dipicu oleh adegan pembuka before-after ruangan di awal video.",
      "4": "Desire muncul ketika penonton menginginkan suasana ruangan serupa di rumahnya."
    }
  },
  {
    "id": "PKWU_028",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Pengelolaan Sumber Daya Money",
    "topic": "Bab I: Kerajinan Pasar Lokal • Pengelolaan Sumber Daya Money",
    "difficulty": "menengah",
    "passage": "",
    "q": "Seorang wirausaha kerajinan sering mengalami kesulitan membeli bahan baku ketika pesanan meningkat karena uang hasil penjualan sebelumnya tercampur dengan pengeluaran kebutuhan rumah tangga pribadi. Solusi manajemen sumber daya Money yang paling tepat untuk mengatasi masalah ini adalah...",
    "opts": [
      "Mengajukan pinjaman berbunga tinggi setiap minggu untuk menutup pengeluaran konsumsi pribadi pemilik",
      "Menghentikan seluruh kegiatan promosi digital agar tidak ada pesanan baru yang masuk melebihi kas harian",
      "Memisahkan rekening kas usaha dari keuangan pribadi serta membuat pencatatan arus kas masuk dan keluar secara disiplin",
      "Menaikkan harga jual produk hingga tiga kali lipat tanpa mempertimbangkan daya beli pelanggan lokal",
      "Menjual seluruh peralatan kerja utama untuk diubah menjadi uang tunai siap pakai setiap akhir pekan"
    ],
    "ans": 2,
    "whyRight": "Prinsip dasar pengelolaan sumber daya Money dalam kewirausahaan adalah memisahkan keuangan pribadi dan keuangan usaha serta melakukan pembukuan arus kas secara tertib.",
    "wrongDiag": {
      "0": "Menutup konsumsi pribadi dengan utang usaha akan mempercepat kebangkrutan.",
      "1": "Menghentikan promosi justru mematikan pertumbuhan pendapatan usaha.",
      "3": "Kenaikan harga ekstrem tanpa nilai tambah akan membuat pelanggan beralih ke pesaing.",
      "4": "Menjual peralatan produksi utama akan menghentikan operasional bengkel kerajinan."
    }
  },
  {
    "id": "PKWU_029",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Karakteristik Pasar Lokal",
    "topic": "Bab I: Kerajinan Pasar Lokal • Karakteristik Pasar Lokal",
    "difficulty": "menengah",
    "passage": "",
    "q": "Keunggulan strategis utama bagi wirausaha pemula yang memfokuskan pemasaran produk kerajinannya pada pasar lokal dibandingkan langsung membidik pasar ekspor internasional adalah...",
    "opts": [
      "Tidak membutuhkan perancangan desain maupun perhitungan Harga Pokok Produksi sebelum berjualan",
      "Terbebas sepenuhnya dari persaingan produk sejenis maupun kewajiban mematuhi standar keselamatan kerja",
      "Harga jual produk selalu lebih tinggi dibandingkan harga pasar di negara-negara Eropa dan Amerika Serikat",
      "Lebih mudah memahami selera budaya konsumen setempat, biaya distribusi lebih rendah, serta komunikasi umpan balik berlangsung cepat",
      "Tidak memerlukan kualitas pengerjaan yang rapi karena konsumen lokal tidak memperhatikan detail estetika produk"
    ],
    "ans": 3,
    "whyRight": "Pasar lokal memberikan keunggulan kedekatan geografis dan kultural sehingga riset selera konsumen lebih akurat, ongkos kirim hemat, dan evaluasi produk lebih cepat.",
    "wrongDiag": {
      "0": "Perancangan dan perhitungan HPP wajib dilakukan pada skala pasar mana pun.",
      "1": "Persaingan di pasar lokal tetap ada dan standar K3 tetap wajib diterapkan.",
      "2": "Harga di pasar lokal menyesuaikan daya beli setempat, umumnya tidak lebih tinggi dari pasar ekspor.",
      "4": "Konsumen lokal tetap menuntut kualitas dan kerapian produk yang baik."
    }
  },
  {
    "id": "PKWU_030",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis SWOT Strategi SO",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis SWOT Strategi SO",
    "difficulty": "menengah",
    "passage": "Hasil evaluasi SWOT usaha kerajinan batik kayu menunjukkan bahwa usaha memiliki kekuatan (Strength) berupa motif khas daerah yang unik, sekaligus menghadapi peluang (Opportunity) berupa kebijakan pemerintah kabupaten yang mewajibkan suvenir resmi instansi menggunakan produk UMKM lokal.",
    "q": "Strategi pengembangan usaha (Strategi S-O) yang paling tepat dirumuskan berdasarkan kombinasi kekuatan dan peluang tersebut adalah...",
    "opts": [
      "Menunggu pihak instansi pemerintah datang langsung ke bengkel tanpa melakukan presentasi penawaran",
      "Mengajukan katalog motif batik kayu khas daerah sebagai paket cendera mata resmi kepada instansi pemerintah setempat",
      "Menutup galeri penjualan lokal dan mengalihkan seluruh anggaran untuk mengikuti pameran di luar negeri",
      "Mengurangi variasi motif tradisional dan menggantinya dengan motif impor agar terlihat lebih modern",
      "Menurunkan kualitas bahan baku kayu agar harga penawaran kepada instansi pemerintah menjadi sangat murah"
    ],
    "ans": 1,
    "whyRight": "Strategi S-O (Strength-Opportunity) memanfaatkan kekuatan internal (motif khas unik) untuk menangkap peluang eksternal (kebijakan pengadaan suvenir lokal oleh instansi).",
    "wrongDiag": {
      "0": "Sikap pasif akan membuat peluang direbut oleh pesaing yang lebih proaktif.",
      "2": "Menutup penjualan lokal bertentangan dengan peluang kebijakan pasar lokal yang sedang terbuka.",
      "3": "Mengganti motif khas justru menghilangkan kekuatan utama usaha tersebut.",
      "4": "Menurunkan kualitas bahan baku akan merusak reputasi produk sebagai cendera mata resmi."
    }
  },
  {
    "id": "PKWU_031",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Pemilihan Bahan dan Teknik",
    "topic": "Bab I: Kerajinan Pasar Lokal • Pemilihan Bahan dan Teknik",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam perancangan wadah penyimpanan serbaguna untuk ruang kerja perkantoran lokal, perajin memilih mengombinasikan rangka kayu pinus dengan dinding anyaman rotan tipis. Pertimbangan ergonomis dan estetis utama dari kombinasi kedua material tersebut adalah...",
    "opts": [
      "Kombinasi kayu dan rotan menghilangkan seluruh tahapan pembahanan dan finishing dalam proses produksi",
      "Kayu pinus memiliki harga lebih mahal daripada logam titanium, sedangkan rotan tahan terhadap pembakaran langsung",
      "Rangka kayu memberikan kekokohan struktur penopang beban, sedangkan anyaman rotan memberikan bobot ringan dan tekstur alami yang hangat",
      "Rangka kayu membuat produk mudah dilipat ke dalam saku baju, sedangkan rotan berfungsi sebagai penghantar arus listrik",
      "Anyaman rotan hanya dapat digunakan untuk produk sekali pakai yang langsung dibuang setelah terkena debu"
    ],
    "ans": 2,
    "whyRight": "Perpaduan dua material dalam desain kerajinan bertujuan saling melengkapi sifat bahan: kayu pinus kuat menopang bentuk geometris, sementara rotan ringan dan memperkaya tekstur visual.",
    "wrongDiag": {
      "0": "Kayu dan rotan tetap memerlukan tahap pembahanan (pemotongan/penghalusan) dan finishing.",
      "1": "Kayu pinus adalah kayu lunak ekonomis dan rotan mudah terbakar jika terkena api langsung.",
      "3": "Wadah meja berbahan kayu dan rotan bukan produk lipat saku maupun penghantar listrik.",
      "4": "Produk anyaman rotan dirancang tahan lama untuk pemakaian berulang."
    }
  },
  {
    "id": "PKWU_032",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Bauran Pemasaran Place (Distribusi)",
    "topic": "Bab I: Kerajinan Pasar Lokal • Bauran Pemasaran Place (Distribusi)",
    "difficulty": "menengah",
    "passage": "",
    "q": "Penentuan saluran distribusi (Place) untuk produk kerajinan lampu hias berbahan kaca patri yang rentan pecah memerlukan strategi khusus agar produk tiba di tangan pembeli dalam kondisi utuh. Keputusan distribusi yang paling tepat adalah...",
    "opts": [
      "Menggunakan saluran distribusi pendek (langsung ke konsumen atau galeri khusus) dengan penanganan logistik berstandar barang pecah belah",
      "Menitipkan produk ke seluruh warung kelontong pinggir jalan tanpa kemasan pelindung tambahan",
      "Mengirimkan produk melalui jasa ekspedisi reguler bercampur dengan barang-barang logam berat",
      "Memperpanjang rantai perantara hingga lima tingkatan agen agar harga jual meningkat tajam",
      "Menjual produk hanya melalui sistem pembayaran di tempat tanpa pemeriksaan kondisi barang"
    ],
    "ans": 0,
    "whyRight": "Produk kerajinan yang rapuh (fragile) dan bernilai estetika tinggi membutuhkan saluran distribusi pendek dan terkontrol agar risiko kerusakan fisik selama pemindahan dapat ditekan.",
    "wrongDiag": {
      "1": "Warung kelontong tidak sesuai dengan segmen pasar maupun keamanan penyimpanan kaca patri.",
      "2": "Mencampur kaca patri dengan logam berat pada pengiriman reguler berisiko tinggi memecahkan produk.",
      "3": "Rantai distribusi terlalu panjang meningkatkan risiko kerusakan fisik dan membengkakkan harga.",
      "4": "Penanganan fisik selama pengiriman tetap menjadi kunci utama, bukan sekadar metode pembayaran."
    }
  },
  {
    "id": "PKWU_033",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evaluasi Kualitas Produk",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evaluasi Kualitas Produk",
    "difficulty": "menengah",
    "passage": "",
    "q": "Setelah menerima masukan dari beberapa pelanggan bahwa cat pelapis pada tatakan gelas kayu mudah mengelupas saat terkena cangkir panas, tindakan perbaikan yang paling tepat pada tahap evaluasi produksi adalah...",
    "opts": [
      "Mengganti kemasan kardus luar dengan plastik bening tanpa memperbaiki kualitas lapisan kayu",
      "Mengurangi ketebalan papan kayu pada tahap pembahanan agar biaya produksi menjadi lebih hemat",
      "Mencetak stiker peringatan besar di permukaan atas tatakan agar tidak digunakan untuk minuman hangat",
      "Mengganti jenis bahan pelapis pada tahap finishing menggunakan pernis tahan panas dan kedap air (waterproof & heat-resistant)",
      "Mengabaikan keluhan tersebut karena dianggap sebagai risiko wajar pemakaian oleh pembeli"
    ],
    "ans": 3,
    "whyRight": "Keluhan mengenai daya tahan lapisan permukaan berkaitan langsung dengan pemilihan bahan pada tahap finishing, sehingga solusinya adalah menggunakan pelapis tahan panas dan air.",
    "wrongDiag": {
      "0": "Mengganti kemasan luar tidak memperbaiki ketahanan permukaan produk saat dipakai.",
      "1": "Mengurangi ketebalan kayu tidak menyelesaikan masalah cat yang mengelupas.",
      "2": "Tatakan gelas memang berfungsi menahan cangkir panas/dingin; melarangnya justru menghilangkan fungsi produk.",
      "4": "Mengabaikan umpan balik pelanggan akan menurunkan kepercayaan dan penjualan ulang."
    }
  },
  {
    "id": "PKWU_034",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Hukum Penawaran dan Permintaan",
    "topic": "Bab I: Kerajinan Pasar Lokal • Hukum Penawaran dan Permintaan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Menjelang musim wisuda perguruan tinggi di sebuah kota pelajar, permintaan terhadap buket bunga kering dan boneka wisuda kerajinan tangan melonjak tajam, sementara jumlah perajin yang mampu memproduksinya terbatas. Dampak yang paling logis terjadi pada pasar lokal tersebut adalah...",
    "opts": [
      "Pemerintah daerah melarang penjualan produk kerajinan tangan selama berlangsungnya acara wisuda",
      "Perajin menghentikan seluruh kegiatan produksi karena menganggap musim wisuda bukan peluang pasar",
      "Konsumen beralih membeli peralatan pertanian karena harga buket bunga tidak mengalami perubahan",
      "Harga produk kerajinan cenderung meningkat karena permintaan jauh melampaui kapasitas penawaran yang tersedia",
      "Harga produk kerajinan turun drastis hingga di bawah Harga Pokok Produksi akibat kelebihan stok"
    ],
    "ans": 3,
    "whyRight": "Sesuai hukum permintaan dan penawaran, ketika permintaan (demand) melonjak tinggi sementara penawaran (supply) terbatas, titik keseimbangan harga akan bergerak naik.",
    "wrongDiag": {
      "0": "Tidak ada larangan penjualan kerajinan pada acara wisuda.",
      "1": "Lonjakan permintaan musiman justru menjadi momentum utama peningkatan produksi.",
      "2": "Tidak ada hubungan substitusi antara buket wisuda dan peralatan pertanian.",
      "4": "Harga turun drastis terjadi jika penawaran melimpah ruah saat permintaan sepi, bukan sebaliknya."
    }
  },
  {
    "id": "PKWU_035",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Budaya Kerja dan Etos Wirausaha",
    "topic": "Bab I: Kerajinan Pasar Lokal • Budaya Kerja dan Etos Wirausaha",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam mengelola usaha kerajinan berbasis kelompok di desa, penerapan pembagian jadwal kerja yang jelas, pencatatan keluar-masuk bahan baku, serta pemeriksaan mutu sebelum pengemasan mencerminkan pengelolaan unsur sumber daya...",
    "opts": [
      "Method atau tata cara kerja dan prosedur operasional standar yang teratur",
      "Market atau kegiatan negosiasi harga dengan pembeli mancanegara",
      "Machine atau perbaikan komponen elektronik pada mesin cetak industri",
      "Money atau pencarian hibah dana segar dari lembaga donor internasional",
      "Material atau pengadaan bahan baku tambang dari luar pulau"
    ],
    "ans": 0,
    "whyRight": "Method dalam 6M berkaitan dengan sistem, prosedur operasional, pembagian tugas, serta tata cara kerja yang efektif dan terstandar dalam menjalankan usaha.",
    "wrongDiag": {
      "1": "Market berkaitan dengan pemasaran dan konsumen, bukan tata kelola bengkel.",
      "2": "Machine merujuk pada alat fisik yang digunakan dalam produksi.",
      "3": "Money berkaitan dengan aspek keuangan, bukan SOP produksi.",
      "4": "Material berfokus pada wujud fisik bahan baku, bukan sistem prosedur kerja."
    }
  },
  {
    "id": "PKWU_036",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Perhitungan HPP Full Costing",
    "topic": "Bab I: Kerajinan Pasar Lokal • Perhitungan HPP Full Costing",
    "difficulty": "sulit",
    "passage": "Usaha kerajinan 'Bambu Lestari' memproduksi 200 unit kap lampu gantung dalam satu bulan. Data biaya yang dikeluarkan selama satu bulan adalah sebagai berikut:\n- Bambu petung & rotan pengikat: Rp3.200.000,00\n- Fitting lampu, kabel & pernis finishing: Rp1.800.000,00\n- Upah 4 perajin langsung (@ Rp1.250.000,00): Rp5.000.000,00\n- Listrik bengkel & penyusutan alat (overhead tetap): Rp1.200.000,00\n- Biaya promosi media sosial & transportasi pengiriman: Rp800.000,00",
    "q": "Berdasarkan metode Full Costing, berapakah Harga Pokok Produksi (HPP) per unit kap lampu gantung tersebut?",
    "opts": [
      "Rp64.000,00 per unit setelah menambahkan margin keuntungan standar sebesar dua puluh persen",
      "Rp60.000,00 per unit dengan memasukkan biaya promosi dan transportasi ke dalam HPP",
      "Rp44.000,00 per unit dengan mengurangkan biaya overhead tetap dari total biaya bahan",
      "Rp50.000,00 per unit karena hanya menghitung bahan baku dan upah perajin langsung",
      "Rp56.000,00 per unit karena mencakup seluruh biaya produksi tanpa biaya pemasaran"
    ],
    "ans": 4,
    "whyRight": "Unsur HPP (Full Costing) hanya mencakup biaya produksi: Bahan Baku (Rp3.200.000 + Rp1.800.000 = Rp5.000.000) + Tenaga Kerja Langsung (Rp5.000.000) + Overhead Pabrik (Rp1.200.000) = Rp11.200.000. Biaya promosi & distribusi (Rp800.000) adalah biaya nonproduksi (operasional). Maka HPP/unit = Rp11.200.000 / 200 = Rp56.000,00.",
    "wrongDiag": {
      "0": "Rp64.000,00 merupakan estimasi harga jual setelah ditambah laba, bukan HPP per unit.",
      "1": "Rp60.000,00 (Rp12.000.000 / 200) keliru karena memasukkan biaya promosi & pengiriman (beban komersial) ke HPP.",
      "2": "Rp44.000,00 salah menjumlahkan komponen biaya produksi.",
      "3": "Rp50.000,00 (Rp10.000.000 / 200) keliru karena mengabaikan biaya overhead pabrik Rp1.200.000,00."
    }
  },
  {
    "id": "PKWU_037",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis Harga Jual & Laba",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis Harga Jual & Laba",
    "difficulty": "sulit",
    "passage": "Sebuah sanggar kerajinan kulit memproduksi 150 dompet kartu setiap bulan dengan total biaya produksi sebesar Rp6.750.000,00 dan biaya operasional pemasaran sebesar Rp750.000,00. Pemilik sanggar menginginkan margin keuntungan sebesar 30% dari Harga Pokok Produksi (HPP) per unit.",
    "q": "Apabila seluruh 150 dompet terjual habis pada bulan tersebut, berapakah harga jual per unit dan total laba bersih yang diperoleh pemilik sanggar?",
    "opts": [
      "Harga jual Rp58.500,00 per unit dengan total laba bersih sebesar Rp2.025.000,00",
      "Harga jual Rp65.000,00 per unit dengan total laba bersih sebesar Rp2.250.000,00",
      "Harga jual Rp54.000,00 per unit dengan total laba bersih sebesar Rp1.350.000,00",
      "Harga jual Rp60.000,00 per unit dengan total laba bersih sebesar Rp1.500.000,00",
      "Harga jual Rp58.500,00 per unit dengan total laba bersih sebesar Rp1.275.000,00"
    ],
    "ans": 4,
    "whyRight": "HPP/unit = Rp6.750.000 / 150 = Rp45.000,00. Harga jual = Rp45.000 + (30% x Rp45.000) = Rp45.000 + Rp13.500 = Rp58.500,00. Total penerimaan = 150 x Rp58.500 = Rp8.775.000,00. Total seluruh biaya = Rp6.750.000 + Rp750.000 = Rp7.500.000,00. Laba bersih = Rp8.775.000 - Rp7.500.000 = Rp1.275.000,00.",
    "wrongDiag": {
      "0": "Rp2.025.000,00 adalah laba kotor sebelum dikurangi biaya operasional pemasaran Rp750.000,00.",
      "1": "Rp65.000,00 salah menghitung dasar HPP dengan mencampur biaya pemasaran.",
      "2": "Rp54.000,00 menggunakan margin 20%, bukan 30% sesuai ketentuan soal.",
      "3": "Rp60.000,00 merupakan pembulatan yang tidak sesuai dengan rumus margin 30% dari HPP."
    }
  },
  {
    "id": "PKWU_038",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evaluasi Skema Konsinyasi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evaluasi Skema Konsinyasi",
    "difficulty": "sulit",
    "passage": "Perajin tas anyaman menitipkan 80 unit tas ke sebuah galeri kerajinan dengan kesepakatan harga jual eceran Rp125.000,00 per unit dan komisi galeri sebesar 20% dari hasil penjualan. Pada akhir bulan, galeri melaporkan 65 unit tas terjual, 12 unit masih tersisa dalam kondisi baik, dan 3 unit mengalami kerusakan ringan akibat kelalaian penyimpanan staf galeri yang menurut perjanjian menjadi tanggung jawab pihak galeri untuk dibeli penuh pada harga bersih perajin.",
    "q": "Berapakah total uang bersih yang wajib dibayarkan oleh pihak galeri (konsinyi) kepada perajin (konsinyor) pada akhir bulan tersebut?",
    "opts": [
      "Rp6.800.000,00 yang berasal dari hasil bersih 65 unit terjual ditambah ganti rugi 3 unit rusak",
      "Rp6.500.000,00 karena hanya menghitung penjualan 65 unit tas setelah dipotong komisi galeri",
      "Rp6.875.000,00 karena 3 unit tas yang rusak diganti sebesar harga jual eceran tanpa potongan komisi",
      "Rp8.000.000,00 yang dihitung dari seluruh 80 unit titipan setelah dikurangi komisi galeri",
      "Rp8.125.000,00 yang merupakan total nilai kotor penjualan sebelum dikurangi komisi dua puluh persen"
    ],
    "ans": 0,
    "whyRight": "Harga bersih perajin per unit = Rp125.000 - (20% x Rp125.000) = Rp100.000,00. Hasil bersih 65 unit terjual = 65 x Rp100.000 = Rp6.500.000,00. Ganti rugi 3 unit rusak (harga bersih perajin) = 3 x Rp100.000 = Rp300.000,00. Total diterima perajin = Rp6.500.000 + Rp300.000 = Rp6.800.000,00.",
    "wrongDiag": {
      "1": "Rp6.500.000,00 melupakan kewajiban ganti rugi 3 unit barang rusak akibat kelalaian staf galeri.",
      "2": "Rp6.875.000,00 menghitung 3 unit rusak dengan harga kotor Rp125.000, padahal perjanjian menyebut harga bersih perajin.",
      "3": "Rp8.000.000,00 menganggap 12 unit sisa ikut dibeli putus, padahal dalam konsinyasi barang sisa tetap milik konsinyor.",
      "4": "Rp8.125.000,00 (65 x Rp125.000) belum dikurangi komisi 20% hak galeri."
    }
  },
  {
    "id": "PKWU_039",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Perbandingan Full vs Variable Costing",
    "topic": "Bab I: Kerajinan Pasar Lokal • Perbandingan Full vs Variable Costing",
    "difficulty": "sulit",
    "passage": "Sebuah bengkel keramik memiliki biaya produksi variabel sebesar Rp28.000,00 per unit dan biaya overhead pabrik tetap sebesar Rp2.400.000,00 per bulan. Pada bulan Januari bengkel memproduksi 300 unit, sedangkan pada bulan Februari kapasitas produksi dinaikkan menjadi 400 unit dengan struktur biaya yang sama.",
    "q": "Berdasarkan analisis penghitungan biaya produksi, pernyataan manakah yang paling tepat menggambarkan perbedaan HPP per unit antara bulan Januari dan Februari?",
    "opts": [
      "Dengan metode Variable Costing, HPP per unit turun dari Rp36.000,00 menjadi Rp34.000,00 karena efisiensi pembelian bahan baku",
      "Baik metode Full Costing maupun Variable Costing menghasilkan HPP per unit yang identik sebesar Rp35.000,00 pada bulan Februari",
      "Dengan metode Full Costing, HPP per unit turun dari Rp36.000,00 pada Januari menjadi Rp34.000,00 pada Februari karena biaya tetap tersebar ke lebih banyak unit",
      "Dengan metode Variable Costing, HPP per unit naik dari Rp34.000,00 menjadi Rp36.000,00 seiring bertambahnya jumlah keramik yang diproduksi",
      "Dengan metode Full Costing, HPP per unit tetap sama sebesar Rp28.000,00 pada kedua bulan karena biaya tetap tidak memengaruhi harga pokok"
    ],
    "ans": 2,
    "whyRight": "Pada Full Costing: Januari = Rp28.000 + (Rp2.400.000/300) = Rp28.000 + Rp8.000 = Rp36.000,00. Februari = Rp28.000 + (Rp2.400.000/400) = Rp28.000 + Rp6.000 = Rp34.000,00. Kenaikan volume produksi menurunkan beban tetap per unit.",
    "wrongDiag": {
      "0": "Pada Variable Costing, HPP per unit konstan sebesar Rp28.000,00 pada kedua bulan.",
      "1": "Kedua metode menghasilkan angka HPP per unit yang berbeda karena perlakuan biaya overhead tetap.",
      "3": "Variable Costing tidak memasukkan biaya tetap sehingga HPP per unit tidak berubah menjadi Rp36.000,00.",
      "4": "Full Costing justru memasukkan biaya overhead tetap ke dalam perhitungan HPP."
    }
  },
  {
    "id": "PKWU_040",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Strategi Matriks SWOT",
    "topic": "Bab I: Kerajinan Pasar Lokal • Strategi Matriks SWOT",
    "difficulty": "sulit",
    "passage": "Usaha kerajinan anyaman mendong menghadapi dilema strategis: di satu sisi memiliki kekuatan berupa perajin senior yang sangat terampil membuat anyaman halus (Strength), namun di sisi lain menghadapi ancaman munculnya produk imitasi berbahan plastik cetak dari luar daerah yang dijual jauh lebih murah di pasar lokal (Threat).",
    "q": "Rumusan strategi S-T (Strength-Threat) yang paling tepat untuk mempertahankan posisi pasar usaha kerajinan tersebut adalah...",
    "opts": [
      "Menonjolkan keunggulan kualitas anyaman tangan asli, keunikan tekstur alami, dan nilai ramah lingkungan melalui branding eksklusif agar tidak terjebak perang harga dengan produk plastik",
      "Memecat seluruh perajin senior dan menggantinya dengan tenaga kerja harian tidak terlatih demi menekan biaya upah produksi",
      "Menunggu hingga konsumen menyadari sendiri perbedaan kualitas bahan tanpa melakukan edukasi maupun pembaruan kemasan",
      "Menghentikan penggunaan serat mendong alami dan beralih sepenuhnya menjadi distributor produk plastik cetak murah dari luar daerah",
      "Menurunkan harga jual produk anyaman tangan hingga di bawah harga produk plastik meskipun mengalami kerugian setiap bulan"
    ],
    "ans": 0,
    "whyRight": "Strategi S-T menggunakan kekuatan internal (keterampilan tinggi & keaslian bahan alam) untuk menghadapi ancaman eksternal (produk plastik murah) melalui diferensiasi nilai dan branding ramah lingkungan.",
    "wrongDiag": {
      "1": "Memecat perajin senior justru menghilangkan kekuatan utama usaha.",
      "2": "Sikap pasif akan membuat pangsa pasar terus tergerus oleh produk murah.",
      "3": "Beralih menjual produk plastik pesaing menghancurkan identitas dan kekuatan inti usaha kerajinan.",
      "4": "Perang harga di bawah HPP tidak berkelanjutan secara finansial."
    }
  },
  {
    "id": "PKWU_041",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis Break Even & Kapasitas",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis Break Even & Kapasitas",
    "difficulty": "sulit",
    "passage": "Perajin miniatur kapal pinisi mengeluarkan biaya tetap bulanan (sewa bengkel dan penyusutan peralatan) sebesar Rp3.600.000,00. Biaya variabel untuk membuat satu unit miniatur adalah Rp90.000,00, dan harga jual ditetapkan sebesar Rp150.000,00 per unit.",
    "q": "Berapakah jumlah minimal miniatur kapal pinisi yang harus terjual dalam sebulan agar usaha mencapai titik impas (Break Even Point), serta berapa laba yang diperoleh jika terjual 85 unit?",
    "opts": [
      "Titik impas tercapai pada penjualan 40 unit, dan penjualan 85 unit menghasilkan laba sebesar Rp2.700.000,00",
      "Titik impas tercapai pada penjualan 50 unit, dan penjualan 85 unit menghasilkan laba sebesar Rp2.100.000,00",
      "Titik impas tercapai pada penjualan 60 unit, dan penjualan 85 unit menghasilkan laba sebesar Rp1.500.000,00",
      "Titik impas tercapai pada penjualan 24 unit, dan penjualan 85 unit menghasilkan laba sebesar Rp5.100.000,00",
      "Titik impas tercapai pada penjualan 60 unit, dan penjualan 85 unit menghasilkan laba sebesar Rp3.750.000,00"
    ],
    "ans": 2,
    "whyRight": "Margin kontribusi per unit = Rp150.000 - Rp90.000 = Rp60.000,00. BEP (unit) = Biaya Tetap / Margin Kontribusi = Rp3.600.000 / Rp60.000 = 60 unit. Jika terjual 85 unit (25 unit di atas BEP), laba = 25 x Rp60.000 = Rp1.500.000,00.",
    "wrongDiag": {
      "0": "40 unit diperoleh jika biaya tetap dibagi Rp90.000 (biaya variabel), bukan margin kontribusi Rp60.000.",
      "1": "50 unit tidak menghasilkan total margin kontribusi yang menutup biaya tetap Rp3.600.000,00.",
      "3": "24 unit diperoleh jika biaya tetap dibagi harga jual Rp150.000 tanpa dikurangi biaya variabel.",
      "4": "Rp3.750.000,00 salah menghitung selisih unit di atas BEP."
    }
  },
  {
    "id": "PKWU_042",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Optimalisasi Bauran Pemasaran",
    "topic": "Bab I: Kerajinan Pasar Lokal • Optimalisasi Bauran Pemasaran",
    "difficulty": "sulit",
    "passage": "Sebuah merek kerajinan jam tangan kayu lokal memproduksi jam berkualitas tinggi dengan kemasan kotak kayu eksklusif (Product), menetapkan harga menengah-atas sebesar Rp450.000,00 (Price), serta gencar beriklan di media sosial (Promotion). Namun, angka penjualan tetap rendah karena produk hanya dijual di bengkel produksi yang berada di gang sempit pinggiran desa tanpa layanan pemesanan daring.",
    "q": "Berdasarkan evaluasi bauran pemasaran 4P, ketimpangan utama yang menghambat konversi penjualan pada kasus di atas dan solusi paling tepat adalah...",
    "opts": [
      "Kelemahan pada aspek Product (mutu fisik); solusinya mengganti material kayu dengan plastik murah agar bobot jam lebih ringan",
      "Kelemahan pada aspek Place (aksesibilitas distribusi); solusinya membuka kanal e-commerce resmi serta menjalin konsinyasi dengan butik fesyen di pusat kota",
      "Kelemahan pada aspek Pembahanan; solusinya mempersingkat waktu pengeringan kayu agar jam tangan cepat melengkung",
      "Kelemahan pada aspek Promotion (iklan digital); solusinya menghentikan seluruh unggahan media sosial dan hanya mengandalkan spanduk di gang bengkel",
      "Kelemahan pada aspek Price (penetapan harga); solusinya menurunkan harga menjadi Rp50.000,00 meskipun merugi pada setiap penjualan"
    ],
    "ans": 1,
    "whyRight": "Produk, harga, dan promosi sudah selaras untuk segmen menengah-atas, namun aspek Place (tempat/saluran distribusi) tidak menjangkau target pembeli. Membuka toko daring dan konsinyasi di butik kota menyelesaikan hambatan akses tersebut.",
    "wrongDiag": {
      "0": "Kualitas produk sudah baik dan menjadi keunggulan utama merek tersebut.",
      "2": "Mempersingkat pengeringan kayu akan merusak kualitas teknis jam tangan.",
      "3": "Promosi sudah berjalan baik, tetapi calon pembeli kesulitan menemukan tempat membelinya.",
      "4": "Menurunkan harga di bawah biaya produksi justru menghancurkan keberlangsungan usaha."
    }
  },
  {
    "id": "PKWU_043",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evaluasi Tahap R&D dan Desain",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evaluasi Tahap R&D dan Desain",
    "difficulty": "sulit",
    "passage": "Dalam pengembangan produk tempat lilin aromaterapi berbahan limbah kerang laut, desainer menemukan bahwa perekat lem tembak biasa cepat melepas cangkang kerang akibat panas dari nyala lilin setelah pemakaian selama 30 menit.",
    "q": "Temuan tersebut terjadi pada tahap wirausaha yang tepat dan menuntut tindakan korektif berupa...",
    "opts": [
      "Terjadi pada tahap pengemasan tersier; solusinya mempertebal lapisan kardus pengiriman antarprovinsi",
      "Terjadi pada tahap pengujian prototipe (R&D); solusinya mengganti jenis perekat dengan lem epoksi tahan panas sebelum masuk tahap produksi massal",
      "Terjadi pada tahap distribusi konsinyasi; solusinya meminta pihak toko merekatkan ulang kerang yang lepas menggunakan selotip kertas",
      "Terjadi pada tahap promosi AIDA; solusinya menghapus foto lilin menyala dari seluruh katalog penjualan",
      "Terjadi pada tahap segmentasi geografis; solusinya memindahkan target penjualan ke wilayah pegunungan yang bersuhu dingin"
    ],
    "ans": 1,
    "whyRight": "Menguji ketahanan fungsi produk dalam kondisi pemakaian nyata merupakan bagian krusial dari tahap Prototyping/R&D, sehingga cacat teknis dapat diperbaiki sebelum produksi massal.",
    "wrongDiag": {
      "0": "Pengemasan tersier hanya melindungi selama pengiriman, bukan saat produk digunakan.",
      "2": "Membiarkan produk cacat teknis sampai ke toko akan merusak reputasi merek.",
      "3": "Menyembunyikan fungsi utama produk tidak menyelesaikan kegagalan perekat.",
      "4": "Panas berasal dari nyala lilin itu sendiri, bukan suhu lingkungan wilayah."
    }
  },
  {
    "id": "PKWU_044",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis Dampak K3 terhadap Produktivitas",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis Dampak K3 terhadap Produktivitas",
    "difficulty": "sulit",
    "passage": "Sebuah sentra kerajinan ukir batu alam mencatat bahwa dalam tiga bulan terakhir tingkat absensi perajin akibat gangguan pernapasan dan iritasi mata mencapai 25%, sehingga banyak tenggat pengiriman pesanan lokal terlewat dan terkena denda keterlambatan.",
    "q": "Apabila pemilik sentra melakukan investasi pengadaan penyedot debu industri (dust collector), masker respirator, dan kacamata pelindung, dampak manajerial dan finansial jangka menengah yang paling rasional adalah...",
    "opts": [
      "Seluruh biaya pengadaan alat K3 dibebankan langsung kepada pembeli sebagai biaya transportasi pengiriman luar kota",
      "Sentra kerajinan tidak lagi membutuhkan tahap finishing karena debu batu sudah tersedot habis oleh mesin",
      "Total biaya produksi melonjak tajam hingga menyebabkan kebangkrutan karena alat pelindung diri hanya bisa dipakai satu jam per hari",
      "Kualitas ukiran batu menurun drastis karena perajin tidak lagi dapat melihat detail pahatan saat memakai kacamata pengaman",
      "Biaya tetap awal meningkat sedikit untuk pengadaan alat K3, namun total HPP per unit justru stabil atau menurun karena kapasitas produksi pulih dan denda keterlambatan hilang"
    ],
    "ans": 4,
    "whyRight": "Investasi K3 memang menambah komponen biaya tetap di awal, tetapi secara keseluruhan menurunkan biaya kegagalan (absensi sakit, penurunan output, dan denda keterlambatan) sehingga efisiensi produksi meningkat.",
    "wrongDiag": {
      "0": "Biaya K3 adalah bagian dari overhead produksi, bukan biaya pengiriman.",
      "1": "Penyedot debu menjaga kebersihan udara kerja, tidak menggantikan tahapan finishing produk.",
      "2": "Alat K3 seperti dust collector dan kacamata pengaman adalah aset jangka panjang yang ekonomis.",
      "3": "Kacamata safety bening dirancang khusus agar pandangan tetap jernih saat bekerja presisi."
    }
  },
  {
    "id": "PKWU_045",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Strategi Ekspansi Pasar Lokal",
    "topic": "Bab I: Kerajinan Pasar Lokal • Strategi Ekspansi Pasar Lokal",
    "difficulty": "sulit",
    "passage": "Produk kerajinan lampu meja dari pelepah pisang kering telah sukses menguasai pasar kafe dan hotel butik di kota asalnya. Kini pemilik usaha ingin memperluas pasar ke kota tetangga yang memiliki karakter iklim lebih lembap dengan tingkat persaingan toko dekorasi yang ketat.",
    "q": "Penyesuaian terpadu pada aspek teknis produksi dan strategi pemasaran yang paling krusial sebelum melakukan ekspansi ke kota tetangga tersebut adalah...",
    "opts": [
      "Menghilangkan identitas daerah asal pada kemasan agar produk dianggap sebagai barang impor dari luar negeri",
      "Mengandalkan promosi mulut ke mulut di kota asal tanpa membangun kehadiran digital maupun sampel fisik di kota tujuan",
      "Menambahkan lapisan antijamur (anti-fungal coating) pada tahap finishing untuk mengantisipasi kelembapan udara serta menjalin kemitraan konsinyasi dengan desainer interior setempat",
      "Menjual seluruh produk secara curah tanpa kemasan primer untuk menekan harga hingga separuh harga pasar kota asal",
      "Mengurangi kadar pengeringan pelepah pisang agar bobot lampu bertambah berat dan terkesan lebih kokoh saat diangkut"
    ],
    "ans": 2,
    "whyRight": "Ekspansi ke wilayah lebih lembap menuntut adaptasi teknis (pelapis antijamur pada bahan organik pelepah pisang) sekaligus penetrasi saluran distribusi yang relevan dengan segmen kafe/hotel (desainer interior).",
    "wrongDiag": {
      "0": "Menghilangkan identitas lokal justru melemahkan keunikan nilai jual produk kerajinan.",
      "1": "Promosi lokal di kota asal tidak otomatis menjangkau pasar kota tetangga.",
      "3": "Menjual tanpa kemasan primer merusak citra produk dekorasi hotel dan berisiko rusak saat kirim.",
      "4": "Pelepah pisang yang kurang kering di iklim lembap akan cepat berjamur dan membusuk."
    }
  },
  {
    "id": "PKWU_046",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Analisis Efisiensi Bahan Baku",
    "topic": "Bab I: Kerajinan Pasar Lokal • Analisis Efisiensi Bahan Baku",
    "difficulty": "sulit",
    "passage": "Dalam proses pembahanan lembaran kulit sapi untuk pembuatan tas selempang, pola pemotongan konvensional menyisakan potongan kulit perca sebesar 22% dari total luas lembaran yang selama ini dibuang sebagai limbah.",
    "q": "Langkah inovasi desain dan pengelolaan biaya yang paling efektif untuk mengoptimalkan sumber daya Material dan meningkatkan profitabilitas usaha adalah...",
    "opts": [
      "Membebankan seluruh kerugian 22% bahan terbuang dengan menaikkan harga tas utama secara sepihak tanpa meningkatkan kualitas",
      "Mencampur potongan kulit perca dengan lem kayu untuk menambal bagian utama tas selempang agar luas kulit utuh bertambah",
      "Mengganti bahan baku utama kulit sapi asli dengan kertas karton tebal agar tidak menghasilkan sisa potongan perca",
      "Membakar seluruh sisa potongan kulit di halaman bengkel setiap sore untuk mengurangi biaya pengangkutan sampah",
      "Merancang produk turunan berukuran kecil seperti gantungan kunci, pembatas buku, dan pengikat kabel dari sisa perca kulit untuk dijual sebagai paket bundling atau suvenir ekonomis"
    ],
    "ans": 4,
    "whyRight": "Memanfaatkan sisa bahan pembahanan (zero-waste design) menjadi produk kerajinan turunan bernilai jual memberikan pendapatan tambahan sekaligus menekan pemborosan biaya material.",
    "wrongDiag": {
      "0": "Menaikkan harga tanpa nilai tambah membuat produk kurang kompetitif.",
      "1": "Menambal bagian utama tas dengan perca akan menurunkan kualitas estetika dan kekuatan struktur tas.",
      "2": "Mengganti kulit dengan karton merusak positioning produk kulit.",
      "3": "Membakar limbah kulit menimbulkan pencemaran udara dan menghilangkan potensi nilai ekonomi."
    }
  },
  {
    "id": "PKWU_047",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Evaluasi Efektivitas Media Promosi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Evaluasi Efektivitas Media Promosi",
    "difficulty": "sulit",
    "passage": "Sebuah usaha kerajinan gerabah modern mengalokasikan anggaran promosi bulanan sebesar Rp1.500.000,00 untuk mencetak 3.000 lembar selebaran kertas yang dibagikan secara acak di lampu merah perempatan jalan raya. Dari pembagian tersebut, hanya terjadi 4 transaksi pembelian dengan total margin keuntungan Rp320.000,00.",
    "q": "Berdasarkan prinsip evaluasi pemasaran dan segmentasi pasar, mengapa kampanye promosi tersebut tidak efektif dan bagaimana perbaikan strateginya?",
    "opts": [
      "Kesalahan terletak pada penggunaan tinta warna pada brosur; seharusnya brosur dicetak hitam putih di atas kertas koran",
      "Media dan target audiens tidak sesuai segmen (untargeted); anggaran sebaiknya dialihkan ke konten visual terarah di media sosial dengan penargetan minat dekorasi rumah serta pameran tematik",
      "Harga gerabah terlalu murah; seharusnya dinaikkan menjadi sepuluh kali lipat agar 4 transaksi saja sudah menutup biaya cetak",
      "Jumlah selebaran kertas masih terlalu sedikit; seharusnya mencetak 30.000 lembar untuk dibagikan di jalan tol antarkota",
      "Produk gerabah tidak membutuhkan promosi sama sekali karena pembeli akan datang sendiri melalui intuisi"
    ],
    "ans": 1,
    "whyRight": "Membagikan selebaran secara acak di jalan raya tidak menyasar segmen pembeli dekorasi rumah (mismatch segmen), sehingga biaya promosi jauh melampaui laba. Penargetan digital berbasis minat dan pameran lebih tepat sasaran.",
    "wrongDiag": {
      "0": "Kualitas cetak hitam putih justru menurunkan citra estetika produk dekorasi gerabah.",
      "2": "Kenaikan harga ekstrem akan membuat 4 transaksi tersebut pun tidak terjadi.",
      "3": "Memperbanyak jumlah selebaran pada saluran yang salah hanya memperbesar pemborosan biaya.",
      "4": "Setiap usaha tetap memerlukan strategi promosi untuk menjangkau konsumen."
    }
  },
  {
    "id": "PKWU_048",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Integrasi Ekonomi Kreatif & Budaya",
    "topic": "Bab I: Kerajinan Pasar Lokal • Integrasi Ekonomi Kreatif & Budaya",
    "difficulty": "sulit",
    "passage": "Desa wisata di kawasan pegunungan memiliki tradisi menganyam bambu yang diwariskan turun-temurun, namun generasi muda enggan meneruskannya karena produk anyaman tradisional (besek dan tampah) harganya rendah dan dianggap ketinggalan zaman.",
    "q": "Transformasi model bisnis berbasis Ekonomi Kreatif yang paling komprehensif untuk merevitalisasi kerajinan bambu desa tersebut adalah...",
    "opts": [
      "Melarang masuknya seluruh produk modern ke desa agar warga terpaksa tetap membeli tampah dan besek tradisional setiap minggu",
      "Mengolaborasikan teknik anyaman tradisional dengan desain kontemporer (seperti tas laptop, kap lampu kafe, dan wadah hampers modern), membangun narasi budaya (storytelling) pada kemasan, serta memasarkannya melalui platform digital",
      "Mengganti seluruh kegiatan menganyam bambu dengan pabrik perakitan komponen elektronik agar desa segera berubah menjadi kawasan industri berat",
      "Mewajibkan seluruh wisatawan yang masuk ke desa membeli minimal lima buah tampah tradisional sebagai syarat tiket masuk",
      "Menjual batang bambu mentah langsung ke tengkulak luar kota tanpa melalui proses penganyaman agar warga cepat mendapat uang tunai"
    ],
    "ans": 1,
    "whyRight": "Ekonomi kreatif menekankan penciptaan nilai tambah melalui inovasi desain kontemporer tanpa menghilangkan kearifan teknik lokal, diperkuat dengan branding dan pemasaran digital.",
    "wrongDiag": {
      "0": "Membatasi pasar secara paksa tidak meningkatkan daya saing maupun minat generasi muda.",
      "2": "Mengganti dengan industri berat menghilangkan identitas budaya lokal desa wisata.",
      "3": "Pemaksaan pembelian merusak pengalaman wisatawan dan tidak berkelanjutan.",
      "4": "Menjual bahan mentah tanpa pengolahan menghilangkan nilai tambah kreatif."
    }
  },
  {
    "id": "PKWU_049",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Rekonsiliasi Stok & Keuangan Konsinyasi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Rekonsiliasi Stok & Keuangan Konsinyasi",
    "difficulty": "sulit",
    "passage": "Pada awal bulan Oktober, perajin lilin aromaterapi menitipkan 100 unit produk ke Toko A (harga jual Rp60.000,00, komisi 15%) dan 120 unit ke Toko B (harga jual Rp65.000,00, komisi 20%). Pada akhir bulan, Toko A mengembalikan 25 unit sisa dan mentransfer Rp3.825.000,00, sedangkan Toko B melaporkan sisa 30 unit dan mentransfer Rp4.550.000,00.",
    "q": "Berdasarkan rekonsiliasi catatan stok dan perjanjian komisi, bagaimanakah status ketepatan pembayaran dari kedua mitra konsinyasi tersebut?",
    "opts": [
      "Pembayaran Toko A sudah sesuai perhitungan (75 unit x Rp51.000,00), sedangkan pembayaran Toko B kurang bayar sebesar Rp130.000,00 dari seharusnya Rp4.680.000,00",
      "Pembayaran Toko A kelebihan sebesar Rp450.000,00, sedangkan pembayaran Toko B sudah tepat sesuai jumlah unit terjual",
      "Pembayaran Toko A kurang bayar sebesar Rp675.000,00, sedangkan pembayaran Toko B kelebihan sebesar Rp260.000,00",
      "Baik Toko A maupun Toko B telah mentransfer jumlah uang bersih yang seratus persen sesuai dengan catatan stok akhir",
      "Kedua toko sama-sama mengalami kekurangan pembayaran sebesar sepuluh persen akibat kesalahan hitung harga jual eceran"
    ],
    "ans": 0,
    "whyRight": "Toko A: terjual = 100 - 25 = 75 unit. Hak perajin = 75 x (Rp60.000 x 85%) = 75 x Rp51.000 = Rp3.825.000,00 (Sesuai). Toko B: terjual = 120 - 30 = 90 unit. Hak perajin = 90 x (Rp65.000 x 80%) = 90 x Rp52.000 = Rp4.680.000,00. Karena Toko B baru transfer Rp4.550.000,00, maka kurang bayar Rp130.000,00.",
    "wrongDiag": {
      "1": "Toko A sudah tepat Rp3.825.000,00, bukan kelebihan bayar.",
      "2": "Perhitungan terbalik dan tidak sesuai dengan persentase komisi masing-masing toko.",
      "3": "Toko B memiliki selisih kurang bayar Rp130.000,00.",
      "4": "Hanya Toko B yang memiliki selisih kurang bayar."
    }
  },
  {
    "id": "PKWU_050",
    "bab": "Bab I: Kerajinan Pasar Lokal",
    "topik": "Keputusan Investasi Mesin Produksi",
    "topic": "Bab I: Kerajinan Pasar Lokal • Keputusan Investasi Mesin Produksi",
    "difficulty": "sulit",
    "passage": "Seorang perajin kayu mempertimbangkan membeli mesin potong presisi seharga Rp4.800.000,00 dengan umur ekonomis 4 tahun (48 bulan). Kehadiran mesin ini diproyeksikan mampu menghemat biaya tenaga kerja pembahanan sebesar Rp250.000,00 per bulan dan mengurangi cacat potong kayu senilai Rp150.000,00 per bulan.",
    "q": "Apabila beban penyusutan mesin dihitung secara garis lurus per bulan, bagaimanakah kelayakan finansial pembelian mesin tersebut bagi bengkel kerajinan?",
    "opts": [
      "Tidak layak karena beban penyusutan mesin mencapai Rp1.200.000,00 per bulan sehingga menimbulkan kerugian operasional rutin",
      "Tidak layak karena mesin potong presisi menghilangkan seluruh kebutuhan perajin pada tahap perakitan dan finishing",
      "Impastepat (break even) karena total penghematan bulanan sama persis dengan beban penyusutan bulanan mesin",
      "Sangat layak karena harga beli mesin dapat langsung ditutup seluruhnya hanya dalam waktu tiga hari kerja pertama",
      "Sangat layak karena penghematan biaya bulanan sebesar Rp400.000,00 jauh melampaui beban penyusutan mesin sebesar Rp100.000,00 per bulan sehingga menghasilkan efisiensi bersih Rp300.000,00 per bulan"
    ],
    "ans": 4,
    "whyRight": "Penyusutan per bulan = Rp4.800.000 / 48 bulan = Rp100.000,00/bulan. Total penghematan = Rp250.000 + Rp150.000 = Rp400.000,00/bulan. Net efisiensi = Rp400.000 - Rp100.000 = +Rp300.000,00/bulan, sehingga investasi sangat layak.",
    "wrongDiag": {
      "0": "Rp1.200.000,00 adalah penyusutan per tahun (4 tahun), bukan per bulan.",
      "1": "Mesin potong hanya membantu tahap pembahanan, tidak menghilangkan perakitan dan finishing.",
      "2": "Penghematan Rp400.000/bulan lebih besar daripada penyusutan Rp100.000/bulan.",
      "3": "Dengan penghematan Rp400.000/bulan, payback period adalah 12 bulan, bukan 3 hari."
    }
  },
  {
    "id": "PKWU_051",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Masyarakat Ekonomi ASEAN (MEA)",
    "topic": "Bab II: Rekayasa Jasa Profesi • Masyarakat Ekonomi ASEAN (MEA)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pemberlakuan Masyarakat Ekonomi ASEAN (MEA) menciptakan pasar tunggal di kawasan Asia Tenggara yang berdampak langsung pada sektor ketenagakerjaan berupa...",
    "opts": [
      "Penghapusan seluruh standar sertifikasi kompetensi pada bidang kesehatan dan teknik",
      "Bebasnya arus aliran tenaga kerja terampil dan profesional antarnegara anggota ASEAN",
      "Penutupan seluruh batas wilayah negara bagi tenaga kerja asing dari negara tetangga",
      "Larangan bagi lulusan pendidikan kejuruan untuk membuka usaha jasa secara mandiri",
      "Penyeragaman mata uang tunggal seluruh negara Asia Tenggara menjadi dolar Amerika"
    ],
    "ans": 1,
    "whyRight": "MEA membuka liberalisasi perdagangan barang, jasa, investasi, dan aliran tenaga kerja terampil (skilled labor) antarnegara ASEAN sehingga menuntut daya saing tinggi.",
    "wrongDiag": {
      "0": "MEA mewajibkan pengakuan standar kompetensi (MRA) yang ketat.",
      "2": "MEA justru membuka arus mobilitas tenaga kerja terampil antarnegara ASEAN, bukan menutupnya.",
      "3": "Wirausaha mandiri justru didorong untuk meningkatkan daya saing bangsa.",
      "4": "MEA tidak memberlakukan mata uang tunggal."
    }
  },
  {
    "id": "PKWU_052",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Pengembangan Konsep Diri",
    "topic": "Bab II: Rekayasa Jasa Profesi • Pengembangan Konsep Diri",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pandangan, penilaian, serta kesadaran menyeluruh seseorang terhadap kemampuan fisik, karakter pribadi, potensi, kelebihan, dan kelemahan dirinya sebagai dasar merencanakan masa depan disebut...",
    "opts": [
      "Status sosial ekonomi yang diwariskan secara turun-temurun dari keluarga besar",
      "Konsep diri (self-concept) yang memandu pengambilan keputusan karier dan usaha",
      "Struktur organisasi perusahaan yang mengatur hierarki jabatan manajerial",
      "Regulasi ketenagakerjaan yang ditetapkan oleh kementerian terkait",
      "Opini publik yang berkembang di media sosial mengenai tren pekerjaan populer"
    ],
    "ans": 1,
    "whyRight": "Konsep diri (self-concept) adalah pemahaman individu mengenai siapa dirinya, mencakup aspek fisik, karakteristik individual, motivasi, serta kekuatan dan kelemahan diri.",
    "wrongDiag": {
      "0": "Status sosial ekonomi adalah kondisi eksternal, bukan kesadaran internal atas potensi diri.",
      "2": "Struktur organisasi berkaitan dengan tata kelola lembaga.",
      "3": "Regulasi ketenagakerjaan adalah aturan hukum negara.",
      "4": "Opini publik berasal dari lingkungan luar, bukan penilaian diri sendiri."
    }
  },
  {
    "id": "PKWU_053",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Lembaga Sertifikasi Profesi (LSP)",
    "topic": "Bab II: Rekayasa Jasa Profesi • Lembaga Sertifikasi Profesi (LSP)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Lembaga Sertifikasi Profesi (LSP) yang didirikan oleh lembaga pendidikan atau lembaga pelatihan kerja dengan tujuan utama menerbitkan sertifikat kompetensi bagi peserta didiknya sendiri diklasifikasikan sebagai...",
    "opts": [
      "LSP Pihak Pertama (LSP-P1) yang terlisensi oleh Badan Nasional Sertifikasi Profesi",
      "Badan Pengawas Obat dan Makanan yang menguji kelayakan konsumsi produk pangan",
      "Lembaga Swadaya Masyarakat yang bergerak di bidang advokasi lingkungan hidup",
      "Kantor Pelayanan Pajak Pratama yang mengurus administrasi nomor wajib pajak",
      "LSP Pihak Ketiga (LSP-P3) yang dibentuk oleh asosiasi industri atau asosiasi profesi umum"
    ],
    "ans": 0,
    "whyRight": "LSP Pihak Pertama (LSP-P1) adalah LSP yang didirikan oleh lembaga pendidikan atau pelatihan untuk mensertifikasi peserta didik/pelatihannya sendiri.",
    "wrongDiag": {
      "1": "BPOM mengawasi keamanan pangan dan obat-obatan.",
      "2": "LSM lingkungan tidak menerbitkan sertifikat kompetensi profesi BNSP.",
      "3": "KPP mengurus perpajakan, bukan uji kompetensi profesi.",
      "4": "LSP-P3 didirikan oleh asosiasi industri/profesi untuk mensertifikasi tenaga kerja sektor secara luas."
    }
  },
  {
    "id": "PKWU_054",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Ciri-Ciri Profesionalisme",
    "topic": "Bab II: Rekayasa Jasa Profesi • Ciri-Ciri Profesionalisme",
    "difficulty": "mudah",
    "passage": "",
    "q": "Salah satu ciri utama seorang tenaga profesional dibandingkan pekerja serabutan adalah dalam menjalankan tugasnya ia senantiasa berpedoman pada aturan moral dan standar perilaku profesi yang disebut...",
    "opts": [
      "Brosur penawaran diskon musiman yang dipasang di depan pintu masuk kantor",
      "Daftar harga bahan bangunan yang berlaku di pasar tradisional setempat",
      "Kode etik profesi yang menjamin integritas, objektivitas, dan perlindungan publik",
      "Jadwal piket kebersihan ruangan yang disusun secara bergilir setiap pekan",
      "Anggaran dasar koperasi simpan pinjam yang mengatur pembagian sisa hasil usaha"
    ],
    "ans": 2,
    "whyRight": "Setiap profesi memiliki kode etik profesi sebagai pedoman moral dan standar perilaku profesional dalam memberikan pelayanan kepada masyarakat.",
    "wrongDiag": {
      "0": "Brosur diskon adalah alat promosi komersial.",
      "1": "Daftar harga bahan bangunan adalah informasi komoditas pasar.",
      "3": "Jadwal piket adalah pembagian tugas kebersihan rutin.",
      "4": "Anggaran dasar koperasi mengatur tata kelola koperasi, bukan etika profesi."
    }
  },
  {
    "id": "PKWU_055",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Empat Kompetensi Kerja",
    "topic": "Bab II: Rekayasa Jasa Profesi • Empat Kompetensi Kerja",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kemampuan seorang penyedia jasa profesi untuk berkomunikasi secara santun, bekerja sama dalam tim, berempati terhadap kebutuhan klien, serta membangun jejaring kerja termasuk dalam dimensi...",
    "opts": [
      "Kompetensi metodologi yang berkaitan dengan penyusunan algoritma pemrograman",
      "Kompetensi fisik yang menilai ketahanan stamina saat mengangkat beban berat",
      "Kompetensi teknis yang berfokus pada penguasaan alat dan perangkat lunak",
      "Kompetensi finansial yang mengukur kemampuan menghitung rasio likuiditas bank",
      "Kompetensi sosial yang mengatur hubungan interpersonal dan komunikasi efektif"
    ],
    "ans": 4,
    "whyRight": "Empat kompetensi kerja profesional terdiri dari Personal, Sosial, Teknis, dan Metodologi. Kemampuan berinteraksi, berkomunikasi, dan bekerja sama merupakan kompetensi sosial.",
    "wrongDiag": {
      "0": "Kompetensi metodologi berfokus pada cara memecahkan masalah dan merencanakan kerja secara sistematis.",
      "1": "Ketahanan fisik berkaitan dengan aspek kebugaran jasmani, bukan kompetensi sosial.",
      "2": "Kompetensi teknis berfokus pada penguasaan keterampilan keahlian bidang kerjanya.",
      "3": "Kompetensi finansial bukan istilah baku dalam pembagian empat kompetensi kerja tersebut."
    }
  },
  {
    "id": "PKWU_056",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Jasa Profesi Bidang Kesehatan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Jasa Profesi Bidang Kesehatan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Tenaga kesehatan profesional yang memiliki kewenangan memberikan pelayanan kebidanan, pemeriksaan kehamilan, pertolongan persalinan normal, serta kesehatan ibu dan anak di Indonesia bernaung di bawah organisasi profesi...",
    "opts": [
      "Asosiasi Pengusaha Ritel Indonesia (APRINDO) yang membina jaringan swalayan",
      "Ikatan Arsitek Indonesia (IAI) yang membina perancang tata bangunan dan lingkungan",
      "Ikatan Bidan Indonesia (IBI) dengan persyaratan kepemilikan Surat Tanda Registrasi",
      "Ikatan Akuntan Indonesia (IAI) yang menyusun standar akuntansi keuangan nasional",
      "Persatuan Insinyur Indonesia (PII) yang menghimpun para sarjana bidang keteknikan"
    ],
    "ans": 2,
    "whyRight": "Profesi Bidan di Indonesia tergabung dalam organisasi profesi Ikatan Bidan Indonesia (IBI) dan wajib memiliki STR serta SIPB untuk membuka praktik mandiri.",
    "wrongDiag": {
      "0": "APRINDO adalah asosiasi pelaku usaha ritel/perdagangan.",
      "1": "Ikatan Arsitek Indonesia adalah organisasi profesi bagi para arsitek.",
      "3": "Ikatan Akuntan Indonesia adalah organisasi profesi bagi para akuntan.",
      "4": "Persatuan Insinyur Indonesia adalah wadah profesi keinsinyuran/teknik."
    }
  },
  {
    "id": "PKWU_057",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Profesi Aircraft Engineer",
    "topic": "Bab II: Rekayasa Jasa Profesi • Profesi Aircraft Engineer",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam industri jasa pemeliharaan pesawat udara, pemeriksaan rutin kondisi pesawat yang wajib dilakukan oleh Aircraft Engineer setiap hari sebelum penerbangan pertama maupun sesudah penerbangan terakhir disebut...",
    "opts": [
      "Decommissioning atau pemensiunan permanen pesawat udara yang sudah tua",
      "Overhaul menyeluruh yang membongkar total seluruh rangka dan mesin pesawat",
      "Bidding tender pengadaan armada pesawat baru dari pabrikan luar negeri",
      "C-Check yang dilakukan setiap delapan belas hingga dua puluh empat bulan sekali",
      "Daily Check (inspeksi harian terhadap kelayakan terbang dan sistem utama pesawat)"
    ],
    "ans": 4,
    "whyRight": "Daily Check adalah inspeksi rutin harian oleh teknisi pesawat berlisensi (AMEL) untuk memastikan pesawat laik terbang setiap hari.",
    "wrongDiag": {
      "0": "Decommissioning adalah penghentian operasi armada secara permanen.",
      "1": "Overhaul adalah perawatan berat menyeluruh dalam jangka waktu bertahun-tahun.",
      "2": "Bidding tender adalah proses pengadaan barang/jasa komersial.",
      "3": "C-Check adalah inspeksi mendalam berkala setiap sekitar 18–24 bulan."
    }
  },
  {
    "id": "PKWU_058",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Jasa Profesi Akuntan Publik",
    "topic": "Bab II: Rekayasa Jasa Profesi • Jasa Profesi Akuntan Publik",
    "difficulty": "mudah",
    "passage": "",
    "q": "Layanan utama yang diberikan oleh Kantor Akuntan Publik (KAP) berupa pemeriksaan independen atas laporan keuangan suatu perusahaan guna memberikan opini kewajaran laporan tersebut disebut...",
    "opts": [
      "Jasa pengiriman paket logistik kargo udara lintas benua",
      "Jasa perawatan kesehatan gigi dan pemasangan ortodonti pasien",
      "Jasa desain interior ruang kantor dan tata letak pencahayaan gedung",
      "Jasa audit laporan keuangan (jasa penjaminan / assurance services)",
      "Jasa pemeliharaan jaringan irigasi pertanian dan saluran drainase desa"
    ],
    "ans": 3,
    "whyRight": "Profesi Akuntan Publik memberikan jasa atestasi/penjaminan (assurance), terutama audit laporan keuangan untuk menilai kewajaran penyajiannya sesuai standar akuntansi.",
    "wrongDiag": {
      "0": "Pengiriman kargo merupakan jasa transportasi dan logistik.",
      "1": "Perawatan gigi adalah bidang profesi dokter gigi.",
      "2": "Desain interior merupakan ruang lingkup profesi desainer interior/arsitek.",
      "4": "Jaringan irigasi merupakan bidang teknik sipil/pengairan."
    }
  },
  {
    "id": "PKWU_059",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Industri Kreatif Digital",
    "topic": "Bab II: Rekayasa Jasa Profesi • Industri Kreatif Digital",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pengembangan aplikasi perangkat lunak (software), pembuatan gim interaktif (games), serta produksi animasi digital merupakan peluang wirausaha jasa profesi yang berkembang pesat pada sektor...",
    "opts": [
      "Industri perikanan tangkap laut dalam menggunakan kapal pukat besar",
      "Industri pertambangan batu bara terbuka dan peleburan bijih logam",
      "Industri perkebunan kelapa sawit skala besar di lahan gambut",
      "Industri manufaktur semen curah dan bahan konstruksi jalan raya",
      "Industri kreatif berbasis teknologi informasi dan media digital"
    ],
    "ans": 4,
    "whyRight": "Software, games, dan animasi termasuk dalam subsektor industri kreatif berbasis teknologi digital yang mengandalkan keahlian rekayasa perangkat lunak dan desain.",
    "wrongDiag": {
      "0": "Perikanan tangkap adalah sektor kelautan dan perikanan.",
      "1": "Pertambangan adalah sektor ekstraktif sumber daya mineral.",
      "2": "Perkebunan sawit adalah sektor agribisnis/pertanian.",
      "3": "Industri semen adalah manufaktur bahan bangunan berat."
    }
  },
  {
    "id": "PKWU_060",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Pelatihan Kerja BLK",
    "topic": "Bab II: Rekayasa Jasa Profesi • Pelatihan Kerja BLK",
    "difficulty": "mudah",
    "passage": "",
    "q": "Lembaga pemerintah yang menyelenggarakan pelatihan keterampilan teknis dan kejuruan secara terstruktur bagi pencari kerja maupun calon wirausaha agar siap bersaing di pasar kerja adalah...",
    "opts": [
      "Balai Latihan Kerja (BLK) yang membekali peserta dengan kompetensi praktik",
      "Komisi Pemilihan Umum (KPU) yang menyelenggarakan pemilihan umum",
      "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) pemantau cuaca",
      "Badan Pusat Statistik (BPS) yang merilis data sensus penduduk nasional",
      "Otoritas Jasa Keuangan (OJK) yang mengawasi lembaga perbankan dan asuransi"
    ],
    "ans": 0,
    "whyRight": "Balai Latihan Kerja (BLK) merupakan unit pelaksana pelatihan vokasi yang melatih keterampilan kerja siap pakai bagi masyarakat.",
    "wrongDiag": {
      "1": "KPU adalah lembaga penyelenggara pemilu.",
      "2": "BMKG bertugas di bidang meteorologi, klimatologi, dan geofisika.",
      "3": "BPS bertugas mengumpulkan dan mengolah data statistik nasional.",
      "4": "OJK mengatur dan mengawasi sektor jasa keuangan."
    }
  },
  {
    "id": "PKWU_061",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Akuntabilitas Profesional",
    "topic": "Bab II: Rekayasa Jasa Profesi • Akuntabilitas Profesional",
    "difficulty": "mudah",
    "passage": "",
    "q": "Sikap kesediaan seorang penyedia jasa profesi untuk mempertanggungjawabkan secara transparan setiap keputusan, proses kerja, dan hasil layanan yang diberikan kepada klien maupun masyarakat disebut...",
    "opts": [
      "Nepotisme tertutup yang mengutamakan kepentingan kerabat dekat dalam proyek",
      "Akuntabilitas profesional (accountability) sebagai wujud integritas kerja",
      "Spekulasi berisiko yang mengabaikan standar keselamatan demi keuntungan cepat",
      "Monopoli informasi yang menyembunyikan rincian biaya dari klien",
      "Plagiarisme karya yang meniru rancangan pihak lain tanpa izin pemiliknya"
    ],
    "ans": 1,
    "whyRight": "Akuntabilitas berarti kewajiban untuk mempertanggungjawabkan tindakan dan hasil kerja profesional secara jujur, terukur, dan transparan.",
    "wrongDiag": {
      "0": "Nepotisme bertentangan dengan prinsip profesionalisme dan objektivitas.",
      "2": "Spekulasi tanpa standar mengabaikan keselamatan dan kode etik.",
      "3": "Menyembunyikan informasi biaya melanggar prinsip transparansi.",
      "4": "Plagiarisme merupakan pelanggaran etika dan hukum hak kekayaan intelektual."
    }
  },
  {
    "id": "PKWU_062",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Potensi Jasa Wilayah Pariwisata",
    "topic": "Bab II: Rekayasa Jasa Profesi • Potensi Jasa Wilayah Pariwisata",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pada daerah yang memiliki potensi unggulan berupa destinasi wisata alam dan budaya yang ramai dikunjungi wisatawan, jenis usaha rekayasa jasa profesi yang paling relevan dikembangkan adalah...",
    "opts": [
      "Jasa perawatan mesin berat pengeboran minyak lepas pantai bertekanan tinggi",
      "Jasa pembuatan galangan kapal tanker pengangkut minyak mentah antarbenua",
      "Jasa pemandu wisata bersertifikat (tour guide), fotografi wisata, dan aplikasi pemesanan homestay lokal",
      "Jasa audit kepatuhan reaktor nuklir dan pengelolaan limbah radioaktif industri",
      "Jasa konsultasi budi daya tanaman pangan di lahan tandus gurun pasir"
    ],
    "ans": 2,
    "whyRight": "Pemetaan jasa harus selaras dengan potensi daerah; wilayah pariwisata sangat membutuhkan jasa pemandu wisata, dokumentasi visual, serta sistem informasi akomodasi wisata.",
    "wrongDiag": {
      "0": "Pengeboran minyak lepas pantai relevan untuk wilayah industri migas, bukan pariwisata.",
      "1": "Galangan kapal tanker sesuai untuk kawasan pelabuhan industri berat.",
      "3": "Reaktor nuklir tidak berkaitan dengan potensi wisata budaya/alam.",
      "4": "Tidak sesuai dengan karakter destinasi wisata alam dan budaya Indonesia."
    }
  },
  {
    "id": "PKWU_063",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Jalur Karier Lulusan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Jalur Karier Lulusan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Setelah menyelesaikan pendidikan menengah atas atau kejuruan, tiga pilihan jalur utama pengembangan diri yang dapat ditempuh oleh lulusan sesuai minat dan rencana hidupnya adalah...",
    "opts": [
      "Membuka usaha tanpa perencanaan, menolak pelatihan keterampilan, atau menghindari kerja sama",
      "Menunggu bantuan sosial pemerintah, menjual aset keluarga, atau berhenti belajar selamanya",
      "Mengikuti seluruh program magang luar negeri tanpa memiliki dokumen identitas resmi",
      "Bekerja pada instansi/perusahaan, melanjutkan studi ke perguruan tinggi, atau berwirausaha mandiri",
      "Beralih profesi setiap minggu tanpa pernah menyelesaikan satu pun bidang keahlian"
    ],
    "ans": 3,
    "whyRight": "Tiga jalur utama lulusan SLTA/SMK dalam perencanaan karier adalah Bekerja, Melanjutkan Studi (Kuliah), dan Berwirausaha (BMW).",
    "wrongDiag": {
      "0": "Wirausaha tanpa perencanaan dan keterampilan berisiko tinggi gagal.",
      "1": "Pilihan tersebut pasif dan tidak mencerminkan kemandirian karier.",
      "2": "Bekerja di luar negeri wajib mematuhi prosedur hukum dan dokumen resmi.",
      "4": "Konsistensi penguasaan bidang sangat penting dalam membangun profesionalisme."
    }
  },
  {
    "id": "PKWU_064",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Pengembangan Skala Usaha",
    "topic": "Bab II: Rekayasa Jasa Profesi • Pengembangan Skala Usaha",
    "difficulty": "mudah",
    "passage": "",
    "q": "Upaya memperbesar usaha jasa bengkel servis elektronik dengan cara menambah jumlah teknisi, memperluas ruang tunggu pelanggan, serta membeli peralatan diagnostik yang lebih canggih merupakan strategi...",
    "opts": [
      "Penghentian layanan purnajual guna mengurangi jumlah pelanggan yang datang",
      "Diversifikasi usaha lintas sektor dengan membuka restoran cepat saji dan toko pakaian",
      "Pengembangan skala usaha (memperbesar kapasitas layanan pada bidang jasa yang sama)",
      "Likuidasi aset tetap dengan menjual seluruh peralatan kerja yang sudah dimiliki",
      "Penggabungan kartel untuk menetapkan harga monopoli yang merugikan konsumen"
    ],
    "ans": 2,
    "whyRight": "Pengembangan skala usaha berfokus pada peningkatan kapasitas produksi/layanan dalam lini bisnis yang sama (menambah SDM, alat, dan fasilitas).",
    "wrongDiag": {
      "0": "Menghentikan layanan purnajual justru menurunkan kepuasan pelanggan.",
      "1": "Membuka restoran dan toko pakaian adalah diversifikasi (cakupan usaha baru).",
      "3": "Likuidasi adalah pembubaran usaha, bukan pengembangan.",
      "4": "Kartel adalah persekongkolan penetapan harga yang dilarang hukum persaingan usaha."
    }
  },
  {
    "id": "PKWU_065",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Kerja Sama Holding Company",
    "topic": "Bab II: Rekayasa Jasa Profesi • Kerja Sama Holding Company",
    "difficulty": "mudah",
    "passage": "",
    "q": "Bentuk penggabungan atau kerja sama perusahaan di mana terdapat satu perusahaan induk yang memiliki saham mayoritas dan mengendalikan beberapa anak perusahaan yang tetap berdiri sebagai badan hukum terpisah disebut...",
    "opts": [
      "Kartel harga yang bertujuan membatasi kuota produksi antarpesaing di pasar",
      "Koperasi konsumsi yang beranggotakan para pembeli bahan kebutuhan pokok",
      "Firma perseorangan yang seluruh modalnya berasal dari tabungan satu orang",
      "Sindikat sementara yang dibentuk hanya untuk membiayai satu proyek lelang tunggal",
      "Holding company (perusahaan induk yang membawahi anak-anak perusahaan)"
    ],
    "ans": 4,
    "whyRight": "Holding company adalah perusahaan induk yang menguasai saham dan mengoordinasikan kebijakan strategis beberapa anak perusahaan di bawahnya.",
    "wrongDiag": {
      "0": "Kartel adalah perjanjian antarperusahaan independen untuk mengatur harga/produksi.",
      "1": "Koperasi konsumsi adalah badan usaha berbasis keanggotaan konsumen.",
      "2": "Perusahaan perseorangan dimiliki oleh satu individu tanpa anak perusahaan.",
      "3": "Sindikat adalah kerja sama sementara untuk satu transaksi/proyek tertentu."
    }
  },
  {
    "id": "PKWU_066",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Lisensi Profesi Penerbangan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Lisensi Profesi Penerbangan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Sertifikat lisensi resmi yang wajib dimiliki oleh seorang teknisi pemeliharaan pesawat udara sebagai bukti kewenangan menandatangani kelaikan terbang pesawat setelah perawatan adalah...",
    "opts": [
      "SIM A (Surat Izin Mengemudi) untuk kendaraan bermotor roda empat pribadi",
      "PIRT (Pangan Industri Rumah Tangga) yang diterbitkan oleh Dinas Kesehatan",
      "NPWP (Nomor Pokok Wajib Pajak) pribadi bagi warga negara berpenghasilan",
      "AMEL (Aircraft Maintenance Engineer License) yang diterbitkan otoritas penerbangan",
      "SIUP (Surat Izin Usaha Perdagangan) untuk toko kelontong skala mikro"
    ],
    "ans": 3,
    "whyRight": "AMEL (Aircraft Maintenance Engineer License) adalah lisensi wajib bagi teknisi pesawat udara yang berwenang melakukan dan mengesahkan pemeliharaan pesawat.",
    "wrongDiag": {
      "0": "SIM A berlaku untuk pengemudi mobil di jalan raya.",
      "1": "PIRT adalah izin edar untuk produk pangan olahan skala rumah tangga.",
      "2": "NPWP adalah identitas administrasi perpajakan.",
      "4": "SIUP adalah izin usaha perdagangan umum."
    }
  },
  {
    "id": "PKWU_067",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Penentuan Tarif Jasa",
    "topic": "Bab II: Rekayasa Jasa Profesi • Penentuan Tarif Jasa",
    "difficulty": "mudah",
    "passage": "",
    "q": "Salah satu faktor utama yang membedakan penetapan harga pada usaha jasa profesi dibandingkan penetapan harga pada usaha manufaktur barang fisik adalah...",
    "opts": [
      "Harga jasa di seluruh provinsi Indonesia ditetapkan seragam tanpa memperhatikan perbedaan Upah Minimum Regional (UMR)",
      "Tarif jasa sangat ditentukan oleh tingkat keahlian, sertifikasi, dan waktu kerja tenaga profesional selain biaya bahan habis pakai",
      "Usaha jasa sama sekali tidak memerlukan perhitungan biaya operasional maupun peralatan pendukung kerja",
      "Tarif jasa harus selalu diberikan secara gratis apabila klien merasa kurang menyukai warna seragam teknisi",
      "Usaha jasa tidak diperbolehkan mengambil keuntungan karena bersifat kegiatan sosial murni"
    ],
    "ans": 1,
    "whyRight": "Pada usaha jasa profesi, komponen nilai terbesar terletak pada kompetensi, keahlian intelektual, sertifikasi, serta durasi pengerjaan tenaga ahlinya.",
    "wrongDiag": {
      "0": "UMR daerah menjadi salah satu acuan penting dalam menghitung standar upah tenaga kerja.",
      "2": "Usaha jasa tetap memperhitungkan biaya operasional seperti sewa kantor, listrik, dan alat.",
      "3": "Tarif jasa didasarkan pada kesepakatan kontrak dan standar layanan profesional.",
      "4": "Wirausaha jasa profesi merupakan kegiatan komersial yang sah memperoleh keuntungan wajar."
    }
  },
  {
    "id": "PKWU_068",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Kompetensi Personal Profesional",
    "topic": "Bab II: Rekayasa Jasa Profesi • Kompetensi Personal Profesional",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kejujuran, kedisiplinan waktu, etos kerja tinggi, serta kemampuan mengendalikan emosi saat menghadapi tekanan pekerjaan pada seorang wirausaha jasa profesi mencerminkan dimensi...",
    "opts": [
      "Kompetensi logistik yang mengatur penyimpanan suku cadang di dalam gudang",
      "Kompetensi geografis yang memetakan jarak tempuh antarwilayah pemasaran",
      "Kompetensi peralatan mesin yang mengukur kecepatan prosesor komputer kantor",
      "Kompetensi personal yang membentuk karakter dan integritas individu profesional",
      "Kompetensi permodalan yang menghitung bunga pinjaman bank setiap semester"
    ],
    "ans": 3,
    "whyRight": "Kompetensi personal berkaitan dengan sikap mental, integritas, kedisiplinan, kemandirian, dan karakter pribadi seseorang dalam bekerja.",
    "wrongDiag": {
      "0": "Penyimpanan suku cadang adalah manajemen inventaris.",
      "1": "Pemetaan wilayah adalah analisis pasar geografis.",
      "2": "Kecepatan komputer adalah spesifikasi perangkat keras, bukan kompetensi manusia.",
      "4": "Perhitungan bunga bank adalah aspek manajemen keuangan."
    }
  },
  {
    "id": "PKWU_069",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Analisis Kesiapan Menghadapi MEA",
    "topic": "Bab II: Rekayasa Jasa Profesi • Analisis Kesiapan Menghadapi MEA",
    "difficulty": "menengah",
    "passage": "Dalam era Masyarakat Ekonomi ASEAN (MEA), sebuah firma konsultan arsitektur di Indonesia mulai kehilangan beberapa proyek perancangan hotel berbintang karena pengembang memilih konsultan dari Singapura yang memiliki portofolio sertifikasi internasional dan penguasaan perangkat lunak Building Information Modeling (BIM) mutakhir.",
    "q": "Langkah strategis yang paling tepat dilakukan oleh pimpinan firma arsitektur lokal tersebut untuk memulihkan daya saingnya adalah...",
    "opts": [
      "Membubarkan tim arsitek profesional dan menggantinya dengan tenaga administrasi tanpa latar belakang pendidikan arsitektur",
      "Menolak penggunaan perangkat lunak desain digital dan kembali menggambar seluruh proyek menggunakan pensil di atas kertas kalkir",
      "Meningkatkan sertifikasi kompetensi arsitek sesuai standar ASEAN Architect, mengadopsi teknologi BIM, serta menonjolkan keunikan desain tropis lokal",
      "Menurunkan tarif jasa perancangan hingga 90% dengan cara menjiplak gambar kerja milik firma arsitektur asing",
      "Menuntut pemerintah melarang seluruh warga negara asing berkunjung ke Indonesia sebagai wisatawan maupun investor"
    ],
    "ans": 2,
    "whyRight": "Menghadapi kompetisi MEA menuntut peningkatan kualitas SDM melalui sertifikasi profesi regional (ASEAN MRA), penguasaan teknologi terkini (BIM), dan diferensiasi keahlian lokal.",
    "wrongDiag": {
      "0": "Pekerjaan arsitektur wajib dikerjakan oleh tenaga berpendidikan dan berlisensi profesi.",
      "1": "Menolak teknologi modern akan semakin memperlebar ketertinggalan daya saing.",
      "3": "Menjiplak karya melanggar kode etik profesi dan hukum hak cipta.",
      "4": "Pelarangan wisatawan/investor asing bertentangan dengan kerja sama ekonomi regional."
    }
  },
  {
    "id": "PKWU_070",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Perbedaan LSP P1, P2, dan P3",
    "topic": "Bab II: Rekayasa Jasa Profesi • Perbedaan LSP P1, P2, dan P3",
    "difficulty": "menengah",
    "passage": "",
    "q": "Sebuah perusahaan manufaktur otomotif berskala nasional mendirikan Lembaga Sertifikasi Profesi (LSP) internal yang khusus menguji dan mensertifikasi kompetensi para teknisi pemasok komponen serta karyawan jaringan bengkel resminya sendiri. Lembaga tersebut tergolong sebagai...",
    "opts": [
      "LSP Pihak Ketiga (LSP-P3) yang bersifat terbuka bagi seluruh masyarakat umum lintas perusahaan",
      "Organisasi serikat pekerja yang memperjuangkan kenaikan tunjangan transportasi harian",
      "Lembaga Kursus dan Pelatihan swasta yang hanya memberikan surat keterangan kehadiran seminar",
      "LSP Pihak Pertama (LSP-P1) yang didirikan oleh sekolah menengah kejuruan untuk siswa kelas akhir",
      "LSP Pihak Kedua (LSP-P2) yang dibentuk oleh industri untuk mensertifikasi SDM internal dan jejaring pemasoknya"
    ],
    "ans": 4,
    "whyRight": "LSP Pihak Kedua (LSP-P2) adalah LSP yang didirikan oleh industri atau instansi untuk mensertifikasi sumber daya manusia pada lembaga induknya maupun jejaring pemasok/mitranya.",
    "wrongDiag": {
      "0": "LSP-P3 dibentuk oleh asosiasi industri/profesi untuk masyarakat umum secara luas.",
      "1": "Serikat pekerja adalah organisasi ketenagakerjaan, bukan lembaga sertifikasi kompetensi.",
      "2": "Surat keterangan seminar bukan sertifikat kompetensi berlisensi BNSP.",
      "3": "LSP-P1 dibentuk oleh lembaga pendidikan atau lembaga pelatihan kerja."
    }
  },
  {
    "id": "PKWU_071",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Penerapan Kode Etik Profesi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Penerapan Kode Etik Profesi",
    "difficulty": "menengah",
    "passage": "Seorang akuntan publik menemukan bahwa laporan keuangan perusahaan kliennya menyembunyikan utang pajak dalam jumlah besar agar terlihat sangat menguntungkan di mata calon investor. Pimpinan perusahaan klien menawarkan bonus tambahan berlipat ganda apabila akuntan tersebut bersedia memberikan opini Wajar Tanpa Pengecualian (WTP).",
    "q": "Tindakan yang wajib diambil oleh akuntan publik tersebut sesuai prinsip profesionalisme dan kode etik profesi adalah...",
    "opts": [
      "Mengunggah seluruh dokumen rahasia keuangan klien ke media sosial pribadi untuk mempermalukan pimpinan perusahaan",
      "Menolak tawaran bonus tersebut secara tegas dan tetap menerbitkan opini audit secara objektif sesuai bukti fakta keuangan yang sebenarnya",
      "Menyerahkan penandatanganan opini audit kepada staf magang yang belum memiliki izin praktik akuntan publik",
      "Menerima bonus tambahan tersebut secara diam-diam karena klien adalah pihak yang membayar honorarium jasa audit",
      "Memanipulasi angka utang pajak agar tidak terbaca oleh otoritas pajak demi menjaga hubungan bisnis jangka panjang"
    ],
    "ans": 1,
    "whyRight": "Prinsip utama kode etik akuntan publik adalah integritas, objektivitas, dan independensi. Auditor dilarang menerima suap untuk memanipulasi opini audit.",
    "wrongDiag": {
      "0": "Membocorkan dokumen rahasia klien ke publik melanggar prinsip kerahasiaan (confidentiality).",
      "2": "Opini audit hanya sah ditandatangani oleh akuntan publik berizin resmi.",
      "3": "Menerima suap untuk mengubah opini audit merupakan pelanggaran berat kode etik dan hukum.",
      "4": "Memanipulasi laporan keuangan melanggar hukum perpajakan dan etika profesi."
    }
  },
  {
    "id": "PKWU_072",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Skala Usaha vs Cakupan Usaha",
    "topic": "Bab II: Rekayasa Jasa Profesi • Skala Usaha vs Cakupan Usaha",
    "difficulty": "menengah",
    "passage": "",
    "q": "Perbedaan strategis antara ekspansi 'skala usaha' dan ekspansi 'cakupan usaha' (diversifikasi) pada perusahaan jasa teknologi informasi dapat dicontohkan secara tepat melalui pasangan kebijakan berikut...",
    "opts": [
      "Skala usaha: menurunkan tarif layanan di bawah biaya listrik; Cakupan usaha: menghapus layanan bantuan teknis pelanggan",
      "Skala usaha: mengganti nama perusahaan setiap bulan; Cakupan usaha: memecat seluruh manajer proyek senior",
      "Skala usaha: menambah kapasitas server dan tim programmer untuk melayani lebih banyak klien aplikasi kasir; Cakupan usaha: membuka divisi baru layanan keamanan siber dan pelatihan digital",
      "Skala usaha: menutup seluruh kantor cabang daerah; Cakupan usaha: mengurangi jumlah jam kerja karyawan menjadi dua hari per minggu",
      "Skala usaha: membuka usaha restoran dan jasa cuci mobil; Cakupan usaha: memperbesar ukuran papan nama di depan kantor lama"
    ],
    "ans": 2,
    "whyRight": "Pengembangan skala usaha memperbesar kapasitas dalam lini jasa yang sama, sedangkan pengembangan cakupan usaha (diversifikasi) memperluas jenis layanan/produk atau segmen baru.",
    "wrongDiag": {
      "0": "Menurunkan tarif di bawah biaya dan menghapus layanan adalah kebijakan yang merugikan.",
      "1": "Mengganti nama dan memecat manajer tidak mencerminkan ekspansi skala maupun cakupan.",
      "3": "Menutup cabang dan mengurangi jam kerja adalah penciutan usaha, bukan ekspansi.",
      "4": "Membuka restoran/cuci mobil adalah diversifikasi (cakupan), sedangkan memperbesar papan nama bukan ekspansi kapasitas."
    }
  },
  {
    "id": "PKWU_073",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Pemetaan Potensi Jasa Daerah",
    "topic": "Bab II: Rekayasa Jasa Profesi • Pemetaan Potensi Jasa Daerah",
    "difficulty": "menengah",
    "passage": "Sebuah kabupaten di pesisir selatan Jawa tengah mengembangkan kawasan industri pengolahan hasil perikanan terpadu sekaligus membangun pelabuhan niaga baru. Banyak kapal penangkap ikan dan kendaraan angkut logistik beroperasi setiap hari di kawasan tersebut.",
    "q": "Berdasarkan analisis karakteristik wilayah industri dan perdagangan tersebut, peluang wirausaha rekayasa jasa profesi yang memiliki prospek permintaan paling tinggi adalah...",
    "opts": [
      "Jasa pemandu pendakian gunung es dan penyewaan peralatan olahraga ski salju musiman",
      "Jasa bengkel perbaikan mesin kapal dan kelistrikan industri, jasa perawatan sistem pendingin (cold storage), serta jasa konsultan logistik kepelabuhanan",
      "Jasa konsultasi penanaman teh dataran tinggi dan pemeliharaan kereta gantung pegunungan",
      "Jasa restorasi naskah kuno keraton dan kurator museum seni rupa klasik Eropa",
      "Jasa perancangan sistem irigasi subak khusus persawahan terasering di dataran tinggi"
    ],
    "ans": 1,
    "whyRight": "Kawasan industri perikanan dan pelabuhan sangat bergantung pada keandalan mesin kapal, sistem pendingin (cold storage), kelistrikan industri, dan manajemen logistik.",
    "wrongDiag": {
      "0": "Olahraga salju tidak relevan dengan wilayah pesisir tropis.",
      "2": "Perkebunan teh relevan untuk wilayah dataran tinggi, bukan pesisir pelabuhan.",
      "3": "Kurator museum seni klasik bukan kebutuhan utama kawasan industri perikanan.",
      "4": "Irigasi subak adalah karakteristik wilayah pertanian pegunungan."
    }
  },
  {
    "id": "PKWU_074",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Dimensi Konsep Diri",
    "topic": "Bab II: Rekayasa Jasa Profesi • Dimensi Konsep Diri",
    "difficulty": "menengah",
    "passage": "Siska menyadari bahwa dirinya memiliki ketelitian tinggi dalam menganalisis angka dan menyukai pekerjaan terstruktur, namun kurang nyaman jika harus berbicara di depan kerumunan massa setiap hari. Berdasarkan pemahaman tersebut, ia memilih merintis jasa konsultasi pembukuan pajak untuk UMKM secara daring dan tatap muka terbatas.",
    "q": "Keputusan Siska menyelaraskan pilihan bidang usaha jasa dengan karakter dan preferensi kerjanya menunjukkan fungsi positif dari...",
    "opts": [
      "Ketidaktahuan terhadap peluang kerja di bidang komunikasi massa dan penyiaran",
      "Penolakan terhadap seluruh bentuk interaksi sosial dengan klien maupun mitra kerja",
      "Tekanan lingkungan pergaulan yang memaksanya mengikuti tren pekerjaan orang lain",
      "Pemahaman konsep diri yang realistis terhadap kekuatan dan kelemahan individual",
      "Ketergantungan penuh pada modal warisan tanpa mempertimbangkan kompetensi teknis"
    ],
    "ans": 3,
    "whyRight": "Mengenali kekuatan (ketelitian angka) dan kelemahan/preferensi (kurang nyaman di kerumunan) merupakan penerapan konsep diri yang matang untuk memilih bidang profesi yang tepat.",
    "wrongDiag": {
      "0": "Ia memilih bidang yang sesuai dengan keunggulannya, bukan karena ketidaktahuan.",
      "1": "Ia tetap berinteraksi dengan klien UMKM secara profesional dalam skala terbatas.",
      "2": "Keputusan Siska lahir dari kesadaran diri sendiri, bukan paksaan tren lingkungan.",
      "4": "Usaha jasa konsultasi pajak bertumpu pada kompetensi teknis, bukan modal warisan."
    }
  },
  {
    "id": "PKWU_075",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Inspeksi Pemeliharaan Pesawat",
    "topic": "Bab II: Rekayasa Jasa Profesi • Inspeksi Pemeliharaan Pesawat",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam standar keselamatan penerbangan sipil, tingkatan pemeriksaan pesawat udara yang dilakukan secara berkala setelah mencapai jam terbang tertentu (sekitar 400–600 jam terbang atau setiap 1–2 bulan) untuk memeriksa sistem secara lebih detail dibandingkan pemeriksaan mingguan adalah...",
    "opts": [
      "Pre-Flight Walkaround yang dilakukan pilot lima menit sebelum lepas landas",
      "A-Check yang dilaksanakan di hanggar pemeliharaan secara terjadwal",
      "Daily Check yang dilakukan satu kali setiap hari sebelum penerbangan perdana",
      "Transit Check yang dilakukan sesaat ketika pesawat singgah di bandara antar-rute",
      "Scrap Salvage atau pembongkaran komponen pesawat yang sudah tidak beroperasi"
    ],
    "ans": 1,
    "whyRight": "Urutan tingkatan inspeksi pesawat: Transit Check -> Daily Check -> Weekly Check -> A-Check (sekitar tiap 1-2 bulan / 400-600 jam terbang) -> C-Check -> D-Check/Overhaul.",
    "wrongDiag": {
      "0": "Walkaround pilot adalah pemeriksaan visual cepat sebelum terbang.",
      "2": "Daily Check dilakukan setiap hari.",
      "3": "Transit Check dilakukan setiap pesawat transit antar-penerbangan.",
      "4": "Scrap salvage adalah pemanfaatan komponen pesawat yang sudah dipensiunkan."
    }
  },
  {
    "id": "PKWU_076",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Bentuk Kerja Sama Kartel vs Trust",
    "topic": "Bab II: Rekayasa Jasa Profesi • Bentuk Kerja Sama Kartel vs Trust",
    "difficulty": "menengah",
    "passage": "",
    "q": "Perbedaan mendasar antara bentuk penggabungan perusahaan 'Trust' dan 'Kartel' dalam dunia usaha adalah...",
    "opts": [
      "Tidak ada perbedaan antara Trust dan Kartel karena keduanya merupakan istilah lain dari koperasi simpan pinjam desa",
      "Pada Trust, beberapa perusahaan meleburkan diri menjadi satu badan usaha baru yang lebih kuat; sedangkan pada Kartel, perusahaan tetap berdiri sendiri namun membuat kesepakatan bersama mengenai harga atau wilayah pasar",
      "Pada Trust, perusahaan bergerak di bidang sosial tanpa laba; sedangkan pada Kartel, usaha hanya boleh dijalankan oleh perorangan",
      "Pada Trust, perusahaan hanya bekerja sama selama satu hari; sedangkan pada Kartel, seluruh saham perusahaan diserahkan gratis kepada pemerintah",
      "Pada Trust, seluruh anggota dilarang menggunakan teknologi modern; sedangkan pada Kartel, perusahaan wajib memproduksi barang yang berbeda-beda"
    ],
    "ans": 1,
    "whyRight": "Trust merupakan peleburan beberapa perusahaan menjadi satu kesatuan perusahaan baru yang besar, sedangkan kartel adalah persekutuan antarperusahaan sejenis yang tetap independen untuk mengatur harga, produksi, atau wilayah.",
    "wrongDiag": {
      "0": "Keduanya berbeda secara struktur hukum maupun operasional dari koperasi.",
      "2": "Baik trust maupun kartel merupakan entitas bisnis komersial.",
      "3": "Kerja sama proyek sementara disebut sindikat, bukan trust.",
      "4": "Kedua bentuk kerja sama ini tidak melarang penggunaan teknologi modern."
    }
  },
  {
    "id": "PKWU_077",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Standar Praktik Profesi Bidan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Standar Praktik Profesi Bidan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Seorang lulusan pendidikan kebidanan yang telah lulus uji kompetensi nasional berencana mendirikan Praktik Mandiri Bidan (PMB) di wilayah kecamatan tempat tinggalnya. Persyaratan legal dan profesional yang wajib dipenuhi sebelum membuka layanan kepada masyarakat adalah...",
    "opts": [
      "Memiliki Surat Tanda Registrasi (STR) yang masih berlaku, Surat Izin Praktik Bidan (SIPB), serta sarana ruang bersalin yang memenuhi standar higienitas",
      "Menjalankan praktik secara bergantian dengan anggota keluarga yang tidak memiliki latar belakang pendidikan kesehatan",
      "Menolak pencatatan rekam medis pasien agar riwayat kesehatan ibu dan bayi tidak diketahui pihak mana pun",
      "Mengganti seluruh layanan pemeriksaan kehamilan dengan penjualan obat-obatan keras tanpa resep dokter",
      "Cukup memasang papan nama di depan rumah tanpa perlu mengajukan izin dinas kesehatan maupun rekomendasi organisasi profesi"
    ],
    "ans": 0,
    "whyRight": "Praktik Mandiri Bidan wajib memenuhi syarat legalitas profesi (STR dan SIPB), rekomendasi IBI, serta standar sarana prasarana pelayanan kebidanan.",
    "wrongDiag": {
      "1": "Pelayanan medis/kebidanan hanya boleh dilakukan oleh tenaga kesehatan berizin.",
      "2": "Rekam medis wajib dicatat secara tertib sebagai bagian dari akuntabilitas medis.",
      "3": "Bidan memiliki batasan kewenangan pemberian obat sesuai standar pelayanan kebidanan.",
      "4": "Membuka praktik kesehatan tanpa STR dan SIPB melanggar peraturan perundang-undangan."
    }
  },
  {
    "id": "PKWU_078",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Kompetensi Metodologi Kerja",
    "topic": "Bab II: Rekayasa Jasa Profesi • Kompetensi Metodologi Kerja",
    "difficulty": "menengah",
    "passage": "Ketika menerima keluhan jaringan komputer kantor klien sering terputus secara acak, seorang teknisi jaringan profesional tidak langsung mengganti seluruh kabel, melainkan melakukan langkah diagnostik berurutan: memeriksa log router, menguji ping bertingkat, mengecek konektor fisik, hingga mengisolasi perangkat yang mengalami konflik IP.",
    "q": "Pendekatan pemecahan masalah secara sistematis, terukur, dan berbasis prosedur ilmiah yang dilakukan teknisi tersebut menunjukkan penguasaan...",
    "opts": [
      "Kompetensi pemasaran gerilya dalam menyebarkan brosur di area parkir perkantoran",
      "Kompetensi penampilan fisik dalam memilih seragam kerja yang serasi dengan warna ruangan",
      "Kompetensi negosiasi politik dalam memengaruhi kebijakan anggaran pemerintah daerah",
      "Kompetensi metodologi dalam merancang langkah analisis dan solusi kerja yang efektif",
      "Kompetensi kesenian tradisional dalam merancang dekorasi interior ruang server"
    ],
    "ans": 3,
    "whyRight": "Kompetensi metodologi adalah kemampuan menyusun cara kerja, menganalisis akar masalah secara sistematis, dan menerapkan prosedur penyelesaian yang tepat.",
    "wrongDiag": {
      "0": "Penyebaran brosur adalah kegiatan promosi, bukan metodologi pemecahan masalah teknis.",
      "1": "Pemilihan seragam bukan bagian dari kompetensi metodologi pemecahan masalah.",
      "2": "Negosiasi politik tidak berkaitan dengan diagnosis teknis jaringan.",
      "4": "Dekorasi interior bukan kompetensi metodologi rekayasa jaringan."
    }
  },
  {
    "id": "PKWU_079",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Strategi Promosi Jasa Profesi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Strategi Promosi Jasa Profesi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Berbeda dengan produk barang fisik yang dapat dicoba bentuknya sebelum dibeli, jasa profesi bersifat tidak berwujud (intangible). Oleh karena itu, strategi paling efektif untuk membangun kepercayaan calon klien baru pada usaha jasa konsultasi desain atau rekayasa adalah...",
    "opts": [
      "Memberikan janji penyelesaian proyek dalam waktu satu jam untuk pekerjaan konstruksi yang membutuhkan waktu enam bulan",
      "Menampilkan portofolio proyek yang pernah diselesaikan, testimoni klien sebelumnya, serta sertifikat kompetensi tenaga ahli",
      "Menolak melakukan diskusi kebutuhan awal (briefing) sebelum klien melunasi pembayaran penuh di muka",
      "Menyembunyikan seluruh hasil karya terdahulu agar calon klien menebak-nebak sendiri kemampuan tim konsultan",
      "Menggunakan foto kantor milik perusahaan multinasional luar negeri di situs web agar terlihat besar"
    ],
    "ans": 1,
    "whyRight": "Karena jasa bersifat tidak berwujud (intangible), bukti nyata (physical evidence) seperti portofolio karya, rekam jejak klien, dan sertifikasi menjadi kunci utama membangun kredibilitas.",
    "wrongDiag": {
      "0": "Janji yang tidak realistis merusak integritas dan kredibilitas profesional.",
      "2": "Diskusi kebutuhan awal (konsultasi awal) penting untuk menyusun penawaran yang akurat.",
      "3": "Menyembunyikan portofolio justru membuat calon klien ragu terhadap kapabilitas penyedia jasa.",
      "4": "Menggunakan foto palsu merupakan penipuan yang melanggar kode etik."
    }
  },
  {
    "id": "PKWU_080",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Jasa Non-Penjaminan Akuntan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Jasa Non-Penjaminan Akuntan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Selain melakukan jasa audit laporan keuangan, Kantor Akuntan Publik atau konsultan akuntansi juga sering diminta membantu perusahaan merancang sistem informasi akuntansi berbasis komputer serta memberikan konsultasi perpajakan. Layanan tersebut dikategorikan sebagai...",
    "opts": [
      "Jasa penjaminan emisi efek yang membeli seluruh saham perusahaan di bursa",
      "Jasa penjaminan mutlak (audit investigasi kriminal) yang berwenang menjatuhkan vonis penjara",
      "Jasa non-penjaminan (non-assurance services) yang berfokus pada konsultasi dan penyusunan sistem",
      "Jasa konstruksi sipil yang bertanggung jawab atas kekuatan pondasi gedung bertingkat",
      "Jasa keperawatan medis yang menangani pasien rawat inap di rumah sakit"
    ],
    "ans": 2,
    "whyRight": "Jasa akuntan terbagi menjadi jasa penjaminan (assurance seperti audit) dan jasa non-penjaminan (non-assurance seperti konsultasi manajemen, perpajakan, dan desain sistem akuntansi).",
    "wrongDiag": {
      "0": "Penjamin emisi efek adalah peran perusahaan sekuritas (underwriter).",
      "1": "Akuntan publik tidak memiliki kewenangan yudikatif menjatuhkan vonis pidana.",
      "3": "Kekuatan pondasi gedung adalah bidang insinyur teknik sipil.",
      "4": "Keperawatan medis adalah profesi tenaga kesehatan."
    }
  },
  {
    "id": "PKWU_081",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Wirausaha Jasa di Wilayah Pemukiman",
    "topic": "Bab II: Rekayasa Jasa Profesi • Wirausaha Jasa di Wilayah Pemukiman",
    "difficulty": "menengah",
    "passage": "",
    "q": "Di kawasan perumahan padat penduduk yang mayoritas penghuninya merupakan keluarga pekerja kantoran dengan mobilitas tinggi, peluang usaha rekayasa jasa yang paling sesuai dengan kebutuhan harian warga setempat adalah...",
    "opts": [
      "Jasa pembuatan perangkat lunak pengendali satelit cuaca dan stasiun luar angkasa",
      "Jasa desain kapal selam riset kelautan untuk penelitian palung samudra",
      "Jasa konsultan eksplorasi tambang emas bawah tanah dan peledakan batuan",
      "Jasa perawatan pendingin ruangan (AC), instalasi listrik rumah tangga, serta layanan aplikasi kebersihan dan perbaikan rumah panggilan",
      "Jasa pemeliharaan lokomotif kereta api barang dan perbaikan rel lintas provinsi"
    ],
    "ans": 3,
    "whyRight": "Kawasan pemukiman urban membutuhkan jasa pemeliharaan fasilitas rumah tangga (AC, kelistrikan, sanitasi, perbaikan ringan) yang praktis dan cepat dipanggil.",
    "wrongDiag": {
      "0": "Pengendali satelit adalah bidang kedirgantaraan/antariksa, bukan kebutuhan pemukiman.",
      "1": "Kapal selam riset adalah bidang rekayasa kelautan khusus.",
      "2": "Eksplorasi tambang relevan di wilayah pertambangan terpencil.",
      "4": "Pemeliharaan lokomotif dikelola oleh operator perkeretaapian."
    }
  },
  {
    "id": "PKWU_082",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Hubungan Karakteristik Motivasi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Hubungan Karakteristik Motivasi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam membangun konsep diri seorang wirausaha jasa profesi, dimensi motivasi berperan penting sebagai dorongan internal yang menjaga konsistensi ketika menghadapi hambatan. Contoh perilaku yang mencerminkan dimensi motivasi positif dalam pengembangan karier adalah...",
    "opts": [
      "Menunda pengerjaan proyek hingga melewati batas waktu kontrak demi bersantai",
      "Berhenti belajar hal baru setelah mendapatkan satu pelanggan tetap karena merasa ilmunya sudah paling sempurna",
      "Menolak menerima masukan perbaikan dari klien karena merasa harga dirinya direndahkan",
      "Terus mengikuti pelatihan pembaruan keterampilan meskipun sudah lulus sekolah agar layanan tetap relevan dengan perkembangan teknologi",
      "Menyalahkan kondisi ekonomi setiap kali proyek mengalami keterlambatan akibat kelalaian manajemen waktu sendiri"
    ],
    "ans": 3,
    "whyRight": "Motivasi berprestasi mendorong individu untuk terus belajar (lifelong learning), meningkatkan kompetensi, dan memperbaiki kualitas layanan secara berkelanjutan.",
    "wrongDiag": {
      "0": "Menunda pekerjaan mencerminkan rendahnya disiplin dan motivasi.",
      "1": "Merasa cepat puas membuat kompetensi tertinggal oleh perubahan zaman.",
      "2": "Menolak umpan balik menghambat peningkatan mutu layanan.",
      "4": "Menyalahkan pihak luar menunjukkan rendahnya tanggung jawab diri."
    }
  },
  {
    "id": "PKWU_083",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Inovasi Jasa Berbasis Digital",
    "topic": "Bab II: Rekayasa Jasa Profesi • Inovasi Jasa Berbasis Digital",
    "difficulty": "menengah",
    "passage": "Sebuah studio fotografi tradisional di kota kecil mengalami penurunan jumlah pelanggan cetak foto pasfoto dan acara keluarga karena masyarakat kini terbiasa memotret menggunakan ponsel pintar.",
    "q": "Inovasi reposisi layanan jasa yang paling tepat dilakukan studio tersebut agar tetap bertahan dan bertumbuh adalah...",
    "opts": [
      "Melarang warga sekitar menggunakan kamera ponsel pintar saat menghadiri acara pernikahan",
      "Menaikkan tarif cetak pasfoto standar hingga sepuluh kali lipat tanpa memberikan nilai tambah layanan",
      "Mengembangkan jasa foto produk komersial untuk pelaku UMKM e-commerce, pembuatan konten video promosi media sosial, serta layanan restorasi foto lama secara digital",
      "Menghapus seluruh arsip perangkat lunak pengolah gambar karena dianggap menyulitkan pekerjaan",
      "Menutup seluruh layanan pemotretan dan hanya menjual bingkai kayu kosong tanpa layanan fotografi"
    ],
    "ans": 2,
    "whyRight": "Saat kebutuhan pasfoto konvensional menurun, studio dapat beralih ke segmen B2B (foto produk UMKM, konten digital) dan layanan spesialis (restorasi digital) yang tidak mudah digantikan kamera ponsel biasa.",
    "wrongDiag": {
      "0": "Pelarangan penggunaan ponsel tidak mungkin dilakukan dan tidak relevan.",
      "1": "Menaikkan harga tanpa nilai tambah justru mempercepat hilangnya pelanggan.",
      "3": "Perangkat lunak pengolah gambar justru aset penting dalam jasa fotografi modern.",
      "4": "Menjual bingkai kosong menghilangkan kompetensi inti fotografi yang dimiliki studio."
    }
  },
  {
    "id": "PKWU_084",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Etika Kerahasiaan Klien",
    "topic": "Bab II: Rekayasa Jasa Profesi • Etika Kerahasiaan Klien",
    "difficulty": "menengah",
    "passage": "Seorang pengembang perangkat lunak (software developer) dikontrak oleh sebuah klinik kesehatan untuk membangun sistem basis data rekam medis pasien. Setelah sistem selesai, pengembang tersebut berniat menjual salinan data riwayat penyakit pasien kepada perusahaan asuransi untuk menambah penghasilan.",
    "q": "Tindakan pengembang perangkat lunak tersebut merupakan pelanggaran serius terhadap prinsip profesionalisme, yaitu...",
    "opts": [
      "Hak kekayaan intelektual atas kode sumber program yang ditulis oleh pengembang",
      "Kebebasan berkreasi dalam merancang tampilan antarmuka pengguna (user interface)",
      "Kewajiban menjaga kerahasiaan data klien dan perlindungan privasi informasi sensitif",
      "Efisiensi pemanfaatan kapasitas penyimpanan cloud server klinik kesehatan",
      "Kewajiban memberikan pelatihan penggunaan aplikasi kepada staf administrasi klinik"
    ],
    "ans": 2,
    "whyRight": "Profesional TI wajib menjaga kerahasiaan (confidentiality) dan keamanan data klien. Data rekam medis bersifat sangat rahasia dan dilindungi undang-undang perlindungan data pribadi.",
    "wrongDiag": {
      "0": "Hak cipta atas kode program tidak memberikan hak kepemilikan atas data pribadi pasien di dalamnya.",
      "1": "Desain antarmuka tidak berkaitan dengan penjualan data rahasia pasien.",
      "3": "Efisiensi server tidak membenarkan pencurian atau penjualan data.",
      "4": "Pelatihan staf adalah bagian dari serah terima sistem, bukan pembenaran penjualan data."
    }
  },
  {
    "id": "PKWU_085",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Peran Sertifikasi Kompetensi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Peran Sertifikasi Kompetensi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Bagi seorang lulusan baru yang ingin merintis usaha jasa perbaikan jaringan komputer dan pemasangan CCTV, kepemilikan sertifikat kompetensi dari LSP berlisensi BNSP memberikan manfaat strategis berupa...",
    "opts": [
      "Jaminan otomatis memperoleh hibah dana tanpa batas dari seluruh bank swasta tanpa perlu rencana usaha",
      "Pembebasan dari kewajiban membayar pajak penghasilan dan perizinan usaha selama sepuluh tahun",
      "Pengganti ijazah kelulusan pendidikan dokter spesialis di rumah sakit rujukan",
      "Bukti pengakuan objektif atas keahlian teknis sehingga meningkatkan kepercayaan klien korporat maupun instansi pemerintah",
      "Kewenangan untuk menandatangani laporan audit keuangan perusahaan terbuka di bursa efek"
    ],
    "ans": 3,
    "whyRight": "Sertifikat kompetensi BNSP merupakan bukti sah dan terukur bahwa pemegangnya kompeten sesuai SKKNI, sehingga sangat meningkatkan kredibilitas di mata klien.",
    "wrongDiag": {
      "0": "Perbankan tetap menilai kelayakan rencana usaha dan arus kas, bukan hanya sertifikat teknis.",
      "1": "Sertifikat kompetensi tidak memberikan pembebasan pajak maupun izin usaha.",
      "2": "Sertifikat jaringan komputer tidak relevan dengan profesi dokter spesialis.",
      "4": "Laporan audit keuangan hanya dapat disahkan oleh Akuntan Publik."
    }
  },
  {
    "id": "PKWU_086",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Perhitungan Tarif Jasa & Margin",
    "topic": "Bab II: Rekayasa Jasa Profesi • Perhitungan Tarif Jasa & Margin",
    "difficulty": "sulit",
    "passage": "Sebuah konsultan jasa pemasangan jaringan LAN dan CCTV perkantoran menghitung komponen biaya untuk proyek pemasangan 8 titik kamera di sebuah ruko:\n- Gaji 2 teknisi bersertifikat selama 3 hari kerja (@ Rp350.000,00/hari/orang)\n- Biaya transportasi & konsumsi lapangan selama 3 hari: Rp450.000,00\n- Penyusutan peralatan kerja & overhead kantor per proyek: Rp350.000,00\n- Bahan habis pakai (klem, isolasi, konektor cadangan): Rp300.000,00\nKonsultan menetapkan margin keuntungan jasa sebesar 25% dari total biaya jasa (di luar harga unit kamera dan kabel utama yang dibeli langsung oleh klien).",
    "q": "Berapakah total biaya jasa dasar dan nilai penawaran harga jasa yang diajukan konsultan kepada klien tersebut?",
    "opts": [
      "Total biaya jasa dasar Rp2.100.000,00 dan harga penawaran jasa sebesar Rp2.625.000,00",
      "Total biaya jasa dasar Rp3.200.000,00 dan harga penawaran jasa sebesar Rp3.840.000,00",
      "Total biaya jasa dasar Rp3.500.000,00 dan harga penawaran jasa sebesar Rp4.375.000,00",
      "Total biaya jasa dasar Rp2.900.000,00 dan harga penawaran jasa sebesar Rp3.625.000,00",
      "Total biaya jasa dasar Rp3.200.000,00 dan harga penawaran jasa sebesar Rp4.000.000,00"
    ],
    "ans": 4,
    "whyRight": "Gaji teknisi = 2 orang x 3 hari x Rp350.000 = Rp2.100.000,00. Total biaya jasa dasar = Rp2.100.000 + Rp450.000 + Rp350.000 + Rp300.000 = Rp3.200.000,00. Margin 25% = 25% x Rp3.200.000 = Rp800.000,00. Harga penawaran = Rp3.200.000 + Rp800.000 = Rp4.000.000,00.",
    "wrongDiag": {
      "0": "Rp2.100.000,00 hanya menghitung gaji teknisi tanpa transportasi, penyusutan, dan bahan habis pakai.",
      "1": "Rp3.840.000,00 menggunakan margin 20%, bukan 25%.",
      "2": "Rp3.500.000,00 kelebihan menjumlahkan komponen biaya sebesar Rp300.000,00.",
      "3": "Rp2.900.000,00 melupakan bahan habis pakai Rp300.000,00."
    }
  },
  {
    "id": "PKWU_087",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Analisis Kelayakan Ekspansi Jasa",
    "topic": "Bab II: Rekayasa Jasa Profesi • Analisis Kelayakan Ekspansi Jasa",
    "difficulty": "sulit",
    "passage": "Sebuah perusahaan jasa servis perangkat komputer memiliki 4 teknisi yang masing-masing mampu menangani maksimal 5 unit perangkat per hari (25 hari kerja/bulan) dengan tarif jasa rata-rata Rp150.000,00 per unit. Saat ini permintaan masuk mencapai 620 unit per bulan sehingga 120 unit terpaksa ditolak. Jika merekrut 1 teknisi baru dengan gaji tetap Rp3.500.000,00/bulan dan biaya variabel per unit (suku cadang kecil & listrik) Rp30.000,00/unit:",
    "q": "Bagaimanakah analisis dampak finansial bulanan dari keputusan merekrut 1 teknisi baru tersebut?",
    "opts": [
      "Tidak memberikan perubahan laba sama sekali karena kapasitas maksimum 1 teknisi baru hanya 20 unit per bulan",
      "Menghasilkan tambahan laba bersih sebesar Rp15.000.000,00 per bulan karena tidak ada biaya variabel maupun gaji yang dikeluarkan",
      "Menimbulkan kerugian sebesar Rp1.700.000,00 per bulan karena gaji teknisi baru lebih besar daripada tarif satu kali servis komputer",
      "Menghasilkan tambahan laba bersih sebesar Rp10.900.000,00 per bulan karena 120 permintaan tertolak dapat terlayani dengan margin kontribusi Rp120.000,00 per unit",
      "Menghasilkan tambahan laba bersih sebesar Rp14.500.000,00 per bulan karena seluruh gaji teknisi baru ditanggung oleh pelanggan secara terpisah"
    ],
    "ans": 3,
    "whyRight": "Kapasitas 4 teknisi = 4 x 5 x 25 = 500 unit/bulan. Penambahan 1 teknisi menambah kapasitas 125 unit/bulan, cukup untuk melayani seluruh 120 unit yang tertolak. Tambahan pendapatan = 120 x Rp150.000 = Rp18.000.000,00. Tambahan biaya = Gaji Rp3.500.000 + Biaya variabel (120 x Rp30.000 = Rp3.600.000) = Rp7.100.000,00. Tambahan laba bersih = Rp18.000.000 - Rp7.100.000 = Rp10.900.000,00.",
    "wrongDiag": {
      "0": "Kapasitas 1 teknisi adalah 5 unit/hari x 25 hari = 125 unit/bulan, bukan 20 unit.",
      "1": "Rp15.000.000,00 tidak memperhitungkan gaji dan biaya variabel secara tepat.",
      "2": "Gaji bulanan dibandingkan dengan pendapatan 120 unit (Rp18.000.000), bukan satu unit saja.",
      "4": "Rp14.500.000,00 melupakan pengurangan biaya variabel Rp3.600.000,00."
    }
  },
  {
    "id": "PKWU_088",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Dilema Etika & Konflik Kepentingan",
    "topic": "Bab II: Rekayasa Jasa Profesi • Dilema Etika & Konflik Kepentingan",
    "difficulty": "sulit",
    "passage": "Sebuah konsultan rekayasa sipil ditunjuk pemerintah daerah untuk mengawasi kualitas konstruksi jembatan penghubung desa yang dikerjakan oleh kontraktor PT X. Di tengah proyek, konsultan menemukan bahwa ketebalan lapisan aspal dan mutu beton tidak sesuai spesifikasi kontrak. Pimpinan PT X ternyata merupakan kakak kandung dari pemilik konsultan pengawas dan meminta agar temuan tersebut tidak dicantumkan dalam laporan berita acara.",
    "q": "Berdasarkan prinsip profesionalisme, kode etik keinsinyuran, dan keselamatan publik, keputusan manakah yang paling tepat?",
    "opts": [
      "Menghapus temuan penyimpangan dari laporan demi menjaga keharmonisan hubungan keluarga dan kelancaran pencairan termin pembayaran proyek",
      "Meminta komisi persentase dari nilai kontrak PT X sebagai imbalan tutup mulut atas penurunan kualitas beton jembatan",
      "Mengurangi ketebalan beton lebih jauh lagi agar sisa anggaran proyek dapat dibagi rata antara konsultan dan kontraktor",
      "Mencatat seluruh ketidaksesuaian spesifikasi secara objektif dalam berita acara, mewajibkan PT X melakukan perbaikan konstruksi sesuai standar, dan melaporkan konflik kepentingan kepada pemberi tugas",
      "Menandatangani berita acara serah terima pekerjaan selesai sementara perbaikan baru akan dilakukan lima tahun mendatang"
    ],
    "ans": 3,
    "whyRight": "Keselamatan publik (public safety) dan integritas kode etik profesi berada di atas kepentingan pribadi/keluarga. Konsultan pengawas wajib melaporkan penyimpangan teknis dan menuntut perbaikan sesuai kontrak.",
    "wrongDiag": {
      "0": "Menutupi cacat konstruksi jembatan mengancam keselamatan nyawa pengguna jalan dan melanggar hukum.",
      "1": "Meminta komisi tutup mulut merupakan tindak pidana korupsi/gratifikasi.",
      "2": "Mengurangi mutu lebih jauh memperbesar risiko keruntuhan jembatan.",
      "4": "Serah terima proyek cacat mutu merupakan pemalsuan dokumen pengawasan."
    }
  },
  {
    "id": "PKWU_089",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Strategi Model Bisnis SaaS vs Proyek",
    "topic": "Bab II: Rekayasa Jasa Profesi • Strategi Model Bisnis SaaS vs Proyek",
    "difficulty": "sulit",
    "passage": "Sebuah tim pengembang perangkat lunak lokal selama ini mengandalkan model pendapatan berbasis proyek putus (custom software) untuk klinik gigi. Namun, arus kas perusahaan sangat fluktuatif karena setelah aplikasi selesai terpasang, tidak ada pemasukan rutin bulanan sementara tim tetap harus melayani konsultasi perbaikan bug secara gratis.",
    "q": "Transformasi model bisnis jasa perangkat lunak yang paling strategis untuk menciptakan arus kas berulang (recurring revenue) dan menjaga keberlanjutan usaha adalah...",
    "opts": [
      "Membubarkan tim pengembang dan beralih menjadi toko penjual perlengkapan alat tulis kantor biasa",
      "Menaikkan harga pembuatan proyek awal menjadi sepuluh kali lipat tanpa memberikan jaminan purnajual sama sekali",
      "Beralih ke model langganan berbasis cloud (Software as a Service / SaaS) dengan biaya berlangganan bulanan yang sudah mencakup pemeliharaan server, pembaruan fitur, dan dukungan teknis terjadwal",
      "Menghentikan seluruh layanan perbaikan bug secara sepihak sehari setelah aplikasi diserahkan meskipun terdapat kesalahan kode dari pengembang",
      "Menyerahkan kode sumber aplikasi secara gratis kepada seluruh pesaing agar tidak perlu lagi menangani keluhan klinik"
    ],
    "ans": 2,
    "whyRight": "Model langganan (SaaS) mengubah pendapatan satu kali menjadi pemasukan rutin bulanan/tahunan yang terprediksi sekaligus menyelaraskan biaya pemeliharaan berkelanjutan.",
    "wrongDiag": {
      "0": "Membubarkan tim bukan solusi pengembangan usaha rekayasa perangkat lunak.",
      "1": "Kenaikan harga ekstrem tanpa purnajual membuat klinik enggan bekerja sama.",
      "3": "Mengabaikan bug bawaan merusak reputasi profesional dan melanggar garansi layanan.",
      "4": "Menyerahkan aset intelektual kepada pesaing menghancurkan nilai perusahaan."
    }
  },
  {
    "id": "PKWU_090",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Evaluasi Kualitas Layanan (SERVQUAL)",
    "topic": "Bab II: Rekayasa Jasa Profesi • Evaluasi Kualitas Layanan (SERVQUAL)",
    "difficulty": "sulit",
    "passage": "Hasil survei kepuasan pelanggan terhadap sebuah bengkel resmi perbaikan kendaraan menunjukkan bahwa dari sisi keahlian mekanik (Reliability) skornya sangat tinggi (4,8/5,0), tetapi pada aspek ketanggapan informasi (Responsiveness) dan bukti fisik ruang tunggu (Tangibles) skornya rendah (2,4/5,0) karena pelanggan tidak mendapat estimasi waktu selesai dan ruang tunggu panas.",
    "q": "Berdasarkan diagnosis kesenjangan kualitas jasa tersebut, prioritas perbaikan operasional yang paling tepat adalah...",
    "opts": [
      "Menerapkan sistem pelacakan status servis real-time melalui pesan otomatis serta menata ulang kenyamanan dan kebersihan ruang tunggu pelanggan",
      "Menutup ruang tunggu pelanggan sepenuhnya dan meminta pemilik kendaraan berdiri di pinggir jalan raya selama servis berlangsung",
      "Menghapus formulir survei kepuasan pelanggan agar manajemen tidak lagi menerima penilaian rendah dari konsumen",
      "Mengganti seluruh mekanik senior dengan tenaga magang baru karena dianggap tidak mampu memperbaiki mesin kendaraan",
      "Menaikkan tarif jasa mekanik sebesar lima puluh persen untuk mengurangi jumlah pelanggan yang datang ke bengkel"
    ],
    "ans": 0,
    "whyRight": "Keahlian inti (Reliability) sudah unggul, sehingga perbaikan harus difokuskan pada titik lemah: sistem komunikasi estimasi waktu (Responsiveness) dan fasilitas ruang tunggu (Tangibles).",
    "wrongDiag": {
      "1": "Menutup ruang tunggu justru memperburuk aspek Tangibles.",
      "2": "Menghapus survei menutupi masalah tanpa menyelesaikan keluhan pelanggan.",
      "3": "Mekanik sudah memiliki skor sangat tinggi (4,8/5,0), bukan sumber masalah.",
      "4": "Menaikkan tarif tanpa memperbaiki kenyamanan hanya mengusir pelanggan."
    }
  },
  {
    "id": "PKWU_091",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Standarisasi & Struktur Organisasi Jasa",
    "topic": "Bab II: Rekayasa Jasa Profesi • Standarisasi & Struktur Organisasi Jasa",
    "difficulty": "sulit",
    "passage": "Sebuah usaha jasa desain grafis dan percetakan digital yang dirintis oleh 2 orang kini berkembang pesat menjadi 18 karyawan. Namun, pemilik kewalahan karena seluruh persetujuan desain, negosiasi harga klien, hingga pembelian tinta masih harus diputuskan langsung oleh pemilik sehingga proyek sering menumpuk.",
    "q": "Perubahan tata kelola dan struktur organisasi jasa yang paling tepat dilakukan pemilik untuk mengatasi kemacetan (bottleneck) operasional tersebut adalah...",
    "opts": [
      "Mewajibkan seluruh klien datang langsung ke rumah pribadi pemilik pada malam hari untuk menyetujui desain",
      "Menolak seluruh pesanan baru yang masuk melebihi kapasitas kerja dua orang pemilik meskipun memiliki 18 karyawan",
      "Mendelegasikan wewenang dengan membentuk divisi terpisah (Account Executive/CS, Tim Kreatif/Produksi, dan Keuangan/Logistik) disertai standar operasional prosedur (SOP) dan batas persetujuan harga",
      "Memecat enam belas karyawan agar ukuran usaha kembali kecil dan mudah dikendalikan sendirian oleh pemilik",
      "Menghapus seluruh tahapan pemeriksaan desain (quality control) agar semua file langsung dicetak tanpa persetujuan"
    ],
    "ans": 2,
    "whyRight": "Saat skala usaha membesar, pemilik harus bertransformasi dari pelaku teknis menjadi manajer dengan membagi fungsi divisi, menyusun SOP, dan mendelegasikan wewenang operasional.",
    "wrongDiag": {
      "0": "Mengalihkan urusan kantor ke rumah pribadi memperburuk batas profesionalisme.",
      "1": "Menolak pesanan saat memiliki 18 karyawan menyebabkan pemborosan beban gaji.",
      "3": "Memperkecil usaha kembali adalah kemunduran, bukan solusi manajemen pertumbuhan.",
      "4": "Menghapus quality control akan memicu kesalahan cetak massal dan kerugian besar."
    }
  },
  {
    "id": "PKWU_092",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Analisis Kemitraan Konsorsium/Sindikat",
    "topic": "Bab II: Rekayasa Jasa Profesi • Analisis Kemitraan Konsorsium/Sindikat",
    "difficulty": "sulit",
    "passage": "Sebuah konsultan IT lokal berkapasitas 10 programmer mendapatkan peluang mengikuti tender pembangunan sistem informasi terpadu rumah sakit daerah bernilai besar yang mensyaratkan pengalaman integrasi perangkat medis dan modal jaminan pelaksanaan yang melampaui kapasitas tunggalnya.",
    "q": "Bentuk kerja sama strategis yang paling tepat ditempuh konsultan IT lokal tersebut agar dapat memenangkan dan mengeksekusi proyek secara profesional adalah...",
    "opts": [
      "Membentuk kerja sama konsorsium atau sindikat proyek dengan perusahaan spesialisasi perangkat medis untuk menggabungkan kompetensi teknis dan kapasitas permodalan sesuai porsi kontrak",
      "Menyuap panitia pengadaan barang dan jasa agar menghapus seluruh persyaratan kualifikasi teknis dalam dokumen lelang",
      "Menurunkan nilai penawaran hingga setengah dari biaya gaji programmer agar menang tender lalu meminta tambahan anggaran di tengah jalan",
      "Mengikuti tender sendirian dan berencana mengalihkan seluruh pekerjaan kepada pihak lain tanpa sepengetahuan panitia lelang",
      "Memalsukan dokumen pengalaman proyek rumah sakit milik perusahaan lain agar lolos seleksi administrasi tender"
    ],
    "ans": 0,
    "whyRight": "Sindikat atau konsorsium memungkinkan dua atau lebih perusahaan independen bergabung sementara menggabungkan keahlian komplementer dan kapasitas modal untuk mengerjakan proyek besar.",
    "wrongDiag": {
      "1": "Suap melanggar hukum tindak pidana korupsi.",
      "2": "Penawaran tidak wajar (predatory pricing) akan menyebabkan kegagalan penyelesaian proyek.",
      "3": "Subkontrak total secara diam-diam melanggar ketentuan pengadaan barang/jasa.",
      "4": "Pemalsuan dokumen merupakan tindak pidana dan pelanggaran kode etik berat."
    }
  },
  {
    "id": "PKWU_093",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Penghitungan Break Even Jasa",
    "topic": "Bab II: Rekayasa Jasa Profesi • Penghitungan Break Even Jasa",
    "difficulty": "sulit",
    "passage": "Sebuah studio bimbingan belajar bahasa asing dan persiapan sertifikasi internasional mengeluarkan biaya tetap bulanan (sewa ruko, gaji staf admin, listrik, dan internet) sebesar Rp12.000.000,00. Biaya variabel per siswa (modul cetak dan honor pengajar per kelas dibagi rata) adalah Rp200.000,00 per bulan, dengan biaya kursus Rp500.000,00 per siswa per bulan.",
    "q": "Berapakah jumlah minimal siswa aktif per bulan agar studio tersebut mencapai titik impas (BEP), dan berapa total laba bersih jika jumlah siswa mencapai 65 orang?",
    "opts": [
      "BEP tercapai pada 60 siswa aktif per bulan, dan pada 65 siswa diperoleh laba bersih sebesar Rp1.500.000,00",
      "BEP tercapai pada 24 siswa aktif per bulan, dan pada 65 siswa diperoleh laba bersih sebesar Rp12.300.000,00",
      "BEP tercapai pada 40 siswa aktif per bulan, dan pada 65 siswa diperoleh laba bersih sebesar Rp19.500.000,00",
      "BEP tercapai pada 30 siswa aktif per bulan, dan pada 65 siswa diperoleh laba bersih sebesar Rp10.500.000,00",
      "BEP tercapai pada 40 siswa aktif per bulan, dan pada 65 siswa diperoleh laba bersih sebesar Rp7.500.000,00"
    ],
    "ans": 4,
    "whyRight": "Margin kontribusi per siswa = Rp500.000 - Rp200.000 = Rp300.000,00. BEP = Rp12.000.000 / Rp300.000 = 40 siswa. Jika ada 65 siswa (25 siswa di atas BEP), laba bersih = 25 x Rp300.000 = Rp7.500.000,00.",
    "wrongDiag": {
      "0": "60 siswa diperoleh jika Rp12.000.000 dibagi biaya variabel Rp200.000.",
      "1": "24 siswa diperoleh jika Rp12.000.000 dibagi tarif penuh Rp500.000 tanpa dikurangi biaya variabel.",
      "2": "Rp19.500.000,00 adalah total margin kontribusi 65 siswa sebelum dikurangi biaya tetap Rp12.000.000,00.",
      "3": "30 siswa menghasilkan margin Rp9.000.000,00 yang belum menutup biaya tetap Rp12.000.000,00."
    }
  },
  {
    "id": "PKWU_094",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Manajemen Risiko Keselamatan Kerja",
    "topic": "Bab II: Rekayasa Jasa Profesi • Manajemen Risiko Keselamatan Kerja",
    "difficulty": "sulit",
    "passage": "Sebuah usaha jasa pembersihan kaca gedung bertingkat (high-rise building cleaning) mengalami kenaikan permintaan di kawasan pusat bisnis kota. Untuk menjaga standar profesionalisme dan menekan risiko kecelakaan fatal di ketinggian, manajemen wajib menerapkan hierarki pengendalian risiko kerja.",
    "q": "Kombinasi kebijakan operasional yang paling mencerminkan kepatuhan terhadap K3 dan kompetensi profesi pada usaha jasa tersebut adalah...",
    "opts": [
      "Mewajibkan sertifikasi bekerja di ketinggian (working at height) bagi teknisi, pemeriksaan tali pengaman (harness) ganda sebelum bertugas, asuransi kecelakaan kerja, serta penundaan pekerjaan saat kecepatan angin melampaui batas aman",
      "Menghapus kewajiban pemakaian helm dan sabuk pengaman bagi teknisi yang sudah bekerja lebih dari satu tahun",
      "Mewajibkan teknisi bekerja lembur pada malam hari saat hujan deras agar gedung terlihat bersih pada pagi harinya",
      "Menggunakan tangga bambu sambungan agar biaya sewa gondola dan tali pengaman dapat dihemat demi memperbesar margin laba",
      "Mengalihkan seluruh tanggung jawab keselamatan kerja kepada pemilik gedung melalui klausul pelepasan tuntutan hukum"
    ],
    "ans": 0,
    "whyRight": "Pekerjaan berisiko tinggi (ketinggian) menuntut sertifikasi kompetensi khusus, inspeksi alat pelindung diri berstandar internasional, perlindungan asuransi, dan protokol cuaca ekstrem.",
    "wrongDiag": {
      "1": "Pengalaman kerja tidak menggantikan kewajiban penggunaan APD.",
      "2": "Bekerja di ketinggian saat hujan deras dan gelap melanggar prosedur keselamatan dasar.",
      "3": "Penggunaan alat tidak standar pada gedung bertingkat sangat membahayakan nyawa pekerja.",
      "4": "Penyedia jasa tetap bertanggung jawab penuh atas keselamatan tenaga kerjanya."
    }
  },
  {
    "id": "PKWU_095",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Diferensiasi Jasa Berbasis Nilai",
    "topic": "Bab II: Rekayasa Jasa Profesi • Diferensiasi Jasa Berbasis Nilai",
    "difficulty": "sulit",
    "passage": "Di sebuah kota pendidikan, terdapat puluhan jasa pengetikan dan penyuntingan dokumen skripsi yang bersaing ketat dengan menurunkan harga serendah-rendahnya. Seorang lulusan sastra dan informatika ingin masuk ke pasar tersebut tanpa terjebak perang harga murah.",
    "q": "Strategi diferensiasi jasa profesi yang paling efektif untuk membenarkan penetapan tarif premium pada pasar tersebut adalah...",
    "opts": [
      "Menawarkan tarif setengah harga pesaing dengan cara menyalin bagian isi skripsi milik mahasiswa angkatan sebelumnya",
      "Menolak seluruh permintaan revisi format meskipun kesalahan penomoran halaman berasal dari kelalaian operator",
      "Membuka gerai hanya selama satu jam per hari di lokasi yang tidak memiliki akses transportasi umum",
      "Menawarkan paket pendampingan tata letak (layouting) otomatis sesuai pedoman selingkung kampus, pengecekan sitasi/daftar pustaka berbasis Mendeley/Zotero, serta penyuntingan bahasa baku EYD V oleh editor bersertifikat",
      "Menerima dokumen dalam bentuk tulisan tangan buram dan menyerahkan hasil ketikan penuh kesalahan ejaan tanpa koreksi"
    ],
    "ans": 3,
    "whyRight": "Diferensiasi berbasis keahlian (penyuntingan EYD V, manajemen sitasi akademik, dan formatting presisi) menciptakan nilai tambah tinggi yang dibutuhkan mahasiswa tingkat akhir sehingga bersedia membayar tarif premium.",
    "wrongDiag": {
      "0": "Menyalin skripsi orang lain adalah plagiarisme akademik yang melanggar hukum dan etika.",
      "1": "Menolak revisi atas kesalahan sendiri melanggar akuntabilitas layanan.",
      "2": "Jam buka terbatas dan lokasi sulit dijangkau menghambat perolehan klien.",
      "4": "Kualitas ketikan buruk justru menghancurkan daya saing usaha."
    }
  },
  {
    "id": "PKWU_096",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Evaluasi Efisiensi Waktu Teknisi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Evaluasi Efisiensi Waktu Teknisi",
    "difficulty": "sulit",
    "passage": "Data operasional jasa servis panggilan mesin cuci rumah tangga menunjukkan bahwa dalam 8 jam kerja harian, seorang teknisi rata-rata menghabiskan 3,5 jam untuk perjalanan bolak-balik lintas ujung kota karena jadwal kunjungan diatur acak berdasarkan urutan telepon masuk, sehingga hanya mampu menyelesaikan 3 kunjungan per hari.",
    "q": "Rekayasa proses operasional yang paling efektif untuk meningkatkan produktivitas kunjungan teknisi tanpa menambah jam lembur adalah...",
    "opts": [
      "Mewajibkan teknisi memacu sepeda motor dengan kecepatan tinggi di jalan raya tanpa mematuhi rambu lalu lintas",
      "Menaikkan biaya transportasi menjadi dua kali lipat dari biaya jasa perbaikan mesin cuci",
      "Menerapkan penjadwalan berbasis zonasi wilayah (geo-clustering) dan diagnosis kerusakan awal melalui video singkat klien agar suku cadang yang dibawa tepat dalam satu kali kunjungan",
      "Membatalkan seluruh pesanan pelanggan yang jarak rumahnya lebih dari dua kilometer dari kantor bengkel",
      "Menghapus pemeriksaan pengujian fungsi mesin setelah perbaikan selesai dilakukan agar teknisi segera pergi"
    ],
    "ans": 2,
    "whyRight": "Penjadwalan berbasis zonasi memangkas waktu tempuh antarlokasi, sementara pra-diagnosis digital memastikan suku cadang siap sehingga meningkatkan first-time fix rate.",
    "wrongDiag": {
      "0": "Melanggar lalu lintas membahayakan keselamatan teknisi dan melanggar hukum.",
      "1": "Biaya transportasi terlalu mahal akan membuat pelanggan beralih ke pesaing.",
      "3": "Membatasi radius hanya 2 km akan memangkas pangsa pasar secara drastis.",
      "4": "Melewatkan pengujian akhir memicu keluhan ulang (repeat complain) yang justru memboroskan waktu."
    }
  },
  {
    "id": "PKWU_097",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Penerapan Akuntabilitas & Garansi Jasa",
    "topic": "Bab II: Rekayasa Jasa Profesi • Penerapan Akuntabilitas & Garansi Jasa",
    "difficulty": "sulit",
    "passage": "Sebuah bengkel rekayasa kelistrikan otomotif memberikan garansi perbaikan selama 30 hari untuk setiap penggantian komponen alternator. Dua minggu setelah perbaikan, seorang pelanggan kembali dengan keluhan aki kembali tekor. Setelah diperiksa secara transparan bersama pelanggan, ternyata penyebabnya adalah usia pakai aki yang sudah melewati batas maksimal (3 tahun), bukan kerusakan pada alternator yang diperbaiki bengkel.",
    "q": "Sikap profesional dan komunikatif yang paling tepat ditunjukkan oleh kepala mekanik dalam situasi tersebut adalah...",
    "opts": [
      "Menunjukkan hasil pengukuran tegangan alternator yang berfungsi normal menggunakan alat uji di depan pelanggan, menjelaskan penyebab aki tekor secara edukatif, dan menawarkan opsi penggantian aki baru secara transparan",
      "Mengganti alternator baru secara diam-diam lalu membebankan biaya ganda kepada pelanggan tanpa penjelasan",
      "Membiarkan pelanggan pulang dengan kondisi aki rusak tanpa memberikan pemeriksaan maupun solusi teknis",
      "Menyatakan bahwa garansi 30 hari otomatis hangus begitu mobil keluar dari gerbang bengkel",
      "Mengusir pelanggan dengan nada tinggi karena dianggap menuduh bengkel bekerja tidak profesional"
    ],
    "ans": 0,
    "whyRight": "Komunikasi berbasis data alat ukur yang transparan dan edukatif menjaga kepercayaan pelanggan sekaligus membuktikan bahwa perbaikan sebelumnya telah memenuhi standar.",
    "wrongDiag": {
      "1": "Membebankan biaya tanpa persetujuan klien melanggar prinsip transparansi.",
      "2": "Membiarkan masalah pelanggan tanpa solusi menunjukkan rendahnya empati layanan.",
      "3": "Mengingkari garansi yang dijanjikan menghancurkan kredibilitas usaha.",
      "4": "Bersikap emosional merusak citra profesional dan hubungan jangka panjang dengan pelanggan."
    }
  },
  {
    "id": "PKWU_098",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Strategi Retensi Pelanggan B2B",
    "topic": "Bab II: Rekayasa Jasa Profesi • Strategi Retensi Pelanggan B2B",
    "difficulty": "sulit",
    "passage": "Sebuah perusahaan jasa pemeliharaan taman dan lanskap perkantoran (commercial landscaping) menyadari bahwa biaya untuk mendapatkan satu klien korporat baru lima kali lebih mahal daripada mempertahankan klien lama yang sudah berlangganan kontrak tahunan.",
    "q": "Program retensi pelanggan yang paling strategis untuk memperpanjang masa kontrak klien korporat tersebut adalah...",
    "opts": [
      "Menyediakan laporan pemeliharaan bulanan bergambar, pergantian tanaman hias musiman secara berkala, serta layanan tanggap darurat pemangkasan pohon saat cuaca ekstrem",
      "Mengurangi frekuensi penyiraman dan pemupukan menjadi satu kali dalam tiga bulan setelah kontrak tahunan ditandatangani",
      "Menaikkan nilai tagihan bulanan secara sepihak di tengah masa kontrak tanpa pemberitahuan tertulis",
      "Mengganti seluruh tanaman hias sehat di area lobi kantor dengan tanaman plastik sintetis tanpa izin klien",
      "Memutus komunikasi dengan bagian umum perusahaan klien hingga tiba saatnya penagihan tahun berikutnya"
    ],
    "ans": 0,
    "whyRight": "Pelaporan terukur, pembaruan estetika musiman, dan layanan responsif memberikan nilai berkelanjutan yang membuat klien korporat memperpanjang kontrak secara jangka panjang.",
    "wrongDiag": {
      "1": "Menurunkan kualitas pemeliharaan setelah kontrak diteken memicu pemutusan kerja sama.",
      "2": "Kenaikan tagihan sepihak melanggar perjanjian kontrak.",
      "3": "Mengganti tanaman tanpa izin melanggar kesepakatan spesifikasi lanskap.",
      "4": "Komunikasi rutin adalah kunci utama menjaga kepuasan klien B2B."
    }
  },
  {
    "id": "PKWU_099",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Analisis Break Even & Pemanfaatan Kapasitas",
    "topic": "Bab II: Rekayasa Jasa Profesi • Analisis Break Even & Pemanfaatan Kapasitas",
    "difficulty": "sulit",
    "passage": "Sebuah lembaga kursus desain 3D dan animasi memiliki kapasitas maksimal 20 komputer per sesi kelas dengan 3 sesi per hari (60 kursi/hari) selama 20 hari efektif per bulan. Biaya tetap bulanan studio mencapai Rp24.000.000,00, biaya variabel per peserta per bulan Rp100.000,00, dan biaya kursus Rp400.000,00 per peserta per bulan.",
    "q": "Berapa persen tingkat keterisian kapasitas kursi bulanan minimal yang harus dicapai studio agar tidak mengalami kerugian (titik impas)?",
    "opts": [
      "Minimal 6,67% dari kapasitas bulanan (setara dengan 80 peserta aktif per bulan)",
      "Minimal 20,00% dari kapasitas bulanan (setara dengan 240 peserta aktif per bulan)",
      "Minimal 50,00% dari kapasitas bulanan (setara dengan 600 peserta aktif per bulan)",
      "Minimal 5,00% dari kapasitas bulanan (setara dengan 60 peserta aktif per bulan)",
      "Minimal 10,00% dari kapasitas bulanan (setara dengan 120 peserta aktif per bulan)"
    ],
    "ans": 0,
    "whyRight": "Kapasitas maksimal bulanan = 60 kursi/hari x 20 hari = 1.200 kursi-sesi. Margin kontribusi per peserta = Rp400.000 - Rp100.000 = Rp300.000,00. BEP peserta = Rp24.000.000 / Rp300.000 = 80 peserta. Persentase kapasitas = (80 / 1.200) x 100% = 6,67%.",
    "wrongDiag": {
      "1": "240 peserta menghasilkan margin Rp72.000.000,00, jauh melampaui titik impas.",
      "2": "600 peserta akan menghasilkan laba sangat besar (Rp156.000.000,00), jauh di atas BEP.",
      "3": "60 peserta hanya menghasilkan margin Rp18.000.000,00 sehingga masih rugi Rp6.000.000,00.",
      "4": "120 peserta sudah menghasilkan laba bersih sebesar Rp12.000.000,00 di atas BEP."
    }
  },
  {
    "id": "PKWU_100",
    "bab": "Bab II: Rekayasa Jasa Profesi",
    "topik": "Integrasi Teknologi & Etika Profesi",
    "topic": "Bab II: Rekayasa Jasa Profesi • Integrasi Teknologi & Etika Profesi",
    "difficulty": "sulit",
    "passage": "Dengan berkembangnya kecerdasan buatan generatif (Generative AI), seorang desainer komunikasi visual profesional menerima permintaan pembuatan identitas logo perusahaan dari klien korporat dengan hak eksklusif merek dagang.",
    "q": "Praktik profesional yang paling tepat dan etis dalam memanfaatkan teknologi modern untuk menyelesaikan proyek desain identitas merek tersebut adalah...",
    "opts": [
      "Menggunakan perangkat lunak secara legal hanya sebagai alat bantu eksplorasi referensi awal, lalu merancang ulang vektor logo secara orisinal sehingga terjamin keaslian hak cipta dan dapat didaftarkan sebagai merek resmi klien",
      "Menolak penggunaan komputer dan hanya mengirimkan sketsa pensil di atas kertas buram untuk kebutuhan cetak baliho",
      "Menyerahkan langsung gambar mentah hasil generasi mesin otomatis tanpa penyuntingan dan mengklaimnya sebagai lukisan manual seratus persen",
      "Menggunakan logo milik perusahaan luar negeri yang sudah terdaftar lalu mengganti warna hurufnya saja agar pekerjaan selesai dalam sepuluh menit",
      "Menyimpan hak eksklusif logo klien untuk dijual kembali kepada perusahaan pesaing di sektor industri yang sama"
    ],
    "ans": 0,
    "whyRight": "Profesional desain memanfaatkan teknologi sebagai alat bantu eksplorasi, namun tetap menjamin orisinalitas karya vektor agar memenuhi syarat hukum pendaftaran merek dagang klien.",
    "wrongDiag": {
      "1": "Sketsa kertas buram tidak memenuhi standar teknis industri percetakan modern.",
      "2": "Gambar mentah AI berisiko bermasalah secara hak cipta dan tidak memiliki format vektor siap produksi.",
      "3": "Memodifikasi sedikit logo terdaftar pihak lain merupakan pelanggaran hak merek dagang.",
      "4": "Menjual desain eksklusif klien kepada pesaing melanggar perjanjian kerahasiaan dan hak eksklusif."
    }
  },
  {
    "id": "PKWU_101",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pilar Ketahanan Pangan Nasional",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pilar Ketahanan Pangan Nasional",
    "difficulty": "mudah",
    "passage": "",
    "q": "Berdasarkan Undang-Undang Pangan Nomor 18 Tahun 2012, ketahanan pangan nasional bertumpu pada tiga pilar utama yang saling berkaitan, yaitu...",
    "opts": [
      "Ekspor bahan mentah secara besar-besaran, pembatasan produksi lokal, serta impor seluruh kebutuhan protein hewani",
      "Penyeragaman satu jenis makanan pokok, penghapusan pasar tradisional, serta larangan budi daya ternak rakyat",
      "Pemanfaatan lahan pertanian untuk kawasan industri berat, pengurangan populasi unggas, serta ketergantungan pada makanan instan",
      "Penyimpanan stok pangan di gudang tertutup tanpa distribusi, kenaikan harga jual tinggi, serta pembatasan konsumsi masyarakat",
      "Ketersediaan pangan yang cukup, distribusi pangan yang lancar dan merata, serta konsumsi pangan yang aman dan bergizi"
    ],
    "ans": 4,
    "whyRight": "Tiga pilar ketahanan pangan nasional meliputi ketersediaan (availability), keterjangkauan/distribusi (accessibility), dan pemanfaatan/konsumsi yang aman dan bergizi (utilization).",
    "wrongDiag": {
      "0": "Ketergantungan impor dan pembatasan produksi lokal justru melemahkan ketahanan pangan.",
      "1": "Ketahanan pangan mendorong diversifikasi pangan dan pemberdayaan peternak rakyat.",
      "2": "Alih fungsi lahan dan pengurangan ternak bertentangan dengan upaya ketahanan pangan.",
      "3": "Menahan distribusi pangan menghambat akses masyarakat terhadap gizi."
    }
  },
  {
    "id": "PKWU_102",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Keunggulan Gizi Protein Hewani",
    "topic": "Bab III: Budi Daya Unggas Petelur • Keunggulan Gizi Protein Hewani",
    "difficulty": "mudah",
    "passage": "",
    "q": "Telur unggas merupakan sumber protein hewani yang sangat penting bagi pertumbuhan dan pemeliharaan jaringan tubuh manusia karena mengandung...",
    "opts": [
      "Zat pengawet sintetis alami yang mencegah pembusukan selama bertahun-tahun tanpa pendingin",
      "Karbohidrat kompleks murni tanpa kandungan mineral maupun vitamin larut lemak",
      "Kadar gula sukrosa tinggi yang berfungsi sebagai pengganti utama tebu dan gula aren",
      "Sembilan jenis asam amino esensial yang lengkap dan mudah dicerna oleh sistem pencernaan manusia",
      "Serat selulosa kasar dalam jumlah tinggi yang tidak dapat dicerna oleh enzim lambung"
    ],
    "ans": 3,
    "whyRight": "Protein hewani pada telur memiliki nilai biologis tinggi karena mengandung sembilan asam amino esensial lengkap (histidin, isoleusin, leusin, lisin, metionin, fenilalanin, treonin, triptofan, valin).",
    "wrongDiag": {
      "0": "Telur adalah bahan pangan segar yang memiliki batas daya simpan tertentu.",
      "1": "Telur kaya akan protein, lemak sehat, vitamin (A, D, E, B12), dan mineral, bukan karbohidrat murni.",
      "2": "Telur tidak mengandung sukrosa tinggi sebagai pengganti gula.",
      "4": "Serat selulosa berasal dari dinding sel tumbuhan, bukan telur unggas."
    }
  },
  {
    "id": "PKWU_103",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Jenis Ayam Petelur Ringan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Jenis Ayam Petelur Ringan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Jenis ayam ras petelur yang memiliki postur tubuh ramping dan kecil, bulu berwarna putih bersih, jengger merah cerah, serta mampu memproduksi telur hingga sekitar 260 butir per tahun dikenal sebagai...",
    "opts": [
      "Ayam broiler pedaging yang dipanen pada umur lima minggu untuk diambil dagingnya",
      "Entok atau itik manila bertubuh gemuk yang bergerak sangat lamban di daratan",
      "Ayam hutan hijau liar yang hanya bertelur dua kali dalam satu tahun kalender",
      "Ayam kalkun hias bertubuh raksasa yang dibudidayakan untuk kontes keindahan bulu",
      "Ayam petelur ringan (tipe putih / White Leghorn) yang difokuskan khusus untuk produksi telur"
    ],
    "ans": 4,
    "whyRight": "Ayam petelur ringan (petelur putih) memiliki ukuran tubuh ramping, tidak memiliki sifat mengeram, dan produktivitas telurnya sangat tinggi (sekitar 260 butir/tahun).",
    "wrongDiag": {
      "0": "Ayam broiler dipelihara untuk produksi daging, bukan telur.",
      "1": "Entok adalah jenis unggas air, bukan ayam ras petelur ringan.",
      "2": "Ayam hutan liar tidak digunakan untuk budi daya petelur komersial.",
      "3": "Kalkun merupakan unggas pedaging/hias berukuran besar."
    }
  },
  {
    "id": "PKWU_104",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Karakteristik Ayam Petelur Medium",
    "topic": "Bab III: Budi Daya Unggas Petelur • Karakteristik Ayam Petelur Medium",
    "difficulty": "mudah",
    "passage": "",
    "q": "Keunggulan utama ayam petelur tipe medium (berbulu cokelat) dibandingkan ayam petelur tipe ringan dalam usaha peternakan komersial adalah...",
    "opts": [
      "Tidak pernah mengalami penurunan produksi telur meskipun berusia lebih dari sepuluh tahun",
      "Menghasilkan telur seukuran telur angsa setiap dua jam sekali tanpa henti sepanjang tahun",
      "Mampu terbang tinggi melintasi pepohonan sehingga tidak memerlukan bangunan kandang tertutup",
      "Tidak membutuhkan pakan maupun air minum sama sekali sejak fase anak ayam hingga dewasa",
      "Menghasilkan telur berukuran lebih besar dengan kerabang berwarna cokelat serta memiliki bobot daging yang lebih tinggi saat masa afkir"
    ],
    "ans": 4,
    "whyRight": "Ayam petelur medium (dwiguna) menghasilkan telur cokelat berukuran besar dan setelah masa produktif bertelur berakhir (afkir) dagingnya tetap memiliki nilai jual tinggi.",
    "wrongDiag": {
      "0": "Masa produktif ayam petelur komersial umumnya sekitar 1,5 hingga 2 tahun.",
      "1": "Ukuran telur ayam medium normal (±57–60 gram), tidak sebesar telur angsa.",
      "2": "Ayam ras petelur wajib dipelihara di dalam kandang terkontrol.",
      "3": "Semua unggas membutuhkan pakan dan air minum seimbang sesuai fase pertumbuhannya."
    }
  },
  {
    "id": "PKWU_105",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Perbandingan Telur Unggas",
    "topic": "Bab III: Budi Daya Unggas Petelur • Perbandingan Telur Unggas",
    "difficulty": "mudah",
    "passage": "",
    "q": "Unggas petelur berukuran kecil dengan bulu berbintik cokelat kehitaman yang menghasilkan telur bercorak totol-totol dengan bobot sekitar seperempat dari berat telur ayam adalah...",
    "opts": [
      "Angsa putih bertubuh besar yang ukuran telurnya mencapai tiga kali telur ayam",
      "Itik tegal bertubuh ramping yang menghasilkan telur berkerabang hijau kebiruan",
      "Burung puyuh (Coturnix coturnix japonica) yang cepat mencapai dewasa kelamin",
      "Ayam kampung buras yang dipelihara secara umbaran di pekarangan rumah",
      "Entok lokal yang memiliki tonjolan kulit merah di sekitar pangkal paruh"
    ],
    "ans": 2,
    "whyRight": "Burung puyuh memiliki ukuran tubuh mungil dan menghasilkan telur khas bermotif totol dengan ukuran sekitar 1/4 telur ayam (sekitar 10–12 gram).",
    "wrongDiag": {
      "0": "Telur angsa berukuran jauh lebih besar (±3 kali telur ayam).",
      "1": "Telur itik berukuran lebih besar dari telur ayam dan umumnya berwarna hijau kebiruan.",
      "3": "Ayam kampung menghasilkan telur berukuran sedang tanpa motif totol.",
      "4": "Entok adalah unggas air berukuran besar."
    }
  },
  {
    "id": "PKWU_106",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Sistem Kandang Battery",
    "topic": "Bab III: Budi Daya Unggas Petelur • Sistem Kandang Battery",
    "difficulty": "mudah",
    "passage": "",
    "q": "Penggunaan kandang sistem sangkar individual bertingkat (kandang battery) pada fase ayam petelur dewasa bertujuan utama untuk...",
    "opts": [
      "Membiarkan kotoran ayam menumpuk bercampur dengan telur yang baru keluar di lantai kandang",
      "Menyatukan ratusan ekor ayam dari berbagai tingkatan umur yang berbeda dalam satu kotak sempit",
      "Menjaga kebersihan kerabang telur, memudahkan pencatatan produksi tiap individu, serta mencegah sifat kanibalisme antarayam",
      "Menggantikan kebutuhan pemberian vaksinasi dan desinfeksi rutin di lingkungan peternakan",
      "Melatih ayam berlari jarak jauh di lapangan rumput agar otot kakinya menjadi sangat keras"
    ],
    "ans": 2,
    "whyRight": "Kandang battery dirancang miring di bagian alas sehingga telur langsung menggelinding ke luar jangkauan ayam, menjaga telur tetap bersih, mencegah mematuk telur/kanibalisme, dan memudahkan pemantauan.",
    "wrongDiag": {
      "0": "Kotoran langsung jatuh ke penampung bawah sehingga tidak mengotori telur.",
      "1": "Satu petak battery hanya diisi 1–2 ekor ayam seumur dengan ukuran standar.",
      "3": "Program vaksinasi dan sanitasi tetap wajib dilakukan secara ketat.",
      "4": "Kandang battery justru membatasi gerak berlebih agar energi pakan terfokus pada pembentukan telur."
    }
  },
  {
    "id": "PKWU_107",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Kandang Postal / Koloni",
    "topic": "Bab III: Budi Daya Unggas Petelur • Kandang Postal / Koloni",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kandang berlantai rapat yang dialasi sekam padi atau serbuk gergaji (litter) di mana unggas dipelihara secara berkelompok dalam satu ruangan luas paling tepat digunakan pada fase...",
    "opts": [
      "Penetasan telur secara alami tanpa menggunakan mesin inkubator maupun induk",
      "Pengolahan limbah kotoran unggas menjadi pupuk kompos padat siap kemas",
      "Karantina peralatan transportasi truk pengangkut pakan pabrik",
      "Penyimpanan telur hasil panen selama enam bulan sebelum dikirim ke supermarket",
      "Pemeliharaan anak ayam (DOC) hingga masa pertumbuhan (grower) sebelum dipindahkan ke kandang petelur"
    ],
    "ans": 4,
    "whyRight": "Kandang postal/koloni dengan alas litter sangat ideal untuk fase starter (DOC) hingga grower karena menjaga kehangatan lantai dan memberi ruang tumbuh seragam.",
    "wrongDiag": {
      "0": "Penetasan buatan memerlukan mesin tetas dengan kontrol suhu dan kelembapan.",
      "1": "Pengolahan kompos dilakukan di unit pengolahan limbah terpisah.",
      "2": "Truk pengangkut disanitasi di area biosekuriti luar kandang.",
      "3": "Telur panen disimpan di ruang penyimpanan khusus (egg tray), bukan di lantai sekam kandang."
    }
  },
  {
    "id": "PKWU_108",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Kriteria Bibit DOC Berkualitas",
    "topic": "Bab III: Budi Daya Unggas Petelur • Kriteria Bibit DOC Berkualitas",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam menyeleksi bibit anak ayam umur sehari atau Day Old Chicken (DOC) petelur yang sehat dan berkualitas unggul, salah satu indikator fisik utama yang harus dipenuhi adalah...",
    "opts": [
      "Tidak mau mendekati tempat pakan maupun air minum selama tiga hari pertama di kandang",
      "Berasal dari induk yang sedang terinfeksi penyakit pernapasan menular",
      "Bulu halus tumbuh penuh dan kering, lincah, tidak cacat fisik, dubur bersih, serta bobot badan normal sekitar 35–40 gram",
      "Bulu basah kuyup, mata tertutup rapat, kaki bengkok, dan bobot badan di bawah 15 gram",
      "Memiliki ukuran paruh yang sangat panjang dan cakar melengkung tajam seperti burung elang"
    ],
    "ans": 2,
    "whyRight": "Ciri DOC petelur unggul meliputi bobot normal 35–40 gram, gerakan lincah, bulu kering mengembang, mata cerah, tidak ada cacat kaki/paruh, dan kloaka (dubur) bersih.",
    "wrongDiag": {
      "0": "Nafsu makan dan minum yang responsif sejak hari pertama adalah syarat utama DOC sehat.",
      "1": "Bibit wajib berasal dari induk pembibit (breeder) yang sehat dan bebas penyakit.",
      "3": "Ciri-ciri tersebut menandakan DOC lemah/sakit (afkir) yang berisiko mati tinggi.",
      "4": "Paruh dan cakar ayam petelur harus normal agar mudah mematuk pakan."
    }
  },
  {
    "id": "PKWU_109",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Komponen Biaya Terbesar Budi Daya",
    "topic": "Bab III: Budi Daya Unggas Petelur • Komponen Biaya Terbesar Budi Daya",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam struktur biaya operasional budi daya unggas petelur komersial, komponen pengeluaran yang menyerap porsi biaya terbesar (mencapai sekitar 60%–70% dari total biaya produksi) adalah...",
    "opts": [
      "Biaya dekorasi taman bunga di halaman depan gudang penyimpanan",
      "Biaya pengiriman limbah kulit telur kosong ke luar negeri",
      "Biaya pembelian seragam kerja kantor bagi tenaga administrasi pembukuan",
      "Biaya pengadaan pakan unggas yang diberikan setiap hari sesuai kebutuhan fase umur",
      "Biaya pencetakan brosur promosi dan pemasangan baliho di pusat kota"
    ],
    "ans": 3,
    "whyRight": "Pakan merupakan komponen biaya operasional terbesar (sekitar 60–70%) dalam usaha peternakan unggas sehingga efisiensi konversi pakan (FCR) sangat menentukan keuntungan.",
    "wrongDiag": {
      "0": "Dekorasi taman bukan komponen biaya produksi utama.",
      "1": "Cangkang telur dimanfaatkan secara lokal sebagai campuran pakan atau pupuk kalsium.",
      "2": "Biaya seragam administrasi sangat kecil dibandingkan pakan harian ribuan ekor ayam.",
      "4": "Produk telur adalah komoditas pangan pokok yang tidak memerlukan biaya iklan besar."
    }
  },
  {
    "id": "PKWU_110",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Fase Pemberian Pakan Petelur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Fase Pemberian Pakan Petelur",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pakan khusus yang diformulasikan dengan kandungan kalsium tinggi guna menunjang pembentukan kerabang telur yang kuat diberikan pada saat ayam memasuki masa bertelur (umur di atas 20 minggu), yaitu pakan fase...",
    "opts": [
      "Layer (fase produksi telur yang membutuhkan protein seimbang dan kalsium tinggi)",
      "Pre-Starter (fase anak ayam umur 0–3 minggu yang membutuhkan protein sangat tinggi untuk pertumbuhan organ)",
      "Afkir pengistirahatan (pakan rendah nutrisi untuk menghentikan seluruh aktivitas tubuh)",
      "Finisher pedaging (pakan berenergi lemak tinggi untuk menggemukkan ayam potong)",
      "Grower (fase pertumbuhan remaja umur 7–15 minggu sebelum organ reproduksi matang)"
    ],
    "ans": 0,
    "whyRight": "Tahapan pakan ayam petelur adalah Pre-Starter -> Starter -> Grower -> Pre-Layer -> Layer. Pakan Layer kaya kalsium dan fosfor untuk pembentukan cangkang telur.",
    "wrongDiag": {
      "1": "Pre-Starter diberikan pada minggu-minggu awal kehidupan DOC.",
      "2": "Tidak ada pakan fase pengistirahatan dalam produksi telur komersial.",
      "3": "Finisher pedaging diberikan pada ayam broiler untuk pembentukan daging/lemak.",
      "4": "Grower diberikan pada masa pertumbuhan kerangka dan otot sebelum bertelur."
    }
  },
  {
    "id": "PKWU_111",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Jadwal Panen Telur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Jadwal Panen Telur",
    "difficulty": "mudah",
    "passage": "",
    "q": "Untuk mencegah telur menumpuk di kandang, mengurangi risiko keretakan akibat terinjak atau mematuk, serta menjaga kesegaran telur, kegiatan pemanenan telur ayam petelur idealnya dilakukan sebanyak...",
    "opts": [
      "Satu kali dalam sebulan pada akhir tanggal kalender bersamaan dengan perhitungan gaji",
      "Setiap sepuluh menit sekali sepanjang tengah malam menggunakan lampu sorot terang",
      "Satu kali dalam seminggu setiap hari Minggu pagi sebelum kandang dibersihkan",
      "Tiga kali sehari secara terjadwal (pagi sekitar pukul 10.00–11.00, siang pukul 13.00–14.00, dan sore pukul 15.00–16.00)",
      "Hanya dilakukan apabila seluruh keranjang penampung di kandang sudah meluap dan pecah"
    ],
    "ans": 3,
    "whyRight": "Pemanenan telur dilakukan 3 kali sehari (pagi menjelang siang, siang, dan sore) agar telur cepat diamankan ke ruang penyortiran dan terhindar dari kerusakan.",
    "wrongDiag": {
      "0": "Membiarkan telur di kandang selama sebulan akan merusak kualitas dan memicu kerusakan massal.",
      "1": "Menyalakan lampu sorot di tengah malam membuat ayam stres dan mengganggu siklus istirahatnya.",
      "2": "Panen mingguan menurunkan kesegaran telur secara drastis.",
      "4": "Menunggu telur meluap menyebabkan kerugian akibat banyak telur retak/pecah."
    }
  },
  {
    "id": "PKWU_112",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Standar Fisik Telur Normal",
    "topic": "Bab III: Budi Daya Unggas Petelur • Standar Fisik Telur Normal",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam kegiatan pascapanen penyortiran (grading) telur ayam ras yang berkualitas normal dan siap dipasarkan sebagai grade utama, karakteristik fisik standar telur tersebut adalah...",
    "opts": [
      "Memiliki dua buah kuning telur di dalam satu cangkang berukuran raksasa seberat 150 gram",
      "Bentuk oval proporsional, permukaan kerabang halus dan bersih tanpa retak, dengan berat rata-rata sekitar 57,6 gram",
      "Kerabang berwarna hitam pekat dengan bau menyengat akibat penyimpanan di tempat lembap",
      "Permukaan kerabang berlumuran kotoran basah dengan retakan memanjang di bagian ujung tumpul",
      "Bentuk memanjang seperti silinder, kerabang lembek tanpa cangkang kapur, dan berat di bawah 20 gram"
    ],
    "ans": 1,
    "whyRight": "Telur ayam ras normal memiliki bentuk oval simetris, cangkang utuh bersih tanpa retak, bobot sekitar 57,6 gram (kisaran 55–60 gram), dan volume sekitar 63 cc.",
    "wrongDiag": {
      "0": "Telur kuning ganda tergolong kelainan fisiologis awal masa bertelur, bukan standar normal.",
      "2": "Bau menyengat menandakan telur sudah busuk dan tidak layak konsumsi.",
      "3": "Telur kotor dan retak masuk kategori telur afkir/bs (broken shell) yang harganya jauh lebih murah.",
      "4": "Telur tanpa cangkang keras merupakan telur abnormal akibat kekurangan kalsium atau stres."
    }
  },
  {
    "id": "PKWU_113",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pengolahan Limbah Peternakan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pengolahan Limbah Peternakan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kotoran unggas petelur yang menumpuk di bawah kandang apabila tidak dikelola akan menimbulkan bau amonia yang mengganggu pernapasan ayam dan warga sekitar. Pemanfaatan limbah kotoran unggas yang bernilai ekonomis tinggi adalah...",
    "opts": [
      "Dicampurkan kembali ke dalam wadah air minum ayam sebagai pengganti vitamin dan mineral",
      "Dibakar di dalam ruangan kandang tertutup saat populasi ayam sedang berada di puncak produksi",
      "Ditimbun di dalam ruang penyimpanan telur konsumsi agar suhu ruangan tetap hangat",
      "Diolah melalui proses fermentasi pengomposan menjadi pupuk organik padat maupun cair untuk sektor pertanian",
      "Dibuang langsung ke aliran sungai umum setiap pagi agar terbawa arus menuju muara laut"
    ],
    "ans": 3,
    "whyRight": "Limbah kotoran unggas (feses) kaya akan unsur hara nitrogen, fosfor, dan kalium sehingga sangat bernilai ekonomis jika difermentasi menjadi pupuk organik.",
    "wrongDiag": {
      "0": "Mencampur kotoran ke air minum menyebarkan penyakit pencernaan mematikan pada unggas.",
      "1": "Pembakaran di dalam kandang akan meracuni unggas dengan asap dan karbon monoksida.",
      "2": "Ruang penyimpanan telur harus steril dan bebas dari kontaminasi kotoran.",
      "4": "Membuang limbah ternak ke sungai mencemari lingkungan dan melanggar hukum lingkungan."
    }
  },
  {
    "id": "PKWU_114",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Peralatan Kandang Pemeliharaan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Peralatan Kandang Pemeliharaan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Peralatan pemanas buatan (brooder) yang dipasang di dalam kandang postal pada masa pemeliharaan DOC selama 2–3 minggu pertama berfungsi untuk...",
    "opts": [
      "Mengusir hama tikus di gudang penyimpanan karung pakan melalui pancaran sinar ultraviolet",
      "Mengeringkan bulir jagung giling yang baru dipanen dari lahan pertanian di sekitar kandang",
      "Mendinginkan suhu tubuh ayam dewasa saat terjadi gelombang panas ekstrem pada siang hari",
      "Menjaga suhu lingkungan kandang tetap hangat dan stabil karena sistem pengaturan suhu tubuh anak ayam belum berfungsi sempurna",
      "Menerangi jalan raya di luar area peternakan agar kendaraan pengangkut pakan tidak tersesat"
    ],
    "ans": 3,
    "whyRight": "DOC belum mampu mengatur suhu tubuhnya sendiri (poikilotermik pada awal kehidupan), sehingga memerlukan pemanas (brooder) pada fase brooding agar tidak kedinginan.",
    "wrongDiag": {
      "0": "Pengendalian hama tikus menggunakan sanitasi gudang dan perangkap, bukan brooder.",
      "1": "Pengeringan jagung dilakukan di area pascapanen pertanian, bukan di dalam kandang.",
      "2": "Brooder berfungsi menghangatkan DOC, bukan mendinginkan ayam dewasa.",
      "4": "Brooder ditempatkan khusus di dalam lingkaran pelindung DOC, bukan penerangan jalan."
    }
  },
  {
    "id": "PKWU_115",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Biosekuriti dan Sanitasi Kandang",
    "topic": "Bab III: Budi Daya Unggas Petelur • Biosekuriti dan Sanitasi Kandang",
    "difficulty": "mudah",
    "passage": "",
    "q": "Penerapan penyemprotan cairan disinfektan pada kendaraan tamu, penyediaan bak celup alas kaki di pintu masuk kandang, serta pembatasan akses orang luar ke area pemeliharaan unggas disebut...",
    "opts": [
      "Karantina pascapanen (penyimpanan telur di dalam lemari pendingin bersuhu rendah)",
      "Hibridisasi genetik (persilangan dua galur ayam ras untuk menghasilkan bibit baru)",
      "Diversifikasi pakan (penggantian jagung giling dengan tepung ikan laut dalam)",
      "Biosekuriti (upaya pencegahan masuk dan menyebarnya bibit penyakit menular ke dalam peternakan)",
      "Inseminasi buatan (penyuntikan sel sperma pejantan ke saluran reproduksi betina)"
    ],
    "ans": 3,
    "whyRight": "Biosekuriti adalah rangkaian tindakan pencegahan (isolasi, kontrol lalu lintas, dan sanitasi) untuk melindungi ternak dari serangan patogen penyakit.",
    "wrongDiag": {
      "0": "Penyimpanan telur dingin adalah penanganan pascapanen produk.",
      "1": "Hibridisasi berkaitan dengan pemuliaan genetik ternak.",
      "2": "Penggantian bahan baku pakan adalah formulasi ransum nutrisi.",
      "4": "Inseminasi buatan adalah teknik reproduksi perkawinan ternak."
    }
  },
  {
    "id": "PKWU_116",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Karakteristik Unggas Air (Itik)",
    "topic": "Bab III: Budi Daya Unggas Petelur • Karakteristik Unggas Air (Itik)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Salah satu ciri khas fisik dan perilaku itik petelur (seperti Itik Tegal atau Itik Mojosari) yang membedakannya dari ayam ras petelur adalah...",
    "opts": [
      "Memiliki jengger merah bergerigi di atas kepala dan mampu bertengger di dahan pohon tinggi",
      "Tidak membutuhkan air sama sekali selama masa pertumbuhan hingga masa bertelur berakhir",
      "Memiliki selaput renang di antara jari kaki, paruh berbentuk sudu pipih, dan menyukai lingkungan berair",
      "Menghasilkan telur bercangkang cokelat tua dengan bintik hitam sebesar telur burung puyuh",
      "Memiliki sayap lebar yang digunakan untuk bermigrasi melintasi samudra setiap musim dingin"
    ],
    "ans": 2,
    "whyRight": "Itik termasuk unggas air (waterfowl) yang dicirikan oleh selaput renang pada kaki, paruh pipih (sudu) untuk menyaring pakan di air/lumpur, dan bulu berlapis minyak.",
    "wrongDiag": {
      "0": "Jengger merah bergerigi dan kebiasaan bertengger adalah ciri khas bangsa ayam.",
      "1": "Itik justru membutuhkan ketersediaan air minum yang lebih banyak dibandingkan ayam.",
      "3": "Telur itik berukuran lebih besar dari telur ayam dan berwarna hijau kebiruan atau putih.",
      "4": "Itik petelur domestik tidak melakukan migrasi jarak jauh."
    }
  },
  {
    "id": "PKWU_117",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Wadah Pengemasan Telur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Wadah Pengemasan Telur",
    "difficulty": "mudah",
    "passage": "",
    "q": "Penggunaan rak telur berlekuk yang terbuat dari bubur kertas daur ulang (egg tray pulp) saat mengemas dan mendistribusikan telur hasil panen bertujuan utama untuk...",
    "opts": [
      "Mengubah warna kerabang telur putih menjadi cokelat tua secara kimiawi dalam dua jam",
      "Mempercepat proses penetasan embrio anak ayam selama berada di dalam bak truk pengiriman",
      "Menggantikan seluruh kebutuhan pendinginan ruangan saat telur disimpan selama satu tahun",
      "Menambah bobot masing-masing butir telur hingga mencapai dua ratus gram per butir",
      "Menahan posisi setiap butir telur secara terpisah dan meredam getaran sehingga mencegah kerabang saling berbenturan dan pecah"
    ],
    "ans": 4,
    "whyRight": "Egg tray memiliki lekukan individual dan bahan berserat empuk yang menjaga telur tetap tegak (ujung tumpul di atas) serta meredam guncangan selama distribusi.",
    "wrongDiag": {
      "0": "Egg tray tidak mengubah pigmen alami kerabang telur.",
      "1": "Telur konsumsi merupakan telur infertil (tidak dibuahi) sehingga tidak dapat menetas.",
      "2": "Egg tray hanya berfungsi melindungi secara mekanis, bukan pengawet suhu.",
      "3": "Kemasan tidak mengubah massa fisik butir telur."
    }
  },
  {
    "id": "PKWU_118",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Manajemen Pakan Bertahap",
    "topic": "Bab III: Budi Daya Unggas Petelur • Manajemen Pakan Bertahap",
    "difficulty": "menengah",
    "passage": "Seorang peternak pemula memberikan pakan fase Layer (berkalsium tinggi) kepada kelompok anak ayam petelur yang baru berusia 4 minggu karena stok pakan Starter di gudang habis. Beberapa minggu kemudian, banyak anak ayam mengalami gangguan fungsi ginjal dan pertumbuhan kerangka tubuhnya terhambat.",
    "q": "Berdasarkan prinsip nutrisi unggas petelur, mengapa pemberian pakan Layer pada anak ayam umur 4 minggu menimbulkan dampak negatif tersebut?",
    "opts": [
      "Kandungan kalsium yang terlalu tinggi pada pakan Layer memberatkan kerja ginjal anak ayam yang belum bertelur, sementara kadar proteinnya lebih rendah dari kebutuhan pertumbuhan awal",
      "Kandungan air di dalam pakan Layer mencapai sembilan puluh persen sehingga menyebabkan kandang kebanjiran",
      "Ukuran butiran pakan Layer terlalu mikroskopis sehingga tidak dapat terlihat oleh mata anak ayam umur empat minggu",
      "Pakan Layer sama sekali tidak mengandung energi karbohidrat sehingga anak ayam mengalami pembekuan darah",
      "Pakan Layer mengandung racun pembasmi serangga yang hanya aman dikonsumsi oleh ayam berusia di atas dua tahun"
    ],
    "ans": 0,
    "whyRight": "Anak ayam umur 4 minggu membutuhkan protein tinggi (sekitar 18–20%) untuk pembentukan jaringan dan kalsium rendah (±1%). Pakan Layer berkalsium tinggi (±3,5–4%) memicu pengendapan kalsium di ginjal anak ayam.",
    "wrongDiag": {
      "1": "Pakan kering komersial memiliki kadar air rendah (sekitar 12–13%).",
      "2": "Justru butiran pakan Layer berbentuk crumble/mash lebih kasar dibanding pakan starter.",
      "3": "Pakan Layer tetap mengandung sumber energi seperti jagung dan dedak.",
      "4": "Pakan Layer tidak mengandung racun serangga, melainkan kelebihan mineral kalsium bagi anak ayam."
    }
  },
  {
    "id": "PKWU_119",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Perencanaan Kandang",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Perencanaan Kandang",
    "difficulty": "menengah",
    "passage": "Peternak merancang bangunan kandang ayam petelur di daerah dataran rendah tropis yang bersuhu hangat. Pemilik memutuskan membangun kandang sistem terbuka (open house) dengan arah membujur dari Timur ke Barat serta atap model monitor (bercelah di puncak).",
    "q": "Pertimbangan agroklimatologis utama di balik orientasi bangunan Timur–Barat dan desain atap monitor tersebut adalah...",
    "opts": [
      "Menghalangi seluruh aliran angin masuk ke dalam kandang agar kadar gas amonia tetap terperangkap di dalam ruangan",
      "Meminimalkan paparan sinar matahari langsung masuk ke sisi samping kandang pada pagi dan sore hari sekaligus memperlancar sirkulasi udara panas keluar melalui celah atap",
      "Memudahkan burung liar dari luar masuk ke dalam kandang melalui celah atap untuk berbagi pakan dengan ayam",
      "Memastikan seluruh permukaan lantai kandang terkena sinar matahari terik sepanjang siang agar ayam tidak perlu minum air",
      "Menghemat biaya pembuatan fondasi karena bangunan yang membujur Timur–Barat tidak memerlukan tiang penyangga"
    ],
    "ans": 1,
    "whyRight": "Arah Timur–Barat mencegah sinar matahari pagi/sore menyorot langsung ke tubuh ayam (yang memicu heat stress), sedangkan atap monitor membuang udara panas dan amonia ke atas.",
    "wrongDiag": {
      "0": "Sirkulasi udara justru harus lancar untuk membuang amonia dan panas tubuh unggas.",
      "2": "Celah atap monitor tetap dilengkapi kawat ram agar burung liar pembawa penyakit tidak masuk.",
      "3": "Paparan matahari terik langsung di dalam kandang justru menyebabkan heat stress dan kematian ayam.",
      "4": "Orientasi bangunan tidak menghilangkan kebutuhan struktur tiang penyangga."
    }
  },
  {
    "id": "PKWU_120",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pengendalian Stres dan Kanibalisme",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pengendalian Stres dan Kanibalisme",
    "difficulty": "menengah",
    "passage": "Pada sebuah kandang koloni ayam petelur usia 14 minggu, peternak mendapati beberapa ekor ayam mengalami luka berdarah di bagian pangkal ekor dan punggung akibat saling mematuk satu sama lain.",
    "q": "Faktor pemicu utama perilaku kanibalisme pada unggas tersebut dan tindakan penanganan terpadu yang paling tepat adalah...",
    "opts": [
      "Dipicu oleh suhu kandang yang terlalu sejuk; solusinya menyalakan sepuluh pemanas brooder bersuhu tinggi di siang hari",
      "Dipicu oleh ukuran telur yang terlalu besar; solusinya memaksa ayam bertelur dua kali lebih cepat dengan menyuntikkan antibiotik",
      "Dipicu oleh kepadatan kandang berlebih, cahaya terlalu terang, atau defisiensi mineral/asam amino; solusinya mengurangi kepadatan, meredupkan pencahayaan, memperbaiki nutrisi pakan, serta melakukan pemotongan ujung paruh (debeaking) secara hati-hati",
      "Dipicu oleh warna tempat pakan yang biru; solusinya mengecat seluruh bulu ayam dengan warna hitam pekat",
      "Dipicu oleh pemberian air minum bersih setiap hari; solusinya menghentikan pasokan air selama tiga hari berturut-turut"
    ],
    "ans": 2,
    "whyRight": "Kanibalisme (feather pecking) pada ayam dipicu stres akibat kandang terlalu padat, cahaya menyilaukan, panas, atau kekurangan nutrien. Penanganannya meliputi pengaturan kepadatan, intensitas cahaya, nutrisi, dan debeaking.",
    "wrongDiag": {
      "0": "Suhu terlalu panas (heat stress) justru memicu agresivitas ayam, bukan suhu sejuk.",
      "1": "Ayam umur 14 minggu belum memasuki masa bertelur dan antibiotik bukan pemicu telur.",
      "3": "Mengecat bulu ayam menyebabkan keracunan kimia dan stres berat.",
      "4": "Menghentikan air minum justru memperparah stres dan menyebabkan kematian massal."
    }
  },
  {
    "id": "PKWU_121",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Produktivitas Hen Day Production",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Produktivitas Hen Day Production",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam mengevaluasi performa harian peternakan ayam petelur, peternak menghitung rasio antara jumlah butir telur yang dipanen pada hari tersebut dibagi dengan jumlah populasi ayam yang hidup di kandang pada hari yang sama, lalu dikalikan 100%. Indikator teknis ini dikenal sebagai...",
    "opts": [
      "Feed Conversion Ratio (FCR) yang membandingkan berat pakan dengan berat daging karkas",
      "Mortality Rate yang menghitung persentase kematian unggas selama satu siklus pemeliharaan",
      "Hatchability Rate yang mengukur persentase telur tetas yang berhasil menetas di mesin inkubator",
      "Break Even Point (BEP) yang menentukan titik impas penjualan telur di pasar tradisional",
      "Hen Day Production (HDP) yang mengukur tingkat produktivitas harian populasi ayam yang ada"
    ],
    "ans": 4,
    "whyRight": "Hen Day Production (HDP) = (Jumlah telur hari ini / Jumlah ayam hidup hari ini) x 100%, merupakan tolok ukur utama efisiensi produksi harian ayam petelur.",
    "wrongDiag": {
      "0": "FCR mengukur efisiensi konversi pakan terhadap output produksi (kg telur atau kg daging).",
      "1": "Mortality Rate adalah angka kematian ternak.",
      "2": "Hatchability adalah daya tetas telur fertil pada usaha pembibitan.",
      "3": "BEP adalah indikator keuangan titik impas biaya dan pendapatan."
    }
  },
  {
    "id": "PKWU_122",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Penanganan Pascapanen & Penyimpanan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Penanganan Pascapanen & Penyimpanan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Pada saat menyusun telur bersih ke dalam rak penyimpanan (egg tray) maupun saat menyimpan di lemari pendingin, posisi peletakan butir telur yang paling tepat secara anatomis agar kualitas kuning telur tetap berada di tengah dan daya simpannya lebih lama adalah...",
    "opts": [
      "Diletakkan dalam posisi tidur mendatar bertumpuk lima lapis tanpa sekat",
      "Diletakkan terbalik secara acak di dalam karung plastik kedap udara di bawah sinar matahari",
      "Bagian ujung runcing berada di atas dan bagian ujung tumpul menghadap ke bawah",
      "Bagian ujung tumpul berada di atas dan bagian ujung runcing menghadap ke bawah",
      "Direndam di dalam baskom berisi air sabun hangat sepanjang masa penyimpanan"
    ],
    "ans": 3,
    "whyRight": "Kantung udara (air cell) berada di bagian ujung tumpul telur. Meletakkan ujung tumpul di atas mencegah kantung udara tertekan isi telur sehingga posisi kuning telur tetap stabil di tengah dan tidak cepat rusak.",
    "wrongDiag": {
      "0": "Menumpuk tanpa sekat menyebabkan telur mudah retak dan pecah.",
      "1": "Sinar matahari dan karung plastik mempercepat penguapan serta pembusukan telur.",
      "2": "Jika ujung tumpul di bawah, tekanan isi telur merusak kantung udara dan mempercepat pembusukan.",
      "4": "Merendam telur dalam air melarutkan lapisan kutikula pelindung pori kerabang sehingga bakteri mudah masuk."
    }
  },
  {
    "id": "PKWU_123",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pemilihan Jenis Unggas Sesuai Lahan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pemilihan Jenis Unggas Sesuai Lahan",
    "difficulty": "menengah",
    "passage": "Seorang wirausaha muda di daerah pedesaan yang memiliki lahan pekarangan tidak terlalu luas, modal awal terbatas, namun memiliki akses pasar yang kuat ke pedagang kuliner sate dan penyedia paket gizi anak sekolah ingin memulai budi daya unggas petelur dengan perputaran modal tercepat.",
    "q": "Jenis unggas petelur yang paling tepat dipilih berdasarkan kondisi modal, lahan, dan target pasar tersebut adalah...",
    "opts": [
      "Ayam hutan liar yang tingkat produksinya sangat rendah dan dilindungi peraturan konservasi",
      "Burung puyuh petelur karena membutuhkan luas kandang minimal, modal bibit lebih terjangkau, dan mulai bertelur pada umur sekitar 42 hari",
      "Burung unta afrika yang membutuhkan padang rumput seluas beberapa hektare untuk berlari",
      "Ayam ras petelur skala sepuluh ribu ekor yang membutuhkan investasi gudang pakan otomatis berbiaya miliaran rupiah",
      "Angsa putih karena membutuhkan kolam air luas dan baru mulai bertelur setelah berumur lebih dari satu tahun"
    ],
    "ans": 1,
    "whyRight": "Burung puyuh sangat cocok untuk lahan sempit dan modal terbatas, memiliki siklus produksi sangat cepat (mulai bertelur umur ~6 minggu), dan telurnya diminati pasar kuliner maupun gizi.",
    "wrongDiag": {
      "0": "Ayam hutan tidak produktif untuk usaha telur komersial.",
      "2": "Burung unta membutuhkan lahan sangat luas dan investasi tinggi.",
      "3": "Skala 10.000 ekor tidak sesuai dengan kondisi modal awal terbatas dan lahan sempit.",
      "4": "Angsa membutuhkan lahan/kolam luas dan masa tunggu produksi yang lama."
    }
  },
  {
    "id": "PKWU_124",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pengendalian Penyakit & Vaksinasi",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pengendalian Penyakit & Vaksinasi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam program pemeliharaan kesehatan unggas petelur, pemberian vaksin (seperti vaksin ND/Tetelo dan AI/Flu Burung) dilakukan pada saat unggas dalam kondisi sehat, sedangkan antibiotik hanya diberikan atas petunjuk dokter hewan ketika terjadi infeksi bakteri. Alasan ilmiah di balik prinsip ini adalah...",
    "opts": [
      "Pemberian vaksin setiap hari membuat ukuran telur ayam membesar menjadi seukuran telur bebek",
      "Vaksin berisi bibit penyakit yang dilemahkan/dimatikan untuk merangsang pembentukan antibodi pencegahan, sedangkan pemberian antibiotik sembarangan memicu resistensi bakteri dan residu pada telur",
      "Antibiotik dapat mempercepat pertumbuhan bulu ayam sehingga tidak memerlukan pemanas brooder lagi",
      "Vaksin hanya diberikan pada ayam yang sudah mati agar tidak menularkan virus ke kandang tetangga",
      "Vaksin berfungsi sebagai pengganti jagung dan dedak apabila harga pakan pabrik sedang mengalami kenaikan"
    ],
    "ans": 1,
    "whyRight": "Vaksinasi bersifat preventif (membentuk kekebalan tubuh terhadap virus), sedangkan antibiotik bersifat kuratif terhadap infeksi bakteri dan harus dibatasi penggunaannya agar tidak meninggalkan residu kimia dalam telur.",
    "wrongDiag": {
      "0": "Vaksinasi menjaga kesehatan ternak, tidak mengubah ukuran genetik telur.",
      "2": "Antibiotik tidak menggantikan fungsi pengaturan suhu pemanas brooder.",
      "3": "Vaksinasi hanya efektif diberikan pada ternak yang sehat untuk membentuk kekebalan.",
      "4": "Vaksin bukan sumber nutrisi energi maupun protein."
    }
  },
  {
    "id": "PKWU_125",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Sumber Daya Manusia (Man)",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Sumber Daya Manusia (Man)",
    "difficulty": "menengah",
    "passage": "",
    "q": "Keberhasilan usaha budi daya unggas petelur tidak hanya ditentukan oleh kualitas bibit dan pakan, tetapi juga oleh ketelitian tenaga kerja kandang (operator). Kebiasaan pengamatan harian yang wajib dilakukan operator setiap pagi saat memberi pakan adalah...",
    "opts": [
      "Memeriksa nafsu makan, kondisi kotoran, suara pernapasan ayam, kelancaran aliran air minum (nipple), serta mencatat angka kematian dan produksi telur",
      "Memberikan pakan sisa dapur rumah tangga yang sudah berjamur demi menghemat biaya pakan konsentrat",
      "Menyalakan musik bervolume keras di dalam kandang agar ayam terbiasa dengan kebisingan kendaraan bermotor",
      "Mengganti seluruh susunan kandang battery setiap minggu agar ayam tidak merasa bosan dengan pemandangan",
      "Membiarkan ayam yang tampak lesu dan berdiare tetap berada satu sangkar dengan ayam sehat selama sebulan"
    ],
    "ans": 0,
    "whyRight": "Pengamatan harian (daily inspection) terhadap nafsu makan, feses, suara napas, dan ketersediaan air minum mendeteksi gejala penyakit lebih dini sebelum mewabah.",
    "wrongDiag": {
      "1": "Pakan berjamur mengandung mikotoksin (aflatoksin) yang mematikan unggas.",
      "2": "Suara bising ekstrem memicu stres akut yang langsung menurunkan produksi telur.",
      "3": "Memindahkan posisi kandang terus-menerus membuat ayam stres dan menghentikan proses bertelur.",
      "4": "Ayam sakit harus segera dipisahkan ke kandang karantina agar tidak menulari populasi sehat."
    }
  },
  {
    "id": "PKWU_126",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Perencanaan Usaha Budi Daya",
    "topic": "Bab III: Budi Daya Unggas Petelur • Perencanaan Usaha Budi Daya",
    "difficulty": "menengah",
    "passage": "",
    "q": "Sebelum memulai pembangunan kandang unggas petelur di dekat kawasan permukiman penduduk, langkah perencanaan legal dan sosial yang wajib ditempuh oleh calon wirausaha adalah...",
    "opts": [
      "Mengalirkan seluruh air pencucian kandang ke selokan perumahan warga tanpa melalui bak penampungan",
      "Membangun kandang secara diam-diam pada malam hari tanpa sepengetahuan ketua RT maupun perangkat desa",
      "Menumpuk karung kotoran ayam tepat di samping pagar rumah tetangga sebagai batas wilayah",
      "Mengurus izin lingkungan/persetujuan warga sekitar, memastikan jarak aman kandang dari permukiman, serta menyiapkan sistem pengelolaan limbah dan pengendalian lalat",
      "Menolak seluruh dialog dengan masyarakat sekitar karena usaha peternakan dianggap bebas dari aturan tata ruang"
    ],
    "ans": 3,
    "whyRight": "Kepatuhan terhadap perizinan lingkungan (HO/izin warga), jarak aman permukiman, dan manajemen limbah/lalat mencegah konflik sosial dan penutupan paksa usaha.",
    "wrongDiag": {
      "0": "Pembuangan limbah ke selokan umum mencemari lingkungan permukiman.",
      "1": "Membangun tanpa izin lingkungan berisiko tinggi menimbulkan protes dan penutupan usaha.",
      "2": "Menumpuk limbah di dekat rumah tetangga memicu bau amonia dan penyebaran lalat.",
      "4": "Usaha peternakan wajib mematuhi peraturan tata ruang dan lingkungan daerah."
    }
  },
  {
    "id": "PKWU_127",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Kualitas Kerabang Telur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Kualitas Kerabang Telur",
    "difficulty": "menengah",
    "passage": "Pada bulan kelima masa produksi, seorang peternak menemukan peningkatan jumlah telur yang kerabangnya tipis, mudah retak saat diambil, bahkan beberapa butir keluar tanpa cangkang kapur sama sekali.",
    "q": "Berdasarkan analisis fisiologi dan nutrisi unggas petelur, penyebab paling mungkin dari fenomena tersebut dan solusinya adalah...",
    "opts": [
      "Ayam terlalu sering mendengarkan suara kicauan burung liar di luar area peternakan",
      "Kandang dibersihkan terlalu sering sehingga ayam kehilangan bakteri penguat cangkang",
      "Kekurangan asupan kalsium, fosfor, atau vitamin D3 dalam ransum pakan serta cekaman panas (heat stress); solusinya menambahkan grit batu kapur/tepung tulang dan memperbaiki ventilasi kandang",
      "Kelebihan pemberian air minum bersih sehingga seluruh cangkang telur larut di dalam saluran reproduksi",
      "Ukuran lubang tempat pakan terlalu lebar sehingga ayam memakan pakan terlalu cepat"
    ],
    "ans": 2,
    "whyRight": "Kerabang telur tersusun terutama atas kalsium karbonat. Kekurangan kalsium, fosfor, vitamin D3, atau gangguan penyerapan akibat stres panas menyebabkan cangkang tipis/lunak.",
    "wrongDiag": {
      "0": "Kicauan burung kecil bukan penyebab defisiensi mineral pembentuk cangkang.",
      "1": "Kebersihan kandang mencegah infeksi saluran reproduksi (seperti IB/EDS) yang merusak cangkang.",
      "3": "Air minum bersih justru membantu metabolisme dan mencegah heat stress.",
      "4": "Kecepatan makan tidak menyebabkan hilangnya cangkang kapur."
    }
  },
  {
    "id": "PKWU_128",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Strategi Pemasaran Telur Konsumsi",
    "topic": "Bab III: Budi Daya Unggas Petelur • Strategi Pemasaran Telur Konsumsi",
    "difficulty": "menengah",
    "passage": "",
    "q": "Telur merupakan produk pangan segar yang memiliki batas kesegaran optimal sekitar 14–21 hari pada suhu ruang. Strategi distribusi pemasaran yang paling efektif bagi peternak skala menengah agar perputaran kas cepat dan tidak terjadi penumpukan stok telur lama adalah...",
    "opts": [
      "Membangun kontrak pasokan rutin mingguan dengan agen telur, toko kelontong, usaha roti/kue, serta katering lokal menggunakan prinsip FIFO (First In, First Out)",
      "Menimbun seluruh hasil panen telur selama dua bulan di gudang tertutup untuk menunggu harga naik tinggi",
      "Menjual telur hanya satu kali setahun pada saat menjelang hari raya keagamaan",
      "Mencampur telur yang baru dipanen hari ini dengan telur sisa bulan lalu di dalam satu peti yang sama",
      "Mengirimkan telur dalam bentuk curah tanpa wadah ke pasar luar pulau melalui kapal barang lambat"
    ],
    "ans": 0,
    "whyRight": "Pemasaran produk segar membutuhkan kontrak pelanggan rutin dan penerapan sistem FIFO (telur yang lebih dulu dipanen dijual lebih dulu) agar kesegaran tetap terjaga.",
    "wrongDiag": {
      "1": "Menimbun telur segar selama dua bulan di suhu ruang akan membuat telur busuk dan tidak laku.",
      "2": "Ayam bertelur setiap hari sehingga panen dan penjualan harus dilakukan secara berkelanjutan.",
      "3": "Mencampur telur baru dan lama merusak kepercayaan pembeli.",
      "4": "Pengiriman tanpa wadah dan lambat akan memecahkan dan membusukkan telur."
    }
  },
  {
    "id": "PKWU_129",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pencahayaan pada Ayam Petelur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pencahayaan pada Ayam Petelur",
    "difficulty": "menengah",
    "passage": "",
    "q": "Selain fungsi penerangan untuk makan, manajemen pencahayaan (lighting program) menggunakan lampu di kandang ayam petelur dewasa sangat memengaruhi produktivitas karena...",
    "opts": [
      "Lampu kandang berfungsi menggantikan kebutuhan oksigen bagi sistem pernapasan ayam di malam hari",
      "Rangsangan cahaya merangsang kelenjar hipofisis otak unggas untuk memproduksi hormon reproduksi (FSH dan LH) yang memicu proses ovulasi pembentukan telur",
      "Cahaya terang selama 24 jam penuh tanpa henti membuat ayam tidak pernah merasa lapar sepanjang hidupnya",
      "Cahaya lampu neon mampu memasak putih telur di dalam tubuh ayam sebelum dikeluarkan",
      "Sinar lampu mengubah pigmen bulu ayam cokelat menjadi putih bersih dalam waktu semalam"
    ],
    "ans": 1,
    "whyRight": "Fotoperiodisme (durasi pencahayaan sekitar 16 jam/hari pada fase layer) merangsang saraf optik dan hipotalamus menghasilkan hormon reproduksi yang mengatur ritme bertelur.",
    "wrongDiag": {
      "0": "Kebutuhan oksigen dipenuhi oleh sirkulasi ventilasi udara, bukan cahaya lampu.",
      "2": "Pencahayaan 24 jam tanpa gelap justru memicu stres; ayam tetap butuh fase gelap untuk istirahat.",
      "3": "Cahaya lampu tidak memasak isi telur di dalam tubuh ternak.",
      "4": "Warna bulu ditentukan oleh faktor genetik."
    }
  },
  {
    "id": "PKWU_130",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pemilihan Lokasi Peternakan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pemilihan Lokasi Peternakan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam menentukan lokasi pembangunan kandang budi daya unggas petelur komersial, aspek topografi, sumber air, dan akses jalan harus diperhitungkan secara cermat. Kombinasi syarat lokasi yang paling ideal adalah...",
    "opts": [
      "Bersebelahan langsung dengan rumah sakit umum dan sekolah dasar tanpa pembatas tembok",
      "Lahan cekungan bekas rawa yang tergenang air setiap musim hujan agar mudah membuang kotoran ternak",
      "Lahan lebih tinggi dari sekitarnya agar bebas banjir, tersedia sumber air bersih sepanjang tahun, memiliki akses jalan untuk kendaraan pengangkut pakan/telur, serta jauh dari pemukiman padat",
      "Berada tepat di tengah pusat perbelanjaan kota agar pembeli dapat langsung memetik telur dari kandang",
      "Berada di puncak tebing terjal tanpa akses jalan kendaraan roda empat maupun jaringan listrik"
    ],
    "ans": 2,
    "whyRight": "Lokasi peternakan yang ideal harus bebas banjir, memiliki pasokan air bersih kontinu, aksesibilitas logistik pakan/panen yang baik, dan memenuhi jarak aman biosekuriti.",
    "wrongDiag": {
      "0": "Bersebelahan dengan fasilitas publik menimbulkan gangguan bau, lalat, dan risiko kesehatan.",
      "1": "Lahan tergenang banjir sangat rawan penyakit dan merusak struktur kandang.",
      "3": "Pusat kota melanggar tata ruang dan berisiko tinggi penyebaran penyakit zoonosis.",
      "4": "Tanpa akses kendaraan dan listrik, distribusi pakan dan operasional kandang akan lumpuh."
    }
  },
  {
    "id": "PKWU_131",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Sanitasi Tempat Minum Otomatis",
    "topic": "Bab III: Budi Daya Unggas Petelur • Sanitasi Tempat Minum Otomatis",
    "difficulty": "menengah",
    "passage": "",
    "q": "Banyak peternak modern beralih dari tempat minum tabung manual ke sistem nipple drinker (pipa air minum otomatis bertutup pentil) di kandang ayam petelur. Keunggulan higienis utama dari sistem nipple drinker adalah...",
    "opts": [
      "Membuat ukuran kandang menjadi tiga kali lebih luas tanpa menambah bangunan fisik",
      "Sistem ini tidak perlu pernah dibersihkan maupun diperiksa tekanan airnya selama sepuluh tahun",
      "Pipa nipple drinker secara otomatis mengubah air sumur biasa menjadi pakan pelet berprotein tinggi",
      "Ayam tidak perlu lagi meminum air karena kebutuhan cairan dipenuhi melalui penyerapan udara",
      "Air minum tetap tertutup di dalam pipa sehingga bebas dari kontaminasi debu, pakan jatuh, dan kotoran ayam, serta menjaga lantai kandang tetap kering"
    ],
    "ans": 4,
    "whyRight": "Nipple drinker mengalirkan air hanya saat dipatuk ayam, sehingga air tetap steril dari kotoran/debu, menghemat air, dan mencegah lantai/kotoran di bawah kandang menjadi basah (yang memicu amonia).",
    "wrongDiag": {
      "0": "Peralatan minum tidak mengubah luas fisik bangunan kandang.",
      "1": "Pipa air tetap wajib dibilas (flushing) secara berkala agar tidak tersumbat lumut atau endapan vitamin.",
      "2": "Nipple drinker hanya mengalirkan air/vitamin cair, bukan pakan padat.",
      "3": "Ayam tetap minum secara aktif dengan mematuk ujung nipple."
    }
  },
  {
    "id": "PKWU_132",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Diversifikasi Produk Pascapanen",
    "topic": "Bab III: Budi Daya Unggas Petelur • Diversifikasi Produk Pascapanen",
    "difficulty": "menengah",
    "passage": "",
    "q": "Pada saat panen raya atau ketika terdapat sejumlah telur yang bentuknya terlalu kecil/terlalu besar sehingga kurang diminati pasar eceran segar, langkah pengolahan pascapanen yang dapat dilakukan peternak untuk meningkatkan nilai tambah ekonomi adalah...",
    "opts": [
      "Menyimpan telur tersebut di bawah terik matahari selama seminggu agar ukurannya memuai menjadi besar",
      "Membuang seluruh telur berukuran kecil ke tempat pembuangan sampah akhir bersama plastik kemasan",
      "Mengecat kerabang telur menggunakan cat minyak berwarna emas agar terlihat seperti kerajinan logam",
      "Mencampurkan telur mentah ke dalam karung pupuk kompos tanpa mengolahnya menjadi pangan",
      "Mengolah telur menjadi produk olahan awetan seperti telur asin, telur pindang, atau menyuplai telur pecah segar higienis (liquid egg) ke industri roti lokal"
    ],
    "ans": 4,
    "whyRight": "Telur yang utuh namun ukurannya di luar standar grade utama tetap bergizi tinggi dan dapat diolah menjadi telur asin, pindang, atau bahan baku industri kue.",
    "wrongDiag": {
      "0": "Panas matahari justru membusukkan isi telur, bukan membesarkannya.",
      "1": "Membuang telur yang masih layak konsumsi menimbulkan kerugian finansial dan pemborosan pangan.",
      "2": "Cat minyak beracun dan merusak fungsi telur sebagai bahan pangan.",
      "3": "Mengolahnya menjadi produk pangan memberikan nilai jual jauh lebih tinggi."
    }
  },
  {
    "id": "PKWU_133",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Faktor Penentu Keberhasilan DOC",
    "topic": "Bab III: Budi Daya Unggas Petelur • Faktor Penentu Keberhasilan DOC",
    "difficulty": "menengah",
    "passage": "Pada minggu pertama kedatangan 1.000 ekor DOC di kandang brooding, peternak mengamati bahwa seluruh anak ayam bergerombol berdesakan tepat di bawah titik lampu pemanas dan mencicit keras terus-menerus.",
    "q": "Berdasarkan perilaku penyebaran DOC di dalam lingkaran brooder, kondisi lingkungan yang sedang terjadi dan tindakan koreksi yang tepat adalah...",
    "opts": [
      "Pencahayaan kandang terlalu redup; peternak harus mengganti lampu pemanas dengan lampu berwarna biru gelap",
      "Sirkulasi angin terlalu lambat; peternak harus membuka seluruh tirai kandang agar angin malam masuk bebas",
      "Suhu ruang brooding terlalu panas ekstrem; peternak harus mematikan seluruh pemanas dan menyiram lantai dengan air es",
      "Suhu ruang brooding terlalu dingin; peternak harus menambah daya/jumlah pemanas serta memeriksa kerapatan tirai penahan angin kandang",
      "Anak ayam sudah kekenyangan; peternak harus mengangkat seluruh tempat pakan dan air minum selama dua hari"
    ],
    "ans": 3,
    "whyRight": "Perilaku DOC bergerombol tepat di bawah sumber panas adalah indikator klasik kedinginan. Jika kepanasan, DOC menjauh ke tepi lingkaran; jika nyaman, DOC menyebar merata.",
    "wrongDiag": {
      "0": "Bergerombol di bawah pemanas menunjukkan kebutuhan panas, bukan kurang cahaya.",
      "1": "Membuka seluruh tirai pada malam hari akan membuat DOC semakin kedinginan dan mati.",
      "2": "Jika terlalu panas, DOC akan menjauhi pemanas dengan sayap terkulai dan terengah-engah (panting).",
      "4": "DOC membutuhkan akses pakan dan minum secara terus-menerus pada fase awal."
    }
  },
  {
    "id": "PKWU_134",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Keunggulan Budi Daya Itik Petelur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Keunggulan Budi Daya Itik Petelur",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam praktiknya, banyak peternak rakyat di daerah pedesaan yang memiliki area persawahan luas memilih membudidayakan itik petelur (sistem gembala maupun semi-intensif) dibandingkan ayam ras petelur karena...",
    "opts": [
      "Itik tidak membutuhkan pakan maupun air minum sepanjang hidupnya sehingga biaya produksinya nol rupiah",
      "Itik memiliki daya tahan tubuh lebih kuat terhadap beberapa penyakit unggas, mampu memanfaatkan pakan lokal/sisa panen sawah, serta telurnya bernilai jual tinggi untuk bahan baku telur asin",
      "Itik mampu menghasilkan sepuluh butir telur setiap hari dari satu ekor induk",
      "Kandang itik tidak pernah menghasilkan kotoran sehingga tidak memerlukan pembersihan lantai",
      "Telur itik memiliki cangkang yang terbuat dari logam keras sehingga tidak pernah pecah saat jatuh"
    ],
    "ans": 1,
    "whyRight": "Itik petelur memiliki adaptasi baik terhadap pakan lokal (dedak, keong, ikan rucah), daya tahan relatif kuat, dan permintaan pasar telur asin yang stabil.",
    "wrongDiag": {
      "0": "Itik tetap memerlukan ransum pakan seimbang untuk mencapai produksi telur optimal.",
      "2": "Secara biologis seekor unggas maksimal menghasilkan sekitar 1 butir telur per hari.",
      "3": "Kotoran itik justru lebih basah sehingga membutuhkan manajemen alas kandang yang baik.",
      "4": "Kerabang telur itik tersusun atas kalsium karbonat dan tetap dapat pecah jika terbentur."
    }
  },
  {
    "id": "PKWU_135",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Evaluasi Efisiensi Konversi Pakan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Evaluasi Efisiensi Konversi Pakan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Seorang peternak ayam petelur mencatat bahwa untuk menghasilkan 100 kg telur, ayam-ayamnya menghabiskan 220 kg pakan, sedangkan peternak tetangganya menghabiskan 270 kg pakan untuk menghasilkan 100 kg telur dengan kualitas yang sama. Berdasarkan data perbandingan tersebut, kesimpulan yang paling tepat adalah...",
    "opts": [
      "Nilai FCR tidak memiliki pengaruh apa pun terhadap besarnya laba bersih usaha budi daya unggas petelur",
      "Peternak kedua memiliki performa usaha lebih baik karena mampu menghabiskan stok pakan gudang lebih cepat",
      "Peternak pertama mengalami kerugian besar karena ayam-ayamnya kekurangan asupan pakan harian",
      "Peternak pertama memiliki nilai Feed Conversion Ratio (FCR) lebih rendah (2,20) yang berarti penggunaan pakannya jauh lebih efisien dan menguntungkan",
      "Peternak kedua harus menambah jumlah pakan yang tercecer di lantai agar angka FCR meningkat menjadi 4,00"
    ],
    "ans": 3,
    "whyRight": "FCR = Jumlah Pakan Dikonsumsi / Berat Telur Dihasilkan. Semakin kecil angka FCR (2,20 dibanding 2,70), semakin sedikit pakan yang dibutuhkan untuk menghasilkan 1 kg telur sehingga biaya produksi lebih hemat.",
    "wrongDiag": {
      "0": "Karena pakan menyumbang 60–70% biaya, efisiensi FCR adalah penentu utama laba peternakan.",
      "1": "Menghabiskan lebih banyak pakan untuk output yang sama justru menunjukkan pemborosan biaya.",
      "2": "Output telur tetap sama 100 kg, artinya kebutuhan nutrisi ayam terpenuhi secara efisien.",
      "4": "Pakan tercecer adalah pemborosan yang memperburuk angka FCR."
    }
  },
  {
    "id": "PKWU_136",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Perhitungan Produksi & Pendapatan Harian",
    "topic": "Bab III: Budi Daya Unggas Petelur • Perhitungan Produksi & Pendapatan Harian",
    "difficulty": "sulit",
    "passage": "Sebuah peternakan ayam ras petelur memiliki populasi awal 2.000 ekor ayam siap bertelur (fase layer). Pada bulan ke-4 masa produksi, tercatat tingkat kematian kumulatif sebesar 2%, sedangkan tingkat produktivitas harian (Hen Day Production / HDP) dari ayam yang hidup mencapai 85%. Rata-rata berat 1 butir telur adalah 60 gram (sekitar 16,67 butir per kg), dengan harga jual telur di tingkat kandang sebesar Rp26.000,00 per kg.",
    "q": "Berapakah perkiraan total bobot panen telur harian dan penerimaan kotor penjualan telur per hari pada peternakan tersebut?",
    "opts": [
      "Total panen 96,00 kg telur per hari dengan penerimaan kotor sebesar Rp2.496.000,00 per hari",
      "Total panen 99,96 kg telur per hari dengan penerimaan kotor sebesar Rp2.598.960,00 per hari",
      "Total panen 117,60 kg telur per hari dengan penerimaan kotor sebesar Rp3.057.600,00 per hari",
      "Total panen 85,00 kg telur per hari dengan penerimaan kotor sebesar Rp2.210.000,00 per hari",
      "Total panen 102,00 kg telur per hari dengan penerimaan kotor sebesar Rp2.652.000,00 per hari"
    ],
    "ans": 1,
    "whyRight": "Ayam hidup = 2.000 - (2% x 2.000) = 1.960 ekor. Jumlah butir telur/hari = 85% x 1.960 = 1.666 butir. Total bobot = 1.666 x 60 gram = 99.960 gram = 99,96 kg. Penerimaan kotor = 99,96 kg x Rp26.000 = Rp2.598.960,00.",
    "wrongDiag": {
      "0": "96,00 kg salah dalam perkalian persentase HDP.",
      "2": "117,60 kg keliru karena menganggap seluruh 1.960 ekor bertelur 100%.",
      "3": "85,00 kg tidak memperhitungkan jumlah populasi dan berat rata-rata telur 60 gram.",
      "4": "102,00 kg (1.700 butir) keliru karena menghitung HDP 85% dari 2.000 ekor tanpa dikurangi 2% mortalitas."
    }
  },
  {
    "id": "PKWU_137",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Efisiensi FCR & Laba",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Efisiensi FCR & Laba",
    "difficulty": "sulit",
    "passage": "Pada populasi 1.500 ekor ayam petelur dewasa, rata-rata konsumsi pakan adalah 115 gram per ekor per hari dengan harga pakan Rp7.200,00 per kg. Produksi telur harian mencapai 80% (1.200 butir/hari) dengan berat rata-rata 60 gram per butir (72 kg telur/hari) dan harga jual Rp25.500,00 per kg. Biaya operasional non-pakan (listrik, vitamin, tenaga kerja, penyusutan kandang) adalah Rp320.000,00 per hari.",
    "q": "Berapakah nilai Feed Conversion Ratio (FCR) harian dan laba bersih harian yang diperoleh peternakan tersebut?",
    "opts": [
      "Nilai FCR sebesar 2,40 dan laba bersih harian sebesar Rp274.000,00",
      "Nilai FCR sebesar 2,40 dan mengalami kerugian harian sebesar Rp146.000,00",
      "Nilai FCR sebesar 2,15 dan laba bersih harian sebesar Rp350.000,00",
      "Nilai FCR sebesar 2,40 dan laba bersih harian sebesar Rp594.000,00",
      "Nilai FCR sebesar 1,92 dan laba bersih harian sebesar Rp412.000,00"
    ],
    "ans": 0,
    "whyRight": "Total pakan = 1.500 x 0,115 kg = 172,5 kg/hari. FCR = 172,5 kg / 72 kg = 2,3958 ≈ 2,40. Biaya pakan = 172,5 x Rp7.200 = Rp1.242.000,00. Total biaya = Rp1.242.000 + Rp320.000 = Rp1.562.000,00. Penerimaan = 72 kg x Rp25.500 = Rp1.836.000,00. Laba bersih = Rp1.836.000 - Rp1.562.000 = Rp274.000,00.",
    "wrongDiag": {
      "1": "Peternakan memperoleh laba positif, bukan kerugian.",
      "2": "FCR 2,15 tidak sesuai dengan rasio 172,5 kg / 72 kg.",
      "3": "Rp594.000,00 adalah margin di atas biaya pakan sebelum dikurangi biaya operasional non-pakan Rp320.000,00.",
      "4": "FCR 1,92 salah menghitung pembagian berat pakan dan telur."
    }
  },
  {
    "id": "PKWU_138",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Evaluasi Penurunan Produksi Mendadak",
    "topic": "Bab III: Budi Daya Unggas Petelur • Evaluasi Penurunan Produksi Mendadak",
    "difficulty": "sulit",
    "passage": "Sebuah peternakan ayam petelur mengalami penurunan produksi (HDP) secara tiba-tiba dari 86% menjadi 62% dalam waktu 4 hari, disertai kerabang telur yang tampak pucat, kasar, dan sebagian lembek, meskipun suhu lingkungan normal dan pasokan pakan tidak berubah.",
    "q": "Berdasarkan gejala klinis dan karakter kerusakan telur tersebut, diagnosis manajemen kesehatan ternak yang paling tepat dan langkah penanganannya adalah...",
    "opts": [
      "Indikasi ayam mengalami kelebihan berat badan akibat terlalu banyak tidur; kurangi porsi pakan hingga tersisa sepuluh persen dari kebutuhan normal",
      "Indikasi kekurangan cahaya matahari malam hari; pasang lampu sorot berdaya tinggi selama dua puluh empat jam nonstop",
      "Indikasi infeksi virus saluran reproduksi seperti Egg Drop Syndrome (EDS) atau Infectious Bronchitis (IB); lakukan isolasi kandang ketat, peningkatan biosekuriti disinfeksi, pemberian multivitamin penguat imun, serta konsultasi dokter hewan",
      "Indikasi jumlah telur di dalam tubuh ayam sudah habis permanen; segera jual seluruh ayam yang baru berumur enam bulan sebagai ayam afkir",
      "Indikasi warna dinding kandang kurang cerah; cat ulang seluruh sangkar battery menggunakan cat minyak berbau menyengat saat ayam berada di dalam"
    ],
    "ans": 2,
    "whyRight": "Penurunan HDP drastis disertai kerabang pucat, kasar, atau tanpa cangkang (shell-less) pada pakan yang normal merupakan gejala khas infeksi virus saluran reproduksi (EDS-76 / IB).",
    "wrongDiag": {
      "0": "Mengurangi pakan hingga 10% akan menyebabkan kematian massal akibat kelaparan.",
      "1": "Pencahayaan 24 jam nonstop memperparah stres dan menurunkan imunitas ternak.",
      "3": "Ayam umur 6 bulan baru memasuki puncak masa bertelur, bukan masa afkir.",
      "4": "Bau cat minyak di dalam kandang justru meracuni sistem pernapasan unggas."
    }
  },
  {
    "id": "PKWU_139",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Keputusan Afkir (Culling)",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Keputusan Afkir (Culling)",
    "difficulty": "sulit",
    "passage": "Pada bulan ke-19 masa produksi, rata-rata HDP sekelompok 1.000 ekor ayam petelur turun menjadi 54% (menghasilkan 32,4 kg telur/hari dengan harga jual Rp25.000,00/kg), sementara biaya pakan dan operasional harian mencapai Rp920.000,00/hari. Di sisi lain, harga jual ayam afkir hidup saat ini sedang tinggi sebesar Rp42.000,00 per ekor.",
    "q": "Berdasarkan analisis ekonomi peternakan, keputusan manajerial yang paling rasional diambil oleh peternak adalah...",
    "opts": [
      "Menurunkan harga jual telur menjadi Rp10.000,00 per kg agar kerugian harian semakin besar dan cepat menutup modal",
      "Menghentikan pemberian pakan sama sekali namun tetap membiarkan ayam di kandang selama tiga bulan",
      "Mempertahankan populasi ayam tersebut selama dua tahun lagi dengan harapan produktivitasnya akan naik kembali menjadi sembilan puluh persen",
      "Menyembelih seluruh ayam lalu membuang karkasnya ke lahan kosong tanpa dimanfaatkan secara ekonomis",
      "Segera melakukan afkir (culling) menyeluruh untuk menjual ayam hidup senilai Rp42.000.000,00 guna modal peremajaan pullet baru karena operasional harian sudah mengalami kerugian Rp110.000,00 per hari"
    ],
    "ans": 4,
    "whyRight": "Penerimaan harian = 32,4 kg x Rp25.000 = Rp810.000,00, sedangkan biaya harian = Rp920.000,00 (rugi Rp110.000/hari). Karena secara biologis ayam tua tidak akan naik lagi produksinya dan harga ayam afkir sedang tinggi, menjual afkir (Rp42 juta) untuk peremajaan bibit adalah keputusan paling menguntungkan.",
    "wrongDiag": {
      "0": "Menurunkan harga telur memperbesar kerugian operasional.",
      "1": "Menghentikan pakan melanggar kesejahteraan hewan dan menyebabkan kematian ternak.",
      "2": "Secara fisiologis, produktivitas ayam petelur tua terus menurun seiring bertambahnya umur.",
      "3": "Ayam petelur afkir memiliki nilai ekonomi tinggi sebagai bahan pangan olahan daging ayam."
    }
  },
  {
    "id": "PKWU_140",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Perbandingan Bibit DOC vs Pullet",
    "topic": "Bab III: Budi Daya Unggas Petelur • Perbandingan Bibit DOC vs Pullet",
    "difficulty": "sulit",
    "passage": "Seorang wirausaha peternakan baru memiliki fasilitas kandang battery siap pakai dan modal kerja yang cukup, namun belum memiliki pengalaman memelihara masa brooding anak ayam (DOC) yang berisiko kematian tinggi. Ia mempertimbangkan membeli bibit ayam dara siap bertelur (Pullet umur 16 minggu) meskipun harga per ekornya jauh lebih mahal dibanding DOC.",
    "q": "Evaluasi strategis atas keputusan memulai usaha menggunakan Pullet umur 16 minggu dibandingkan DOC umur 1 hari adalah...",
    "opts": [
      "Sangat tepat bagi peternak pemula karena memangkas risiko kematian fase kritis brooding, mempercepat arus kas masuk (mulai bertelur dalam 3–4 minggu), serta langsung memanfaatkan kandang battery tanpa perlu kandang postal",
      "Sangat tepat karena pullet umur 16 minggu tidak memerlukan pakan maupun vaksinasi lanjutan hingga masa afkir",
      "Tidak tepat karena pullet umur 16 minggu membutuhkan waktu tiga tahun lagi sebelum dapat menghasilkan telur pertama",
      "Sangat merugikan karena ayam yang dibeli pada fase pullet tidak akan pernah mampu bertelur seumur hidupnya",
      "Tidak tepat karena pullet hanya dapat dipelihara di kolam air terbuka bersama itik dan angsa"
    ],
    "ans": 0,
    "whyRight": "Membeli pullet (ayam dara umur 16–18 minggu) mengurangi risiko teknis fase starter/grower, menghemat investasi kandang postal/brooder, dan mempercepat titik balik modal karena ayam segera bertelur.",
    "wrongDiag": {
      "1": "Pullet tetap membutuhkan pakan layer dan program vaksinasi booster/pemeliharaan.",
      "2": "Ayam ras petelur mulai bertelur pada umur sekitar 18–20 minggu, bukan 3 tahun.",
      "3": "Pullet adalah fase remaja siap bertelur yang tingkat produktivitasnya sama dengan DOC yang dibesarkan.",
      "4": "Pullet ayam ras dipelihara di kandang battery darat, bukan kolam air."
    }
  },
  {
    "id": "PKWU_141",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Optimasi Formulasi Pakan Lokal",
    "topic": "Bab III: Budi Daya Unggas Petelur • Optimasi Formulasi Pakan Lokal",
    "difficulty": "sulit",
    "passage": "Kenaikan harga pakan konsentrat pabrikan sebesar 15% menekan margin keuntungan peternak itik petelur. Untuk menjaga keseimbangan nutrisi (protein minimal 17% dan energi cukup) tanpa mengorbankan produksi telur, peternak menyusun ransum campuran (self-mixing) memanfaatkan bahan baku lokal melimpah di daerah pesisir.",
    "q": "Kombinasi bahan pakan lokal dan tindakan pengolahan yang paling tepat untuk menjaga kualitas ransum itik petelur adalah...",
    "opts": [
      "Mengganti seluruh komponen pakan dengan serbuk gergaji kayu dan potongan kertas kardus bekas agar biaya pakan turun drastis",
      "Memberikan garam dapur murni sebanyak lima puluh persen dari total berat ransum harian",
      "Mengombinasikan jagung giling (sumber energi), dedak padi halus, tepung ikan rucah/keong sawah yang telah direbus-dikeringkan (sumber protein hewani), serta tepung cangkang kerang (sumber kalsium)",
      "Menggunakan dedak padi kasar yang sudah tengik dan berjamur karena harganya paling murah di penggilingan",
      "Memberikan keong sawah mentah dalam jumlah besar tanpa perebusan sehingga parasit cacing masuk ke saluran pencernaan itik"
    ],
    "ans": 2,
    "whyRight": "Ransum self-mixing yang baik harus menyeimbangkan sumber energi (jagung, dedak halus), protein hewani/nabati yang aman (ikan/keong matang), dan mineral kalsium (tepung kerang/kapur).",
    "wrongDiag": {
      "0": "Serbuk gergaji dan kardus tidak dapat dicerna unggas dan tidak mengandung nutrisi.",
      "1": "Kelebihan garam dapur menyebabkan keracunan air (salt toxicity) dan kematian unggas.",
      "3": "Dedak tengik dan berjamur mengandung mikotoksin yang menurunkan produksi telur dan merusak hati.",
      "4": "Keong mentah berisiko membawa parasit trematoda dan bakteri patogen."
    }
  },
  {
    "id": "PKWU_142",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Manajemen Ventilasi & Gas Amonia",
    "topic": "Bab III: Budi Daya Unggas Petelur • Manajemen Ventilasi & Gas Amonia",
    "difficulty": "sulit",
    "passage": "Pada musim hujan dengan kelembapan udara tinggi, bagian bawah kandang battery ayam petelur mengeluarkan bau amonia menyengat yang menyebabkan mata pekerja pedih dan beberapa ayam mengalami pembengkakan kelopak mata serta gangguan pernapasan kronis (CRD).",
    "q": "Analisis penyebab terpadu dan rangkaian solusi teknis yang paling efektif untuk mengatasi masalah amonia kandang tersebut adalah...",
    "opts": [
      "Amonia disebabkan oleh warna atap seng yang mengilap; solusinya membongkar seluruh atap kandang saat hujan turun",
      "Amonia muncul karena ayam terlalu sering berkokok di pagi hari; solusinya menutup seluruh lubang ventilasi kandang dengan terpal plastik kedap udara",
      "Amonia adalah vitamin alami yang memperkuat paru-paru ayam; solusinya membiarkan kotoran menumpuk hingga menyentuh lantai sangkar",
      "Amonia terbentuk dari penguraian asam urat kotoran oleh bakteri pada kondisi lembap; solusinya memperbaiki kebocoran pipa air/talang hujan, menaburkan kapur dolomit/zeolit pada penampung kotoran, serta menambah kipas sirkulasi udara",
      "Amonia berasal dari kandungan kalsium di dalam kerabang telur; solusinya menghentikan seluruh pemberian mineral kalsium pada pakan"
    ],
    "ans": 3,
    "whyRight": "Kadar air tinggi (dari kebocoran nipple atau tampias hujan) mempercepat bakteri menguraikan kotoran menjadi gas amonia (NH3). Mengeringkan kotoran, menabur zeolit/kapur, dan memperlancar ventilasi menekan amonia secara efektif.",
    "wrongDiag": {
      "0": "Membongkar atap saat hujan membuat seluruh kandang basah dan memperparah amonia.",
      "1": "Menutup rapat ventilasi dengan terpal justru memerangkap gas amonia hingga kadar mematikan.",
      "2": "Gas amonia bersifat iritan dan beracun bagi saluran pernapasan unggas maupun manusia.",
      "4": "Amonia berasal dari kotoran unggas, bukan dari kalsium cangkang telur."
    }
  },
  {
    "id": "PKWU_143",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Harga Pokok Produksi Telur",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Harga Pokok Produksi Telur",
    "difficulty": "sulit",
    "passage": "Seorang peternak burung puyuh memelihara 3.000 ekor puyuh petelur. Setiap hari puyuh mengonsumsi 66 kg pakan seharga Rp8.000,00/kg, ditambah biaya tenaga kerja, listrik, vitamin, dan penyusutan kandang sebesar Rp192.000,00/hari. Produksi telur harian mencapai 2.400 butir (HDP 80%) dengan berat rata-rata 10 gram per butir (24 kg/hari).",
    "q": "Berapakah Harga Pokok Produksi (HPP) telur puyuh per kilogram dan per butir pada peternakan tersebut?",
    "opts": [
      "HPP sebesar Rp25.000,00 per kilogram atau setara dengan Rp250,00 per butir telur puyuh",
      "HPP sebesar Rp30.000,00 per kilogram atau setara dengan Rp3.000,00 per butir telur puyuh",
      "HPP sebesar Rp35.000,00 per kilogram atau setara dengan Rp350,00 per butir telur puyuh",
      "HPP sebesar Rp30.000,00 per kilogram atau setara dengan Rp300,00 per butir telur puyuh",
      "HPP sebesar Rp22.000,00 per kilogram atau setara dengan Rp220,00 per butir telur puyuh"
    ],
    "ans": 3,
    "whyRight": "Biaya pakan harian = 66 kg x Rp8.000 = Rp528.000,00. Total biaya harian = Rp528.000 + Rp192.000 = Rp720.000,00. HPP per kg = Rp720.000 / 24 kg = Rp30.000,00/kg. HPP per butir = Rp720.000 / 2.400 butir = Rp300,00/butir.",
    "wrongDiag": {
      "0": "Rp25.000,00/kg salah menjumlahkan total biaya harian.",
      "1": "Rp3.000,00 per butir salah meletakkan koma desimal (1 kg berisi 100 butir telur puyuh).",
      "2": "Rp35.000,00/kg adalah perkiraan harga jual setelah ditambah laba, bukan HPP.",
      "4": "Rp22.000,00/kg hanya menghitung biaya pakan (Rp528.000 / 24 kg) tanpa biaya operasional Rp192.000,00."
    }
  },
  {
    "id": "PKWU_144",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Pengendalian Cekaman Panas (Heat Stress)",
    "topic": "Bab III: Budi Daya Unggas Petelur • Pengendalian Cekaman Panas (Heat Stress)",
    "difficulty": "sulit",
    "passage": "Pada musim kemarau panjang, suhu lingkungan di dalam kandang mencapai 35°C pada siang hari. Ayam petelur tampak membuka paruh sambil bernapas cepat (panting), sayap direntangkan, konsumsi pakan turun drastis, dan ukuran telur mengecil.",
    "q": "Rangkaian intervensi manajemen kandang dan nutrisi yang paling tepat untuk menanggulangi cekaman panas (heat stress) tersebut adalah...",
    "opts": [
      "Meningkatkan kepadatan ayam di dalam setiap petak kandang battery agar saling berimpitan menahan panas",
      "Menutup seluruh ventilasi udara kandang dengan plastik hitam agar angin siang tidak masuk",
      "Menggeser jadwal pemberian pakan utama ke pagi hari lebih awal dan sore/malam hari saat suhu sejuk, menambahkan elektrolit dan vitamin C dalam air minum dingin, serta memasang kipas angin dan kabut air (cooling pad/sprinkler atap)",
      "Menambahkan lemak mentah dalam jumlah sangat tinggi pada pakan siang hari untuk meningkatkan panas metabolisme tubuh",
      "Mengurangi pasokan air minum pada siang hari agar ayam tidak mengeluarkan banyak keringat"
    ],
    "ans": 2,
    "whyRight": "Saat heat stress, proses pencernaan menghasilkan panas metabolik (heat increment). Memberi pakan saat suhu sejuk (pagi/sore), menyediakan air sejuk bervitamin C/elektrolit, dan pendinginan evaporatif menurunkan risiko kematian.",
    "wrongDiag": {
      "0": "Menambah kepadatan justru memperparah akumulasi panas tubuh di dalam kandang.",
      "1": "Menutup ventilasi memerangkap udara panas di dalam ruangan.",
      "3": "Meningkatkan panas metabolisme di siang hari justru mempercepat kematian akibat heat stroke.",
      "4": "Unggas tidak memiliki kelenjar keringat dan sangat bergantung pada air minum dingin untuk melepas panas melalui panting."
    }
  },
  {
    "id": "PKWU_145",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Integrasi Usaha Hulu-Hilir Peternakan",
    "topic": "Bab III: Budi Daya Unggas Petelur • Integrasi Usaha Hulu-Hilir Peternakan",
    "difficulty": "sulit",
    "passage": "Sebuah kelompok tani ternak itik petelur beranggotakan 15 peternak memiliki total populasi 6.000 ekor itik dengan produksi 4.200 butir telur per hari. Selama ini mereka menjual telur mentah kepada tengkulak dengan harga fluktuatif dan margin tipis.",
    "q": "Strategi penguatan rantai nilai (value chain) agribisnis yang paling komprehensif untuk meningkatkan pendapatan berkelanjutan kelompok ternak tersebut adalah...",
    "opts": [
      "Menghentikan produksi telur selama enam bulan setiap tahun untuk menunggu harga telur mentah naik dua kali lipat",
      "Menjual seluruh 6.000 ekor itik produktif sekaligus dan membagi uangnya untuk konsumsi pribadi anggota",
      "Mengimpor telur asin dari luar negeri untuk dikemas ulang menggunakan label kelompok tani desa",
      "Membubarkan kelompok tani agar setiap peternak bersaing menjatuhkan harga jual telur mentah di pasar yang sama",
      "Membentuk unit pengolahan bersama untuk memproduksi telur asin beragam varian rasa (original, bakar, panggang) berizin PIRT dengan kemasan suvenir khas daerah, sekaligus memproduksi pakan campuran mandiri secara kolektif"
    ],
    "ans": 4,
    "whyRight": "Integrasi hulu (pengadaan pakan kolektif menekan HPP) dan hilir (pengolahan telur asin bernilai tambah tinggi dengan kemasan menarik) meningkatkan margin keuntungan dan stabilitas harga.",
    "wrongDiag": {
      "0": "Ternak hidup tidak dapat dihentikan produksinya secara musiman tanpa memeliharanya.",
      "1": "Menjual seluruh ternak produktif menghentikan sumber pendapatan berkelanjutan.",
      "2": "Mengimpor produk luar mematikan produktivitas budi daya anggota kelompok sendiri.",
      "3": "Persaingan internal antarpeternak justru merugikan semua anggota."
    }
  },
  {
    "id": "PKWU_146",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Analisis Dampak Lingkungan & Sirkular",
    "topic": "Bab III: Budi Daya Unggas Petelur • Analisis Dampak Lingkungan & Sirkular",
    "difficulty": "sulit",
    "passage": "Sebuah peternakan ayam petelur modern berkapasitas 10.000 ekor ingin menerapkan konsep pertanian sirkular (circular agriculture) dan ramah lingkungan untuk menghilangkan keluhan bau dari warga desa sekitar sekaligus menciptakan sumber pendapatan tambahan.",
    "q": "Rancangan sistem pengelolaan limbah terpadu yang paling efektif mewujudkan tujuan tersebut adalah...",
    "opts": [
      "Mencampurkan kotoran ayam dengan solar bekas lalu membakarnya di area terbuka setiap malam",
      "Mengolah kotoran ayam melalui budi daya maggot Black Soldier Fly (BSF) sebagai sumber protein pakan alternatif serta mengomposkan sisa kasgot dan kotoran kering menjadi pupuk organik komersial",
      "Menyemprotkan parfum ruangan beraroma bunga ke tumpukan kotoran tanpa melakukan pengeringan maupun pengolahan",
      "Membuang seluruh telur pecah dan bangkai ayam ke saluran irigasi persawahan warga",
      "Menggali lubang sedalam dua meter di pinggir sungai dan menimbun seluruh kotoran basah tanpa penutup setiap hari"
    ],
    "ans": 1,
    "whyRight": "Biokonversi limbah organik peternakan menggunakan larva BSF menghasilkan protein tinggi untuk campuran pakan sekaligus residu kompos (kasgot) berkualitas tinggi dan bebas bau.",
    "wrongDiag": {
      "0": "Pembakaran dengan solar mencemari udara dengan zat beracun.",
      "2": "Parfum tidak menghentikan proses pembusukan anaerob penghasil gas amonia.",
      "3": "Membuang bangkai ke irigasi menyebarkan wabah penyakit ke lingkungan sekitar.",
      "4": "Menimbun kotoran basah di pinggir sungai mencemari air tanah dan aliran sungai."
    }
  },
  {
    "id": "PKWU_147",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Evaluasi Kualitas Telur Pascapanen",
    "topic": "Bab III: Budi Daya Unggas Petelur • Evaluasi Kualitas Telur Pascapanen",
    "difficulty": "sulit",
    "passage": "Dalam pemeriksaan kualitas internal telur menggunakan alat peneropong cahaya (candling) sebelum dikirim ke jaringan hotel berbintang, petugas penyortir menemukan beberapa butir telur memiliki rongga udara (air cell) yang sangat lebar serta kuning telur yang mudah bergeser ke tepi saat diputar.",
    "q": "Interpretasi teknis dari temuan peneropongan (candling) tersebut dan keputusan distribusi yang tepat adalah...",
    "opts": [
      "Telur tersebut sudah mengalami penurunan kesegaran (telur lama) akibat penguapan air dan pengenceran putih telur; harus dipisahkan dari grade hotel dan segera disalurkan untuk konsumsi cepat",
      "Telur tersebut harus disimpan selama satu bulan lagi di suhu ruang agar rongga udaranya kembali menyusut",
      "Telur tersebut memiliki kandungan kalsium sepuluh kali lipat lebih tinggi dibandingkan telur normal",
      "Telur tersebut merupakan telur super segar yang baru keluar dari tubuh ayam lima menit sebelumnya",
      "Telur tersebut mengandung dua ekor anak ayam kembar yang siap menetas dalam waktu dua puluh empat jam"
    ],
    "ans": 0,
    "whyRight": "Semakin lama telur disimpan, air menguap melalui pori cangkang sehingga rongga udara membesar dan ikatan kalaza melemah (kuning telur bergeser). Telur lama tidak layak untuk standar hotel berbintang.",
    "wrongDiag": {
      "1": "Penyimpanan lebih lama justru membuat rongga udara semakin melebar dan telur membusuk.",
      "2": "Kandungan kalsium berada di cangkang, tidak ditunjukkan oleh melebarnya rongga udara.",
      "3": "Telur yang baru keluar memiliki rongga udara sangat kecil (kedalaman < 3 mm) dan kuning telur kokoh di tengah.",
      "4": "Rongga udara lebar menandakan umur simpan, bukan embrio kembar."
    }
  },
  {
    "id": "PKWU_148",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Perencanaan Kapasitas & Investasi Kandang",
    "topic": "Bab III: Budi Daya Unggas Petelur • Perencanaan Kapasitas & Investasi Kandang",
    "difficulty": "sulit",
    "passage": "Seorang wirausaha merencanakan usaha budi daya 1.200 ekor ayam ras petelur. Setiap unit kandang battery standar berisi 4 petak (masing-masing petak diisi 2 ekor ayam, sehingga 1 unit menampung 8 ekor ayam) dengan harga Rp320.000,00 per unit battery. Selain itu, biaya pembuatan bangunan naungan kandang dan instalasi pipa minum otomatis adalah Rp28.000.000,00.",
    "q": "Berapakah jumlah unit kandang battery yang dibutuhkan dan total biaya investasi sarana kandang tersebut?",
    "opts": [
      "Dibutuhkan 120 unit kandang battery dengan total biaya investasi sarana kandang sebesar Rp66.400.000,00",
      "Dibutuhkan 300 unit kandang battery dengan total biaya investasi sarana kandang sebesar Rp124.000.000,00",
      "Dibutuhkan 150 unit kandang battery dengan total biaya investasi sarana kandang sebesar Rp48.000.000,00",
      "Dibutuhkan 150 unit kandang battery dengan total biaya investasi sarana kandang sebesar Rp76.000.000,00",
      "Dibutuhkan 200 unit kandang battery dengan total biaya investasi sarana kandang sebesar Rp92.000.000,00"
    ],
    "ans": 3,
    "whyRight": "Jumlah unit battery = 1.200 ekor / 8 ekor per unit = 150 unit. Biaya kandang battery = 150 x Rp320.000 = Rp48.000.000,00. Total investasi sarana kandang = Rp48.000.000 + Rp28.000.000 = Rp76.000.000,00.",
    "wrongDiag": {
      "0": "120 unit hanya mampu menampung 960 ekor ayam.",
      "1": "300 unit keliru karena menghitung 4 ekor per unit, bukan 8 ekor per unit.",
      "2": "Rp48.000.000,00 hanya biaya sangkar battery tanpa bangunan naungan dan instalasi pipa Rp28.000.000,00.",
      "4": "200 unit melebihi kebutuhan populasi 1.200 ekor."
    }
  },
  {
    "id": "PKWU_149",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Manajemen Pencatatan (Recording)",
    "topic": "Bab III: Budi Daya Unggas Petelur • Manajemen Pencatatan (Recording)",
    "difficulty": "sulit",
    "passage": "Dalam manajemen peternakan unggas petelur modern, buku catatan harian kandang (recording) mencatat populasi harian, konsumsi pakan, mortalitas, perlakuan vaksin/obat, serta jumlah dan berat telur panen. Apabila grafik recording menunjukkan konsumsi pakan stabil normal, mortalitas nol, namun persentase HDP turun bertahap dari 88% menjadi 74% dalam dua minggu pada ayam berumur 38 minggu:",
    "q": "Dugaan teknis paling logis yang perlu segera diaudit oleh manajer peternakan berdasarkan analisis data recording tersebut adalah...",
    "opts": [
      "Kemungkinan terjadinya kebocoran/kehilangan telur saat pemanenan atau penurunan kualitas nutrisi pakan (kadar protein aktual di bawah standar) karena kondisi fisik ayam sehat dan nafsu makan normal",
      "Ayam mengalami kehilangan nafsu makan total sehingga tempat pakan tidak pernah berkurang sama sekali",
      "Kandang battery mengalami kelebihan populasi karena setiap petak diisi lima puluh ekor ayam dewasa",
      "Seluruh populasi ayam mengalami kematian mendadak akibat banjir bandang yang merendam seluruh bangunan kandang",
      "Pemanas brooder di kandang anak ayam mengalami kerusakan sehingga DOC mati kedinginan"
    ],
    "ans": 0,
    "whyRight": "Ketika ayam sehat, mortalitas nol, dan konsumsi pakan normal tetapi HDP turun tajam pada umur puncak produksi (38 minggu), penyebabnya mengarah pada kualitas nutrisi pakan (protein/energi rendah) atau kebocoran pengawasan panen.",
    "wrongDiag": {
      "1": "Data mencatat konsumsi pakan tetap stabil normal.",
      "2": "Kepadatan mendadak tanpa penambahan populasi tidak mungkin terjadi secara tiba-tiba.",
      "3": "Data mencatat mortalitas nol, sehingga tidak terjadi kematian mendadak.",
      "4": "Ayam berumur 38 minggu adalah fase layer dewasa, bukan DOC brooding."
    }
  },
  {
    "id": "PKWU_150",
    "bab": "Bab III: Budi Daya Unggas Petelur",
    "topik": "Strategi Stabilisasi Arus Kas Peternak",
    "topic": "Bab III: Budi Daya Unggas Petelur • Strategi Stabilisasi Arus Kas Peternak",
    "difficulty": "sulit",
    "passage": "Usaha budi daya ayam ras petelur dari fase DOC membutuhkan masa pemeliharaan tanpa penjualan telur selama kurang lebih 18–20 minggu pertama (fase starter dan grower), sementara pengeluaran pakan, vaksin, dan tenaga kerja berjalan terus setiap hari.",
    "q": "Strategi perencanaan keuangan yang paling tepat agar usaha tidak kehabisan modal kerja sebelum masa panen telur pertama tiba adalah...",
    "opts": [
      "Menjual separuh bangunan kandang pada minggu ke-15 agar memperoleh uang tunai untuk membeli vitamin",
      "Menyiapkan cadangan modal kerja (working capital) yang mencukupi seluruh kebutuhan pakan dan operasional hingga umur 22 minggu sejak awal perencanaan, serta tidak menggunakan modal kerja untuk belanja aset tidak produktif",
      "Menghentikan pemberian pakan pada minggu ke-10 hingga minggu ke-18 karena ayam belum menghasilkan telur untuk dijual",
      "Menggunakan seluruh modal kerja yang ada untuk membangun kantor administrasi mewah di depan jalan raya sebelum membeli pakan",
      "Meminjam dana harian dengan bunga sepuluh persen per minggu untuk membeli pakan saat ayam berumur empat belas minggu"
    ],
    "ans": 1,
    "whyRight": "Perencanaan modal kerja (working capital) dalam budi daya petelur wajib mengcover seluruh biaya masa pemeliharaan non-produktif (0–20 minggu) hingga arus kas penjualan telur stabil.",
    "wrongDiag": {
      "0": "Menjual aset kandang menghentikan kelangsungan pemeliharaan populasi.",
      "2": "Menghentikan pakan pada fase grower merusak perkembangan organ reproduksi dan mematikan ternak.",
      "3": "Menghabiskan modal kerja untuk bangunan nonproduktif menyebabkan gagal bayar pakan sebelum panen.",
      "4": "Pinjaman berbunga ekstrem akan menghancurkan profitabilitas jangka panjang."
    }
  },
  {
    "id": "PKWU_151",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Tujuan Modifikasi Makanan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Tujuan Modifikasi Makanan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Salah satu tujuan utama dilakukannya inovasi modifikasi pada makanan khas daerah—baik dari segi rasa, bentuk tampilan, maupun teknologi pengemasannya—adalah...",
    "opts": [
      "Membatasi penjualan produk hanya untuk kalangan keluarga pembuatnya tanpa tujuan komersial",
      "Menghilangkan seluruh cita rasa asli daerah agar tidak dikenali lagi oleh masyarakat setempat",
      "Mengurangi tingkat higienitas dan keamanan pangan agar biaya pengolahan menjadi lebih murah",
      "Mempersingkat masa kedaluwarsa makanan menjadi dua jam setelah keluar dari dapur produksi",
      "Meningkatkan daya tarik konsumen, memperpanjang daya simpan produk, serta memperluas jangkauan pemasaran"
    ],
    "ans": 4,
    "whyRight": "Modifikasi makanan khas daerah bertujuan memberi variasi rasa dan bentuk, memperpanjang umur simpan, meningkatkan higienitas, serta menembus segmen pasar yang lebih luas.",
    "wrongDiag": {
      "0": "Modifikasi dilakukan untuk meningkatkan daya saing komersial usaha.",
      "1": "Modifikasi tetap mempertahankan karakter khas daerah sebagai identitas utama produk.",
      "2": "Justru peningkatan higienitas dan keamanan pangan menjadi syarat utama modifikasi modern.",
      "3": "Modifikasi bertujuan memperpanjang daya simpan (keawetan), bukan memperpendeknya."
    }
  },
  {
    "id": "PKWU_152",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Telur Asin Khas Brebes",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Telur Asin Khas Brebes",
    "difficulty": "mudah",
    "passage": "",
    "q": "Makanan khas daerah Brebes, Jawa Tengah yang dibuat dari telur itik melalui proses pemeraman dengan adonan garam dan abu gosok/bata merah sehingga memiliki rasa gurih khas dan mampu bertahan hingga sekitar 30 hari pada suhu ruang adalah...",
    "opts": [
      "Telur asin yang mengalami proses pengawetan alami melalui difusi garam ke dalam telur",
      "Dadih Minangkabau yang difermentasi di dalam ruas tabung bambu segar",
      "Asinan Bogor yang direndam dalam larutan cuka, gula, dan cabai merah",
      "Mochi Sukabumi yang terbuat dari adonan tepung ketan lembut berisi kacang",
      "Fruit leather yang diolah dari bubur buah tropis yang dikeringkan tipis"
    ],
    "ans": 0,
    "whyRight": "Telur asin (ikon kuliner Brebes) memanfaatkan garam untuk menarik kadar air dan menghambat pertumbuhan mikroba sehingga awet hingga ±30 hari pada suhu ruang.",
    "wrongDiag": {
      "1": "Dadih adalah fermentasi susu kerbau khas Sumatera Barat.",
      "2": "Asinan Bogor berbahan dasar sayuran dan buah-buahan.",
      "3": "Mochi adalah kue berbahan tepung ketan khas Sukabumi.",
      "4": "Fruit leather adalah olahan lembaran buah kering."
    }
  },
  {
    "id": "PKWU_153",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Fermentasi Tradisional Dadih",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Fermentasi Tradisional Dadih",
    "difficulty": "mudah",
    "passage": "",
    "q": "Produk pangan tradisional berbahan dasar hewani khas masyarakat Minangkabau, Sumatera Barat yang dihasilkan melalui proses fermentasi alami susu kerbau di dalam tabung bambu segar disebut...",
    "opts": [
      "Dadih yang memiliki tekstur menyerupai yogurt kental kaya probiotik alami",
      "Bandeng presto yang dilunakkan durinya menggunakan panci bertekanan tinggi",
      "Gudeg nangka muda yang dimasak perlahan bersama gula aren dan santan",
      "Rendang kering yang dimasak dengan santan kelapa dan rempah-rempah",
      "Pempek lenjer yang dibuat dari daging ikan tenggiri giling dan tepung sagu"
    ],
    "ans": 0,
    "whyRight": "Dadih adalah pangan fermentasi tradisional khas Minangkabau yang terbuat dari susu kerbau mentah yang difermentasi secara alami dalam ruas bambu.",
    "wrongDiag": {
      "1": "Bandeng presto adalah olahan ikan bandeng khas Semarang.",
      "2": "Gudeg adalah olahan nangka muda khas Yogyakarta.",
      "3": "Rendang adalah olahan daging sapi/kerbau berbumbu rempah dan santan.",
      "4": "Pempek adalah olahan ikan dan sagu khas Palembang."
    }
  },
  {
    "id": "PKWU_154",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Klasifikasi Bahan Pangan Nabati",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Klasifikasi Bahan Pangan Nabati",
    "difficulty": "mudah",
    "passage": "",
    "q": "Mochi Sukabumi, Asinan Bogor, Keripik Tempe Sanan, dan Dodol Garut merupakan contoh produk pengolahan makanan khas daerah yang bahan baku utamanya berasal dari kelompok...",
    "opts": [
      "Bahan pangan hewani yang berasal dari hasil peternakan unggas dan ruminansia",
      "Bahan pangan nabati yang bersumber dari tumbuh-tumbuhan seperti serealia, kacang-kacangan, dan buah",
      "Bahan serat hewan sutra yang dipintal dari kepompong ulat murbei",
      "Bahan polimer sintetis yang diproduksi oleh industri petrokimia modern",
      "Bahan tambang mineral logam yang diekstraksi dari lapisan batuan bumi"
    ],
    "ans": 1,
    "whyRight": "Tepung ketan, sayur/buah, kedelai tempe, dan ketan/buah pada dodol semuanya bersumber dari tanaman sehingga tergolong bahan pangan nabati.",
    "wrongDiag": {
      "0": "Bahan hewani berasal dari hewan seperti daging, telur, susu, dan ikan.",
      "2": "Serat sutra adalah bahan tekstil kerajinan.",
      "3": "Polimer sintetis digunakan untuk kemasan, bukan bahan makanan.",
      "4": "Mineral logam bukan bahan baku makanan."
    }
  },
  {
    "id": "PKWU_155",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Inovasi Produk Fruit Leather",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Inovasi Produk Fruit Leather",
    "difficulty": "mudah",
    "passage": "",
    "q": "Bentuk modifikasi pengolahan buah-buahan lokal (seperti mangga, nanas, atau jambu biji) dengan cara menghaluskan daging buah menjadi bubur, mencetaknya tipis, lalu mengeringkannya hingga menjadi lembaran elastis yang manis dan awet disebut...",
    "opts": [
      "Dadih bambu yang difermentasi menggunakan bakteri asam laktat susu kerbau",
      "Abon sapi pedas yang disuwir halus dan digoreng kering dengan rempah",
      "Fruit leather yang praktis dikemas sebagai camilan sehat berdaya simpan lama",
      "Telur pindang yang direbus bersama daun jambu biji dan kulit bawang merah",
      "Kerupuk rambak yang diolah dari kulit sapi melalui proses penjemuran"
    ],
    "ans": 2,
    "whyRight": "Fruit leather adalah inovasi olahan buah berbentuk lembaran tipis fleksibel dengan kadar air rendah sehingga awet dan mudah dibawa sebagai oleh-oleh.",
    "wrongDiag": {
      "0": "Dadih berbahan dasar susu kerbau, bukan buah-buahan.",
      "1": "Abon sapi adalah olahan daging hewani.",
      "3": "Telur pindang berbahan dasar telur unggas.",
      "4": "Kerupuk rambak berbahan dasar kulit hewan."
    }
  },
  {
    "id": "PKWU_156",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Proses Pasteurisasi Pangan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Proses Pasteurisasi Pangan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pada pengolahan Asinan Bogor maupun minuman sari buah khas daerah dalam kemasan botol, pemanasan produk pada suhu terkontrol sekitar 75°C–80°C selama beberapa menit sebelum ditutup rapat bertujuan untuk...",
    "opts": [
      "Karbonisasi total untuk membakar seluruh kandungan gula dan serat buah menjadi arang hitam",
      "Pasteurisasi guna membunuh mikroorganisme patogen dan pembusuk tanpa merusak cita rasa serta nutrisi alami buah",
      "Penguapan seluruh kandungan air hingga produk berubah menjadi serbuk abu kering",
      "Fermentasi alkohol kadar tinggi untuk mengubah sari buah menjadi bahan bakar mesin",
      "Pembekuan kristal es agar cairan asinan berubah menjadi balok padat sekeras batu"
    ],
    "ans": 1,
    "whyRight": "Pasteurisasi (pemanasan di bawah 100°C, umumnya 75–80°C) efektif menekan jumlah mikroba pembusuk sehingga memperpanjang umur simpan tanpa merusak tekstur dan rasa segar.",
    "wrongDiag": {
      "0": "Pembakaran menjadi arang terjadi pada suhu sangat tinggi, bukan 75–80°C.",
      "2": "Pengeringan menjadi serbuk menggunakan teknik spray drying atau pengeringan penuh.",
      "3": "Pasteurisasi justru menghentikan fermentasi berlebih, bukan menghasilkan alkohol.",
      "4": "Pembekuan terjadi pada suhu di bawah 0°C."
    }
  },
  {
    "id": "PKWU_157",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perizinan Usaha Pangan PIRT",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perizinan Usaha Pangan PIRT",
    "difficulty": "mudah",
    "passage": "",
    "q": "Izin edar resmi yang wajib diurus oleh pelaku usaha pengolahan makanan khas daerah skala industri rumah tangga (UKM) melalui Dinas Kesehatan kabupaten/kota setempat sebagai jaminan keamanan pangan adalah...",
    "opts": [
      "Sertifikat Produksi Pangan Industri Rumah Tangga (SPP-IRT / PIRT)",
      "Surat Izin Mengemudi Umum (SIM B2) untuk kendaraan angkutan berat",
      "Sertifikat Hak Milik (SHM) atas lahan pertanian sawah irigasi teknis",
      "Lisensi Pemeliharaan Pesawat Udara (AMEL) dari otoritas penerbangan sipil",
      "Izin Mendirikan Bangunan (IMB) khusus gedung pencakar langit komersial"
    ],
    "ans": 0,
    "whyRight": "SPP-IRT (Sertifikat Produksi Pangan Industri Rumah Tangga) yang diterbitkan pemerintah daerah melalui Dinas Kesehatan merupakan izin edar wajib bagi produk pangan olahan UKM.",
    "wrongDiag": {
      "1": "SIM B2 adalah izin mengemudikan kendaraan berat di jalan raya.",
      "2": "SHM adalah bukti kepemilikan hak atas tanah.",
      "3": "AMEL adalah lisensi teknisi pesawat udara.",
      "4": "IMB berkaitan dengan perizinan konstruksi bangunan fisik."
    }
  },
  {
    "id": "PKWU_158",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Bentuk Badan Usaha Komanditer (CV)",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Bentuk Badan Usaha Komanditer (CV)",
    "difficulty": "mudah",
    "passage": "",
    "q": "Bentuk badan usaha persekutuan yang didirikan oleh dua orang atau lebih, di mana terdapat sekutu aktif yang menjalankan operasional usaha dan bertanggung jawab penuh serta sekutu pasif yang hanya menyetorkan modal disebut...",
    "opts": [
      "Commanditaire Vennootschap (CV) atau Persekutuan Komanditer",
      "Perusahaan Umum Milik Negara yang seluruh modalnya dikuasai pemerintah pusat",
      "Koperasi Unit Desa yang beranggotakan seluruh warga desa dengan prinsip satu anggota satu suara",
      "Perusahaan Perseorangan yang seluruh modal dan pengurusannya dipegang satu orang",
      "Yayasan Sosial nirlaba yang bergerak khusus di bidang santunan kemanusiaan"
    ],
    "ans": 0,
    "whyRight": "CV (Persekutuan Komanditer) memiliki dua jenis sekutu: sekutu komplementer (aktif mengelola usaha) dan sekutu komanditer (pasif menyetor modal).",
    "wrongDiag": {
      "1": "Perum adalah badan usaha milik negara.",
      "2": "Koperasi berlandaskan asas kekeluargaan dan keanggotaan kolektif.",
      "3": "Perusahaan perseorangan tidak membagi sekutu aktif dan sekutu pasif.",
      "4": "Yayasan adalah badan hukum nirlaba (tidak berorientasi pembagian keuntungan)."
    }
  },
  {
    "id": "PKWU_159",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Rumus Penyusutan Peralatan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Rumus Penyusutan Peralatan",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam perencanaan keuangan usaha pengolahan makanan, biaya penyusutan peralatan dapur (seperti kompor, blender, dan mesin vakum) per bulan dihitung dengan cara...",
    "opts": [
      "Mengalikan harga beli peralatan dengan jumlah karyawan yang bekerja di bagian pemasaran",
      "Mengurangkan total pendapatan kotor penjualan dengan harga jual satu kemasan makanan",
      "Membagi jumlah produksi harian dengan luas ruangan dapur dalam satuan meter persegi",
      "Membagi total nilai investasi pembelian peralatan dengan umur ekonomis pemakaian alat dalam satuan bulan",
      "Menjumlahkan harga bahan baku cabai dan bawang dengan biaya sewa tempat pameran"
    ],
    "ans": 3,
    "whyRight": "Rumus penyusutan garis lurus bulanan: Penyusutan/bulan = Total Investasi Peralatan / Umur Ekonomis (bulan).",
    "wrongDiag": {
      "0": "Jumlah karyawan pemasaran tidak menentukan masa pakai peralatan dapur.",
      "1": "Selisih pendapatan dan harga satuan tidak menghasilkan nilai penyusutan alat.",
      "2": "Luas ruangan tidak digunakan untuk menghitung depresiasi mesin.",
      "4": "Bahan baku dan sewa pameran adalah biaya variabel/promosi, bukan penyusutan alat."
    }
  },
  {
    "id": "PKWU_160",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perhitungan Penerimaan Kotor",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perhitungan Penerimaan Kotor",
    "difficulty": "mudah",
    "passage": "",
    "q": "Total uang yang diterima oleh pelaku usaha pengolahan makanan dari hasil penjualan produk kepada konsumen sebelum dikurangi dengan biaya produksi maupun biaya operasional disebut...",
    "opts": [
      "Pendapatan bersih (net profit) yang siap dibagikan sebagai keuntungan akhir pemilik usaha",
      "Modal kerja awal yang disetorkan oleh sekutu pasif pada saat pendirian usaha",
      "Penyusutan investasi alat yang dialokasikan setiap akhir periode akuntansi",
      "Biaya tetap (fixed cost) yang besarnya tidak dipengaruhi oleh volume produksi harian",
      "Penerimaan kotor (gross revenue) yang diperoleh dari jumlah produk terjual dikalikan harga jual per unit"
    ],
    "ans": 4,
    "whyRight": "Penerimaan kotor (Total Revenue) = Jumlah produk terjual x Harga jual per unit, sebelum dikurangi total biaya.",
    "wrongDiag": {
      "0": "Pendapatan bersih (laba) diperoleh setelah penerimaan kotor dikurangi seluruh total biaya.",
      "1": "Modal awal adalah dana investasi pendirian usaha.",
      "2": "Penyusutan adalah alokasi beban penurunan nilai aset.",
      "3": "Biaya tetap adalah komponen pengeluaran, bukan pemasukan penjualan."
    }
  },
  {
    "id": "PKWU_161",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Klasifikasi Produk Makanan Kering",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Klasifikasi Produk Makanan Kering",
    "difficulty": "mudah",
    "passage": "",
    "q": "Produk makanan khas daerah yang memiliki kadar air sangat rendah sehingga bertekstur renyah, tidak mudah ditumbuhi jamur pada suhu ruang, dan sangat praktis dijadikan buah tangan jarak jauh diklasifikasikan sebagai...",
    "opts": [
      "Produk bahan baku mentah yang belum mengalami proses pemasakan maupun pembumbuan",
      "Produk minuman dingin siap saji seperti es cendol dawet dan es pisang ijo",
      "Produk makanan berkuah segar seperti soto kudus, rawon, dan pempek kapal selam kuah cuko",
      "Produk makanan kering seperti keripik tempe, rengginang, abon, dan dendeng balado",
      "Produk pangan fermentasi basah yang harus selalu disimpan pada suhu beku minus dua puluh derajat"
    ],
    "ans": 3,
    "whyRight": "Makanan kering (kadar air rendah) memiliki aktivitas air (Aw) kecil sehingga mikroba sulit tumbuh dan sangat cocok sebagai produk oleh-oleh tahan lama.",
    "wrongDiag": {
      "0": "Bahan mentah belum mengalami proses pengolahan.",
      "1": "Minuman dingin adalah produk basah cepat basi pada suhu ruang.",
      "2": "Makanan berkuah memiliki kadar air tinggi dan umur simpan sangat singkat.",
      "4": "Produk beku memerlukan rantai dingin (cold chain) khusus selama pengiriman."
    }
  },
  {
    "id": "PKWU_162",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Inovasi Kemasan Rendang Modern",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Inovasi Kemasan Rendang Modern",
    "difficulty": "mudah",
    "passage": "",
    "q": "Modifikasi pengemasan pada produk Rendang khas Minangkabau agar mampu bertahan berbulan-bulan tanpa bahan pengawet kimia serta mudah dibawa oleh jemaah haji maupun wisatawan mancanegara dilakukan dengan teknologi...",
    "opts": [
      "Penyimpanan di dalam keranjang bambu berlubang besar yang terbuka terhadap udara luar",
      "Pembungkusan menggunakan daun pisang segar tanpa pengikat untuk pengiriman kargo udara",
      "Kemasan vakum (hampa udara) berlapis aluminium foil yang disterilisasi secara higienis",
      "Penempatan rendang di dalam gelas plastik terbuka tanpa tutup di bawah sinar matahari",
      "Pengemasan menggunakan kantong kertas koran bekas agar menyerap seluruh minyak bumbu"
    ],
    "ans": 2,
    "whyRight": "Pengemasan vakum (menghilangkan oksigen) dipadukan dengan retort/sterilisasi menghambat oksidasi lemak dan pertumbuhan bakteri aerob sehingga rendang awet berbulan-bulan.",
    "wrongDiag": {
      "0": "Wadah terbuka membuat makanan cepat terkontaminasi debu dan bakteri.",
      "1": "Daun pisang segar cepat layu dan tidak kedap udara untuk pengiriman jarak jauh.",
      "3": "Wadah terbuka di bawah sinar matahari mempercepat ketengikan dan pembusukan.",
      "4": "Kertas koran tidak higienis dan tinta cetak berbahaya bagi kesehatan pangan."
    }
  },
  {
    "id": "PKWU_163",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Tahapan Promosi Bertahap",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Tahapan Promosi Bertahap",
    "difficulty": "mudah",
    "passage": "",
    "q": "Bagi wirausaha pemula di bidang pengolahan makanan khas daerah dimodifikasi yang memiliki anggaran terbatas, langkah awal promosi yang paling efektif untuk menguji respons rasa sekaligus membangun kepercayaan pembeli pertama adalah...",
    "opts": [
      "Membagikan sampel gratis (tester) kepada lingkungan terdekat, mengikuti pertemuan rutin warga/komunitas, serta memanfaatkan media sosial",
      "Menyewa seluruh slot iklan televisi nasional pada jam tayang utama selama enam bulan berturut-turut",
      "Memasang papan reklame raksasa di bandara internasional luar negeri sebelum memiliki dapur produksi",
      "Menutup informasi harga dan komposisi bahan pada kemasan agar pembeli merasa penasaran",
      "Membeli seluruh stok produk pesaing di pasar lalu membuangnya ke sungai agar tidak ada pilihan lain"
    ],
    "ans": 0,
    "whyRight": "Promosi bertahap bagi usaha makanan dimulai dari tester produk (pembuktian rasa langsung), jaringan pertemuan rutin, bazar lokal, dan pemasaran digital media sosial.",
    "wrongDiag": {
      "1": "Iklan TV nasional membutuhkan biaya sangat besar yang tidak sesuai untuk tahap rintisan.",
      "2": "Promosi besar sebelum memiliki fasilitas produksi justru merusak reputasi saat pesanan datang.",
      "3": "Label pangan wajib mencantumkan komposisi, berat bersih, izin PIRT, dan tanggal kedaluwarsa.",
      "4": "Tindakan tersebut tidak etis dan memboroskan modal."
    }
  },
  {
    "id": "PKWU_164",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Komponen Perencanaan Usaha",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Komponen Perencanaan Usaha",
    "difficulty": "mudah",
    "passage": "",
    "q": "Dalam menyusun rencana pendirian usaha (business plan) pengolahan makanan khas daerah, penetapan lokasi dapur produksi yang dekat dengan sumber bahan baku segar, memiliki sumber air bersih, dan mudah dijangkau transportasi termasuk dalam aspek perencanaan...",
    "opts": [
      "Penentuan susunan pengurus organisasi kemasyarakatan tingkat kecamatan",
      "Perhitungan tarif bea cukai ekspor barang tambang mineral mentah",
      "Pembuatan desain seragam olahraga bagi karyawan administrasi kantor",
      "Penyusunan naskah pidato peresmian gedung kesenian daerah",
      "Pemilihan lokasi usaha yang mendukung efisiensi logistik dan standar sanitasi pangan"
    ],
    "ans": 4,
    "whyRight": "Pemilihan lokasi usaha pangan mempertimbangkan kedekatan bahan baku segar, akses transportasi distribusi, ketersediaan air bersih, dan kebersihan lingkungan.",
    "wrongDiag": {
      "0": "Susunan pengurus ormas bukan bagian dari rencana bisnis kuliner.",
      "1": "Bea cukai barang tambang tidak berkaitan dengan lokasi dapur makanan.",
      "2": "Desain seragam olahraga bukan pertimbangan pemilihan lokasi produksi.",
      "3": "Pidato peresmian bukan aspek teknis lokasi usaha."
    }
  },
  {
    "id": "PKWU_165",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pendaftaran Merek Dagang",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pendaftaran Merek Dagang",
    "difficulty": "mudah",
    "passage": "",
    "q": "Pendaftaran merek dagang produk makanan khas daerah dimodifikasi kepada Direktorat Jenderal Kekayaan Intelektual (DJKI) memberikan perlindungan hukum bagi wirausaha berupa...",
    "opts": [
      "Kewenangan untuk melarang seluruh pedagang makanan lain berjualan di wilayah provinsi yang sama",
      "Jaminan bahwa seluruh produk makanan tidak akan pernah basi meskipun disimpan sepuluh tahun",
      "Hak eksklusif untuk menggunakan merek tersebut secara sah dan mencegah pihak lain meniru atau membajak nama merek produknya",
      "Subsidi gratis seluruh bahan baku gula, tepung, dan minyak goreng dari pemerintah selamanya",
      "Pembebasan dari kewajiban mencantumkan tanggal kedaluwarsa pada label kemasan botol"
    ],
    "ans": 2,
    "whyRight": "Pendaftaran merek memberikan perlindungan hukum hak kekayaan intelektual sehingga pemilik merek berhak melarang pihak lain menggunakan merek yang sama/menyerupai untuk produk sejenis.",
    "wrongDiag": {
      "0": "Hak merek hanya melindungi nama/logo merek, bukan memonopoli seluruh perdagangan makanan.",
      "1": "Sertifikat merek adalah perlindungan hukum identitas, bukan teknologi pengawetan fisik.",
      "3": "Pendaftaran merek tidak memberikan subsidi bahan baku gratis.",
      "4": "Pencantuman tanggal kedaluwarsa tetap wajib sesuai peraturan keamanan pangan."
    }
  },
  {
    "id": "PKWU_166",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Modifikasi Mochi Sukabumi",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Modifikasi Mochi Sukabumi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Kue Mochi khas Sukabumi yang secara tradisional hanya berisi adonan kacang tanah manis dan dikemas dalam keranjang bambu kecil kini banyak dimodifikasi oleh wirausaha muda dengan cara...",
    "opts": [
      "Menghilangkan seluruh rasa manis pada isian dan menggantinya dengan garam kasar murni",
      "Membungkus setiap butir mochi menggunakan lembaran seng logam yang dilas rapat",
      "Menyajikan mochi dalam bentuk kuah sup panas bersantan bersama potongan daging sapi",
      "Mengganti bahan utama tepung ketan dengan serbuk semen putih agar teksturnya keras permanen",
      "Menghadirkan beragam isian kekinian seperti cokelat leleh, matcha, keju, dan stroberi serta dikemas dalam kotak modern higienis"
    ],
    "ans": 4,
    "whyRight": "Inovasi Mochi Sukabumi mempertahankan tekstur kenyal tepung ketan khasnya sambil memodifikasi varian isian (matcha, keju, cokelat, buah) dan kemasan modern.",
    "wrongDiag": {
      "0": "Garam murni merusak cita rasa kue tradisional mochi.",
      "1": "Lembaran seng tidak sesuai untuk kemasan pangan maupun kemudahan konsumsi.",
      "2": "Mochi adalah kue camilan kering/semi-basah, bukan lauk sup bersantan.",
      "3": "Semen putih adalah bahan bangunan berbahaya yang beracun jika dikonsumsi."
    }
  },
  {
    "id": "PKWU_167",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pencatatan Penjualan Konsinyasi",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pencatatan Penjualan Konsinyasi",
    "difficulty": "mudah",
    "passage": "",
    "q": "Saat menitipkan produk keripik khas daerah dimodifikasi ke beberapa toko ritel dan pusat oleh-oleh dengan sistem konsinyasi, hal terpenting yang harus dilakukan pemilik usaha pada setiap jadwal kunjungan penagihan adalah...",
    "opts": [
      "Langsung mengambil uang dari laci kasir toko tanpa menghitung sisa stok barang yang ada di rak",
      "Mencocokkan jumlah stok awal, sisa barang di rak, dan barang terjual sesuai nota titip jual serta memeriksa tanggal kedaluwarsa produk di etalase",
      "Tidak pernah membuat nota serah terima barang karena mengandalkan ingatan lisan semata",
      "Menarik seluruh stok barang setiap dua jam sekali sebelum toko sempat membukanya untuk pembeli",
      "Membiarkan produk yang sudah melewati tanggal kedaluwarsa tetap terpajang di etalase agar rak terlihat penuh"
    ],
    "ans": 1,
    "whyRight": "Disiplin pencatatan stok (rekonsiliasi nota titipan vs sisa fisik) dan penarikan produk mendekati kedaluwarsa menjaga akurasi keuangan dan kualitas merek di mata konsumen.",
    "wrongDiag": {
      "0": "Pengambilan uang harus didasarkan pada perhitungan resmi barang terjual.",
      "2": "Tanpa nota tertulis, risiko selisih stok dan sengketa sangat tinggi.",
      "3": "Penarikan terlalu cepat membuat produk tidak sempat terjual.",
      "4": "Produk kedaluwarsa membahayakan konsumen dan merusak citra merek serta toko mitra."
    }
  },
  {
    "id": "PKWU_168",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Strategi Modifikasi Daya Simpan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Strategi Modifikasi Daya Simpan",
    "difficulty": "menengah",
    "passage": "Sebuah usaha kuliner tradisional memproduksi Pempek khas Palembang dan ingin memasarkannya ke konsumen di luar pulau melalui toko daring (marketplace). Kendala utama yang dihadapi adalah pempek rebus biasa cepat berlendir dan basi dalam waktu kurang dari 36 jam pada suhu ruang selama pengiriman ekspedisi.",
    "q": "Kombinasi modifikasi proses pengolahan dan pengemasan yang paling tepat untuk mengatasi masalah distribusi jarak jauh tersebut adalah...",
    "opts": [
      "Mengganti seluruh bahan baku ikan tenggiri dengan tepung terigu mentah tanpa proses perebusan",
      "Mengirimkan pempek dalam keadaan hangat baru diangkat dari rebusan di dalam kantong plastik biasa yang diikat rapat",
      "Menerapkan pengemasan vakum (hampa udara) pada pempek yang telah dibekukan (frozen food) disertai kantong pendingin (ice gel) dan pengiriman kilat satu hari sampai",
      "Mengeringkan pempek di bawah sinar matahari selama dua minggu hingga berubah menjadi batu keras tanpa kemasan",
      "Menambahkan formalin dan boraks dosis tinggi ke dalam adonan ikan agar pempek tahan disimpan di suhu ruang selama satu tahun"
    ],
    "ans": 2,
    "whyRight": "Kombinasi pengemasan vakum, pembekuan (frozen), dan ice gel menghambat pertumbuhan bakteri pembusuk secara aman tanpa bahan kimia berbahaya sehingga layak kirim antarpulau.",
    "wrongDiag": {
      "0": "Adonan mentah akan membusuk selama perjalanan.",
      "1": "Makanan hangat yang langsung dibungkus plastik tertutup akan mengembun dan mempercepat pembusukan.",
      "3": "Pengeringan ekstrem merusak karakteristik tekstur pempek.",
      "4": "Formalin dan boraks adalah bahan kimia berbahaya yang dilarang keras penggunaannya pada pangan."
    }
  },
  {
    "id": "PKWU_169",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis Keseimbangan Inovasi & Otentisitas",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis Keseimbangan Inovasi & Otentisitas",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam melakukan modifikasi makanan khas daerah, seorang wirausaha harus menjaga keseimbangan antara inovasi baru dan identitas kuliner aslinya. Kasus berikut yang merupakan contoh modifikasi makanan khas daerah yang tepat sasaran adalah...",
    "opts": [
      "Mengubah Telur Asin Brebes menjadi telur dadar biasa yang digoreng tanpa proses penggaraman sama sekali",
      "Mengolah Gudeg khas Yogyakarta ke dalam kemasan kaleng higienis dengan varian tingkat kepedasan sambal krecek agar praktis dibawa sebagai bekal perjalanan jauh tanpa menghilangkan cita rasa manis gurih khasnya",
      "Menyajikan Asinan Bogor tanpa kuah bumbu cuka-cabai maupun sayuran melainkan hanya berisi air mineral kemasan",
      "Mengganti seluruh bahan nangka muda dan santan pada Gudeg dengan mi instan rebus lalu tetap menjualnya dengan nama Gudeg Kaleng",
      "Menghilangkan seluruh bumbu rempah pada Rendang Padang dan hanya merebus daging sapi dengan air putih tawar"
    ],
    "ans": 1,
    "whyRight": "Gudeg kaleng mempertahankan bahan dan cita rasa autentik Yogyakarta sambil memodifikasi teknologi pengemasan (sterilisasi kaleng) dan pilihan level pedas untuk memperluas pasar.",
    "wrongDiag": {
      "0": "Telur dadar tanpa penggaraman bukan lagi produk Telur Asin.",
      "2": "Air mineral saja bukan produk Asinan Bogor.",
      "3": "Mengganti bahan utama dengan mi instan menghilangkan identitas asli Gudeg.",
      "4": "Menghilangkan rempah menghilangkan ciri khas utama Rendang."
    }
  },
  {
    "id": "PKWU_170",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pemilihan Bentuk Badan Usaha",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pemilihan Bentuk Badan Usaha",
    "difficulty": "menengah",
    "passage": "Tiga orang sahabat berencana mendirikan usaha pengolahan camilan khas daerah dimodifikasi. Rina bertindak sebagai penanggung jawab produksi dan pemasaran penuh, sedangkan Budi dan Dedi hanya bersedia menanamkan modal masing-masing Rp25.000.000,00 tanpa ikut campur dalam kegiatan operasional harian dapur maupun kantor.",
    "q": "Bentuk badan usaha yang paling sesuai dengan kesepakatan pembagian peran dan tanggung jawab ketiga sahabat tersebut adalah...",
    "opts": [
      "Koperasi Konsumsi yang mewajibkan seluruh warga kelurahan menjadi pemilik dapur produksi",
      "Perusahaan Perseorangan di mana Rina dilarang menerima modal dari pihak mana pun",
      "Commanditaire Vennootschap (CV) dengan Rina sebagai sekutu aktif (komplementer) serta Budi dan Dedi sebagai sekutu pasif (komanditer)",
      "Firma di mana seluruh sekutu wajib hadir bekerja penuh waktu setiap hari di bagian penggorengan",
      "Lembaga Swadaya Masyarakat (LSM) nirlaba yang tidak diperbolehkan memperoleh keuntungan penjualan"
    ],
    "ans": 2,
    "whyRight": "CV dirancang khusus untuk mengakomodasi kerja sama antara pihak yang aktif menjalankan usaha (sekutu komplementer) dan pihak yang hanya menyetor modal (sekutu komanditer).",
    "wrongDiag": {
      "0": "Koperasi berbasis keanggotaan kolektif, bukan persekutuan modal terbatas tiga orang.",
      "1": "Perusahaan perseorangan tidak memfasilitasi struktur sekutu aktif dan pasif secara formal.",
      "3": "Dalam Firma, semua sekutu pada umumnya aktif menjalankan usaha dan bertanggung jawab renteng.",
      "4": "LSM adalah organisasi nirlaba, bukan badan usaha komersial."
    }
  },
  {
    "id": "PKWU_171",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Komponen Biaya Tetap vs Variabel",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Komponen Biaya Tetap vs Variabel",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam penyusunan anggaran keuangan usaha pengolahan keripik pisang aneka rasa, pengelompokan komponen biaya yang tepat antara Biaya Tetap (Fixed Cost) dan Biaya Variabel (Variable Cost) adalah...",
    "opts": [
      "Biaya Tetap: listrik pemakaian mesin pengemas sesuai jumlah produksi; Biaya Variabel: biaya pembuatan akta notaris pendirian CV",
      "Biaya Tetap: seluruh bahan baku habis pakai; Biaya Variabel: seluruh aset tanah dan bangunan dapur",
      "Biaya Tetap: sewa tempat produksi bulanan dan penyusutan mesin pengiris; Biaya Variabel: pisang kepok mentah, minyak goreng, bumbu tabur, dan plastik kemasan",
      "Biaya Tetap: pisang kepok mentah dan bumbu tabur; Biaya Variabel: gaji manajer tetap bulanan dan penyusutan kompor gas",
      "Biaya Tetap: biaya pembelian plastik kemasan per bungkus; Biaya Variabel: pajak bumi dan bangunan tahunan"
    ],
    "ans": 2,
    "whyRight": "Biaya tetap nilainya konstan tidak terpengaruh jumlah keripik yang diproduksi (sewa, penyusutan alat), sedangkan biaya variabel naik-turun proporsional dengan volume produksi (bahan baku, bumbu, kemasan).",
    "wrongDiag": {
      "0": "Akta notaris adalah biaya pendirian/tetap sekali bayar, bukan biaya variabel.",
      "1": "Pengelompokan terbalik sepenuhnya.",
      "3": "Pisang dan bumbu adalah biaya variabel, sedangkan gaji manajer dan penyusutan adalah biaya tetap.",
      "4": "Plastik kemasan adalah biaya variabel, sedangkan pajak bangunan adalah biaya tetap."
    }
  },
  {
    "id": "PKWU_172",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Higienitas & Keamanan Pangan (GMP)",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Higienitas & Keamanan Pangan (GMP)",
    "difficulty": "menengah",
    "passage": "",
    "q": "Untuk memenuhi persyaratan pengajuan sertifikat PIRT dari Dinas Kesehatan, tata letak ruang pengolahan makanan khas daerah harus menerapkan prinsip alur proses satu arah (one-way flow) yang bertujuan untuk...",
    "opts": [
      "Mempersulit pekerja dapur berpindah tempat sehingga waktu pemasakan menjadi dua kali lebih lama",
      "Menghemat biaya pembelian sabun cuci tangan dan penutup kepala bagi pekerja pengolahan",
      "Memastikan asap pembakaran kompor langsung masuk ke dalam kemasan makanan sebelum disegel",
      "Mencegah kontaminasi silang (cross-contamination) antara bahan baku mentah yang masih kotor dengan produk makanan matang yang siap dikemas",
      "Menyatukan tempat pencucian bahan mentah, pembuangan sampah basah, dan meja pengemasan di atas satu meja yang sama"
    ],
    "ans": 3,
    "whyRight": "Alur proses satu arah (penerimaan bahan -> pencucian -> pemasakan -> pendinginan -> pengemasan) mencegah bahan mentah/kotor bersentuhan kembali dengan makanan matang siap saji.",
    "wrongDiag": {
      "0": "Alur satu arah justru membuat pergerakan kerja lebih efisien dan higienis.",
      "1": "Perlengkapan higienitas pekerja (celemek, hairnet, sarung tangan) wajib tersedia.",
      "2": "Asap dapur harus dibuang melalui cerobong/ventilasi agar tidak mencemari makanan.",
      "4": "Menyatukan area kotor dan area pengemasan matang melanggar standar sanitasi PIRT."
    }
  },
  {
    "id": "PKWU_173",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Modifikasi Bahan Hewani Regional",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Modifikasi Bahan Hewani Regional",
    "difficulty": "menengah",
    "passage": "Sebuah UKM pengolahan ikan di daerah pesisir memodifikasi produk Bandeng Presto tradisional menjadi 'Bandeng Presto Suwir Pedas Daun Jeruk' yang dikemas dalam standing pouch aluminium foil bersegel zipper.",
    "q": "Keunggulan komersial utama dari inovasi modifikasi bentuk dan kemasan bandeng presto tersebut dibandingkan bandeng presto utuh tradisional adalah...",
    "opts": [
      "Menghilangkan identitas bahan baku ikan bandeng sehingga terasa seperti sayuran rebus",
      "Mengurangi seluruh kandungan protein dan omega-3 pada daging ikan bandeng agar tidak bergizi",
      "Mengharuskan konsumen memasak ulang produk selama empat jam sebelum dapat dimakan",
      "Membuat harga jual produk turun hingga di bawah harga ikan bandeng mentah di pelelangan",
      "Lebih praktis dikonsumsi langsung sebagai lauk siap santap tanpa perlu dipotong/digoreng ulang, memiliki masa simpan lebih stabil, serta dapat ditutup kembali setelah dibuka"
    ],
    "ans": 4,
    "whyRight": "Modifikasi menjadi abon/suwir siap santap dengan kemasan zipper pouch meningkatkan kepraktisan konsumsi, daya simpan, dan kemudahan distribusi oleh-oleh.",
    "wrongDiag": {
      "0": "Cita rasa khas ikan bandeng tetap menjadi daya tarik utama produk.",
      "1": "Pengolahan yang tepat tetap mempertahankan kandungan protein tinggi ikan bandeng.",
      "2": "Produk suwir siap santap dirancang langsung dikonsumsi tanpa dimasak lama lagi.",
      "3": "Nilai tambah pengolahan justru meningkatkan harga jual dan margin keuntungan."
    }
  },
  {
    "id": "PKWU_174",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Fungsi Informasi Label Kemasan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Fungsi Informasi Label Kemasan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Pada kemasan produk makanan khas daerah yang telah dimodifikasi, pencantuman komposisi bahan (ingredients) dan informasi alergen secara jujur serta akurat memiliki fungsi strategis berupa...",
    "opts": [
      "Memperpanjang masa kedaluwarsa makanan secara kimiawi hingga lima tahun tanpa pendingin",
      "Mengurangi berat bersih produk di dalam kemasan tanpa menurunkan harga jual eceran",
      "Menggantikan kebutuhan pengujian laboratorium dan izin edar PIRT dari Dinas Kesehatan",
      "Menyembunyikan penggunaan bahan tambahan pangan agar pesaing tidak mengetahui resep rahasia",
      "Memberikan perlindungan kesehatan bagi konsumen yang memiliki alergi bahan tertentu (seperti kacang, susu, atau udang) sekaligus membangun kredibilitas merek"
    ],
    "ans": 4,
    "whyRight": "Label komposisi dan peringatan alergen melindungi keselamatan konsumen (terutama penderita alergi makanan) dan merupakan syarat wajib regulasi label pangan.",
    "wrongDiag": {
      "0": "Teks label tidak mengubah laju kerusakan biologis makanan di dalam kemasan.",
      "1": "Berat bersih (netto) harus dicantumkan sesuai isi riil produk.",
      "2": "Pencantuman label justru merupakan bagian dari pemenuhan syarat izin PIRT, bukan penggantinya.",
      "3": "Semua bahan baku dan bahan tambahan pangan wajib dicantumkan secara transparan."
    }
  },
  {
    "id": "PKWU_175",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Evaluasi Penjualan Konsinyasi Pangan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Evaluasi Penjualan Konsinyasi Pangan",
    "difficulty": "menengah",
    "passage": "Pemilik usaha Dodol Garut aneka rasa buah menitipkan produknya ke 10 toko oleh-oleh di sepanjang jalur wisata. Pada bulan kedua, 7 toko mencatatkan penjualan habis 100%, sedangkan 3 toko selalu mengembalikan 60% stok dalam kondisi mendekati kedaluwarsa karena produk diletakkan di rak bagian bawah yang tersembunyi.",
    "q": "Langkah evaluasi dan perbaikan distribusi konsinyasi yang paling tepat diambil oleh pemilik usaha dodol tersebut adalah...",
    "opts": [
      "Mengevaluasi penempatan display produk bersama 3 toko tersebut (menawarkan rak pajang khusus sejajar pandangan mata) atau mengalihkan sebagian kuota stok ke 7 toko yang perputarannya cepat",
      "Menghentikan pasokan ke 7 toko yang laris dan memaksakan pengiriman tiga kali lipat ke 3 toko yang sepi pembeli",
      "Menurunkan kualitas bahan baku gula dan ketan khusus untuk produk yang dikirim ke 3 toko tersebut",
      "Memutus hubungan kerja sama dengan seluruh toko oleh-oleh dan hanya berjualan di dalam gudang tertutup",
      "Menghapus tanggal kedaluwarsa pada kemasan dodol yang dikembalikan agar dapat dititipkan ulang selama setahun"
    ],
    "ans": 0,
    "whyRight": "Evaluasi konsinyasi dilakukan dengan menganalisis kecepatan perputaran stok (inventory turnover) tiap mitra, memperbaiki visibilitas display, serta merealokasi stok ke gerai berkinerja tinggi.",
    "wrongDiag": {
      "1": "Menghentikan pasokan ke mitra yang laris justru memotong sumber pendapatan utama.",
      "2": "Membedakan kualitas bahan baku akan merusak standar merek.",
      "3": "Menutup seluruh saluran ritel akan melumpuhkan volume penjualan.",
      "4": "Menghapus atau memalsukan tanggal kedaluwarsa melanggar hukum perlindungan konsumen."
    }
  },
  {
    "id": "PKWU_176",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Strategi Promosi Bazar & Event",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Strategi Promosi Bazar & Event",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam mengikuti pameran kuliner atau bazar UMKM daerah untuk memperkenalkan produk modifikasi minuman tradisional (seperti Wedang Uwuh instan celup), strategi aktivasi stan yang paling efektif mengonversi pengunjung menjadi pembeli adalah...",
    "opts": [
      "Menampilkan produk dalam kondisi berdebu tanpa informasi harga maupun cara penyeduhan",
      "Menyebarkan selebaran promosi produk otomotif yang tidak ada hubungannya dengan minuman herbal",
      "Menutup tirai stan pameran dan meminta penjaga stan duduk membelakangi pengunjung sambil bermain ponsel",
      "Melarang pengunjung mendekati meja pameran sebelum menunjukkan bukti transfer pembayaran",
      "Menyediakan seduhan hangat tester gratis agar pengunjung merasakan langsung aroma rempahnya, menjelaskan manfaat kesehatan bahan alami, serta menawarkan paket bundling hemat"
    ],
    "ans": 4,
    "whyRight": "Pada pameran kuliner, pengalaman sensorik langsung (aroma dan rasa melalui tester hangat), edukasi khasiat rempah, dan penawaran paket hemat sangat efektif mendorong pembelian impulsif.",
    "wrongDiag": {
      "0": "Kebersihan display dan kejelasan harga/cara saji adalah syarat dasar pameran pangan.",
      "1": "Promosi harus fokus pada keunikan produk minuman herbal yang dipamerkan.",
      "2": "Sikap pasif dan tertutup membuat pengunjung enggan singgah ke stan.",
      "3": "Pengunjung membutuhkan informasi dan pengujian produk sebelum memutuskan membeli."
    }
  },
  {
    "id": "PKWU_177",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pengendalian Mutu Bahan Baku Nabati",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pengendalian Mutu Bahan Baku Nabati",
    "difficulty": "menengah",
    "passage": "Pada usaha pengolahan keripik singkong balado modern, keluhan konsumen yang paling sering muncul adalah tekstur keripik yang keras dan rasanya sedikit pahit pada beberapa kemasan. Setelah ditelusuri, penyebabnya adalah penggunaan singkong yang sudah disimpan terlalu lama setelah panen dan berumur tua.",
    "q": "Tindakan pengendalian mutu (quality control) pada tahap penerimaan bahan baku yang paling tepat untuk mencegah masalah tersebut terulang adalah...",
    "opts": [
      "Menggoreng singkong tua dengan suhu api sangat kecil selama dua jam hingga gosong kehitaman",
      "Menambahkan pemutih pakaian kimia ke dalam air rendaman singkong agar warnanya tampak putih bersih",
      "Menetapkan spesifikasi standar bahan baku (singkong segar maksimal 24 jam pascapanen, umur panen optimal 8–10 bulan, berdaging putih empuk) serta melakukan penyortiran sebelum pengupasan",
      "Menghilangkan proses pencucian dan perendaman singkong sebelum masuk ke mesin pengiris",
      "Mencampur singkong yang sudah membusuk dengan singkong segar pada perbandingan seimbang"
    ],
    "ans": 2,
    "whyRight": "Kualitas produk olahan pangan sangat ditentukan oleh mutu bahan bakunya. Penetapan standar kesegaran dan umur panen singkong di pintu masuk produksi menjamin kerenyahan keripik.",
    "wrongDiag": {
      "0": "Menggoreng terlalu lama pada api kecil membuat keripik menyerap banyak minyak (tengik) dan gosong.",
      "1": "Pemutih pakaian adalah bahan kimia beracun yang dilarang keras untuk pangan.",
      "3": "Pencucian dan perendaman penting untuk menghilangkan getah dan kelebihan pati permukaan.",
      "4": "Bahan busuk akan merusak rasa dan keamanan seluruh batch produksi."
    }
  },
  {
    "id": "PKWU_178",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Inovasi Minuman Tradisional Siap Saji",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Inovasi Minuman Tradisional Siap Saji",
    "difficulty": "menengah",
    "passage": "",
    "q": "Minuman tradisional Bajigur atau Bandrek yang dahulu hanya dijajakan hangat oleh pedagang keliling pada malam hari kini banyak dimodifikasi dalam bentuk serbuk instan maupun kemasan botol siap minum (ready to drink). Dampak strategis dari modifikasi bentuk penyajian ini adalah...",
    "opts": [
      "Meningkatkan risiko tumpah dan kontaminasi debu jalanan dibandingkan wadah panci terbuka",
      "Membuka akses distribusi ritel modern, supermarket, dan penjualan daring lintas daerah karena produk menjadi praktis, higienis, dan tahan lama",
      "Menghilangkan seluruh khasiat menghangatkan tubuh dari jahe dan rempah-rempah tradisional",
      "Membuat minuman tersebut hanya dapat dikonsumsi oleh penduduk yang tinggal di sekitar dapur produksi",
      "Menurunkan nilai jual produk sehingga tidak layak masuk ke etalase toko oleh-oleh modern"
    ],
    "ans": 1,
    "whyRight": "Transformasi format dari jajanan hangat keliling menjadi serbuk instan/botol steril memperluas jangkauan pasar geografis dan segmen konsumen modern.",
    "wrongDiag": {
      "0": "Kemasan tertutup rapat jauh lebih higienis dan aman daripada panci gerobak terbuka.",
      "2": "Pengolahan higienis tetap mempertahankan senyawa bioaktif gingerol pada jahe.",
      "3": "Justru format instan/botol memungkinkan pengiriman lintas kota hingga ekspor.",
      "4": "Kemasan modern meningkatkan nilai tambah dan kelayakan masuk ritel modern."
    }
  },
  {
    "id": "PKWU_179",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Peran Sertifikasi Halal Produk Pangan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Peran Sertifikasi Halal Produk Pangan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Bagi produsen makanan khas daerah yang ingin memperluas jaringan distribusi ke ritel modern nasional maupun pasar konsumen muslim yang luas, kepemilikan Sertifikat Halal memberikan keunggulan kompetitif utama berupa...",
    "opts": [
      "Kewenangan untuk menetapkan harga jual produk sepuluh kali lebih mahal dari harga pasar wajar",
      "Jaminan kepastian kehalalan bahan dan proses produksi sehingga meningkatkan rasa aman, kepercayaan konsumen, dan syarat pemenuhan regulasi edar",
      "Jaminan bahwa makanan tidak perlu dimasak menggunakan kompor maupun oven pemanggang",
      "Pengganti izin mendirikan bangunan pabrik serta surat izin mengemudi kendaraan pengiriman",
      "Pembebasan dari kewajiban menjaga kebersihan peralatan dapur dan tempat penyimpanan bahan"
    ],
    "ans": 1,
    "whyRight": "Sertifikat halal menjamin kehalalan bahan baku, bahan tambahan, hingga proses produksi, sehingga memberikan ketenangan konsumen dan membuka akses ritel modern.",
    "wrongDiag": {
      "0": "Sertifikat halal bukan instrumen penetapan harga monopoli.",
      "2": "Proses pengolahan fisik tetap dilaksanakan sesuai standar kuliner masing-masing.",
      "3": "Sertifikat halal berkaitan dengan jaminan produk halal, bukan izin bangunan atau lalu lintas.",
      "4": "Prinsip halalan thayyiban justru mewajibkan standar kebersihan dan higienitas tinggi."
    }
  },
  {
    "id": "PKWU_180",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pengendalian Ketengikan Produk Gorengan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pengendalian Ketengikan Produk Gorengan",
    "difficulty": "menengah",
    "passage": "",
    "q": "Produk camilan khas daerah yang diolah dengan cara penggorengan (seperti keripik tempe atau peyek kacang) sering mengalami bau tengik (rancidity) sebelum tanggal kedaluwarsa apabila minyak goreng dipakai berulang-ulang dan kemasan kurang kedap udara. Solusi teknis terbaik untuk memperpanjang kerenyahan dan mencegah ketengikan adalah...",
    "opts": [
      "Mengemas keripik dalam keadaan panas mendidih menggunakan kantong kertas berlubang besar",
      "Menggunakan mesin peniris minyak (spinner) setelah penggorengan, mengganti minyak goreng secara berkala, serta menggunakan kemasan metalized/aluminium foil kedap cahaya dan oksigen",
      "Merendam keripik yang sudah matang ke dalam air dingin sebelum dimasukkan ke dalam plastik",
      "Menggunakan minyak jelantah berwarna hitam pekat agar aroma keripik menjadi lebih tajam",
      "Menyimpan stok keripik matang di bawah paparan sinar matahari langsung setiap siang"
    ],
    "ans": 1,
    "whyRight": "Ketengikan terjadi akibat oksidasi lemak sisa pada produk. Penirisan minyak dengan spinner, minyak segar, dan kemasan kedap oksigen/cahaya (metalized foil) menjaga kerenyahan tetap awet.",
    "wrongDiag": {
      "0": "Kantong berlubang membiarkan udara masuk sehingga keripik cepat melempem dan tengik.",
      "2": "Air akan membuat keripik langsung melempem dan berjamur.",
      "3": "Minyak jelantah rusak mempercepat ketengikan dan membahayakan kesehatan.",
      "4": "Sinar UV matahari mempercepat reaksi oksidasi lemak penyebab bau tengik."
    }
  },
  {
    "id": "PKWU_181",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perencanaan Aspek SDM Usaha Kuliner",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perencanaan Aspek SDM Usaha Kuliner",
    "difficulty": "menengah",
    "passage": "",
    "q": "Dalam perencanaan aspek Sumber Daya Manusia (SDM) pada usaha pengolahan makanan khas daerah skala menengah, pembagian tugas antara bagian dapur produksi, bagian pengemasan/QC, dan bagian pemasaran/keuangan bertujuan untuk...",
    "opts": [
      "Meningkatkan jumlah karyawan sebanyak-banyaknya tanpa memperhatikan beban gaji bulanan usaha",
      "Menciptakan spesialisasi kerja, menjaga konsistensi resep dan standar higienitas, serta memastikan pencatatan keuangan tidak terganggu kesibukan memasak",
      "Memastikan tidak ada satu pun karyawan yang memahami cara memasak produk utama perusahaan",
      "Mempersulit koordinasi antarbagian sehingga pengiriman pesanan sering terlambat",
      "Menghilangkan tanggung jawab pemilik usaha dalam mengawasi mutu produk yang dikirim ke pasar"
    ],
    "ans": 1,
    "whyRight": "Pembagian peran SDM yang jelas memisahkan fokus menjaga standar rasa/higienitas produksi dari tugas pencatatan keuangan dan pengembangan pasar.",
    "wrongDiag": {
      "0": "Perekrutan SDM harus proporsional dengan kapasitas produksi dan anggaran usaha.",
      "2": "Tim produksi wajib menguasai standar resep dan teknik pengolahan secara mendalam.",
      "3": "Pembagian tugas yang jelas justru memperlancar koordinasi operasional.",
      "4": "Pemilik usaha tetap melakukan pengawasan menyeluruh melalui standar operasional."
    }
  },
  {
    "id": "PKWU_182",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Diversifikasi Rasa Berbasis Kearifan Lokal",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Diversifikasi Rasa Berbasis Kearifan Lokal",
    "difficulty": "menengah",
    "passage": "",
    "q": "Sebuah produsen bakpia di Yogyakarta ingin menciptakan varian rasa baru yang menonjolkan kekayaan komoditas lokal Nusantara sekaligus menarik minat generasi muda. Pengembangan varian yang paling selaras dengan konsep modifikasi makanan khas daerah adalah...",
    "opts": [
      "Membuat bakpia dengan ukuran sebesar ban truk yang tidak dapat dimakan oleh konsumen",
      "Mengembangkan varian isian ubi ungu, kopi lokal Nusantara, pandan gula aren, dan cokelat asli Indonesia dengan kulit bakpia yang lebih lembut dan rendah gula",
      "Menggunakan pewarna tekstil sintetis berwarna neon agar tampilan bakpia mencolok dari kejauhan",
      "Menghapus seluruh varian rasa kacang hijau klasik yang sudah menjadi ciri khas utama pelanggan setia",
      "Mengganti seluruh adonan bakpia dengan daging mentah tanpa proses pemanggangan di oven"
    ],
    "ans": 1,
    "whyRight": "Inovasi rasa berbasis bahan lokal (ubi ungu, kopi, pandan aren) dan tren gaya hidup sehat (rendah gula) memperluas segmen pasar sambil tetap mempertahankan varian klasik.",
    "wrongDiag": {
      "0": "Ukuran tidak proporsional tidak fungsional untuk konsumsi maupun kemasan oleh-oleh.",
      "2": "Pewarna tekstil berbahaya dan dilarang keras pada pangan.",
      "3": "Varian klasik tetap perlu dipertahankan sebagai identitas inti produk.",
      "4": "Daging mentah tanpa pemanggangan tidak aman dikonsumsi dan bukan karakter bakpia."
    }
  },
  {
    "id": "PKWU_183",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis Posisi Pasar (Positioning)",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis Posisi Pasar (Positioning)",
    "difficulty": "menengah",
    "passage": "",
    "q": "Sebuah merek keripik buah apel khas Malang mengemas produknya dalam pouch eksklusif berdesain modern dengan klaim '100% Buah Asli, Tanpa Gula Tambahan, Diproses dengan Vacuum Frying'. Strategi positioning tersebut membidik segmen konsumen...",
    "opts": [
      "Pembeli bahan baku pakan ternak curah yang mencari harga termurah per karung lima puluh kilogram",
      "Pedagang loak yang mengumpulkan barang bekas logam dan plastik daur ulang",
      "Pembeli yang tidak peduli terhadap kebersihan kemasan maupun komposisi gizi makanan",
      "Konsumen yang menginginkan makanan tinggi pemanis buatan dan pengawet sintetis dosis tinggi",
      "Masyarakat urban dan wisatawan kelas menengah-atas yang peduli terhadap camilan sehat namun tetap bercita rasa autentik daerah"
    ],
    "ans": 4,
    "whyRight": "Teknologi vacuum frying (suhu rendah sehingga warna dan nutrisi buah terjaga) serta tanpa gula tambahan menyasar segmen health-conscious consumer yang mengutamakan kualitas.",
    "wrongDiag": {
      "0": "Kemasan pouch eksklusif tidak ditujukan untuk pakan ternak curah.",
      "1": "Tidak ada kaitan dengan perdagangan barang bekas.",
      "2": "Kemasan modern dan informasi gizi membidik konsumen yang peduli kualitas.",
      "3": "Klaim 'tanpa gula tambahan' justru berlawanan dengan pemanis buatan."
    }
  },
  {
    "id": "PKWU_184",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Manajemen Bahan Baku Musiman",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Manajemen Bahan Baku Musiman",
    "difficulty": "menengah",
    "passage": "",
    "q": "Produk olahan makanan khas daerah berbahan dasar buah musiman (seperti lempok durian atau keripik nangka) sering menghadapi kendala lonjakan harga dan kelangkaan bahan baku di luar musim panen. Strategi manajemen persediaan dan produksi yang paling tepat adalah...",
    "opts": [
      "Membeli buah busuk sisa pasar dengan harga sangat murah untuk dicampurkan ke dalam adonan utama",
      "Membeli bahan baku dalam jumlah besar saat puncak musim panen ketika harga murah, lalu mengolahnya menjadi bahan setengah jadi beku (frozen pulp/puree) di cold storage untuk diolah bertahap sepanjang tahun",
      "Menghentikan seluruh operasional usaha dan menutup perusahaan selama delapan bulan setiap tahun di luar musim panen",
      "Menaikkan harga jual produk hingga lima ratus persen di luar musim panen meskipun tidak ada pembeli",
      "Mengganti buah durian dengan perisa sintetis murahan tanpa kandungan buah asli sama sekali namun tetap diberi label durian asli"
    ],
    "ans": 1,
    "whyRight": "Mengamankan pasokan saat puncak panen dan menyimpannya dalam bentuk bahan setengah jadi beku (frozen puree) menjaga stabilitas harga pokok dan kontinuitas produksi sepanjang tahun.",
    "wrongDiag": {
      "0": "Bahan busuk merusak rasa dan keamanan pangan.",
      "2": "Menutup usaha selama 8 bulan membuat pelanggan beralih ke pesaing dan merusak arus kas.",
      "3": "Kenaikan harga ekstrem menghilangkan daya beli konsumen.",
      "4": "Klaim palsu melanggar aturan pelabelan pangan dan merusak kepercayaan konsumen."
    }
  },
  {
    "id": "PKWU_185",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Evaluasi Kepuasan Pelanggan Kuliner",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Evaluasi Kepuasan Pelanggan Kuliner",
    "difficulty": "menengah",
    "passage": "Setelah meluncurkan produk sambal roa kemasan botol kaca khas Manado ke pasar nasional melalui e-commerce, beberapa pembeli memberikan ulasan bintang tiga dengan catatan bahwa minyak sambal sering merembes keluar dari tutup botol saat pengiriman jarak jauh.",
    "q": "Perbaikan teknis pengemasan yang paling tepat dilakukan produsen untuk menyelesaikan keluhan tersebut adalah...",
    "opts": [
      "Mengganti botol kaca dengan kantong plastik tipis yang diikat menggunakan karet gelang biasa",
      "Menambahkan lapisan segel induksi aluminium (induction liner) pada mulut botol sebelum tutup dipasang serta melapisi botol dengan plastik segel susut (shrink wrap) dan bubble wrap tebal",
      "Meminta pembeli di luar pulau datang langsung ke dapur produksi untuk mengambil sambal menggunakan mangkuk sendiri",
      "Mengurangi isi sambal di dalam botol hingga hanya terisi seperempat bagian saja tanpa mengubah tutup botol",
      "Menghapus kolom ulasan pembeli di toko daring agar keluhan kebocoran botol tidak terbaca calon pembeli baru"
    ],
    "ans": 1,
    "whyRight": "Segel induksi (induction seal) merekatkan lapisan aluminium rapat pada bibir botol kaca sehingga kedap udara dan anti-bocor minyak meskipun terguncang saat pengiriman ekspedisi.",
    "wrongDiag": {
      "0": "Plastik tipis berisiko tinggi pecah dan bocor selama pengiriman.",
      "2": "Meminta pembeli jarak jauh datang langsung meniadakan keunggulan e-commerce.",
      "3": "Mengurangi isi tanpa menyegel mulut botol tetap berisiko bocor dan merugikan konsumen.",
      "4": "Menyembunyikan ulasan tidak memperbaiki cacat kemasan fisik."
    }
  },
  {
    "id": "PKWU_186",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perhitungan Penyusutan, HPP & Laba Bersih",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perhitungan Penyusutan, HPP & Laba Bersih",
    "difficulty": "sulit",
    "passage": "Sebuah UKM pengolahan 'Rendang Kemasan Vakum' melakukan investasi peralatan dapur (kompor industri, wajan besar, mesin vacuum sealer, dan timbangan digital) senilai Rp9.600.000,00 dengan umur ekonomis diperkirakan 4 tahun (48 bulan). Dalam satu bulan (25 hari produksi), UKM tersebut memproduksi 500 kemasan rendang dengan rincian biaya bulanan:\n- Biaya bahan baku daging sapi, santan, dan rempah: Rp14.500.000,00\n- Biaya kemasan aluminium foil vakum & label: Rp1.500.000,00\n- Biaya tenaga kerja & gas elpiji produksi: Rp3.800.000,00\n- Biaya sewa dapur & listrik tetap bulanan: Rp1.000.000,00\nSeluruh 500 kemasan terjual habis dengan harga jual Rp52.000,00 per kemasan.",
    "q": "Berdasarkan data keuangan tersebut, berapakah beban penyusutan alat per bulan, Harga Pokok Produksi (HPP) per kemasan, dan laba bersih yang diperoleh UKM dalam satu bulan?",
    "opts": [
      "Penyusutan Rp200.000,00/bulan, HPP Rp42.000,00/kemasan, dan laba bersih sebesar Rp5.000.000,00",
      "Penyusutan Rp400.000,00/bulan, HPP Rp42.400,00/kemasan, dan laba bersih sebesar Rp4.800.000,00",
      "Penyusutan Rp2.400.000,00/bulan, HPP Rp46.400,00/kemasan, dan laba bersih sebesar Rp2.800.000,00",
      "Penyusutan Rp200.000,00/bulan, HPP Rp39.600,00/kemasan, dan laba bersih sebesar Rp6.200.000,00",
      "Penyusutan Rp200.000,00/bulan, HPP Rp41.600,00/kemasan, dan laba bersih sebesar Rp5.200.000,00"
    ],
    "ans": 0,
    "whyRight": "Penyusutan/bulan = Rp9.600.000 / 48 bulan = Rp200.000,00. Total biaya produksi bulanan = Rp14.500.000 + Rp1.500.000 + Rp3.800.000 + Rp1.000.000 + Rp200.000 = Rp21.000.000,00. HPP/kemasan = Rp21.000.000 / 500 = Rp42.000,00. Penerimaan kotor = 500 x Rp52.000 = Rp26.000.000,00. Laba bersih = Rp26.000.000 - Rp21.000.000 = Rp5.000.000,00.",
    "wrongDiag": {
      "1": "Rp400.000,00 menggunakan umur ekonomis 24 bulan, bukan 48 bulan sesuai soal.",
      "2": "Rp2.400.000,00 adalah penyusutan per tahun (4 tahun), bukan per bulan.",
      "3": "Rp39.600,00/kemasan melupakan biaya sewa dapur & listrik Rp1.000.000,00 serta penyusutan.",
      "4": "Rp41.600,00/kemasan (Rp20.800.000 / 500) keliru karena belum memasukkan penyusutan Rp200.000,00."
    }
  },
  {
    "id": "PKWU_187",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis BEP & Margin Kontribusi Pangan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis BEP & Margin Kontribusi Pangan",
    "difficulty": "sulit",
    "passage": "Usaha pengolahan 'Asinan Buah Segar Botolan' memiliki biaya tetap bulanan (sewa gerai, gaji admin, dan penyusutan mesin pasteurisasi) sebesar Rp4.500.000,00. Biaya variabel untuk menghasilkan satu botol asinan adalah Rp11.000,00, dan harga jual ditetapkan sebesar Rp20.000,00 per botol.",
    "q": "Berapakah jumlah minimal botol asinan yang harus terjual setiap bulan agar usaha mencapai titik impas (BEP), dan berapa total penerimaan kotor pada saat titik impas tersebut tercapai?",
    "opts": [
      "Minimal terjual 300 botol dengan total penerimaan kotor pada titik impas sebesar Rp6.000.000,00",
      "Minimal terjual 225 botol dengan total penerimaan kotor pada titik impas sebesar Rp4.500.000,00",
      "Minimal terjual 500 botol dengan total penerimaan kotor pada titik impas sebesar Rp5.500.000,00",
      "Minimal terjual 409 botol dengan total penerimaan kotor pada titik impas sebesar Rp8.180.000,00",
      "Minimal terjual 500 botol dengan total penerimaan kotor pada titik impas sebesar Rp10.000.000,00"
    ],
    "ans": 4,
    "whyRight": "Margin kontribusi per botol = Rp20.000 - Rp11.000 = Rp9.000,00. BEP (unit) = Rp4.500.000 / Rp9.000 = 500 botol. Penerimaan kotor BEP = 500 botol x Rp20.000 = Rp10.000.000,00 (sama dengan Biaya Tetap Rp4.500.000 + Biaya Variabel Rp5.500.000).",
    "wrongDiag": {
      "0": "300 botol hanya menghasilkan margin Rp2.700.000,00 sehingga masih rugi Rp1.800.000,00.",
      "1": "225 botol diperoleh jika Rp4.500.000 dibagi harga jual Rp20.000 tanpa dikurangi biaya variabel Rp11.000.",
      "2": "Rp5.500.000,00 adalah total biaya variabel untuk 500 botol, bukan penerimaan kotor.",
      "3": "409 botol diperoleh jika Rp4.500.000 dibagi biaya variabel Rp11.000."
    }
  },
  {
    "id": "PKWU_188",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Evaluasi Kelayakan Modifikasi Produk",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Evaluasi Kelayakan Modifikasi Produk",
    "difficulty": "sulit",
    "passage": "Sebuah produsen Mochi tradisional di Sukabumi menjual mochi kotak isi 10 butir seharga Rp25.000,00 dengan HPP Rp17.000,00/kotak dan volume penjualan rata-rata 1.000 kotak/bulan. Pemilik berencana meluncurkan lini 'Mochi Premium Isian Cokelat Lumer & Matcha' dalam kemasan boks eksklusif yang meningkatkan biaya variabel sebesar Rp4.000,00/kotak dan menambah biaya tetap pemasaran/kemasan cetakan sebesar Rp1.500.000,00/bulan. Harga jual lini premium ditetapkan Rp34.000,00/kotak dengan proyeksi penjualan 600 kotak/bulan tanpa mengurangi penjualan mochi reguler.",
    "q": "Bagaimanakah dampak bersih peluncuran lini Mochi Premium tersebut terhadap total laba bulanan perusahaan?",
    "opts": [
      "Menyebabkan kerugian bulanan sebesar Rp4.800.000,00 akibat rendahnya volume penjualan lini premium",
      "Meningkatkan total laba bulanan perusahaan sebesar Rp7.800.000,00 karena tidak memperhitungkan tambahan biaya tetap",
      "Meningkatkan total laba bulanan perusahaan sebesar Rp6.300.000,00 sehingga total laba naik dari Rp8.000.000,00 menjadi Rp14.300.000,00",
      "Tidak memberikan tambahan laba sama sekali karena kenaikan biaya variabel menghabiskan seluruh selisih harga jual",
      "Menurunkan total laba bulanan perusahaan sebesar Rp1.500.000,00 karena biaya tetap pemasaran bertambah"
    ],
    "ans": 2,
    "whyRight": "Laba awal mochi reguler = 1.000 x (Rp25.000 - Rp17.000) = Rp8.000.000,00. Pada Mochi Premium: HPP variabel baru = Rp17.000 + Rp4.000 = Rp21.000,00. Margin kontribusi = Rp34.000 - Rp21.000 = Rp13.000,00/kotak. Total margin 600 kotak = 600 x Rp13.000 = Rp7.800.000,00. Dikurangi tambahan biaya tetap Rp1.500.000,00 = tambahan laba bersih +Rp6.300.000,00. Total laba = Rp8.000.000 + Rp6.300.000 = Rp14.300.000,00.",
    "wrongDiag": {
      "0": "Proyeksi 600 kotak menghasilkan kontribusi positif yang signifikan.",
      "1": "Rp7.800.000,00 belum dikurangi tambahan biaya tetap Rp1.500.000,00.",
      "3": "Harga jual naik Rp9.000,00 sedangkan biaya variabel hanya naik Rp4.000,00 sehingga margin per unit justru lebih besar.",
      "4": "Tambahan margin kontribusi Rp7.800.000,00 jauh melampaui tambahan biaya tetap Rp1.500.000,00."
    }
  },
  {
    "id": "PKWU_189",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis Skema Konsinyasi & Retur Pangan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis Skema Konsinyasi & Retur Pangan",
    "difficulty": "sulit",
    "passage": "Produsen 'Telur Asin Bakar Pedas' menitipkan 400 paket (isi 4 butir/paket) ke jaringan minimarket lokal dengan harga jual eceran Rp24.000,00/paket dan potongan komisi minimarket sebesar 25%. Dalam perjanjian disepakati bahwa produk yang tidak terjual hingga H-2 kedaluwarsa akan ditarik kembali oleh produsen sebagai retur. Pada akhir periode, 320 paket terjual dan 80 paket ditarik sebagai retur (yang kemudian dijual cepat oleh produsen di pasar pagi dengan harga diskon Rp12.000,00/paket). Biaya produksi seluruh 400 paket adalah Rp13.000,00/paket.",
    "q": "Berapakah total penerimaan bersih produsen dari kedua saluran penjualan tersebut dan berapa laba bersih keseluruhan yang diperoleh?",
    "opts": [
      "Total penerimaan bersih Rp7.680.000,00 dengan laba bersih keseluruhan sebesar Rp2.480.000,00",
      "Total penerimaan bersih Rp6.720.000,00 dengan laba bersih keseluruhan sebesar Rp2.560.000,00",
      "Total penerimaan bersih Rp8.640.000,00 dengan laba bersih keseluruhan sebesar Rp3.440.000,00",
      "Total penerimaan bersih Rp6.720.000,00 dengan laba bersih keseluruhan sebesar Rp1.520.000,00",
      "Total penerimaan bersih Rp5.760.000,00 dengan laba bersih keseluruhan sebesar Rp560.000,00"
    ],
    "ans": 3,
    "whyRight": "Hasil bersih minimarket = 320 paket x (Rp24.000 x 75%) = 320 x Rp18.000 = Rp5.760.000,00. Hasil jual cepat retur di pasar pagi = 80 paket x Rp12.000 = Rp960.000,00. Total penerimaan bersih = Rp5.760.000 + Rp960.000 = Rp6.720.000,00. Total biaya produksi 400 paket = 400 x Rp13.000 = Rp5.200.000,00. Laba bersih = Rp6.720.000 - Rp5.200.000 = Rp1.520.000,00.",
    "wrongDiag": {
      "0": "Rp7.680.000,00 (320 x Rp24.000) belum dipotong komisi minimarket 25%.",
      "1": "Rp2.560.000,00 keliru karena hanya mengurangkan biaya produksi 320 paket, padahal 400 paket telah diproduksi.",
      "2": "Rp8.640.000,00 tidak mengurangkan komisi 25% minimarket.",
      "4": "Rp5.760.000,00 hanya menghitung penjualan minimarket tanpa pemasukan dari penjualan cepat 80 paket retur."
    }
  },
  {
    "id": "PKWU_190",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Diagnosa Masalah Kualitas & Daya Simpan",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Diagnosa Masalah Kualitas & Daya Simpan",
    "difficulty": "sulit",
    "passage": "Sebuah UKM pengolahan 'Dadih Modern Rasa Buah' (fermentasi susu) yang dikemas dalam cup plastik bersegel foil mengalami pembengkakan tutup kemasan (cembung/gelembung gas) pada hari ke-4 penyimpanan di rak pendingin toko ritel, disertai rasa asam menyengat berlebihan.",
    "q": "Berdasarkan prinsip mikrobiologi pangan dan proses pengolahan, penyebab utama kerusakan produk tersebut dan solusi korektifnya adalah...",
    "opts": [
      "Suhu lemari pendingin toko terlalu dingin (minus sepuluh derajat) sehingga gas nitrogen membeku",
      "Produk kekurangan tambahan gula pasir sehingga tutup kemasan mengembang secara otomatis",
      "Kandungan protein susu berubah menjadi logam berat karena terkena cahaya lampu neon minimarket",
      "Cup plastik menyusut ukurannya secara alami sehingga menekan udara bersih keluar dari dasar wadah",
      "Terjadi fermentasi lanjutan tak terkendali dan kontaminasi mikroba pembentuk gas akibat suhu rantai dingin (cold chain) tidak stabil atau proses sanitasi alat kurang optimal; solusinya mengontrol suhu penyimpanan konsisten pada 2°C–4°C serta memperketat sterilisasi wadah dan bahan"
    ],
    "ans": 4,
    "whyRight": "Pembengkakan kemasan pada produk fermentasi susu disebabkan aktivitas mikroba penghasil gas (CO2/H2) akibat suhu penyimpanan di atas 4°C atau kontaminasi bakteri pembusuk saat pengemasan.",
    "wrongDiag": {
      "0": "Suhu terlalu dingin memperlambat aktivitas mikroba, bukan menyebabkan fermentasi berlebih.",
      "1": "Justru kelebihan gula pada suhu hangat mempercepat fermentasi gas oleh khamir/bakteri.",
      "2": "Protein tidak berubah menjadi logam berat akibat cahaya lampu.",
      "3": "Cup plastik tidak menyusut sendiri pada suhu dingin."
    }
  },
  {
    "id": "PKWU_191",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Strategi Skala Produksi & Legalitas",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Strategi Skala Produksi & Legalitas",
    "difficulty": "sulit",
    "passage": "Produk 'Sambal Cakalang Asap' buatan rumah tangga telah mengantongi izin SPP-IRT dan meraih omzet tinggi. Kini sebuah jaringan supermarket nasional tertarik memasok produk tersebut ke 80 cabang di seluruh Indonesia, namun mensyaratkan kepemilikan izin edar BPOM MD karena produk mengandung bahan pangan hewani (ikan) dengan masa simpan panjang dalam kemasan hermetis.",
    "q": "Langkah strategis dan legal yang wajib ditempuh pelaku usaha agar dapat memenuhi kontrak supermarket nasional tersebut adalah...",
    "opts": [
      "Mengganti bahan ikan cakalang dengan singkong parut lalu tetap menjualnya menggunakan label Sambal Cakalang berizin PIRT lama",
      "Menolak seluruh peluang kerja sama supermarket dan membubarkan usaha karena menganggap standar keamanan pangan tidak penting",
      "Mencetak sendiri nomor izin BPOM fiktif pada label kemasan agar pengiriman barang ke delapan puluh cabang supermarket segera berjalan minggu ini",
      "Meminjam nomor izin edar BPOM milik produk minuman ringan perusahaan lain untuk ditempelkan pada botol sambal",
      "Meningkatkan standar fasilitas dapur menjadi ruang produksi terpisah sesuai pedoman Cara Produksi Pangan Olahan yang Baik (CPPOB), mengurus peningkatan status badan usaha, serta mengajukan pendaftaran izin edar BPOM MD dan Sertifikat Halal"
    ],
    "ans": 4,
    "whyRight": "Produk olahan hewani (ikan/daging/susu) yang dipasarkan secara luas dan diawetkan memerlukan standar keamanan pangan lebih tinggi (CPPOB & BPOM MD) dibandingkan SPP-IRT.",
    "wrongDiag": {
      "0": "Mengganti bahan utama tanpa mengubah nama produk adalah penipuan konsumen.",
      "1": "Menolak pertumbuhan usaha menghambat pengembangan bisnis.",
      "2": "Memalsukan nomor izin edar BPOM merupakan tindak pidana berat di bidang pangan.",
      "3": "Nomor izin edar bersifat spesifik per jenis produk dan pabrik, tidak dapat dipinjamkan."
    }
  },
  {
    "id": "PKWU_192",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Optimasi Teknologi Pengolahan (Vacuum Frying)",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Optimasi Teknologi Pengolahan (Vacuum Frying)",
    "difficulty": "sulit",
    "passage": "Produsen keripik nangka khas daerah awalnya menggoreng buah nangka matang menggunakan wajan penggorengan biasa bersuhu 170°C. Hasilnya keripik berwarna cokelat gosong, terasa pahit karamel, dan kehilangan aroma segar buah nangka karena tingginya kadar gula alami pada buah matang.",
    "q": "Teknologi pengolahan pangan yang paling tepat diadopsi untuk mengatasi masalah karamelisasi gula berlebih pada keripik buah tersebut adalah...",
    "opts": [
      "Merebus buah nangka matang di dalam air garam mendidih selama tiga jam lalu langsung dikemas basah",
      "Menggunakan mesin penggoreng hampa udara (vacuum frying) yang menurunkan titik didih air sehingga buah matang dapat digoreng renyah pada suhu rendah sekitar 80°C–90°C tanpa gosong",
      "Mencampurkan tepung semen dan kapur sirih ke dalam adonan nangka agar warnanya tetap kuning cerah",
      "Membekukan buah nangka di dalam freezer lalu mengemasnya tanpa proses pengeringan maupun penggorengan",
      "Menaikkan suhu api kompor hingga 300°C selama satu jam agar gula buah menguap seluruhnya menjadi asap"
    ],
    "ans": 1,
    "whyRight": "Vacuum frying bekerja pada tekanan vakum sehingga titik didih air turun di bawah 90°C. Kadar air buah menguap cepat tanpa membakar gula alami, menghasilkan keripik buah renyah, cerah, dan beraroma segar.",
    "wrongDiag": {
      "0": "Perebusan menghasilkan selai/bubur basah, bukan keripik renyah.",
      "2": "Semen dan kapur sirih dilarang keras digunakan dalam pengolahan keripik buah.",
      "3": "Buah beku tanpa pengeringan akan mencair dan membusuk di suhu ruang.",
      "4": "Suhu 300°C akan menghanguskan buah menjadi arang dalam hitungan detik."
    }
  },
  {
    "id": "PKWU_193",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis Sensitivitas Harga & Volume",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis Sensitivitas Harga & Volume",
    "difficulty": "sulit",
    "passage": "Sebuah usaha 'Abon Lele Pedas Manis' menjual produknya seharga Rp30.000,00 per kemasan 100 gram dengan biaya variabel Rp18.000,00/kemasan dan biaya tetap bulanan Rp6.000.000,00. Pada harga tersebut, penjualan stabil di angka 800 kemasan/bulan. Pemilik mempertimbangkan menurunkan harga jual menjadi Rp27.000,00/kemasan melalui promo bundling dengan proyeksi volume penjualan naik menjadi 1.150 kemasan/bulan.",
    "q": "Berdasarkan perhitungan margin kontribusi dan laba bersih bulanan, apakah kebijakan penurunan harga promo tersebut menguntungkan secara finansial?",
    "opts": [
      "Menguntungkan karena laba bersih bulanan melonjak menjadi Rp10.350.000,00 tanpa perlu membayar biaya tetap",
      "Merugikan karena pada harga Rp27.000,00 usaha mengalami kerugian operasional sebesar Rp2.400.000,00",
      "Merugikan karena laba bersih bulanan turun drastis dari Rp3.600.000,00 menjadi Rp1.200.000,00 akibat potongan harga",
      "Impastepat karena kenaikan volume penjualan tertutup habis oleh penurunan margin kontribusi per kemasan",
      "Menguntungkan karena laba bersih bulanan meningkat dari Rp3.600.000,00 menjadi Rp4.350.000,00 (naik sebesar Rp750.000,00 per bulan)"
    ],
    "ans": 4,
    "whyRight": "Skenario awal: Margin = Rp30.000 - Rp18.000 = Rp12.000/kemasan. Laba = (800 x Rp12.000) - Rp6.000.000 = Rp9.600.000 - Rp6.000.000 = Rp3.600.000,00. Skenario promo: Margin baru = Rp27.000 - Rp18.000 = Rp9.000/kemasan. Laba baru = (1.150 x Rp9.000) - Rp6.000.000 = Rp10.350.000 - Rp6.000.000 = Rp4.350.000,00 (naik Rp750.000,00).",
    "wrongDiag": {
      "0": "Rp10.350.000,00 adalah total margin kontribusi sebelum dikurangi biaya tetap Rp6.000.000,00.",
      "1": "Usaha tetap mencetak laba positif sebesar Rp4.350.000,00.",
      "2": "Laba justru naik Rp750.000,00 berkat lonjakan volume dari 800 ke 1.150 kemasan.",
      "3": "Total margin kontribusi meningkat dari Rp9.600.000,00 menjadi Rp10.350.000,00."
    }
  },
  {
    "id": "PKWU_194",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Manajemen Rantai Pasok & Ketertelusuran",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Manajemen Rantai Pasok & Ketertelusuran",
    "difficulty": "sulit",
    "passage": "Pada suatu batch pengiriman 500 bungkus 'Keripik Tempe Cokelat', ditemukan 15 bungkus mengalami rasa tengik lebih cepat dari tanggal kedaluwarsa yang tertera pada kemasan. Agar produsen dapat melacak asal penyebab masalah (apakah dari bahan kedelai, tanggal penggorengan, atau mesin penyegel kemasan) tanpa harus menarik seluruh stok produksi bulan itu:",
    "q": "Sistem administrasi produksi dan pelabelan yang paling efektif diterapkan pada kemasan pangan adalah...",
    "opts": [
      "Mencampur seluruh hasil produksi selama tiga bulan ke dalam satu karung besar sebelum dimasukkan ke kemasan eceran",
      "Menghapus seluruh tanggal produksi dan kode kemasan agar konsumen tidak dapat membedakan produk baru dan lama",
      "Menggunakan satu kode angka yang sama persis untuk seluruh produk yang dibuat sepanjang sepuluh tahun berdiri",
      "Mencantumkan kode produksi (batch/lot number) yang terhubung dengan buku catatan harian produksi (tanggal penggorengan, pemasok bahan baku, dan operator mesin) pada setiap kemasan",
      "Menyerahkan pencatatan tanggal produksi sepenuhnya kepada petugas kurir pengiriman ekspedisi"
    ],
    "ans": 3,
    "whyRight": "Kode produksi (batch/lot code) merupakan standar ketertelusuran pangan (traceability) untuk mengisolasi dan mengevaluasi batch tertentu secara cepat jika ditemukan cacat mutu.",
    "wrongDiag": {
      "0": "Mencampur stok lintas bulan menghancurkan sistem FIFO dan traceability.",
      "1": "Menghapus tanggal produksi melanggar peraturan pelabelan pangan dan menyulitkan pelacakan.",
      "2": "Kode yang tidak pernah berubah membuat pelacakan per batch menjadi mustahil.",
      "4": "Pencatatan batch produksi adalah tanggung jawab internal bagian produksi/QC."
    }
  },
  {
    "id": "PKWU_195",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perhitungan Biaya Tenaga Kerja & Kapasitas",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perhitungan Biaya Tenaga Kerja & Kapasitas",
    "difficulty": "sulit",
    "passage": "Dapur produksi 'Kue Lapis Legit Rempah' memiliki 3 orang juru masak yang masing-masing dibayar Rp120.000,00 per hari kerja. Dalam sehari, tim tersebut mampu menghasilkan 24 loyang kue lapis. Biaya bahan baku dan kemasan per loyang adalah Rp65.000,00, sedangkan biaya overhead dapur (gas, listrik oven, dan penyusutan loyang) adalah Rp240.000,00 per hari. Jika harga jual ditetapkan Rp105.000,00 per loyang:",
    "q": "Berapakah HPP per loyang dan total laba harian apabila seluruh produksi 24 loyang terjual habis setiap hari?",
    "opts": [
      "HPP sebesar Rp95.000,00 per loyang dan total laba harian sebesar Rp240.000,00",
      "HPP sebesar Rp90.000,00 per loyang dan total laba harian sebesar Rp2.520.000,00",
      "HPP sebesar Rp90.000,00 per loyang dan total laba harian sebesar Rp360.000,00",
      "HPP sebesar Rp80.000,00 per loyang dan total laba harian sebesar Rp600.000,00",
      "HPP sebesar Rp75.000,00 per loyang dan total laba harian sebesar Rp720.000,00"
    ],
    "ans": 2,
    "whyRight": "Biaya bahan & kemasan = 24 x Rp65.000 = Rp1.560.000,00. Biaya tenaga kerja = 3 x Rp120.000 = Rp360.000,00. Overhead = Rp240.000,00. Total biaya harian = Rp1.560.000 + Rp360.000 + Rp240.000 = Rp2.160.000,00. HPP/loyang = Rp2.160.000 / 24 = Rp90.000,00. Penerimaan = 24 x Rp105.000 = Rp2.520.000,00. Laba harian = Rp2.520.000 - Rp2.160.000 = Rp360.000,00.",
    "wrongDiag": {
      "0": "Rp95.000,00/loyang kelebihan menjumlahkan biaya sebesar Rp120.000,00.",
      "1": "Rp2.520.000,00 adalah penerimaan kotor sebelum dikurangi total biaya Rp2.160.000,00.",
      "3": "Rp80.000,00/loyang melupakan biaya overhead Rp240.000,00.",
      "4": "Rp75.000,00/loyang melupakan biaya tenaga kerja harian Rp360.000,00."
    }
  },
  {
    "id": "PKWU_196",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Strategi Ekspansi B2B & Korporat",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Strategi Ekspansi B2B & Korporat",
    "difficulty": "sulit",
    "passage": "Produk 'Brem Madiun Modern Aneka Rasa' selama ini hanya mengandalkan penjualan di toko oleh-oleh saat musim liburan sekolah sehingga omzetnya turun drastis pada bulan-bulan hari kerja biasa.",
    "q": "Strategi diversifikasi saluran penjualan B2B (Business-to-Business) yang paling efektif untuk menstabilkan omzet bulanan di luar musim liburan adalah...",
    "opts": [
      "Menurunkan berat isi kemasan menjadi separuh tanpa mengubah harga agar keuntungan per bungkus meningkat",
      "Hanya membuka toko pada hari Minggu pagi selama dua jam di gang perumahan yang sepi",
      "Menawarkan paket kudapan rapat (coffee break box) dan suvenir hampers resmi kepada instansi pemerintah, hotel, maskapai perjalanan, serta perusahaan penyelenggara seminar (MICE)",
      "Menjual brem mentah yang belum selesai difermentasi kepada pedagang sayur keliling setiap pagi",
      "Menutup pabrik produksi selama sembilan bulan di luar masa liburan sekolah dan memberhentikan seluruh karyawan"
    ],
    "ans": 2,
    "whyRight": "Segmen B2B korporat (hotel, seminar/MICE, hampers instansi) memiliki jadwal kegiatan rutin sepanjang tahun sehingga mampu menyeimbangkan fluktuasi musiman pariwisata.",
    "wrongDiag": {
      "0": "Mengurangi isi diam-diam (shrinkflation ekstrem) menurunkan kepercayaan pelanggan.",
      "1": "Membatasi jam buka justru memperkecil peluang penjualan.",
      "3": "Produk setengah jadi yang belum matang tidak layak konsumsi dan merusak citra merek.",
      "4": "Menutup produksi 9 bulan mematikan keberlangsungan usaha dan tenaga kerja."
    }
  },
  {
    "id": "PKWU_197",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Evaluasi Hukum & Perlindungan Merek",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Evaluasi Hukum & Perlindungan Merek",
    "difficulty": "sulit",
    "passage": "Sebuah usaha pengolahan 'Keripik Balado' yang sudah berkembang pesat selama tiga tahun belum pernah mendaftarkan merek dagangnya ke DJKI. Tiba-tiba muncul kompetitor baru yang mendaftarkan nama merek dan logo yang sama persis ke DJKI serta melayangkan somasi melarang perintis pertama menggunakan nama merek tersebut.",
    "q": "Pelajaran strategis dari kasus hukum kekayaan intelektual di atas bagi setiap wirausaha pengolahan makanan khas daerah adalah...",
    "opts": [
      "Sertifikat SPP-IRT dari Dinas Kesehatan secara otomatis berfungsi sebagai sertifikat hak merek eksklusif nasional",
      "Pendaftaran merek hanya boleh dilakukan setelah perusahaan memiliki seratus pabrik di luar negeri",
      "Pelaku usaha makanan dilarang memiliki nama merek maupun logo pada kemasan produknya",
      "Nama merek dagang tidak perlu didaftarkan karena secara otomatis dilindungi selamanya cukup dengan mengunggah foto di media sosial",
      "Sistem pendaftaran merek di Indonesia menganut asas pendaftar pertama (first-to-file), sehingga pendaftaran merek sejak tahap awal pendirian usaha wajib dilakukan untuk mengamankan hak eksklusif aset merek"
    ],
    "ans": 4,
    "whyRight": "Indonesia menerapkan sistem first-to-file dalam hukum merek (UU No. 20 Tahun 2016), sehingga pihak yang pertama kali mendaftarkan merek secara sah berhak atas perlindungan hukum merek tersebut.",
    "wrongDiag": {
      "0": "SPP-IRT adalah izin keamanan pangan, sedangkan hak merek diterbitkan oleh DJKI Kemenkumham.",
      "1": "UMKM dalam negeri dapat langsung mendaftarkan merek sejak awal merintis usaha.",
      "2": "Identitas merek justru elemen penting dalam pemasaran dan label pangan.",
      "3": "Unggahan media sosial bukan bukti pendaftaran hak merek resmi di DJKI."
    }
  },
  {
    "id": "PKWU_198",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Pengendalian Kadar Air & Aktivitas Air (Aw)",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Pengendalian Kadar Air & Aktivitas Air (Aw)",
    "difficulty": "sulit",
    "passage": "Dalam pengembangan produk 'Dodol Nanas Khas Daerah' dalam kemasan potong kecil (bite-size), produsen mendapati bahwa meskipun dodol sudah dimasak hingga kental, setelah dua minggu disimpan di suhu ruang muncul bintik-bintik kapang putih pada permukaan dodol.",
    "q": "Berdasarkan prinsip ilmu pangan dan pengolahan semi-basah (intermediate moisture food), perbaikan proses produksi dan pengemasan yang paling tepat adalah...",
    "opts": [
      "Mengurangi takaran gula hingga nol persen dan menambahkan air mentah setelah dodol matang",
      "Menyimpan dodol di ruang terbuka tanpa pembungkus di samping bak cucian piring yang lembap",
      "Menambahkan pewarna hijau tua pada seluruh permukaan dodol agar pertumbuhan jamur putih tidak terlihat oleh pembeli",
      "Membungkus dodol selagi masih panas mengepul di dalam plastik rapat agar uap air terperangkap menjaga kelembutan",
      "Mengoptimalkan titik akhir pemasakan agar kadar air turun ke batas aman, menambahkan bahan alami pengikat air (seperti gula dengan konsentrasi tepat), mendinginkan dodol hingga benar-benar suhu ruang sebelum dibungkus agar tidak mengembun, serta menggunakan kemasan individual kedap udara"
    ],
    "ans": 4,
    "whyRight": "Kapang tumbuh karena aktivitas air (Aw) permukaan tinggi atau pengembunan akibat membungkus produk sebelum dingin sempurna. Pendinginan tuntas dan pengemasan individual mencegah tumbuhnya jamur.",
    "wrongDiag": {
      "0": "Gula berfungsi mengikat air bebas (menurunkan Aw); tanpa gula dodol cepat basi/berjamur.",
      "1": "Ruang lembap dan terbuka mempercepat kontaminasi spora kapang dari udara.",
      "2": "Menutupi jamur dengan pewarna membahayakan kesehatan konsumen.",
      "3": "Membungkus produk panas menimbulkan embun air di dalam kemasan yang memicu pertumbuhan jamur."
    }
  },
  {
    "id": "PKWU_199",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Analisis Pengaruh Skala Produksi ke Biaya",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Analisis Pengaruh Skala Produksi ke Biaya",
    "difficulty": "sulit",
    "passage": "Sebuah UKM pengolahan 'Abon Ikan Tuna' mengeluarkan biaya tetap bulanan sebesar Rp3.000.000,00 dan biaya variabel sebesar Rp22.000,00 per bungkus. Pada bulan Maret diproduksi 300 bungkus, sedangkan pada bulan April kapasitas dinaikkan menjadi 500 bungkus karena mendapat pesanan khusus hari raya dengan harga jual tetap Rp35.000,00 per bungkus.",
    "q": "Berapakah penurunan HPP per bungkus dan kenaikan laba bersih bulanan yang terjadi dari bulan Maret ke bulan April?",
    "opts": [
      "HPP turun sebesar Rp6.000,00 per bungkus dan laba bersih naik sebesar Rp3.900.000,00 per bulan",
      "HPP tetap sama sebesar Rp22.000,00 per bungkus sehingga laba bersih tidak mengalami perubahan",
      "HPP turun menjadi Rp25.000,00 per bungkus dan laba bersih meningkat sebesar Rp1.500.000,00",
      "HPP naik sebesar Rp4.000,00 per bungkus karena jumlah tenaga kerja bertambah dua kali lipat",
      "HPP turun sebesar Rp4.000,00 per bungkus (dari Rp32.000,00 menjadi Rp28.000,00) dan laba bersih naik sebesar Rp2.600.000,00 (dari Rp900.000,00 menjadi Rp3.500.000,00)"
    ],
    "ans": 4,
    "whyRight": "Bulan Maret (300 unit): HPP = Rp22.000 + (Rp3.000.000/300) = Rp32.000,00. Laba = 300 x (Rp35.000 - Rp32.000) = Rp900.000,00. Bulan April (500 unit): HPP = Rp22.000 + (Rp3.000.000/500) = Rp28.000,00. Laba = 500 x (Rp35.000 - Rp28.000) = Rp3.500.000,00. Penurunan HPP = Rp4.000,00; kenaikan laba = Rp2.600.000,00.",
    "wrongDiag": {
      "0": "Rp6.000,00 adalah beban tetap per unit di bulan April, bukan selisih penurunannya.",
      "1": "HPP berubah karena beban biaya tetap terbagi ke volume produksi lebih besar.",
      "2": "Perhitungan pembagian biaya tetap Rp3.000.000 / 500 adalah Rp6.000,00, menghasilkan HPP Rp28.000,00.",
      "3": "Kenaikan volume menurunkan biaya tetap per unit sehingga HPP turun, bukan naik."
    }
  },
  {
    "id": "PKWU_200",
    "bab": "Bab IV: Makanan Khas Daerah Dimodifikasi",
    "topik": "Perancangan Rencana Bisnis (Business Plan) Terpadu",
    "topic": "Bab IV: Makanan Khas Daerah Dimodifikasi • Perancangan Rencana Bisnis (Business Plan) Terpadu",
    "difficulty": "sulit",
    "passage": "Seorang wirausaha muda menyusun proposal pendirian usaha 'Getuk Goreng Modern Aneka Topping' untuk diajukan kepada mitra investor. Dalam proposalnya, ia telah merinci nama badan usaha CV, lokasi dapur berizin PIRT, struktur tim kerja, resep standar, dan perhitungan HPP, namun belum mencantumkan rencana pemasaran serta proyeksi arus kas.",
    "q": "Mengapa penambahan rencana strategi pemasaran dan proyeksi arus kas sangat krusial sebelum proposal tersebut diserahkan kepada calon investor?",
    "opts": [
      "Karena rencana pemasaran berfungsi menggantikan kewajiban memiliki izin edar PIRT dan sertifikat halal dari pemerintah",
      "Karena investor menilai kelayakan bisnis dari kejelasan cara produk menjangkau konsumen (target pasar, saluran distribusi, promosi) serta proyeksi kapan modal kembali (payback period) dan kemampuan usaha menghasilkan kas positif",
      "Karena investor hanya tertarik melihat warna sampul proposal tanpa pernah membaca angka keuangan maupun strategi penjualan",
      "Karena proyeksi arus kas menjamin bahwa dapur produksi tidak perlu lagi membeli bahan baku singkong dan gula aren",
      "Karena dengan adanya proposal tersebut, harga jual produk di pasar otomatis ditetapkan oleh bank sentral"
    ],
    "ans": 1,
    "whyRight": "Business plan yang utuh harus memadukan aspek legal, operasional/produksi, pemasaran (bagaimana produk terjual), dan keuangan (proyeksi arus kas, BEP, dan pengembalian modal) agar meyakinkan investor.",
    "wrongDiag": {
      "0": "Rencana pemasaran melengkapi aspek legalitas, bukan menggantikannya.",
      "2": "Investor profesional mengevaluasi secara mendalam proyeksi arus kas, margin, dan strategi pasar.",
      "3": "Proyeksi arus kas justru merencanakan anggaran pembelian bahan baku secara terukur.",
      "4": "Harga jual produk UMKM ditentukan oleh pelaku usaha berdasarkan biaya dan mekanisme pasar."
    }
  }
];

if (typeof window !== "undefined") {
  window.FULL_BANK_KEWIRAUSAHAAN = FULL_BANK_KEWIRAUSAHAAN;
  window.bankSoalKewirausahaanXII = FULL_BANK_KEWIRAUSAHAAN;
  window.bankSoalPKWU = FULL_BANK_KEWIRAUSAHAAN;
  window.bankSoalKewirausahaan = FULL_BANK_KEWIRAUSAHAAN;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    FULL_BANK_KEWIRAUSAHAAN,
    bankSoalKewirausahaanXII: FULL_BANK_KEWIRAUSAHAAN,
    bankSoalPKWU: FULL_BANK_KEWIRAUSAHAAN,
    bankSoalKewirausahaan: FULL_BANK_KEWIRAUSAHAAN
  };
}

export {
  FULL_BANK_KEWIRAUSAHAAN,
  FULL_BANK_KEWIRAUSAHAAN as bankSoalKewirausahaanXII,
  FULL_BANK_KEWIRAUSAHAAN as bankSoalPKWU,
  FULL_BANK_KEWIRAUSAHAAN as bankSoalKewirausahaan
};
export default FULL_BANK_KEWIRAUSAHAAN;

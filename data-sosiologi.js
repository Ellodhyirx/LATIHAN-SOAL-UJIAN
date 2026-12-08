/**
 * Bank Soal Sosiologi Kelas XII (Kurikulum Merdeka)
 * Total: 200 Soal Unik (70 Mudah, 70 Menengah, 60 Sulit)
 * Cakupan Materi:
 * - Bab 1: Perubahan Sosial (50 Soal)
 * - Bab 2: Globalisasi dan Masyarakat Digital (50 Soal)
 * - Bab 3: Masalah Sosial Akibat Globalisasi dan Era Digital (50 Soal)
 * - Bab 4: Pemberdayaan Komunitas Berbasis Kearifan Lokal (50 Soal)
 *
 * Fitur:
 * - Distribusi kunci jawaban merata di opsi A, B, C, D, dan E (masing-masing 40 soal).
 * - Setiap soal yang membutuhkan teks wacana/narasi telah menyertakan properti `wacana` secara mandiri (standalone) sehingga aman diacak per sesi.
 * - Dilengkapi fungsi helper untuk mengacak soal per sesi berdasarkan tingkat kesulitan atau jumlah soal.
 */

const bankSoalSosiologiXII = [
  {
    "id": 1,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Menurut Wilbert E. Moore, perubahan sosial didefinisikan sebagai perubahan penting yang terjadi pada ....",
    "pilihan": {
      "A": "peralatan teknologi pertanian tradisional menjadi mesin modern",
      "B": "struktur sosial, pola perilaku, dan sistem interaksi sosial dari waktu ke waktu",
      "C": "kondisi geografis dan iklim suatu wilayah akibat pemanasan global",
      "D": "kebijakan ekonomi pemerintah dalam mengatur ekspor dan impor barang",
      "E": "jumlah penduduk di wilayah perkotaan akibat tingginya arus urbanisasi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Wilbert E. Moore mendefinisikan perubahan sosial sebagai perubahan signifikan pada struktur sosial, pola perilaku, dan budaya dalam masyarakat dari waktu ke waktu."
  },
  {
    "id": 2,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "William F. Ogburn mengemukakan tiga proses perubahan sosial yang dipengaruhi oleh perkembangan teknologi, yaitu ....",
    "pilihan": {
      "A": "revolusi, evolusi, dan modernisasi",
      "B": "internalisasi, sosialisasi, dan enkulturasi",
      "C": "invention, discovery, dan diffusion",
      "D": "asimilasi, akulturasi, dan difusi",
      "E": "diferensiasi, inklusi, dan generalisasi nilai"
    },
    "jawaban_benar": "C",
    "pembahasan": "William F. Ogburn menjelaskan tiga mekanisme perubahan akibat teknologi: invention (kombinasi unsur baru), discovery (penemuan cara/realitas baru), dan diffusion (penyebaran unsur baru)."
  },
  {
    "id": 3,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Proses mengombinasikan berbagai elemen dan material yang sudah ada sebelumnya sehingga membentuk suatu teknologi atau benda baru disebut ....",
    "pilihan": {
      "A": "discovery",
      "B": "invention",
      "C": "diffusion",
      "D": "akulturasi",
      "E": "reorganisasi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Invention merupakan proses menciptakan sesuatu yang baru dengan mengombinasikan elemen atau material yang telah ada sebelumnya."
  },
  {
    "id": 4,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Penyebaran unsur-unsur kebudayaan, penemuan baru (discovery), atau hasil ciptaan (invention) dari satu kelompok masyarakat ke masyarakat lainnya dikenal dengan istilah ....",
    "pilihan": {
      "A": "discovery",
      "B": "asimilasi",
      "C": "enkulturasi",
      "D": "diffusion",
      "E": "invention"
    },
    "jawaban_benar": "D",
    "pembahasan": "Diffusion (difusi) adalah proses penyebaran unsur kebudayaan atau penemuan baru dari satu wilayah/masyarakat ke wilayah/masyarakat lainnya."
  },
  {
    "id": 5,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Perubahan jumlah penduduk dalam suatu wilayah yang dapat memicu terjadinya perubahan sosial dipengaruhi oleh tiga faktor demografis utama, yakni ....",
    "pilihan": {
      "A": "industrialisasi, modernisasi, dan globalisasi",
      "B": "kelahiran, kematian, dan migrasi",
      "C": "konflik sosial, peperangan, dan bencana alam",
      "D": "pendidikan, pendapatan, dan pekerjaan",
      "E": "urbanisasi, transmigrasi, dan remigrasi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Dinamika kependudukan (perubahan populasi) ditentukan oleh fertilitas (kelahiran), mortalitas (kematian), dan migrasi (perpindahan penduduk)."
  },
  {
    "id": 6,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kondisi ketika jumlah penduduk usia produktif (15–64 tahun) jauh lebih besar dibandingkan dengan jumlah penduduk usia nonproduktif disebut ....",
    "pilihan": {
      "A": "depopulasi wilayah",
      "B": "bonus demografi",
      "C": "ledakan penduduk",
      "D": "piramida penduduk tua",
      "E": "transisi demografi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Bonus demografi terjadi saat proporsi penduduk usia produktif (15–64 tahun) mendominasi populasi (sekitar 70%) dibandingkan kelompok usia nonproduktif."
  },
  {
    "id": 7,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Sikap masyarakat tradisional yang mengagungkan masa lampau dan menganggap perubahan dari luar dapat merusak tatanan leluhur merupakan faktor penghambat perubahan sosial berupa ....",
    "pilihan": {
      "A": "sistem stratifikasi sosial yang terbuka",
      "B": "orientasi hidup yang berfokus pada masa depan",
      "C": "kemudahan akses terhadap jaringan informasi global",
      "D": "sikap tradisional dan prasangka terhadap hal-hal baru",
      "E": "heterogenitas penduduk yang tinggi"
    },
    "jawaban_benar": "D",
    "pembahasan": "Sikap tertutup, tradisionalisme berlebihan, dan prasangka buruk terhadap budaya luar menghambat masuknya inovasi ke dalam masyarakat."
  },
  {
    "id": 8,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Masyarakat perkotaan cenderung mengalami perubahan sosial lebih cepat dibandingkan masyarakat pedesaan terpencil karena penduduk kota memiliki karakteristik ....",
    "pilihan": {
      "A": "penolakan terhadap sistem pendidikan formal dan teknologi",
      "B": "ketergantungan penuh pada sektor pertanian tradisional",
      "C": "heterogenitas sosial yang tinggi dan akses informasi yang terbuka",
      "D": "homogenitas adat istiadat dan ikatan kekerabatan yang sangat ketat",
      "E": "isolasi geografis yang membatasi interaksi dengan pendatang"
    },
    "jawaban_benar": "C",
    "pembahasan": "Heterogenitas penduduk dan keterbukaan akses informasi di perkotaan mempercepat pertukaran gagasan dan penerimaan pembaruan sosial."
  },
  {
    "id": 9,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Tokoh sosiologi yang mengemukakan hukum tiga tahap perkembangan pemikiran manusia dari tahap teologis, metafisik, hingga positivis adalah ....",
    "pilihan": {
      "A": "Talcott Parsons",
      "B": "Max Weber",
      "C": "Karl Marx",
      "D": "Emile Durkheim",
      "E": "Auguste Comte"
    },
    "jawaban_benar": "E",
    "pembahasan": "Auguste Comte merumuskan Hukum Tiga Tahap (Law of Three Stages) yang menjelaskan evolusi pemikiran manusia dari teologis, metafisik, menuju ilmiah/positivis."
  },
  {
    "id": 10,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Dalam teori konflik yang dicetuskan oleh Karl Marx, motor penggerak utama terjadinya perubahan sosial dalam masyarakat adalah ....",
    "pilihan": {
      "A": "upaya lembaga sosial menjaga keseimbangan dan stabilitas sistem",
      "B": "perkembangan intelektual manusia dari pemikiran mistis menuju ilmiah",
      "C": "adaptasi alami masyarakat terhadap perubahan iklim dan lingkungan",
      "D": "perputaran siklus peradaban yang lahir, tumbuh, lalu runtuh",
      "E": "pertentangan antarkelas sosial akibat ketimpangan penguasaan alat produksi"
    },
    "jawaban_benar": "E",
    "pembahasan": "Karl Marx memandang konflik kelas antara kaum borjuis (pemilik modal) dan proletar (buruh) sebagai pendorong utama perubahan struktur masyarakat."
  },
  {
    "id": 11,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Perubahan sosial yang berlangsung dalam rentang waktu sangat lama dan melalui rentetan perubahan kecil yang saling mengikuti secara bertahap disebut ....",
    "pilihan": {
      "A": "disintegrasi",
      "B": "evolusi",
      "C": "revolusi",
      "D": "reorganisasi",
      "E": "transformasi radikal"
    },
    "jawaban_benar": "B",
    "pembahasan": "Evolusi adalah perubahan sosial lambat yang terjadi secara bertahap dalam jangka waktu panjang, seperti peralihan masyarakat berburu-meramu menuju agraris."
  },
  {
    "id": 12,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Perubahan tren gaya berpakaian (fesyen) dan model potongan rambut di kalangan remaja perkotaan dikategorikan sebagai bentuk perubahan sosial ....",
    "pilihan": {
      "A": "kecil, karena hanya diikuti golongan tertentu dan tidak mengubah struktur pokok masyarakat",
      "B": "linier, karena membawa peradaban manusia ke tingkat teknologi tertinggi",
      "C": "revolusioner, karena berlangsung mendadak dan menimbulkan konflik fisik",
      "D": "besar, karena merombak seluruh lembaga ekonomi dan politik negara",
      "E": "struktural, karena mengubah sistem pelapisan sosial secara permanen"
    },
    "jawaban_benar": "A",
    "pembahasan": "Perubahan mode pakaian termasuk perubahan kecil (small-scale change) sebab pengaruhnya terbatas pada selera kelompok tertentu tanpa mengguncang institusi dasar masyarakat."
  },
  {
    "id": 13,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pembangunan jalan tol lintas provinsi dan program wajib belajar 12 tahun oleh pemerintah merupakan contoh bentuk perubahan sosial yang ....",
    "pilihan": {
      "A": "bersifat siklus dan berulang",
      "B": "berlangsung secara tidak sengaja",
      "C": "tidak direncanakan (unplanned change)",
      "D": "direncanakan (planned change)",
      "E": "menimbulkan disorganisasi total"
    },
    "jawaban_benar": "D",
    "pembahasan": "Program pembangunan infrastruktur dan pendidikan merupakan perubahan sosial yang dikehendaki/direncanakan oleh agen perubahan (agent of change)."
  },
  {
    "id": 14,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Ketidaksiapan psikologis dan kebingungan yang dialami seseorang ketika berhadapan secara mendadak dengan nilai serta budaya baru yang berbeda dari kebiasaan lamanya disebut ....",
    "pilihan": {
      "A": "akulturasi",
      "B": "culture shock (gegar budaya)",
      "C": "cultural diffusion (difusi budaya)",
      "D": "etnosentrisme",
      "E": "culture lag (ketertinggalan budaya)"
    },
    "jawaban_benar": "B",
    "pembahasan": "Culture shock (gegar budaya) adalah kondisi terkejut, cemas, atau bingung akibat belum siap menerima lingkungan atau tata nilai budaya yang baru."
  },
  {
    "id": 15,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kondisi ketimpangan pertumbuhan kebudayaan ketika kemajuan teknologi (budaya material) berkembang jauh lebih pesat dibandingkan kesiapan norma dan perilaku masyarakat (budaya nonmaterial) disebut ....",
    "pilihan": {
      "A": "culture shock",
      "B": "amalgamasi",
      "C": "asimilasi budaya",
      "D": "culture lag",
      "E": "sekularisasi"
    },
    "jawaban_benar": "D",
    "pembahasan": "William F. Ogburn menyebut kesenjangan kecepatan antara perkembangan budaya material (teknologi) dan budaya nonmaterial (nilai/aturan) sebagai culture lag."
  },
  {
    "id": 16,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Memudarnya norma dan nilai sosial yang berlaku dalam masyarakat akibat perubahan sosial yang terlalu cepat sehingga lembaga sosial tidak dapat berfungsi optimal disebut ....",
    "pilihan": {
      "A": "reorganisasi sosial",
      "B": "integrasi sosial",
      "C": "disorganisasi sosial",
      "D": "mobilitas vertikal",
      "E": "konsolidasi sosial"
    },
    "jawaban_benar": "C",
    "pembahasan": "Disorganisasi sosial terjadi saat nilai dan norma lama melemah akibat perubahan sosial, sementara aturan baru belum mapan."
  },
  {
    "id": 17,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pemanfaatan aplikasi layanan kesehatan daring (telemedicine) seperti Sehatpedia yang memudahkan masyarakat berkonsultasi dengan dokter secara cepat merupakan dampak positif perubahan sosial berupa ....",
    "pilihan": {
      "A": "peningkatan kualitas hidup dan efisiensi akses pelayanan publik",
      "B": "melemahnya fungsi keluarga dalam menjaga kesehatan anggotanya",
      "C": "terjadinya mobilitas sosial vertikal ke bawah secara massal",
      "D": "meningkatnya ketergantungan masyarakat pada obat-obatan impor",
      "E": "munculnya ketimpangan budaya antara generasi tua dan muda"
    },
    "jawaban_benar": "A",
    "pembahasan": "Kemudahan akses konsultasi medis daring meningkatkan kualitas hidup dan efisiensi waktu serta biaya bagi masyarakat."
  },
  {
    "id": 18,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pergeseran status sosial seorang anak petani yang berhasil menempuh pendidikan tinggi hingga menjadi dokter spesialis berkat terbukanya akses pendidikan modern merupakan contoh dampak positif perubahan sosial yaitu ....",
    "pilihan": {
      "A": "mobilitas sosial vertikal ke atas (upward mobility)",
      "B": "mobilitas sosial horizontal antargenerasi",
      "C": "disorganisasi lembaga pendidikan",
      "D": "mobilitas sosial vertikal ke bawah (downward mobility)",
      "E": "stagnasi struktur pelapisan sosial"
    },
    "jawaban_benar": "A",
    "pembahasan": "Perubahan sosial membuka saluran mobilitas sosial (social elevator) melalui pendidikan sehingga individu dapat mengalami kenaikan status (upward mobility)."
  },
  {
    "id": 19,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep & Adaptasi Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Penggunaan Quick Response Code Indonesian Standard (QRIS) telah mengubah kebiasaan transaksi masyarakat Indonesia. Pembeli cukup memindai kode batang melalui ponsel pintar untuk membayar belanjaan tanpa uang tunai (cashless). Meskipun efisiensi transaksi meningkat pesat di pusat perbelanjaan dan UMKM perkotaan, sebagian pedagang tradisional dan warga lanjut usia masih memilih pembayaran tunai secara tatap muka karena merasa lebih nyaman dan kesulitan mengoperasikan aplikasi perbankan digital.",
    "pertanyaan": "Berdasarkan wacana di atas, fenomena masih bertahannya pembayaran tunai di tengah masifnya penggunaan QRIS menunjukkan bahwa ....",
    "pilihan": {
      "A": "perubahan sosial tidak selalu diterima secara serempak karena perbedaan kemampuan adaptasi antarkelompok",
      "B": "sistem ekonomi konvensional lebih efisien dibandingkan sistem pembayaran digital",
      "C": "perubahan sosial hanya terjadi pada kelompok masyarakat berpenghasilan tinggi",
      "D": "pembayaran nontunai gagal dikategorikan sebagai gejala modernisasi di Indonesia",
      "E": "seluruh masyarakat tradisional menolak kemajuan teknologi perbankan secara mutlak"
    },
    "jawaban_benar": "A",
    "pembahasan": "Setiap kelompok masyarakat memiliki kecepatan adaptasi yang berbeda terhadap inovasi teknologi; ketidaksiapan dan kebiasaan lama membuat sebagian warga tetap bertahan pada sistem tunai."
  },
  {
    "id": 20,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Penggunaan Quick Response Code Indonesian Standard (QRIS) telah mengubah kebiasaan transaksi masyarakat Indonesia. Pembeli cukup memindai kode batang melalui ponsel pintar untuk membayar belanjaan tanpa uang tunai (cashless). Meskipun efisiensi transaksi meningkat pesat di pusat perbelanjaan dan UMKM perkotaan, sebagian pedagang tradisional dan warga lanjut usia masih memilih pembayaran tunai secara tatap muka karena merasa lebih nyaman dan kesulitan mengoperasikan aplikasi perbankan digital.",
    "pertanyaan": "Jika ditinjau dari ukuran pengaruhnya terhadap sendi kehidupan ekonomi masyarakat, penerapan sistem pembayaran digital terintegrasi seperti QRIS pada wacana tersebut termasuk dalam bentuk perubahan ....",
    "pilihan": {
      "A": "tidak direncanakan, karena muncul tanpa regulasi dari otoritas perbankan nasional",
      "B": "kecil, karena hanya memengaruhi gaya hidup konsumen di pusat perbelanjaan mewah",
      "C": "lambat, karena membutuhkan waktu berabad-abad untuk menggantikan uang kertas",
      "D": "besar, karena mengubah sistem transaksi perbankan dan perilaku ekonomi masyarakat secara luas",
      "E": "siklus, karena mengembalikan sistem perdagangan pada pola barter tradisional"
    },
    "jawaban_benar": "D",
    "pembahasan": "Digitalisasi sistem pembayaran nasional (QRIS) dikategorikan sebagai perubahan besar karena memengaruhi perilaku transaksi, perbankan, dan perdagangan secara luas."
  },
  {
    "id": 21,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Talcott Parsons dalam perspektif fungsionalis mengemukakan empat proses perubahan sosial untuk menjaga keseimbangan sistem masyarakat, yaitu ....",
    "pilihan": {
      "A": "kelahiran, pertumbuhan, keruntuhan, dan kebangkitan",
      "B": "invention, discovery, difusi, dan akulturasi",
      "C": "teologis, metafisik, positivis, dan ilmiah",
      "D": "tesis, antitesis, sintesis, dan revolusi kelas",
      "E": "diferensiasi, peningkatan adaptif, inklusi, dan generalisasi nilai"
    },
    "jawaban_benar": "E",
    "pembahasan": "Talcott Parsons menjelaskan bahwa perubahan sosial menjaga ekuilibrium melalui diferensiasi struktural, peningkatan kapasitas adaptif, inklusi kelompok baru, dan generalisasi nilai."
  },
  {
    "id": 22,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Ketika pemerintah menerapkan kurikulum baru berbasis teknologi digital, sekolah-sekolah mengadakan pelatihan bagi guru serta menyediakan fasilitas internet agar kegiatan belajar tetap berjalan harmonis. Analisis fenomena ini paling tepat menggunakan teori ....",
    "pilihan": {
      "A": "fungsionalis Talcott Parsons, karena lembaga pendidikan melakukan penyesuaian untuk menjaga stabilitas sistem",
      "B": "evolusi unilinier, karena semua sekolah di dunia memiliki kecepatan perubahan yang seragam",
      "C": "disorganisasi sosial, karena hilangnya seluruh norma pendidikan akibat masuknya perangkat digital",
      "D": "siklus Oswald Spengler, karena sistem pendidikan mengalami kemunduran menuju era tradisional",
      "E": "konflik Karl Marx, karena terjadi perebutan kekuasaan antara guru dan pengembang aplikasi"
    },
    "jawaban_benar": "A",
    "pembahasan": "Teori fungsionalis menekankan bahwa ketika satu unsur berubah (kurikulum/teknologi), unsur lain (guru/fasilitas) melakukan penyesuaian (peningkatan adaptif) demi mempertahankan keseimbangan sistem."
  },
  {
    "id": 23,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perbedaan mendasar antara teori evolusi linier dan teori evolusi multilinier dalam menjelaskan arah perubahan masyarakat adalah ....",
    "pilihan": {
      "A": "teori linier menganggap peradaban selalu berulang, sedangkan multilinier menganggap peradaban selalu mundur",
      "B": "teori linier menolak pengaruh teknologi, sedangkan multilinier menjadikan teknologi sebagai satu-satunya faktor",
      "C": "teori linier meyakini masyarakat berkembang melalui tahapan tunggal yang sama, sedangkan multilinier mengakui jalur perkembangan yang beragam",
      "D": "teori linier hanya berlaku pada masyarakat agraris, sedangkan multilinier hanya berlaku pada masyarakat industri",
      "E": "teori linier berfokus pada konflik kelas buruh, sedangkan multilinier berfokus pada stabilitas norma"
    },
    "jawaban_benar": "C",
    "pembahasan": "Evolusionisme linier (unilinier) mengasumsikan semua masyarakat melewati garis tahapan yang seragam, sedangkan multilinier menekankan variasi jalur perubahan sesuai konteks tiap masyarakat."
  },
  {
    "id": 24,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Di Kabupaten Klaten terdapat dua desa sentra kerajinan gerabah yang sama-sama terdampak gempa bumi tahun 2006, yakni Desa Paseban dan Desa Melikan. Di Dukuh Dolon, Desa Paseban, jumlah perajin gerabah terus merosot dari 77 KK pada 2014 menjadi hanya 20 KK pada 2018 karena tetap mempertahankan bentuk gerabah konvensional yang sepi peminat. Sebaliknya, perajin di Desa Melikan berinovasi menciptakan desain gerabah modern yang fungsional dan estetis sehingga produknya tetap diminati wisatawan mancanegara maupun domestik.",
    "pertanyaan": "Berdasarkan wacana di atas, faktor utama yang menyebabkan keberhasilan perajin gerabah Desa Melikan bertahan dan berkembang dibandingkan Desa Paseban adalah ....",
    "pilihan": {
      "A": "homogenitas penduduk yang menolak masuknya desain budaya luar",
      "B": "sikap terbuka terhadap inovasi dan orientasi pada kebutuhan pasar modern",
      "C": "isolasi wilayah Desa Melikan yang jauh dari jalur kunjungan wisatawan",
      "D": "penghapusan seluruh teknik pembuatan gerabah tradisional warisan leluhur",
      "E": "bantuan modal tanpa batas dari pemerintah daerah pascagempa"
    },
    "jawaban_benar": "B",
    "pembahasan": "Desa Melikan mampu beradaptasi dengan mengembangkan inovasi produk modern sesuai selera pasar (orientasi masa depan dan keterbukaan), sedangkan Desa Paseban stagnan pada pola lama."
  },
  {
    "id": 25,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Di Kabupaten Klaten terdapat dua desa sentra kerajinan gerabah yang sama-sama terdampak gempa bumi tahun 2006, yakni Desa Paseban dan Desa Melikan. Di Dukuh Dolon, Desa Paseban, jumlah perajin gerabah terus merosot dari 77 KK pada 2014 menjadi hanya 20 KK pada 2018 karena tetap mempertahankan bentuk gerabah konvensional yang sepi peminat. Sebaliknya, perajin di Desa Melikan berinovasi menciptakan desain gerabah modern yang fungsional dan estetis sehingga produknya tetap diminati wisatawan mancanegara maupun domestik.",
    "pertanyaan": "Bencana gempa bumi tahun 2006 yang menimpa kedua desa pada wacana tersebut merupakan contoh faktor penyebab perubahan sosial yang berasal dari ....",
    "pilihan": {
      "A": "pertentangan ideologi politik antarwarga desa penghasil gerabah",
      "B": "perubahan kondisi lingkungan alam yang memaksa masyarakat menata ulang sistem sosial ekonominya",
      "C": "peperangan antarwilayah yang merusak infrastruktur kerajinan rakyat",
      "D": "ledakan jumlah penduduk akibat tingginya angka kelahiran pascabencana",
      "E": "penemuan teknologi robotik yang menggantikan seluruh tenaga manusia"
    },
    "jawaban_benar": "B",
    "pembahasan": "Bencana alam seperti gempa bumi mengubah kondisi fisik lingkungan dan mengharuskan masyarakat melakukan adaptasi sosial serta ekonomi."
  },
  {
    "id": 26,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pada era kolonial Hindia Belanda, masyarakat dikelompokkan ke dalam tiga lapisan berdasarkan ras, yakni golongan Eropa, Timur Asing, dan Pribumi (Inlander). Stratifikasi diskriminatif tersebut memicu perlawanan dan pergerakan nasional hingga tercapainya kemerdekaan. Contoh tersebut menunjukkan perubahan sosial yang disebabkan oleh ....",
    "pilihan": {
      "A": "difusi teknologi komunikasi digital dari negara-negara Eropa",
      "B": "bencana alam yang mengubah bentang geografis kepulauan",
      "C": "konflik sosial akibat ketidakadilan dan diskriminasi struktur sosial",
      "D": "bonus demografi yang meningkatkan jumlah tenaga kerja terdidik",
      "E": "perubahan iklim ekstrem yang menurunkan hasil pertanian rakyat"
    },
    "jawaban_benar": "C",
    "pembahasan": "Ketimpangan dan diskriminasi struktural memicu konflik sosial yang berujung pada transformasi sistem politik dan struktur masyarakat."
  },
  {
    "id": 27,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pembangunan kawasan industri terpadu di pinggiran kota merupakan perubahan yang direncanakan pemerintah untuk membuka lapangan kerja. Namun, kebijakan tersebut memicu arus urbanisasi tak terkendali dan munculnya permukiman kumuh di sekitar pabrik. Munculnya permukiman kumuh tersebut dikategorikan sebagai ....",
    "pilihan": {
      "A": "reorganisasi sosial yang bertujuan menata tata ruang wilayah perkotaan",
      "B": "perubahan sosial yang dikehendaki untuk menekan kepadatan penduduk desa",
      "C": "perubahan sosial yang tidak direncanakan (unplanned change) sebagai dampak ikutan pembangunan",
      "D": "generalisasi nilai baru yang diterima secara harmonis oleh seluruh warga kota",
      "E": "perubahan evolusioner yang direncanakan oleh para pemilik modal industri"
    },
    "jawaban_benar": "C",
    "pembahasan": "Permukiman kumuh adalah efek samping yang tidak diinginkan dan tidak direncanakan (unplanned change) dari proses pembangunan industri dan urbanisasi."
  },
  {
    "id": 28,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pemerintah kota membangun jalur khusus sepeda dan menyediakan transportasi umum modern ber-AC untuk mengurangi kemacetan. Akan tetapi, banyak pengendara sepeda motor tetap menerobos jalur sepeda dan membuang sampah di dalam bus. Fenomena ini mencerminkan terjadinya ....",
    "pilihan": {
      "A": "culture lag, karena kesiapan mental dan kepatuhan norma warga tertinggal dari kemajuan fasilitas fisik",
      "B": "culture shock, karena warga mengalami ketakutan ekstrem melihat bus modern",
      "C": "mobilitas horizontal, karena perpindahan pengguna kendaraan pribadi ke angkutan umum",
      "D": "asimilasi sosial, karena pengendara motor dan pesepeda saling meleburkan aturan",
      "E": "inovasi budaya, karena terciptanya aturan lalu lintas baru yang lebih fleksibel"
    },
    "jawaban_benar": "A",
    "pembahasan": "Fasilitas fisik modern (budaya material) sudah tersedia, tetapi kesadaran disiplin dan etika publik (budaya nonmaterial) belum mengimbanginya, yang merupakan ciri culture lag."
  },
  {
    "id": 29,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Maraknya kasus penipuan investasi berkedok aplikasi robot trading yang sempat viral sebelum adanya regulasi hukum yang secara spesifik mengaturnya menunjukkan gejala ....",
    "pilihan": {
      "A": "disorganisasi sosial akibat kekosongan norma baru di tengah cepatnya inovasi digital",
      "B": "integrasi normatif karena masyarakat sepakat melegalkan transaksi berisiko tinggi",
      "C": "siklus peradaban yang mengembalikan sistem keuangan pada mekanisme tradisional",
      "D": "evolusi hukum yang berjalan lebih cepat daripada perkembangan teknologi informasi",
      "E": "stabilitas institusi ekonomi dalam melindungi seluruh aset nasabah perbankan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Disorganisasi sosial muncul ketika perubahan teknologi melahirkan perilaku menyimpang baru sementara aturan dan lembaga kontrol sosial belum siap menindakinya."
  },
  {
    "id": 30,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan pernyataan berikut:\n1) Pergantian model sepatu olahraga setiap musim.\n2) Otomatisasi mesin pabrik yang menggantikan ribuan buruh.\n3) Penerapan sistem pembelajaran jarak jauh (daring) secara nasional.\n4) Perubahan selera musik populer di kalangan pelajar SMA.\n5) Peralihan sistem pemerintahan dari monarki absolut menjadi demokrasi.\n\nPerubahan sosial yang berpengaruh besar terhadap struktur dan institusi masyarakat ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "2), 4), dan 5)",
      "B": "3), 4), dan 5)",
      "C": "1), 2), dan 4)",
      "D": "1), 3), dan 4)",
      "E": "2), 3), dan 5)"
    },
    "jawaban_benar": "E",
    "pembahasan": "Otomatisasi industri (2), sistem pendidikan daring nasional (3), dan perubahan sistem politik (5) mengubah sendi-sendi pokok kehidupan masyarakat secara luas (perubahan besar)."
  },
  {
    "id": 31,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Revolusi Industri 4.0 yang ditandai dengan integrasi sistem siber-fisik, Internet of Things (IoT), dan kecerdasan buatan telah mengubah cara manusia bekerja, bertransaksi, dan berkomunikasi dalam waktu relatif singkat. Karakteristik utama perubahan sosial tersebut adalah ....",
    "pilihan": {
      "A": "bersifat lokal dan tidak memiliki keterkaitan dengan jaringan ekonomi antarnegara",
      "B": "mengulang kembali pola produksi manual yang pernah ada pada abad ke-17",
      "C": "berlangsung cepat dan menyentuh sendi-sendi pokok kehidupan masyarakat secara global",
      "D": "terjadi secara lambat melalui akumulasi kebiasaan adat istiadat selama ribuan tahun",
      "E": "hanya berdampak pada kelompok elit peneliti tanpa memengaruhi masyarakat umum"
    },
    "jawaban_benar": "C",
    "pembahasan": "Revolusi Industri 4.0 merupakan contoh perubahan cepat (revolusi) dan besar karena mentransformasi struktur ekonomi, pekerjaan, dan interaksi sosial secara mendasar."
  },
  {
    "id": 32,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan indikator berikut:\n1) Sistem pelapisan sosial yang terbuka (open stratification).\n2) Ketimpangan akses pendidikan dan kemiskinan struktural.\n3) Sikap menghargai karya orang lain dan keinginan untuk maju.\n4) Rasa takut akan terjadinya kegoyahan pada integrasi kebudayaan.\n5) Kontak dengan kebudayaan lain melalui perdagangan internasional.\n\nFaktor-faktor yang mendorong percepatan perubahan sosial ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "2), 3), dan 4)",
      "B": "3), 4), dan 5)",
      "C": "1), 3), dan 5)",
      "D": "1), 2), dan 4)",
      "E": "2), 4), dan 5)"
    },
    "jawaban_benar": "C",
    "pembahasan": "Stratifikasi sosial terbuka (1), penghargaan terhadap inovasi/prestasi (3), dan kontak budaya luar (5) adalah pendorong perubahan sosial, sedangkan nomor 2 dan 4 adalah penghambat."
  },
  {
    "id": 33,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Menurut teori siklus yang dikemukakan oleh Arnold Toynbee dan Oswald Spengler, perjalanan sejarah perubahan sosial suatu peradaban masyarakat digambarkan seperti ....",
    "pilihan": {
      "A": "tangga bertingkat yang setiap anak tangganya ditentukan oleh kemenangan kelas pekerja",
      "B": "garis lurus yang terus bergerak naik menuju titik kesempurnaan teknologi tanpa akhir",
      "C": "roda yang berputar melalui fase kelahiran, pertumbuhan, kemunduran, hingga keruntuhan dan berulang kembali",
      "D": "jaringan organisme biologis yang selalu mempertahankan kondisi statis tanpa gejolak",
      "E": "cabang-cabang pohon yang tumbuh menyebar ke arah yang sama sekali tidak dapat diprediksi"
    },
    "jawaban_benar": "C",
    "pembahasan": "Teori siklus memandang perubahan sosial sebagai proses berulang (siklikal): lahir, tumbuh, mencapai puncak, merosot, lalu runtuh."
  },
  {
    "id": 34,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Sebuah negara maju mengalami tingkat kelahiran yang sangat rendah selama tiga dekade terakhir sehingga jumlah penduduk lanjut usia jauh melampaui usia produktif. Kondisi demografis tersebut berpotensi memicu perubahan sosial berupa ....",
    "pilihan": {
      "A": "terjadinya bonus demografi yang mempercepat pertumbuhan ekonomi nasional",
      "B": "menurunnya penerimaan pajak negara dan tingginya ketergantungan pada tenaga kerja imigran",
      "C": "meningkatnya homogenitas budaya akibat tertutupnya pintu migrasi internasional",
      "D": "berkurangnya kebutuhan layanan kesehatan dan dana pensiun bagi warga negara",
      "E": "meledaknya angka pengangguran usia muda di sektor industri manufaktur"
    },
    "jawaban_benar": "B",
    "pembahasan": "Pertumbuhan penduduk yang terlalu rendah/negatif menurunkan rasio usia produktif, mengurangi basis pajak, dan mendorong masuknya imigran untuk mengisi kekurangan tenaga kerja."
  },
  {
    "id": 35,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Ekspansi perkebunan monokultur dan penambangan terbuka secara masif untuk memenuhi permintaan komoditas ekspor telah mengakibatkan hilangnya hutan adat dan pencemaran sungai di sekitar permukiman warga. Dampak negatif perubahan sosial berdasarkan ilustrasi tersebut adalah ....",
    "pilihan": {
      "A": "efisiensi pemanfaatan lahan yang meningkatkan keanekaragaman hayati setempat",
      "B": "penguatan norma adat dalam membatasi eksploitasi sumber daya alam desa",
      "C": "terjadinya culture shock akibat masuknya pekerja asing berpendidikan tinggi",
      "D": "kerusakan lingkungan fisik yang mengancam keberlanjutan mata pencarian masyarakat lokal",
      "E": "meningkatnya mobilitas vertikal masyarakat adat menjadi pemilik modal besar"
    },
    "jawaban_benar": "D",
    "pembahasan": "Eksploitasi sumber daya alam berlebihan demi kepentingan ekonomi memicu kerusakan lingkungan dan hilangnya sumber penghidupan warga lokal."
  },
  {
    "id": 36,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Ketika terjadi kasus penyimpangan sosial baru di dunia maya yang meresahkan publik dan memicu perdebatan tajam, masyarakat menuntut pembaruan undang-undang serta penegakan etika digital agar ketertiban pulih kembali. Proses pemulihan tatanan nilai dan lembaga tersebut dalam sosiologi disebut ....",
    "pilihan": {
      "A": "degradasi moral",
      "B": "disorganisasi sosial",
      "C": "segregasi sosial",
      "D": "anomali budaya",
      "E": "reorganisasi sosial"
    },
    "jawaban_benar": "E",
    "pembahasan": "Reorganisasi sosial adalah proses pembentukan kembali norma-norma dan lembaga-lembaga baru untuk menyesuaikan diri dengan perubahan sosial setelah terjadinya disorganisasi."
  },
  {
    "id": 37,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori & Analisis Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Sebelum tahun 1970, paradigma pembangunan di banyak negara berkembang hanya berfokus pada pertumbuhan ekonomi, akumulasi modal, dan peningkatan pendapatan nasional (PDB). Namun, data empiris menunjukkan bahwa beberapa negara yang sukses mencapai pertumbuhan ekonomi tinggi justru menghadapi lonjakan angka pengangguran, melebarnya jurang ketimpangan pendapatan, serta tingginya angka kriminalitas dan kemiskinan struktural. Fenomena ini menyadarkan para ilmuwan sosial bahwa pertumbuhan ekonomi semata tidak otomatis menjamin peningkatan kesejahteraan sosial masyarakat secara merata.",
    "pertanyaan": "Apabila fenomena ketimpangan di balik tingginya pertumbuhan ekonomi pada wacana di atas dianalisis menggunakan perspektif teori konflik Karl Marx, akar permasalahan sosial tersebut terletak pada ....",
    "pilihan": {
      "A": "terjadinya difusi teknologi modern yang terlalu lambat masuk ke wilayah pedesaan dibandingkan wilayah perkotaan",
      "B": "akumulasi modal yang terpusat pada segelintir elite pemilik faktor produksi sementara kelas pekerja tidak menikmati distribusi hasil pembangunan secara adil",
      "C": "ketidakmampuan lembaga adat dalam menjaga keseimbangan fungsional antara sektor pertanian dan sektor industri",
      "D": "berulangnya siklus kemunduran peradaban yang secara alamiah terjadi setelah sebuah negara mencapai puncak kemakmuran",
      "E": "tahapan evolusi pemikiran masyarakat yang masih berada pada fase metafisik sehingga menolak rasionalitas ekonomi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Teori konflik menyoroti bagaimana struktur ekonomi kapitalistik memusatkan keuntungan pada pemilik modal dan menciptakan ketimpangan kelas, sehingga pertumbuhan ekonomi tidak dirasakan merata."
  },
  {
    "id": 38,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Sebelum tahun 1970, paradigma pembangunan di banyak negara berkembang hanya berfokus pada pertumbuhan ekonomi, akumulasi modal, dan peningkatan pendapatan nasional (PDB). Namun, data empiris menunjukkan bahwa beberapa negara yang sukses mencapai pertumbuhan ekonomi tinggi justru menghadapi lonjakan angka pengangguran, melebarnya jurang ketimpangan pendapatan, serta tingginya angka kriminalitas dan kemiskinan struktural. Fenomena ini menyadarkan para ilmuwan sosial bahwa pertumbuhan ekonomi semata tidak otomatis menjamin peningkatan kesejahteraan sosial masyarakat secara merata.",
    "pertanyaan": "Munculnya lonjakan pengangguran dan kriminalitas di tengah keberhasilan program pembangunan ekonomi pada wacana tersebut diklasifikasikan sebagai perubahan sosial tidak terencana karena ....",
    "pilihan": {
      "A": "merupakan efek samping laten yang muncul di luar tujuan dan proyeksi perencana kebijakan pembangunan",
      "B": "perubahan tersebut hanya berdampak kecil pada kelompok elit pemilik modal di ibu kota negara",
      "C": "seluruh masyarakat menolak program peningkatan pendapatan nasional sejak awal pelaksanaannya",
      "D": "proses tersebut berlangsung secara evolusioner selama ribuan tahun tanpa campur tangan manusia",
      "E": "pemerintah memang merancang peningkatan kriminalitas sebagai indikator keberhasilan industrialisasi"
    },
    "jawaban_benar": "A",
    "pembahasan": "Perubahan tidak direncanakan (unplanned change) adalah konsekuensi yang terjadi di luar jangkauan perkiraan atau tujuan awal agen perencana pembangunan."
  },
  {
    "id": 39,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab & Adaptasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Pulau Bungin di Kecamatan Alas, Kabupaten Sumbawa, Nusa Tenggara Barat, dikenal sebagai salah satu pulau berpenduduk terpadat di dunia. Di atas lahan seluas 8,5 hektare bermukim sekitar 5.000 jiwa masyarakat Suku Bajo. Keterbatasan lahan membuat desa ini hampir tidak memiliki garis pantai maupun ruang terbuka hijau. Untuk membangun rumah baru bagi generasi yang baru menikah, warga melakukan reklamasi mandiri menggunakan tumpukan batu karang mati dan pasir laut, bahkan sebagian warga memilih tinggal satu atap yang dihuni oleh 3 hingga 4 kepala keluarga sekaligus.",
    "pertanyaan": "Analisis sosiologis yang paling tepat mengenai hubungan antara faktor penyebab dan bentuk adaptasi perubahan sosial masyarakat Pulau Bungin pada wacana di atas adalah ....",
    "pilihan": {
      "A": "gegar budaya akibat masuknya wisatawan asing membuat warga mengabaikan kearifan lokal dalam menjaga terumbu karang",
      "B": "konflik antarsuku di Pulau Sumbawa menyebabkan warga Suku Bajo terisolasi dan dilarang membangun ruang terbuka hijau",
      "C": "pertumbuhan jumlah penduduk di ruang geografis yang terbatas mendorong perubahan struktur permukiman dan pola hunian keluarga luas (extended family)",
      "D": "kemajuan teknologi arsitektur modern memaksa Suku Bajo meninggalkan mata pencarian sebagai nelayan tradisional",
      "E": "perubahan iklim global menenggelamkan seluruh daratan Pulau Bungin sehingga warga beralih ke sektor industri pariwisata"
    },
    "jawaban_benar": "C",
    "pembahasan": "Pertambahan populasi (faktor demografis) pada wilayah sempit memicu perubahan fisik (reklamasi) dan perubahan struktur sosial rumah tangga (tinggal bersama 3–4 KK)."
  },
  {
    "id": 40,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Lingkungan & Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Pulau Bungin di Kecamatan Alas, Kabupaten Sumbawa, Nusa Tenggara Barat, dikenal sebagai salah satu pulau berpenduduk terpadat di dunia. Di atas lahan seluas 8,5 hektare bermukim sekitar 5.000 jiwa masyarakat Suku Bajo. Keterbatasan lahan membuat desa ini hampir tidak memiliki garis pantai maupun ruang terbuka hijau. Untuk membangun rumah baru bagi generasi yang baru menikah, warga melakukan reklamasi mandiri menggunakan tumpukan batu karang mati dan pasir laut, bahkan sebagian warga memilih tinggal satu atap yang dihuni oleh 3 hingga 4 kepala keluarga sekaligus.",
    "pertanyaan": "Jika praktik reklamasi menggunakan terumbu karang mati dan pasir laut terus dilakukan tanpa perencanaan ekologis jangka panjang untuk mengatasi kepadatan penduduk Pulau Bungin, konsekuensi sosiologis yang paling berisiko terjadi adalah ....",
    "pilihan": {
      "A": "menurunnya tingkat solidaritas mekanik antarwarga karena setiap keluarga memiliki lahan pertanian pribadi yang luas",
      "B": "berubahnya struktur masyarakat Pulau Bungin menjadi pusat industri manufaktur berteknologi tinggi",
      "C": "degradasi ekosistem pesisir yang menurunkan hasil tangkapan ikan sehingga mengancam ketahanan ekonomi warga setempat",
      "D": "hilangnya seluruh ikatan kekerabatan Suku Bajo akibat meningkatnya arus migrasi keluar pulau",
      "E": "terjadinya bonus demografi yang menurunkan angka ketergantungan penduduk usia nonproduktif secara drastis"
    },
    "jawaban_benar": "C",
    "pembahasan": "Kerusakan ekosistem laut akibat eksploitasi karang/pesisir akan merusak habitat ikan yang menjadi tumpuan hidup utama masyarakat nelayan Bajo."
  },
  {
    "id": 41,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Emile Durkheim menjelaskan perubahan sosial melalui pergeseran bentuk solidaritas masyarakat, dari solidaritas mekanik menuju solidaritas organik. Manakah ilustrasi berikut yang paling akurat menggambarkan transformasi tersebut?",
    "pilihan": {
      "A": "Masyarakat kota metropolitan kembali menerapkan sistem barter dan hukum adat tidak tertulis setelah mengalami krisis moneter global",
      "B": "Masyarakat desa agraris yang semula memiliki pembagian kerja sederhana dan ikatan kesamaan nilai bergeser menjadi masyarakat kota industri dengan spesialisasi profesi yang saling bergantung",
      "C": "Sebuah peradaban besar mengalami fase kelahiran, kejayaan ekonomi, kemerosotan moral, hingga akhirnya runtuh digantikan peradaban baru",
      "D": "Masyarakat meninggalkan kepercayaan terhadap mitos dan roh leluhur lalu beralih sepenuhnya pada metode pembuktian ilmiah di laboratorium",
      "E": "Kelompok buruh pabrik melakukan pemogokan massal untuk menuntut pembagian keuntungan yang setara dari pemilik perusahaan multinasional"
    },
    "jawaban_benar": "B",
    "pembahasan": "Durkheim mengaitkan evolusi sosial dengan pembagian kerja (division of labor): solidaritas mekanik (homogen, ikatan kesamaan) berubah menjadi solidaritas organik (heterogen, saling ketergantungan fungsional)."
  },
  {
    "id": 42,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam proses perubahan sosial menurut Talcott Parsons, tahap 'inklusi' dan 'generalisasi nilai' memiliki peran krusial dalam mencegah disintegrasi sosial. Contoh konkret keberhasilan kedua tahap tersebut dalam masyarakat multikultural adalah ....",
    "pilihan": {
      "A": "pengakuan hak-hak kelompok minoritas dan penyandang disabilitas dalam kebijakan publik yang kemudian diterima sebagai norma keadilan bersama oleh seluruh warga",
      "B": "penutupan akses informasi luar negeri oleh pemerintah agar generasi muda tidak terpengaruh gaya hidup individualistis",
      "C": "pemaksaan satu bahasa dan budaya kelompok mayoritas kepada seluruh warga negara demi menciptakan keseragaman nasional",
      "D": "penolakan masyarakat adat terhadap pembangunan infrastruktur jalan dan jaringan listrik karena dianggap merusak kesakralan alam",
      "E": "pemisahan permukiman penduduk berdasarkan latar belakang etnik dan kelas ekonomi untuk mencegah gesekan sosial sehari-hari"
    },
    "jawaban_benar": "A",
    "pembahasan": "Inklusi adalah pengintegrasian kelompok-kelompok yang sebelumnya terpinggirkan ke dalam sistem sosial, sedangkan generalisasi nilai terjadi saat nilai-nilai baru tersebut dilegitimasi bersama."
  },
  {
    "id": 43,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perhatikan dua kasus berikut:\nKasus X: Seorang siswa dari daerah terpencil pindah ke kota besar dan mengalami kecemasan hebat serta menarik diri dari pergaulan karena terkejut melihat gaya komunikasi teman-temannya yang lugas dan serba digital.\nKasus Y: Pemerintah menyediakan aplikasi pelaporan pajak daring yang canggih, namun mayoritas wajib pajak tetap mengantre di kantor pajak karena tidak memahami literasi digital dan khawatir salah input data.\n\nPerbedaan analisis sosiologis yang tepat antara Kasus X dan Kasus Y adalah ....",
    "pilihan": {
      "A": "Kasus X menunjukkan culture shock pada aspek psikologis-budaya individu, sedangkan Kasus Y menunjukkan culture lag akibat ketertinggalan kesiapan kompetensi masyarakat terhadap teknologi",
      "B": "Kasus X terjadi karena faktor penghambat berupa kepentingan tertanam (vested interest), sedangkan Kasus Y terjadi karena konflik antarkelas",
      "C": "Kasus X menggambarkan mobilitas sosial vertikal ke bawah, sedangkan Kasus Y menggambarkan asimilasi budaya digital",
      "D": "Kasus X mencerminkan perubahan sosial besar yang direncanakan, sedangkan Kasus Y mencerminkan perubahan sosial kecil yang bersifat siklus",
      "E": "Kasus X merupakan contoh disorganisasi sosial di sekolah, sedangkan Kasus Y merupakan contoh reorganisasi birokrasi perpajakan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Kasus X adalah gegar budaya (culture shock) akibat tekanan psikologis menghadapi lingkungan budaya baru; Kasus Y adalah ketertinggalan budaya (culture lag) antara kemajuan alat (material) dan kesiapan perilaku/pengetahuan (nonmaterial)."
  },
  {
    "id": 44,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam struktur birokrasi atau masyarakat tradisional, sering kali sekelompok elite yang telah menikmati hak istimewa dan keuntungan ekonomi dari sistem lama secara diam-diam menghalangi program reformasi atau digitalisasi layanan publik. Dalam sosiologi, faktor penghambat perubahan sosial ini dikenal sebagai ....",
    "pilihan": {
      "A": "ideological dogmatism (dogmatisme ideologi)",
      "B": "demographic stagnation (stagnasi demografis)",
      "C": "geographic isolation (isolasi geografis)",
      "D": "cultural animosity (pertentangan kebudayaan)",
      "E": "vested interest (kepentingan yang tertanam kuat)"
    },
    "jawaban_benar": "E",
    "pembahasan": "Vested interest adalah kepentingan-kepentingan yang telah tertanam kuat pada pihak yang diuntungkan oleh sistem lama, sehingga mereka menentang pembaruan yang mengancam posisinya."
  },
  {
    "id": 45,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Penyebab Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Indonesia diproyeksikan mengalami puncak bonus demografi pada rentang tahun 2020–2045 dengan proporsi penduduk usia produktif (15–64 tahun) mencapai sekitar 70%. Apabila negara gagal menyediakan pendidikan vokasi yang relevan dan penciptaan lapangan kerja berkualitas, skenario perubahan sosial yang paling mungkin terjadi adalah ....",
    "pilihan": {
      "A": "perubahan bonus demografi menjadi beban demografi yang ditandai lonjakan pengangguran terdidik, kemiskinan, dan kerawanan konflik sosial",
      "B": "penurunan angka urbanisasi secara drastis karena seluruh penduduk usia produktif kembali ke sektor pertanian tradisional",
      "C": "meningkatnya rasio ketergantungan penduduk lansia yang menguras seluruh anggaran jaminan sosial negara",
      "D": "terjadinya kekurangan tenaga kerja ekstrem sehingga industri nasional terpaksa bergantung pada imigran dari negara maju",
      "E": "percepatan mobilitas sosial vertikal ke atas secara otomatis karena melimpahnya jumlah penduduk usia muda"
    },
    "jawaban_benar": "A",
    "pembahasan": "Bonus demografi bermata dua: tanpa kualitas SDM dan penyerapan kerja yang memadai, melimpahnya usia produktif justru memicu pengangguran massal dan instabilitas sosial."
  },
  {
    "id": 46,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Bentuk Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perubahan tren desain interior rumah minimalis yang kembali mengadopsi ornamen kayu tradisional Nusantara dengan sentuhan teknologi smart home merupakan fenomena yang kompleks. Jika dianalisis berdasarkan bentuk perubahan sosialnya, fenomena ini menunjukkan ....",
    "pilihan": {
      "A": "disorganisasi sosial akibat hilangnya fungsi rumah sebagai tempat sosialisasi primer anak",
      "B": "perubahan kecil yang tidak memiliki keterkaitan sama sekali dengan perkembangan ilmu pengetahuan",
      "C": "kombinasi pola siklus pada kembalinya selera estetika tradisional dan pola linier pada kemajuan teknologi hunian",
      "D": "evolusi unilinier yang membuktikan bahwa masyarakat kota menolak seluruh unsur budaya modern",
      "E": "perubahan revolusioner yang menghancurkan seluruh struktur keluarga batih di wilayah perkotaan"
    },
    "jawaban_benar": "C",
    "pembahasan": "Kembalinya gaya/selera lama mencerminkan pola siklus (berulang), sementara integrasi teknologi smart home mencerminkan kemajuan linier."
  },
  {
    "id": 47,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Konsep Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Penemuan mesin cetak oleh Johannes Gutenberg pada abad ke-15 tidak hanya mengubah industri percetakan buku, tetapi juga mempercepat penyebaran ilmu pengetahuan, meruntuhkan monopoli informasi segelintir elite, dan memicu reformasi sosial-keagamaan di Eropa. Dalam konsep perubahan sosial William F. Ogburn, rangkaian peristiwa ini menunjukkan ....",
    "pilihan": {
      "A": "dampak berantai dari suatu invention teknologi yang memicu difusi gagasan dan transformasi struktur institusi sosial",
      "B": "stagnasi peradaban akibat hilangnya tradisi lisan dalam pewarisan nilai-nilai budaya",
      "C": "konflik kelas antara pemilik mesin cetak dan penulis naskah yang menghentikan kemajuan sains",
      "D": "proses culture lag di mana masyarakat Eropa menolak membaca buku selama beberapa abad",
      "E": "perubahan sosial kecil yang hanya memengaruhi kebiasaan membaca kalangan bangsawan istana"
    },
    "jawaban_benar": "A",
    "pembahasan": "Sebuah penemuan besar (invention) mendorong difusi pengetahuan secara luas dan mengubah tatanan lembaga pendidikan, agama, serta politik secara struktural."
  },
  {
    "id": 48,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Dampak Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Digitalisasi sistem rekrutmen kerja dan munculnya ekonomi gig (pekerja lepas berbasis aplikasi) membuat individu dari latar belakang keluarga prasejahtera di daerah dapat bekerja untuk perusahaan global tanpa harus pindah ke ibu kota. Dampak sosiologis positif dari fenomena ini terhadap struktur masyarakat adalah ....",
    "pilihan": {
      "A": "hilangnya seluruh jenis pekerjaan formal di sektor pelayanan publik dan pemerintahan",
      "B": "terbukanya saluran mobilitas sosial vertikal ke atas yang melampaui hambatan geografis",
      "C": "menguatnya sistem kasta tertutup yang membatasi akses pekerjaan berdasarkan keturunan",
      "D": "terjadinya homogenitas pendapatan di seluruh lapisan masyarakat tanpa perbedaan keahlian",
      "E": "menurunnya tingkat persaingan kompetensi karena semua pelamar diterima tanpa seleksi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Teknologi digital memperluas saluran mobilitas sosial (upward mobility) karena akses pasar kerja global kini dapat dijangkau lintas wilayah."
  },
  {
    "id": 49,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Faktor Pendorong & Penghambat",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Sebuah komunitas adat memiliki aturan ketat yang melarang warganya menikah dengan orang luar suku serta membatasi penggunaan bahasa Indonesia dalam komunikasi sehari-hari. Dampak jangka panjang dari struktur sosial tertutup tersebut terhadap dinamika perubahan sosial komunitas adalah ....",
    "pilihan": {
      "A": "terjadinya revolusi sosial yang merombak seluruh struktur kepemimpinan adat dalam waktu singkat",
      "B": "meningkatnya heterogenitas penduduk yang mempercepat lahirnya berbagai penemuan teknologi baru",
      "C": "hilangnya identitas budaya asli secara cepat akibat dominasi nilai-nilai modernisasi dari luar",
      "D": "lambatnya proses difusi inovasi dan asimilasi budaya sehingga masyarakat rentan mengalami ketertinggalan akses pembangunan",
      "E": "mudahnya warga beradaptasi dengan persaingan ekonomi digital di tingkat regional maupun global"
    },
    "jawaban_benar": "D",
    "pembahasan": "Ketertutupan sosial dan pembatasan kontak dengan pihak luar (homogenitas tinggi) merupakan faktor penghambat utama masuknya pembaruan dan perubahan sosial."
  },
  {
    "id": 50,
    "bab": "Bab 1: Perubahan Sosial",
    "topik": "Teori Perubahan Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perhatikan pernyataan berikut:\n'Masyarakat modern tidak lagi bergerak dalam satu lintasan sejarah yang seragam; negara-negara di Asia Timur mampu mencapai industrialisasi canggih tanpa harus melepaskan nilai-nilai kekeluargaan dan tradisi komunal mereka.'\n\nPernyataan tersebut merupakan kritik terhadap teori evolusi unilinier sekaligus menguatkan pandangan ....",
    "pilihan": {
      "A": "determinisme teknologi, bahwa mesin produksi secara otomatis menghapus seluruh nilai tradisi lokal",
      "B": "teori konflik ortodoks, bahwa industrialisasi hanya dapat tercapai melalui revolusi bersenjata kelas buruh",
      "C": "disorganisasi permanen, bahwa perpaduan tradisi dan teknologi selalu menghancurkan stabilitas negara",
      "D": "evolusi multilinier, bahwa setiap masyarakat menempuh jalur modernisasi yang unik sesuai akar budayanya",
      "E": "teori siklus ekstrem, bahwa seluruh negara industri pada akhirnya akan kembali ke zaman berburu-meramu"
    },
    "jawaban_benar": "D",
    "pembahasan": "Teori evolusi multilinier menegaskan bahwa perubahan dari masyarakat sederhana menuju kompleks tidak harus mengikuti satu jalur Barat yang tunggal, melainkan beragam sesuai budaya lokal."
  },
  {
    "id": 51,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Konsep Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Globalisasi sering digambarkan sebagai kondisi 'borderless world' atau dunia tanpa batas, yang artinya ....",
    "pilihan": {
      "A": "arus informasi, barang, jasa, dan interaksi antarmanusia dapat melintasi batas-batas wilayah negara dengan sangat cepat",
      "B": "semua penduduk dunia hanya menggunakan satu mata uang dan satu bahasa resmi yang sama",
      "C": "setiap negara mampu memenuhi seluruh kebutuhan ekonominya tanpa melakukan perdagangan internasional",
      "D": "perpindahan penduduk antarnegara tidak lagi memerlukan paspor, visa, maupun pemeriksaan imigrasi",
      "E": "seluruh batas wilayah teritorial dan kedaulatan hukum setiap negara di dunia telah dihapuskan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Borderless world bermakna terhubungnya masyarakat global secara intensif sehingga pertukaran informasi, modal, barang, dan budaya melampaui batas geografis negara."
  },
  {
    "id": 52,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Konsep Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Sosiolog George Ritzer mendefinisikan globalisasi sebagai proses transplanet (transplanetary process) yang ditandai oleh meningkatnya ....",
    "pilihan": {
      "A": "likuiditas dan arus multiarah dari orang, objek, tempat, serta informasi ke seluruh penjuru dunia",
      "B": "pembatasan arus komunikasi digital oleh pemerintah di setiap negara berdaulat",
      "C": "isolasi ekonomi negara-negara berkembang untuk melindungi industri dalam negeri",
      "D": "penguasaan wilayah jajahan secara fisik melalui ekspansi kekuatan militer",
      "E": "homogenitas adat istiadat lokal yang tertutup dari pengaruh kebudayaan asing"
    },
    "jawaban_benar": "A",
    "pembahasan": "George Ritzer menekankan konsep 'likuiditas' (kemudahan mengalir/bergerak) dan arus multiarah dalam pertukaran global."
  },
  {
    "id": 53,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Sejarah Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Menurut Luke Martell dalam buku The Sociology of Globalization, jejak awal globalisasi pada periode pramodern ditandai dengan terbukanya jalur perdagangan internasional yang menghubungkan Eropa dan Asia, yaitu ....",
    "pilihan": {
      "A": "Kerja Sama Ekonomi Asia-Pasifik (APEC)",
      "B": "Perjanjian Perdagangan Bebas WTO",
      "C": "Terusan Suez dan Terusan Panama",
      "D": "Jalur Sutra dan Jalur Rempah",
      "E": "Jaringan Kabel Serat Optik Bawah Laut"
    },
    "jawaban_benar": "D",
    "pembahasan": "Luke Martell mencatat bahwa globalisasi awal pramodern telah berlangsung melalui perdagangan lintas benua di Jalur Sutra (darat) dan Jalur Rempah (laut)."
  },
  {
    "id": 54,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Transformasi Global",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Dalam teori sistem dunia (world-system theory) yang dikemukakan oleh Immanuel Wallerstein, negara-negara di dunia dibagi ke dalam tiga zona hierarki ekonomi, yaitu ....",
    "pilihan": {
      "A": "negara pusat (core), semi pinggiran (semi-peripheral), dan pinggiran (peripheral)",
      "B": "negara pengekspor minyak, negara penghasil jasa, dan negara pengimpor pangan",
      "C": "negara maju, negara industri baru, dan negara agraris tradisional",
      "D": "negara blok barat, negara blok timur, dan negara gerakan nonblok",
      "E": "negara berdaulat penuh, negara persemakmuran, dan negara protektorat"
    },
    "jawaban_benar": "A",
    "pembahasan": "Immanuel Wallerstein mengklasifikasikan sistem ekonomi dunia ke dalam tiga zona ketergantungan: core (pusat), semi-peripheral (semi pinggiran), dan peripheral (pinggiran)."
  },
  {
    "id": 55,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Konsep 'glokalisasi' yang diperkenalkan oleh Roland Robertson dalam kajian sosial budaya globalisasi mengandung makna ....",
    "pilihan": {
      "A": "isolasi komunitas adat dari jaringan komunikasi digital agar tidak tercemar modernisasi",
      "B": "penolakan mutlak terhadap segala bentuk produk, teknologi, dan informasi dari luar negeri",
      "C": "pemaksaan budaya negara-negara Barat untuk menggantikan sistem nilai di negara berkembang",
      "D": "perpaduan antara unsur budaya global dan kearifan lokal sehingga budaya lokal tetap lestari sekaligus dikenal dunia",
      "E": "penghapusan total seluruh tradisi daerah agar masyarakat dapat beradaptasi dengan budaya asing"
    },
    "jawaban_benar": "D",
    "pembahasan": "Glokalisasi (think globally, act locally) memadukan wawasan global dengan kearifan lokal, serta mempromosikan budaya lokal ke kancah dunia."
  },
  {
    "id": 56,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Gerakan global mematikan lampu dan peralatan listrik yang tidak diperlukan selama satu jam pada malam hari untuk meningkatkan kesadaran terhadap perubahan iklim disebut ....",
    "pilihan": {
      "A": "Earth Hour",
      "B": "Zero Waste Movement",
      "C": "World Water Day",
      "D": "Green Revolution",
      "E": "Clean Energy Summit"
    },
    "jawaban_benar": "A",
    "pembahasan": "Earth Hour adalah kampanye lingkungan global yang mengajak masyarakat dunia memadamkan lampu selama 1 jam untuk menekan konsumsi energi dan emisi karbon."
  },
  {
    "id": 57,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Fenomena sosial ketika seseorang lebih sibuk menatap layar gawainya dan mengabaikan lawan bicara yang berada tepat di hadapannya saat berkumpul disebut ....",
    "pilihan": {
      "A": "trolling",
      "B": "phubbing",
      "C": "doomscrolling",
      "D": "cyberbullying",
      "E": "fomo (fear of missing out)"
    },
    "jawaban_benar": "B",
    "pembahasan": "Phubbing (phone snubbing) adalah tindakan mengabaikan orang di sekitar dalam interaksi tatap muka karena terlalu fokus pada ponsel/gawai."
  },
  {
    "id": 58,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Berdasarkan data survei Badan Pusat Statistik (BPS) mengenai pemanfaatan internet oleh masyarakat Indonesia, aktivitas yang menempati persentase tertinggi adalah ....",
    "pilihan": {
      "A": "melakukan transaksi fasilitas finansial perbankan",
      "B": "mengakses layanan konsultasi kesehatan daring",
      "C": "mengakses media sosial",
      "D": "mengikuti kursus pelatihan kerja bersertifikat",
      "E": "mengirim dan menerima surat elektronik (e-mail)"
    },
    "jawaban_benar": "C",
    "pembahasan": "Survei BPS menunjukkan bahwa penggunaan internet di Indonesia paling tinggi dimanfaatkan untuk mengakses media sosial (mencapai lebih dari 95%)."
  },
  {
    "id": 59,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kemampuan individu untuk mengakses, memahami, mengevaluasi secara kritis, serta memproduksi informasi secara bijak dan etis di ruang digital disebut ....",
    "pilihan": {
      "A": "transformasi siber",
      "B": "literasi digital",
      "C": "literasi finansial",
      "D": "otomatisasi industri",
      "E": "simulasi virtual"
    },
    "jawaban_benar": "B",
    "pembahasan": "Literasi digital mencakup kecakapan teknis sekaligus kemampuan berpikir kritis, etika, dan keamanan dalam menggunakan teknologi digital."
  },
  {
    "id": 60,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Proses transaksi jual beli barang, jasa, maupun pertukaran informasi yang menghubungkan penjual dan konsumen secara elektronik melalui jaringan internet disebut ....",
    "pilihan": {
      "A": "e-commerce",
      "B": "telecommuting",
      "C": "crowdfunding",
      "D": "fintech lending",
      "E": "e-government"
    },
    "jawaban_benar": "A",
    "pembahasan": "E-commerce (perdagangan elektronik) memfasilitasi transaksi barang dan jasa secara daring melalui platform digital."
  },
  {
    "id": 61,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Peluang Era Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Salah satu peluang positif perkembangan ekonomi digital bagi pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di daerah adalah ....",
    "pilihan": {
      "A": "berkurangnya kebutuhan akan inovasi kualitas produk karena konsumen membeli secara acak",
      "B": "ketergantungan penuh pada tengkulak lokal untuk mendistribusikan barang ke luar pulau",
      "C": "perluasan jangkauan pemasaran produk ke tingkat nasional hingga global tanpa harus membuka toko fisik",
      "D": "bebasnya seluruh transaksi perdagangan daring dari kewajiban membayar pajak negara",
      "E": "hilangnya persaingan usaha karena setiap UMKM mendapat jatah pembeli yang sama"
    },
    "jawaban_benar": "C",
    "pembahasan": "Platform marketplace dan media sosial memungkinkan UMKM menjangkau pasar luas secara efisien tanpa biaya sewa toko fisik yang mahal."
  },
  {
    "id": 62,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kelompok masyarakat yang mendukung penuh keterbukaan pasar internasional, kerja sama multilateral, dan pertukaran teknologi antarnegara disebut kelompok ....",
    "pilihan": {
      "A": "etnosentris",
      "B": "primordialis",
      "C": "antiglobalisasi",
      "D": "proglobalisasi",
      "E": "separatis"
    },
    "jawaban_benar": "D",
    "pembahasan": "Kelompok proglobalisasi memandang globalisasi sebagai peluang untuk mendorong pertumbuhan ekonomi, transfer teknologi, dan kesejahteraan bersama."
  },
  {
    "id": 63,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Indonesia pernah menjadi tuan rumah sekaligus memegang presidensi forum kerja sama multilateral yang beranggotakan 19 negara ekonomi utama dunia dan Uni Eropa pada tahun 2022, yaitu ....",
    "pilihan": {
      "A": "BRICS",
      "B": "G20",
      "C": "ASEAN",
      "D": "OPEC",
      "E": "NATO"
    },
    "jawaban_benar": "B",
    "pembahasan": "G20 adalah forum kerja sama multilateral yang terdiri dari 19 negara utama dan Uni Eropa yang membahas isu keuangan (finance track) dan nonkeuangan (sherpa track)."
  },
  {
    "id": 64,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Menurut penelitian Cuervo-Cazurra dkk., tiga faktor utama yang mendorong munculnya sikap skeptis atau penolakan masyarakat terhadap globalisasi adalah ....",
    "pilihan": {
      "A": "inovasi teknologi, efisiensi produksi, dan perluasan lapangan kerja",
      "B": "perbedaan (ketimpangan ekonomi), pengaruh (dominasi pihak luar), dan identitas (ancaman terhadap budaya lokal)",
      "C": "tingkat kelahiran tinggi, bonus demografi, dan migrasi antardesa",
      "D": "urbanisasi, industrialisasi, dan modernisasi sistem pendidikan",
      "E": "diplomasi damai, pertukaran pelajar, dan bantuan kemanusiaan"
    },
    "jawaban_benar": "B",
    "pembahasan": "Skeptisme globalisasi dipicu oleh tiga faktor: perbedaan (kerentanan ketimpangan kekayaan), pengaruh (hilangnya kendali atas keputusan eksternal), dan identitas (terkikisnya budaya lokal)."
  },
  {
    "id": 65,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Sikap menganggap kebudayaan suku atau negaranya sendiri jauh lebih unggul dan merendahkan kebudayaan kelompok lain saat terjadi interaksi global disebut ....",
    "pilihan": {
      "A": "etnosentrisme",
      "B": "pluralisme",
      "C": "kosmopolitanisme",
      "D": "akulturasi",
      "E": "relativisme budaya"
    },
    "jawaban_benar": "A",
    "pembahasan": "Etnosentrisme adalah penilaian terhadap budaya lain menggunakan standar budaya sendiri yang dianggap paling benar/tinggi, sehingga menghambat pembauran budaya."
  },
  {
    "id": 66,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pemanfaatan teknologi tur virtual (virtual tour) pada Museum Nasional Indonesia memungkinkan masyarakat melihat koleksi benda bersejarah dari rumah. Hal ini mencerminkan karakteristik masyarakat digital yaitu ....",
    "pilihan": {
      "A": "kewajiban setiap warga negara untuk memiliki perangkat realitas virtual di rumah",
      "B": "pembatasan akses informasi budaya hanya bagi wisatawan mancanegara berbayar",
      "C": "penghapusan seluruh fungsi museum fisik sebagai tempat penyimpanan cagar budaya",
      "D": "terjadinya simulasi pengalaman ruang dan waktu melalui perangkat elektronik yang terhubung internet",
      "E": "menurunnya minat masyarakat terhadap sejarah bangsa karena lebih menyukai gim daring"
    },
    "jawaban_benar": "D",
    "pembahasan": "Masyarakat digital mampu mengalami simulasi kehadiran dan mengakses sumber pengetahuan melampaui batas ruang fisik melalui jaringan internet."
  },
  {
    "id": 67,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Dalam upaya menjaga kesehatan di tengah gempuran makanan cepat saji (fast food) akibat globalisasi kuliner, perilaku bijak yang dianjurkan Kementerian Kesehatan adalah ....",
    "pilihan": {
      "A": "membiasakan membaca informasi nilai gizi (nutrition facts) dan mengutamakan makanan lokal olahan rumah",
      "B": "mengganti seluruh menu makanan tradisional dengan makanan olahan impor",
      "C": "mengonsumsi minuman berpemanis kemasan setiap hari agar energi tetap terjaga",
      "D": "menghindari aktivitas fisik di luar ruangan agar tidak terpapar polusi udara",
      "E": "menggunakan eskalator dan lift di setiap gedung untuk menghemat tenaga fisik"
    },
    "jawaban_benar": "A",
    "pembahasan": "Membaca label informasi nilai gizi, membawa bekal sehat, dan mencintai pangan lokal merupakan langkah kritis menyikapi gaya hidup global."
  },
  {
    "id": 68,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Tantangan Era Digital",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Salah satu tantangan besar bagi angkatan kerja manusia akibat pesatnya otomatisasi sistem digital dan penggunaan kecerdasan buatan di sektor industri adalah ....",
    "pilihan": {
      "A": "meningkatnya kebutuhan tenaga buruh kasar tanpa keahlian khusus di pabrik modern",
      "B": "meningkatnya upah minimum buruh secara otomatis tanpa perlu peningkatan kompetensi",
      "C": "menurunnya standar kualitas produk industri karena tidak lagi dikerjakan oleh manusia",
      "D": "hilangnya seluruh pekerjaan di bidang teknologi informasi dan analisis data",
      "E": "berkurangnya kebutuhan tenaga kerja manual sehingga pekerja kurang terampil berisiko menganggur"
    },
    "jawaban_benar": "E",
    "pembahasan": "Otomatisasi menggantikan pekerjaan rutin/manual sehingga tenaga kerja yang tidak meningkatkan keterampilan (upskilling) rentan tersingkir."
  },
  {
    "id": 69,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Transformasi & Dampak Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kota Batam berkembang pesat sebagai kawasan industri, perdagangan, galangan kapal, dan pariwisata yang menarik arus investasi asing (FDI) maupun penanaman modal dalam negeri. Peningkatan nilai investasi tersebut memicu gelombang migrasi pencari kerja berusia muda (20–24 tahun), yang 79% di antaranya merupakan lulusan SMA/sederajat tanpa pengalaman kerja. Banyak perusahaan manufaktur di Batam menerapkan sistem kerja kontrak jangka pendek untuk posisi operator produksi karena karakteristik pekerjaannya tidak menuntut keahlian tingkat tinggi.",
    "pertanyaan": "Berdasarkan wacana di atas, keterkaitan antara arus globalisasi ekonomi dan tingginya gelombang migrasi tenaga kerja muda ke Kota Batam disebabkan oleh ....",
    "pilihan": {
      "A": "kebijakan pemerintah yang melarang perusahaan asing merekrut tenaga kerja lulusan perguruan tinggi",
      "B": "tingginya standar upah minimum di sektor pertanian pedesaan yang mendorong pemuda pindah ke kota pelabuhan",
      "C": "terjadinya bencana alam di seluruh wilayah Sumatra yang memaksa penduduk mengungsi ke pulau industri",
      "D": "berkurangnya jumlah pabrik manufaktur akibat peralihan penuh ke sektor ekonomi digital berbasis aplikasi",
      "E": "masuknya investasi asing yang memperluas kawasan industri manufaktur sehingga membuka banyak lowongan kerja bagi lulusan menengah"
    },
    "jawaban_benar": "E",
    "pembahasan": "Arus investasi asing (FDI) mendorong industrialisasi di Batam, menciptakan permintaan tenaga kerja operator dalam jumlah besar yang menarik migran muda."
  },
  {
    "id": 70,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kota Batam berkembang pesat sebagai kawasan industri, perdagangan, galangan kapal, dan pariwisata yang menarik arus investasi asing (FDI) maupun penanaman modal dalam negeri. Peningkatan nilai investasi tersebut memicu gelombang migrasi pencari kerja berusia muda (20–24 tahun), yang 79% di antaranya merupakan lulusan SMA/sederajat tanpa pengalaman kerja. Banyak perusahaan manufaktur di Batam menerapkan sistem kerja kontrak jangka pendek untuk posisi operator produksi karena karakteristik pekerjaannya tidak menuntut keahlian tingkat tinggi.",
    "pertanyaan": "Selain membuka kesempatan kerja, pola perekrutan tenaga kerja berpendidikan menengah dengan sistem kontrak jangka pendek pada wacana tersebut menyimpan risiko sosial bagi pekerja lokal maupun migran, yaitu ....",
    "pilihan": {
      "A": "terjadinya kekurangan tenaga kerja operator karena seluruh migran langsung menduduki jabatan manajer",
      "B": "berkurangnya keberagaman etnik di Kota Batam akibat ketatnya pembatasan izin tinggal pendatang",
      "C": "kerentanan terjadinya ketidakpastian status pekerjaan, upah rendah, dan lonjakan pengangguran saat masa kontrak berakhir",
      "D": "hilangnya kemampuan perusahaan multinasional dalam bersaing di pasar ekspor internasional",
      "E": "meningkatnya ketergantungan industri galangan kapal pada teknologi tradisional warisan leluhur"
    },
    "jawaban_benar": "C",
    "pembahasan": "Sistem kontrak jangka pendek dan minimnya syarat keahlian membuat posisi tawar pekerja lemah dan rentan menganggur ketika kontrak tidak diperpanjang."
  },
  {
    "id": 71,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Transformasi Global",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam struktur ketergantungan global (dependensi) menurut Immanuel Wallerstein, hubungan ekonomi antara negara pusat (core) dan negara pinggiran (peripheral) sering kali bersifat asimetris karena ....",
    "pilihan": {
      "A": "negara pusat hanya memproduksi komoditas pertanian primer untuk dikonsumsi oleh penduduk negara pinggiran",
      "B": "negara pinggiran mengekspor bahan mentah dan tenaga kerja murah, sementara negara pusat menguasai modal, teknologi tinggi, dan memetik keuntungan terbesar dari produk olahan",
      "C": "negara pinggiran memiliki kekuatan militer dan pengaruh politik yang mendominasi lembaga keuangan dunia",
      "D": "negara pusat sangat bergantung pada bantuan pinjaman lunak dan tenaga ahli teknologi dari negara pinggiran",
      "E": "kedua kelompok negara tersebut memiliki tingkat kesejahteraan dan penguasaan IPTEK yang sepenuhnya setara"
    },
    "jawaban_benar": "B",
    "pembahasan": "Negara core mengekspor barang manufaktur berteknologi tinggi dan modal, sedangkan negara peripheral menyuplai bahan baku dan buruh murah, sehingga nilai tambah terbesar dinikmati negara pusat."
  },
  {
    "id": 72,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan pernyataan berikut:\n1) Mempererat hubungan diplomatik dan mendorong tata kelola pemerintahan yang baik (good governance).\n2) Memicu partikularisme dan terbentuknya blok-blok kekuatan politik yang saling bersaing.\n3) Mempermudah kerja sama multilateral dalam menangani isu perubahan iklim dan terorisme.\n4) Meningkatkan dominasi politik negara adidaya terhadap kedaulatan kebijakan negara berkembang.\n\nDampak positif globalisasi di bidang politik ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "2) dan 4)",
      "B": "3) dan 4)",
      "C": "1) dan 2)",
      "D": "2) dan 3)",
      "E": "1) dan 3)"
    },
    "jawaban_benar": "E",
    "pembahasan": "Penguatan diplomasi, good governance (1), dan kolaborasi multilateral mengatasi isu global (3) merupakan dampak positif globalisasi politik; sedangkan 2 dan 4 adalah dampak negatif."
  },
  {
    "id": 73,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital & Ekonomi",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Data Kementerian Koordinator Bidang Perekonomian menunjukkan bahwa UMKM merupakan tulang punggung ekonomi Indonesia dengan jumlah mencapai 64,2 juta unit usaha dan berkontribusi sebesar 61,07% terhadap Pendapatan Domestik Bruto (PDB). Namun, di tengah pesatnya arus ekonomi digital, kontribusi ekspor UMKM baru mencapai sekitar 14,37% dan baru sekitar 21% pelaku UMKM yang memanfaatkan platform e-commerce untuk memasarkan produknya.",
    "pertanyaan": "Berdasarkan data pada wacana tersebut, kesimpulan sosiologis yang paling tepat mengenai posisi UMKM Indonesia di era masyarakat digital adalah ....",
    "pilihan": {
      "A": "UMKM memiliki peran vital dalam ekonomi domestik, tetapi masih menghadapi kesenjangan literasi dan adopsi teknologi digital untuk menembus pasar global",
      "B": "seluruh pelaku UMKM di Indonesia menolak penggunaan internet karena biaya logistik pengiriman terlalu murah",
      "C": "sebagian besar pelaku UMKM telah meninggalkan perdagangan konvensional dan menguasai pasar ekspor dunia",
      "D": "kontribusi UMKM terhadap PDB nasional terus menurun akibat dilarangnya penjualan produk lokal di marketplace",
      "E": "pemanfaatan e-commerce tidak memberikan pengaruh signifikan terhadap peningkatan volume penjualan usaha kecil"
    },
    "jawaban_benar": "A",
    "pembahasan": "Meskipun menyumbang 61,07% PDB, baru 21% UMKM yang go-digital dan 14,37% yang mengekspor, menandakan perlunya penguatan literasi dan infrastruktur digital."
  },
  {
    "id": 74,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Peluang Era Digital",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Data Kementerian Koordinator Bidang Perekonomian menunjukkan bahwa UMKM merupakan tulang punggung ekonomi Indonesia dengan jumlah mencapai 64,2 juta unit usaha dan berkontribusi sebesar 61,07% terhadap Pendapatan Domestik Bruto (PDB). Namun, di tengah pesatnya arus ekonomi digital, kontribusi ekspor UMKM baru mencapai sekitar 14,37% dan baru sekitar 21% pelaku UMKM yang memanfaatkan platform e-commerce untuk memasarkan produknya.",
    "pertanyaan": "Langkah strategis yang paling tepat untuk mengoptimalkan peluang era digital bagi 79% pelaku UMKM yang belum terhubung dengan ekosistem e-commerce pada wacana di atas adalah ....",
    "pilihan": {
      "A": "memberikan pinjaman utang luar negeri berbunga tinggi kepada setiap pedagang kaki lima",
      "B": "menghapus seluruh pasar tradisional agar masyarakat terpaksa berbelanja melalui aplikasi daring",
      "C": "membatasi masuknya seluruh produk luar negeri dengan menutup akses jaringan internet internasional",
      "D": "mewajibkan seluruh pelaku UMKM mengubah jenis usahanya menjadi perusahaan manufaktur padat modal",
      "E": "menyelenggarakan pendampingan pemasaran digital, standardisasi kualitas kemasan, dan integrasi pembayaran nontunai secara berkelanjutan"
    },
    "jawaban_benar": "E",
    "pembahasan": "Pelatihan digital marketing, kurasi kualitas produk, dan adopsi pembayaran digital membantu UMKM naik kelas dan memperluas pasar."
  },
  {
    "id": 75,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pergeseran kebiasaan keluarga modern di mana anggota keluarga duduk di ruang tamu yang sama tetapi masing-masing asyik berinteraksi dengan gawainya membawa dampak sosiologis jangka panjang dalam keluarga, yaitu ....",
    "pilihan": {
      "A": "melemahnya fungsi sosialisasi primer dan berkurangnya kelekatan emosional dalam transfer nilai antaranggota keluarga",
      "B": "meningkatnya intensitas komunikasi tatap muka karena gawai mempermudah topik pembicaraan",
      "C": "menguatnya kontrol sosial orang tua terhadap seluruh aktivitas pergaulan anak di dunia maya",
      "D": "hilangnya perbedaan peran antara orang tua dan anak dalam pengambilan keputusan rumah tangga",
      "E": "terciptanya kemandirian ekonomi anak sejak usia dini melalui penggunaan media sosial"
    },
    "jawaban_benar": "A",
    "pembahasan": "Interaksi langsung antara orang tua dan anak sangat krusial untuk sosialisasi nilai dan norma; phubbing di ruang keluarga menggerus kualitas interaksi tersebut."
  },
  {
    "id": 76,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Fenomena 'post-truth' di media sosial terjadi ketika opini publik lebih mudah dibentuk oleh emosi, keyakinan personal, dan informasi sensasional dibandingkan fakta objektif. Upaya paling efektif untuk menangkal fenomena ini di masyarakat digital adalah ....",
    "pilihan": {
      "A": "menghindari diskusi publik dan menerima mentah-mentah informasi dari pemengaruh (influencer)",
      "B": "membangun budaya berpikir kritis (critical thinking) dan verifikasi fakta sebelum membagikan informasi",
      "C": "mengandalkan jumlah tanda suka (likes) sebagai tolok ukur utama kebenaran suatu berita",
      "D": "membagikan setiap berita viral di grup percakapan agar orang lain segera mengetahuinya",
      "E": "menutup seluruh akun media sosial milik lembaga berita resmi agar tidak memicu perdebatan"
    },
    "jawaban_benar": "B",
    "pembahasan": "Berpikir kritis dan literasi digital (cek fakta) melatih pengguna internet membedakan informasi valid dari disinformasi/hoaks."
  },
  {
    "id": 77,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital & Generasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kelompok generasi Baby Boomer (lahir 1946–1964) tumbuh pada masa penataan kembali tatanan sosial pasca-Perang Dunia II sehingga cenderung memegang teguh nilai tradisional, berhati-hati dalam mengambil risiko, dan lebih nyaman dengan komunikasi tatap muka atau media konvensional. Sementara itu, Generasi X (lahir 1965–1980) dan generasi setelahnya tumbuh beriringan dengan kemunculan komputer personal (PC), televisi kabel, hingga internet, sehingga lebih cepat beradaptasi dengan perubahan teknologi dan keterbukaan informasi.",
    "pertanyaan": "Berdasarkan wacana tersebut, perbedaan karakteristik perilaku dan cara beradaptasi antara Baby Boomer dan generasi digital dipengaruhi oleh ....",
    "pilihan": {
      "A": "perbedaan struktur biologis otak yang membuat generasi tua mustahil mempelajari perangkat lunak",
      "B": "kebijakan pemerintah yang melarang generasi Baby Boomer menggunakan komputer dan internet",
      "C": "tingginya tingkat pendidikan formal generasi lama dibandingkan generasi yang lahir setelah tahun 1980",
      "D": "hilangnya seluruh nilai moral dan etika pergaulan pada generasi yang mengenal teknologi komputer",
      "E": "konteks historis, lingkungan sosial, serta tingkat paparan teknologi informasi pada masa pertumbuhan masing-masing generasi"
    },
    "jawaban_benar": "E",
    "pembahasan": "Kondisi sosial-historis dan perkembangan teknologi pada masa formatif setiap generasi membentuk pola pikir, nilai, dan tingkat adaptasi digital yang berbeda."
  },
  {
    "id": 78,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital & Generasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kelompok generasi Baby Boomer (lahir 1946–1964) tumbuh pada masa penataan kembali tatanan sosial pasca-Perang Dunia II sehingga cenderung memegang teguh nilai tradisional, berhati-hati dalam mengambil risiko, dan lebih nyaman dengan komunikasi tatap muka atau media konvensional. Sementara itu, Generasi X (lahir 1965–1980) dan generasi setelahnya tumbuh beriringan dengan kemunculan komputer personal (PC), televisi kabel, hingga internet, sehingga lebih cepat beradaptasi dengan perubahan teknologi dan keterbukaan informasi.",
    "pertanyaan": "Untuk menjembatani kesenjangan digital (digital divide) antara generasi Baby Boomer dan generasi muda dalam lingkup keluarga maupun komunitas pada wacana di atas, langkah sosiologis yang paling konstruktif adalah ....",
    "pilihan": {
      "A": "memaksa warga lanjut usia mengikuti ujian pemrograman komputer sebagai syarat mendapatkan layanan kesehatan",
      "B": "memisahkan fasilitas layanan publik antara pengguna gawai pintar dan pengguna cara konvensional secara permanen",
      "C": "menghentikan digitalisasi layanan publik agar seluruh masyarakat kembali menggunakan sistem surat-menyurat",
      "D": "menyerahkan seluruh urusan perbankan dan administrasi lansia kepada pihak ketiga tanpa penjelasan",
      "E": "menerapkan pendampingan literasi digital antargenerasi dengan pendekatan sabar dan bahasa yang mudah dipahami"
    },
    "jawaban_benar": "E",
    "pembahasan": "Pendampingan empatik antargenerasi membantu kelompok rentan (lansia/Baby Boomer) beradaptasi tanpa merasa terasing."
  },
  {
    "id": 79,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Aksi demonstrasi besar-besaran berbagai kelompok masyarakat sipil dan serikat pekerja saat konferensi World Trade Organization (WTO) di Seattle (1999) dan Genoa (2001) mencerminkan sikap antiglobalisasi karena mereka menilai kebijakan perdagangan bebas ....",
    "pilihan": {
      "A": "menghambat masuknya investasi asing ke negara-negara industri maju di Eropa dan Amerika Utara",
      "B": "memaksa negara-negara maju menurunkan standar upah buruhnya agar setara dengan negara pinggiran",
      "C": "menyebabkan hilangnya seluruh organisasi internasional yang bertugas menjaga perdamaian dunia",
      "D": "terlalu membatasi kebebasan perusahaan raksasa dalam mengeksploitasi sumber daya alam negara berkembang",
      "E": "cenderung menguntungkan korporasi multinasional dan negara maju sambil memperlebar ketimpangan serta mengancam pekerja lokal"
    },
    "jawaban_benar": "E",
    "pembahasan": "Gerakan antiglobalisasi mengkritik neoliberalisme dan perdagangan bebas yang dianggap menciptakan ketidakadilan ekonomi, merugikan buruh/UMKM lokal, dan mengabaikan lingkungan."
  },
  {
    "id": 80,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Kesenian angklung dan batik Indonesia yang kini dipelajari di berbagai universitas luar negeri serta ditampilkan dalam festival budaya internasional merupakan bukti bahwa arus globalisasi juga memberikan dampak positif berupa ....",
    "pilihan": {
      "A": "komersialisasi budaya yang melarang masyarakat lokal mempelajari keseniannya sendiri",
      "B": "promosi dan pengakuan warisan budaya lokal di kancah global (glokalisasi)",
      "C": "dominasi budaya daerah yang menghapus eksistensi kesenian negara-negara Barat",
      "D": "homogenisasi budaya dunia yang menyeragamkan seluruh pakaian adat antarbangsa",
      "E": "asimilasi total yang menghilangkan ciri khas asli kesenian tradisional Indonesia"
    },
    "jawaban_benar": "B",
    "pembahasan": "Globalisasi membuka saluran bagi budaya lokal untuk dikenal, diapresiasi, dan diakui dunia internasional."
  },
  {
    "id": 81,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Konsep Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan pernyataan berikut:\n1) Pertukaran arus modal, barang, dan jasa lintas negara berlangsung dalam hitungan detik.\n2) Masyarakat suatu negara hanya mengonsumsi informasi dari media massa lokal milik pemerintah.\n3) Munculnya kesadaran bersama masyarakat dunia terhadap isu pemanasan global dan hak asasi manusia.\n4) Berkurangnya ketergantungan ekonomi antarnegara karena setiap wilayah menerapkan autarki.\n5) Meningkatnya mobilitas penduduk antarnegara untuk bekerja, belajar, maupun berwisata.\n\nKarakteristik utama era globalisasi ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "1), 3), dan 5)",
      "B": "1), 2), dan 4)",
      "C": "2), 3), dan 4)",
      "D": "3), 4), dan 5)",
      "E": "2), 4), dan 5)"
    },
    "jawaban_benar": "A",
    "pembahasan": "Aliran ekonomi lintas negara (1), kesadaran global terhadap isu bersama (3), dan tingginya mobilitas manusia (5) adalah ciri utama globalisasi."
  },
  {
    "id": 82,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Survei menunjukkan bahwa 83% orang tua di Indonesia mengkhawatirkan anak-anaknya terpapar konten berbahaya atau tidak pantas di internet, mengingat sekitar 25,62% pengakses internet adalah anak usia 5–18 tahun. Respons paling bijak yang dapat dilakukan pihak sekolah untuk mengatasi persoalan ini adalah ....",
    "pilihan": {
      "A": "memberikan kebebasan mutlak kepada siswa untuk mengakses semua situs tanpa pengawasan demi melatih kemandirian",
      "B": "melarang total seluruh siswa mengenal teknologi komputer hingga mereka lulus dari jenjang sekolah menengah",
      "C": "menghapus seluruh mata pelajaran berbasis teknologi informasi agar siswa kembali menggunakan buku cetak sepenuhnya",
      "D": "mengintegrasikan pendidikan literasi digital dan keamanan berinternet ke dalam pembelajaran serta bekerja sama dengan orang tua",
      "E": "menyerahkan sepenuhnya tanggung jawab pengawasan internet kepada penyedia layanan jaringan tanpa edukasi siswa"
    },
    "jawaban_benar": "D",
    "pembahasan": "Larangan total tidak realistis di era digital; edukasi literasi digital, pendampingan, dan kolaborasi sekolah-orang tua adalah solusi paling efektif."
  },
  {
    "id": 83,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Konsep Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Menurut Mauro Guillen, globalisasi bukan sekadar pertukaran barang dan uang secara ekonomi, melainkan juga proses yang mengarah pada ....",
    "pilihan": {
      "A": "penyeragaman sistem pemerintahan seluruh negara menjadi bentuk monarki konstitusional",
      "B": "penguatan sekat-sekat nasionalisme sempit yang memutus hubungan diplomatik antarnegara",
      "C": "penghapusan peran organisasi internasional dalam menyelesaikan sengketa perdagangan",
      "D": "kembalinya sistem ekonomi subsisten di mana setiap desa memproduksi kebutuhannya sendiri",
      "E": "ketergantungan yang lebih besar dan tumbuhnya kesadaran bersama masyarakat di seluruh dunia"
    },
    "jawaban_benar": "E",
    "pembahasan": "Mauro Guillen menekankan bahwa globalisasi menciptakan interdependensi (saling ketergantungan) dan kesadaran global bersama."
  },
  {
    "id": 84,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Ketika terjadi konflik bersenjata antara dua negara pengekspor gandum dan pupuk utama dunia, negara-negara lain yang berjarak ribuan kilometer ikut mengalami lonjakan harga pangan dan inflasi. Fenomena ini membuktikan bahwa globalisasi menyebabkan ....",
    "pilihan": {
      "A": "setiap negara memiliki kedaulatan penuh untuk mengisolasi diri dari gejolak harga internasional",
      "B": "peperangan antarnegara hanya memengaruhi kondisi politik lokal tanpa dampak ekonomi",
      "C": "negara-negara berkembang tidak lagi membutuhkan kerja sama perdagangan internasional",
      "D": "terintegrasinya rantai pasokan ekonomi global sehingga krisis di satu kawasan berdampak sistemik ke negara lain",
      "E": "sistem ekonomi pasar bebas mampu mencegah terjadinya kelangkaan pangan di seluruh dunia"
    },
    "jawaban_benar": "D",
    "pembahasan": "Konektivitas dan saling ketergantungan rantai pasok global membuat gangguan geopolitik di satu wilayah memicu efek domino ekonomi di negara lain."
  },
  {
    "id": 85,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perubahan peran masyarakat di era media digital dibandingkan era media massa konvensional (televisi dan surat kabar) adalah ....",
    "pilihan": {
      "A": "arus informasi hanya bergerak satu arah dari lembaga pemerintah kepada warga negara",
      "B": "seluruh informasi yang beredar di ruang digital telah melalui proses penyuntingan jurnalistik yang ketat",
      "C": "masyarakat tidak lagi sekadar menjadi konsumen pasif informasi, melainkan juga produsen dan penyebar konten (prosumer)",
      "D": "biaya produksi dan distribusi informasi menjadi sangat mahal sehingga hanya dikuasai konglomerat",
      "E": "masyarakat kehilangan hak untuk menyampaikan pendapat secara terbuka di ruang publik"
    },
    "jawaban_benar": "C",
    "pembahasan": "Di era digital, pengguna media sosial berperan ganda sebagai konsumen sekaligus kreator/produser konten."
  },
  {
    "id": 86,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Sikap kritis dalam menghadapi masuknya arus budaya populer asing melalui platform streaming digital dapat diwujudkan oleh generasi muda dengan cara ....",
    "pilihan": {
      "A": "menganggap kesenian tradisional hanya layak dipentaskan untuk kalangan orang tua di pedesaan",
      "B": "menolak mempelajari bahasa asing agar kemurnian bahasa daerah tetap terjaga dari pengaruh luar",
      "C": "meniru seluruh gaya hidup selebritas mancanegara agar dianggap modern dan tidak tertinggal zaman",
      "D": "menyaring nilai-nilai budaya asing yang sesuai dengan norma Pancasila sekaligus memanfaatkan media digital untuk mempromosikan budaya Nusantara",
      "E": "memboikot seluruh platform digital buatan luar negeri dan menghentikan pertukaran budaya internasional"
    },
    "jawaban_benar": "D",
    "pembahasan": "Sikap selektif-adaptif (memfilter budaya luar sesuai nilai bangsa dan mempromosikan budaya lokal) adalah respons bijak terhadap globalisasi."
  },
  {
    "id": 87,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Analisis Kritis Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Indeks Globalisasi KOF yang dikembangkan oleh Axel Dreher mengukur tingkat globalisasi suatu negara berdasarkan tiga dimensi utama, yakni dimensi ekonomi, politik, dan sosial. Apabila suatu negara memiliki nilai arus investasi asing dan perdagangan ekspor-impor yang sangat tinggi, tetapi tingkat penyebaran informasi, pariwisata internasional, dan partisipasi dalam perjanjian multilateralnya sangat rendah, kesimpulan analitis yang tepat adalah ....",
    "pilihan": {
      "A": "negara tersebut telah mencapai integrasi penuh pada seluruh aspek kehidupan masyarakat global",
      "B": "dimensi sosial dan politik tidak memiliki pengaruh apa pun terhadap pembangunan suatu negara",
      "C": "globalisasi hanya dapat berlangsung apabila dimensi budaya berkembang lebih cepat daripada ekonomi",
      "D": "negara tersebut mengalami globalisasi ekonomi yang intensif, namun masih membatasi keterbukaan pada dimensi sosial dan politik global",
      "E": "negara tersebut menganut sistem ekonomi tertutup (autarki) yang menolak seluruh modal asing"
    },
    "jawaban_benar": "D",
    "pembahasan": "Indeks KOF membedakan globalisasi ekonomi (arus barang/modal), politik (diplomasi/organisasi internasional), dan sosial (arus ide/informasi/orang). Ketimpangan skor menunjukkan globalisasi yang selektif."
  },
  {
    "id": 88,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Transformasi Global",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Beberapa negara industri baru di Asia seperti Korea Selatan dan Singapura berhasil bertransformasi dari posisi negara pinggiran (peripheral) menjadi negara pusat (core) dalam sistem ekonomi dunia Immanuel Wallerstein. Faktor sosiologis-ekonomis paling menentukan yang memungkinkan pergeseran posisi struktural tersebut adalah ....",
    "pilihan": {
      "A": "investasi besar-besaran pada kualitas sumber daya manusia, penguasaan riset teknologi tinggi, dan industrialisasi bernilai tambah",
      "B": "mempertahankan struktur masyarakat agraris tradisional tanpa melakukan modernisasi birokrasi",
      "C": "penolakan terhadap seluruh bentuk perdagangan internasional dan alih teknologi dari negara maju",
      "D": "pinjaman utang luar negeri yang digunakan sepenuhnya untuk subsidi konsumsi barang impor",
      "E": "ketergantungan jangka panjang pada ekspor bahan mentah pertanian dan penyediaan buruh murah"
    },
    "jawaban_benar": "A",
    "pembahasan": "Dalam teori sistem dunia Wallerstein, mobilitas naik dari peripheral/semi-peripheral ke core menuntut penguasaan IPTEK, SDM unggul, dan industri bernilai tambah tinggi."
  },
  {
    "id": 89,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Algoritma media sosial dan mesin pencari sering kali menciptakan 'echo chamber' (ruang gema) dan 'filter bubble' yang hanya menampilkan informasi sesuai preferensi dan keyakinan pengguna. Dampak sosiologis paling berbahaya dari fenomena digital ini terhadap kohesi sosial masyarakat majemuk adalah ....",
    "pilihan": {
      "A": "terciptanya keseragaman pemikiran ilmiah yang menghilangkan seluruh perbedaan pendapat di masyarakat",
      "B": "meningkatnya kemampuan empati pengguna internet terhadap kelompok minoritas yang termarginalkan",
      "C": "terbentuknya integrasi nasional yang kokoh akibat setiap individu hanya berinteraksi dengan kelompoknya sendiri",
      "D": "menguatnya polarisasi sosial dan intoleransi karena masyarakat kehilangan ruang dialog dengan kelompok yang berbeda pandangan",
      "E": "menurunnya intensitas penggunaan media sosial karena pengguna merasa bosan dengan konten yang seragam"
    },
    "jawaban_benar": "D",
    "pembahasan": "Echo chamber memperkuat bias konfirmasi dan memisahkan masyarakat ke dalam kelompok-kelompok tertutup yang saling curiga, sehingga memperdalam polarisasi sosial."
  },
  {
    "id": 90,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perhatikan dua fenomena berikut:\n1) Perusahaan restoran cepat saji global menyesuaikan menu makanannya dengan cita rasa rempah lokal serta menjamin sertifikasi halal saat beroperasi di Indonesia.\n2) Musisi muda Indonesia memadukan instrumen gamelan dan lirik bahasa daerah dengan aransemen musik elektronik modern hingga menembus tangga lagu internasional.\n\nKedua fenomena tersebut secara sosiologis merepresentasikan dinamika ....",
    "pilihan": {
      "A": "glokalisasi dua arah, di mana korporasi global beradaptasi dengan konteks lokal dan aktor lokal menembus panggung global",
      "B": "westernisasi mutlak, di mana seluruh identitas lokal dileburkan ke dalam standar budaya Amerika dan Eropa",
      "C": "imperialisme ekonomi yang mematikan seluruh kreativitas seniman tradisional di tingkat pedesaan",
      "D": "chauvinisme budaya, di mana masyarakat menolak segala bentuk kerja sama artistik dengan musisi mancanegara",
      "E": "culture shock ekstrem yang menyebabkan masyarakat lokal kehilangan pegangan norma dalam mengonsumsi hiburan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Glokalisasi bekerja dua arah: penyesuaian produk global ke pasar lokal (lokalisasi global) dan pengangkatan budaya lokal ke pasar global (globalisasi lokal)."
  },
  {
    "id": 91,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kemunculan fenomena 'influencer' dan pembuat konten (content creator) di era masyarakat digital telah menggeser struktur otoritas informasi. Jika dahulu otoritas kebenaran informasi dipegang oleh institusi akademis, media arus utama, dan tokoh formal, kini otoritas tersebut sering kali diukur melalui ....",
    "pilihan": {
      "A": "senioritas usia dan garis keturunan bangsawan dalam struktur masyarakat tradisional",
      "B": "kepatuhan mutlak terhadap kode etik penyiaran publik yang diawasi oleh dewan pers",
      "C": "kedalaman metodologi penelitian ilmiah dan proses penelaahan sejawat (peer-review) yang ketat",
      "D": "popularitas algoritmik, jumlah pengikut (followers), dan tingkat keterlibatan emosional audiens",
      "E": "legitimasi hukum dari lembaga negara dan sertifikasi kompetensi resmi di bidang jurnalistik"
    },
    "jawaban_benar": "D",
    "pembahasan": "Dalam masyarakat digital, kapital simbolik diukur melalui metrik perhatian (followers, views, engagement), yang berisiko mengaburkan batas antara popularitas dan kepakaran."
  },
  {
    "id": 92,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Tantangan Era Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perkembangan ekonomi digital di sejumlah negara berkembang menunjukkan ketimpangan struktural: sektor jasa pengiriman dan ritel daring tumbuh sangat pesat untuk memasarkan produk impor, sementara sektor industri manufaktur dalam negeri mengalami deindustrialisasi dini. Risiko makro-sosiologis dari kondisi ini adalah ....",
    "pilihan": {
      "A": "berkurangnya tingkat konsumerisme masyarakat akibat melimpahnya pilihan barang murah di marketplace",
      "B": "meningkatnya kemandirian produksi nasional karena seluruh kebutuhan pokok dipasok oleh platform luar negeri",
      "C": "terserapnya seluruh tenaga kerja berpendidikan tinggi ke dalam industri berat berteknologi mutakhir",
      "D": "negara hanya menjadi pasar konsumen bagi produk asing dan rentan mengalami defisit neraca perdagangan serta krisis ekonomi",
      "E": "menguatnya posisi tawar produsen lokal dalam menentukan standar harga komoditas di pasar global"
    },
    "jawaban_benar": "D",
    "pembahasan": "Jika ekosistem e-commerce didominasi barang impor tanpa penguatan manufaktur lokal, negara hanya menjadi pasar konsumsi dan kehilangan basis produksi serta lapangan kerja industri."
  },
  {
    "id": 93,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam perspektif sosiologi politik, peran negara-bangsa (nation-state) di era globalisasi mengalami tantangan kompleks. Ketika sebuah negara berkembang membutuhkan investasi asing untuk membuka lapangan kerja, sering kali pemerintah dihadapkan pada dilema kebijakan berupa ....",
    "pilihan": {
      "A": "paksaan dari organisasi buruh internasional agar perusahaan multinasional memindahkan pabriknya ke negara maju",
      "B": "kewajiban menutup seluruh pelabuhan ekspor-impor agar kekayaan alam tidak keluar dari wilayah negara",
      "C": "larangan mutlak bagi warga negara untuk bekerja di perusahaan milik pemodal asing",
      "D": "tekanan untuk melonggarkan regulasi lingkungan dan standar upah buruh demi menarik investor multinasional",
      "E": "hilangnya seluruh kebutuhan akan pajak perusahaan karena anggaran negara sepenuhnya berasal dari sektor pertanian"
    },
    "jawaban_benar": "D",
    "pembahasan": "Kompetisi menarik investasi asing (race to the bottom) sering menekan negara berkembang untuk melonggarkan perlindungan tenaga kerja dan lingkungan."
  },
  {
    "id": 94,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Konsep 'hyperreality' (hiperrealitas) yang dikemukakan Jean Baudrillard relevan untuk menganalisis perilaku masyarakat digital masa kini, terutama ketika ....",
    "pilihan": {
      "A": "citra dan simulasi kesuksesan yang ditampilkan di media sosial dianggap lebih nyata dan penting daripada realitas kehidupan sebenarnya",
      "B": "pemerintah membangun jaringan kabel serat optik di wilayah terpencil untuk pemerataan akses pendidikan",
      "C": "masyarakat menggunakan internet semata-mata untuk mencari data statistik kependudukan yang akurat",
      "D": "komunikasi tatap muka di lingkungan ketetanggaan kembali menjadi satu-satunya sarana interaksi warga",
      "E": "perusahaan manufaktur menggunakan mesin cetak tiga dimensi untuk memproduksi suku cadang kendaraan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Hiperrealitas terjadi saat batas antara kenyataan dan simulasi media kabur, sehingga individu mengejar citra semu di ruang digital (misalnya pansos/flexing)."
  },
  {
    "id": 95,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kelompok skeptis terhadap globalisasi berpendapat bahwa apa yang disebut sebagai 'integrasi global' sebenarnya merupakan bentuk baru dari hegemoni negara-negara maju. Argumen utama yang mendukung pandangan kelompok skeptis tersebut adalah ....",
    "pilihan": {
      "A": "aturan perdagangan internasional dan lembaga keuangan multilateral lebih banyak dirumuskan sesuai kepentingan negara-negara kaya",
      "B": "volume perdagangan antarnegara pada abad ke-21 jauh lebih kecil dibandingkan era perdagangan Jalur Sutra",
      "C": "negara-negara berkembang memiliki hak veto mutlak dalam setiap keputusan organisasi perdagangan dunia",
      "D": "kemajuan teknologi komunikasi digital telah menghapus seluruh bentuk ketimpangan pendapatan antarnegara",
      "E": "budaya lokal di negara berkembang mendominasi seluruh saluran media hiburan dan perfilman dunia"
    },
    "jawaban_benar": "A",
    "pembahasan": "Kaum skeptis menilai globalisasi tidak netral; lembaga dan aturan global sering mencerminkan asimetri kekuasaan yang menguntungkan negara maju."
  },
  {
    "id": 96,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Transformasi sistem kerja jarak jauh (remote working) yang dimungkinkan oleh teknologi digital membawa peluang efisiensi sekaligus tantangan sosiologis baru bagi pekerja, yaitu ....",
    "pilihan": {
      "A": "hilangnya kebutuhan akan keterampilan komunikasi tertulis dan kolaborasi tim dalam menyelesaikan proyek",
      "B": "terputusnya akses pekerja terhadap jaringan informasi global akibat tidak berada di gedung perkantoran",
      "C": "kaburnya batas antara waktu kerja dan kehidupan pribadi (work-life boundary) yang memicu kelelahan kronis dan isolasi sosial",
      "D": "meningkatnya biaya transportasi harian pekerja karena harus berpindah-pindah kantor setiap jam",
      "E": "kewajiban setiap perusahaan untuk menghapus sistem evaluasi kinerja berbasis hasil kerja karyawan"
    },
    "jawaban_benar": "C",
    "pembahasan": "Kerja jarak jauh memberikan fleksibilitas ruang, tetapi berisiko mengaburkan batas waktu kerja-istirahat dan mengurangi interaksi sosial tatap muka rekan kerja."
  },
  {
    "id": 97,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Konsep Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Anthony Giddens mendefinisikan globalisasi sebagai intensifikasi hubungan sosial mendunia yang menghubungkan kejadian-kejadian lokal dengan peristiwa yang terjadi ribuan kilometer jauhnya. Manakah kasus berikut yang paling tepat mencerminkan definisi Giddens tersebut?",
    "pilihan": {
      "A": "Musim kemarau panjang di sebuah kabupaten menyebabkan petani setempat mengganti tanaman padi dengan palawija",
      "B": "Sekolah menengah menyelenggarakan festival seni daerah untuk memperingati hari ulang tahun kabupaten",
      "C": "Kenaikan suku bunga bank sentral di Amerika Serikat menyebabkan nilai tukar rupiah melemah dan harga bahan baku pabrik tahu-tempe di Indonesia melonjak",
      "D": "Pemerintah kota membangun taman kota baru untuk meningkatkan ruang terbuka hijau bagi warga sekitar",
      "E": "Konflik batas tanah antarwarga di sebuah desa diselesaikan melalui musyawarah adat yang dipimpin kepala desa"
    },
    "jawaban_benar": "C",
    "pembahasan": "Giddens menekankan bagaimana peristiwa lokal dipengaruhi oleh kejadian di belahan dunia lain (time-space distanciation), seperti kebijakan moneter AS yang berdampak langsung pada pengrajin tempe lokal."
  },
  {
    "id": 98,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Dampak Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Di tengah derasnya arus informasi global, muncul fenomena 'homogenisasi budaya' atau sering disebut 'McDonaldisasi' masyarakat. Indikator utama terjadinya gejala tersebut dalam kehidupan sehari-hari adalah ....",
    "pilihan": {
      "A": "menurunnya penggunaan teknologi otomatisasi di sektor jasa pelayanan cepat saji internasional",
      "B": "meningkatnya keragaman bahasa daerah yang digunakan oleh generasi muda di ruang publik perkotaan",
      "C": "penguatan kearifan lokal setiap daerah dalam menolak seluruh bentuk waralaba makanan asing",
      "D": "kembalinya sistem pertanian organik tradisional sebagai satu-satunya model produksi pangan global",
      "E": "penyeragaman pola konsumsi, selera hiburan, dan standar efisiensi gaya hidup di berbagai kota besar dunia yang menggeser keunikan budaya lokal"
    },
    "jawaban_benar": "E",
    "pembahasan": "Homogenisasi budaya (McDonaldisasi) merujuk pada penyeragaman gaya hidup, produk, dan standar efisiensi global yang mengikis variasi budaya lokal."
  },
  {
    "id": 99,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Masyarakat Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kesenjangan digital (digital divide) pada tahap lanjut tidak lagi sekadar diukur dari kepemilikan perangkat gawai atau akses internet (first-level divide), melainkan bergeser pada 'second-level digital divide', yaitu ....",
    "pilihan": {
      "A": "perbedaan merek telepon seluler yang digunakan oleh siswa sekolah menengah di kota dan di desa",
      "B": "jumlah menara pemancar sinyal seluler yang dibangun oleh perusahaan telekomunikasi swasta",
      "C": "perbedaan kemampuan kritis dan produktif dalam memanfaatkan teknologi digital untuk meningkatkan kualitas pendidikan, ekonomi, dan partisipasi sosial",
      "D": "ketersediaan aliran listrik PLN di wilayah pedalaman yang belum terjangkau jaringan transportasi",
      "E": "kecepatan unduh jaringan internet yang diukur berdasarkan letak geografis suatu provinsi"
    },
    "jawaban_benar": "C",
    "pembahasan": "First-level divide berkaitan dengan akses fisik/infrastruktur, sedangkan second-level divide berkaitan dengan kesenjangan literasi, keterampilan, dan pemanfaatan produktif teknologi digital."
  },
  {
    "id": 100,
    "bab": "Bab 2: Globalisasi dan Masyarakat Digital",
    "topik": "Respons Terhadap Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perjanjian kerja sama multilateral dalam mengatasi perubahan iklim seperti Kesepakatan Paris (Paris Agreement) sering kali menghadapi hambatan implementasi antara negara maju dan negara berkembang. Akar perbedaan kepentingan sosiologis-ekonomis kedua kelompok negara tersebut adalah ....",
    "pilihan": {
      "A": "perubahan iklim hanya berdampak pada wilayah kutub utara dan tidak memengaruhi negara-negara tropis",
      "B": "negara berkembang masih membutuhkan eksploitasi energi dan industrialisasi untuk mengentaskan kemiskinan, sementara negara maju telah lebih dulu menikmati hasil industrialisasi masa lalu",
      "C": "negara maju tidak memiliki emisi karbon sama sekali karena seluruh industrinya masih bersifat agraris",
      "D": "seluruh negara berkembang sepakat menghentikan seluruh aktivitas ekspor sumber daya alam secara permanen",
      "E": "negara berkembang menolak seluruh bantuan pendanaan teknologi hijau yang ditawarkan oleh lembaga internasional"
    },
    "jawaban_benar": "B",
    "pembahasan": "Terjadi perdebatan keadilan iklim (climate justice): negara maju sudah mencemari atmosfer sejak Revolusi Industri untuk menjadi kaya, sementara negara berkembang baru berindustrialisasi untuk mengejar kesejahteraan."
  },
  {
    "id": 101,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Perbedaan mendasar antara perubahan sosial secara umum dengan transformasi sosial menurut Rabie dan Vashum adalah ....",
    "pilihan": {
      "A": "perubahan sosial hanya dipengaruhi faktor alam sedangkan transformasi sosial hanya dipengaruhi faktor agama",
      "B": "transformasi sosial selalu berdampak positif sedangkan perubahan sosial selalu menimbulkan konflik",
      "C": "transformasi sosial hanya terjadi pada perubahan gaya rambut dan pakaian masyarakat kota",
      "D": "perubahan sosial berlangsung secara tiba-tiba sedangkan transformasi sosial membutuhkan waktu jutaan tahun",
      "E": "transformasi sosial merujuk pada penataan ulang semua aspek kehidupan secara radikal dan mendadak sehingga lebih rentan memicu masalah sosial"
    },
    "jawaban_benar": "E",
    "pembahasan": "Transformasi sosial merupakan perubahan menyeluruh yang bersifat radikal dan mendadak pada struktur berpikir dan cara hidup, sehingga berisiko tinggi menimbulkan gejolak/masalah sosial."
  },
  {
    "id": 102,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Program Management of Social Transformation (MOST) yang digagas oleh UNESCO pada tahun 1994 bertujuan untuk ....",
    "pilihan": {
      "A": "memberikan pinjaman modal berbunga rendah bagi perusahaan multinasional di negara berkembang",
      "B": "membatasi penggunaan teknologi internet di negara-negara bekas anggota Uni Soviet",
      "C": "menggantikan peran lembaga adat lokal dengan sistem hukum militer internasional",
      "D": "menghapus seluruh batas negara dan menggantinya dengan satu pemerintahan dunia tunggal",
      "E": "mendorong penelitian ilmu sosial lintas disiplin guna merumuskan kebijakan publik dalam mengatasi dampak transformasi global"
    },
    "jawaban_benar": "E",
    "pembahasan": "MOST UNESCO menghubungkan hasil riset ilmu sosial dengan pembuat kebijakan untuk mengelola dampak transformasi sosial, multikulturalisme, dan tekanan global."
  },
  {
    "id": 103,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kelompok masyarakat yang paling rentan mengalami kesulitan beradaptasi dengan pesatnya digitalisasi layanan publik dan perbankan adalah ....",
    "pilihan": {
      "A": "pegawai perusahaan multinasional, investor saham, dan ekspatriat asing",
      "B": "mahasiswa perguruan tinggi teknik, pelaku start-up, dan pembuat konten digital",
      "C": "pelajar sekolah menengah di ibu kota yang memiliki akses internet berkecepatan tinggi",
      "D": "pengembang perangkat lunak, analis data, dan pedagang besar di marketplace",
      "E": "lanjut usia (lansia), masyarakat miskin, dan penduduk di wilayah terpencil"
    },
    "jawaban_benar": "E",
    "pembahasan": "Lansia, masyarakat prasejahtera, dan warga wilayah 3T/terpencil rentan tertinggal akibat keterbatasan akses, ekonomi, maupun literasi teknologi."
  },
  {
    "id": 104,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Krisis Identitas Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Perilaku seseorang di media sosial yang gemar mengunggah foto atau barang mewah demi membangun citra palsu agar dianggap kaya, terkenal, dan berstatus sosial tinggi dikenal dengan istilah ....",
    "pilihan": {
      "A": "kearifan lokal",
      "B": "literasi digital",
      "C": "solidaritas organik",
      "D": "panjat sosial (pansos / social climbing)",
      "E": "mobilitas horizontal"
    },
    "jawaban_benar": "D",
    "pembahasan": "Panjat sosial (social climbing) di ruang digital dilakukan dengan memoles citra semu demi pengakuan status dan prestise sosial."
  },
  {
    "id": 105,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Bentuk penjajahan gaya baru di era modern yang tidak lagi menggunakan pendudukan militer secara fisik, melainkan melalui dominasi ekonomi, pinjaman luar negeri, perusahaan multinasional, dan budaya disebut ....",
    "pilihan": {
      "A": "merkantilisme",
      "B": "chauvinisme",
      "C": "feodalisme",
      "D": "isolasionisme",
      "E": "neokolonialisme"
    },
    "jawaban_benar": "E",
    "pembahasan": "Neokolonialisme (Kwame Nkrumah) adalah kontrol tidak langsung terhadap negara merdeka melalui instrumen ekonomi, modal, politik, dan budaya."
  },
  {
    "id": 106,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kondisi ketika sebagian masyarakat lebih menghargai dan mengagungkan kebudayaan asing serta memandang rendah bahasa maupun budaya daerahnya sendiri disebut ....",
    "pilihan": {
      "A": "revitalisasi budaya",
      "B": "enkulturasi budaya",
      "C": "akulturasi budaya",
      "D": "ketimpangan budaya",
      "E": "relativisme budaya"
    },
    "jawaban_benar": "D",
    "pembahasan": "Ketimpangan budaya terjadi saat satu budaya (biasanya asing/modern) diposisikan lebih tinggi dan mendominasi budaya asli sehingga memicu terancam punahnya budaya lokal."
  },
  {
    "id": 107,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Gaya hidup berbelanja secara berlebihan dan tidak rasional karena lebih mengutamakan keinginan serta gengsi daripada kebutuhan pokok disebut ....",
    "pilihan": {
      "A": "ekonomi sirkular",
      "B": "konsumerisme",
      "C": "filantropi",
      "D": "kewirausahaan sosial",
      "E": "minimalisme"
    },
    "jawaban_benar": "B",
    "pembahasan": "Konsumerisme adalah paham atau gaya hidup konsumtif yang mengejar kepuasan keinginan materi melebihi kebutuhan rasional."
  },
  {
    "id": 108,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pandangan hidup yang menganggap bahwa kesenangan dan kenikmatan materi merupakan tujuan utama hidup, sehingga kerap membuat seseorang mengabaikan norma agama, hukum, dan sosial disebut ....",
    "pilihan": {
      "A": "askesisme",
      "B": "humanisme",
      "C": "patriotisme",
      "D": "altruisme",
      "E": "hedonisme"
    },
    "jawaban_benar": "E",
    "pembahasan": "Hedonisme menempatkan kesenangan dan kenikmatan duniawi/materi sebagai tujuan tertinggi hidup."
  },
  {
    "id": 109,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Salah satu bentuk kejahatan siber yang dilakukan dengan cara memanipulasi psikologis korban agar secara sukarela menyerahkan data rahasia seperti PIN, kata sandi, atau kode OTP disebut ....",
    "pilihan": {
      "A": "distributed denial of service (DDoS)",
      "B": "data mining",
      "C": "hardware cloning",
      "D": "social engineering",
      "E": "ransomware"
    },
    "jawaban_benar": "D",
    "pembahasan": "Social engineering adalah teknik manipulasi psikologis untuk menipu korban agar membocorkan informasi rahasia atau akses keamanan."
  },
  {
    "id": 110,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kode rahasia sekali pakai yang dikirimkan melalui SMS atau surel untuk memverifikasi transaksi perbankan maupun dompet digital dan tidak boleh dibagikan kepada siapa pun adalah ....",
    "pilihan": {
      "A": "Uniform Resource Locator (URL)",
      "B": "Internet Protocol (IP)",
      "C": "Quick Response Code (QR)",
      "D": "Nomor Induk Kependudukan (NIK)",
      "E": "One Time Password (OTP)"
    },
    "jawaban_benar": "E",
    "pembahasan": "Kode OTP (One Time Password) adalah lapisan keamanan autentikasi dua faktor yang bersifat rahasia dan hanya berlaku untuk satu sesi transaksi."
  },
  {
    "id": 111,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kelelahan fisik dan mental yang dialami seseorang akibat intensitas penggunaan perangkat digital dan layar gawai secara berlebihan disebut ....",
    "pilihan": {
      "A": "culture shock",
      "B": "social climbing",
      "C": "burnout akademik",
      "D": "digital fatigue",
      "E": "efek rumah kaca"
    },
    "jawaban_benar": "D",
    "pembahasan": "Digital fatigue adalah kelelahan fisik (mata lelah, nyeri otot) maupun mental akibat paparan perangkat digital yang terlalu lama."
  },
  {
    "id": 112,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Gangguan kecemasan atau rasa takut yang berlebihan apabila seseorang jauh dari telepon selulernya atau tidak dapat mengakses gawai disebut ....",
    "pilihan": {
      "A": "nomophobia",
      "B": "agoraphobia",
      "C": "xenophobia",
      "D": "klaustrofobia",
      "E": "teknofilia"
    },
    "jawaban_benar": "A",
    "pembahasan": "Nomophobia (no-mobile-phone phobia) adalah ketakutan atau kecemasan berlebih saat tidak memegang atau terpisah dari ponsel."
  },
  {
    "id": 113,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Prinsip pengelolaan sampah dan ekonomi berkelanjutan (circular economy) yang terdiri atas Reduce, Reuse, Recycle, Repair, dan Recovery dikenal sebagai prinsip ....",
    "pilihan": {
      "A": "SWOT",
      "B": "4C",
      "C": "3T",
      "D": "OTP",
      "E": "5R"
    },
    "jawaban_benar": "E",
    "pembahasan": "Prinsip 5R (Reduce, Reuse, Recycle, Repair, Recovery) diterapkan untuk mengurangi limbah dan mewujudkan ekonomi sirkular yang ramah lingkungan."
  },
  {
    "id": 114,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Konstruksi rumah adat tradisional seperti Rumah Gadang di Minangkabau, Rumoh Aceh, dan Omo Hada di Nias merupakan wujud kearifan lokal bangsa Indonesia dalam menghadapi bencana ....",
    "pilihan": {
      "A": "kebakaran hutan",
      "B": "banjir bandang",
      "C": "kekeringan panjang",
      "D": "gempa bumi",
      "E": "badai salju"
    },
    "jawaban_benar": "D",
    "pembahasan": "Arsitektur rumah adat Nusantara dirancang dengan struktur kayu dan sambungan fleksibel yang terbukti tahan terhadap guncangan gempa bumi."
  },
  {
    "id": 115,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pelaku usaha daring yang memasarkan dan menjual produk milik pemasok (supplier) tanpa harus menyetok barang terlebih dahulu disebut ....",
    "pilihan": {
      "A": "importir tunggal",
      "B": "tengkulak",
      "C": "distributor besar",
      "D": "manufaktur",
      "E": "dropshipper"
    },
    "jawaban_benar": "E",
    "pembahasan": "Dropshipper memasarkan produk tanpa modal stok barang; pemasok langsung mengirimkan barang ke pembeli atas nama dropshipper."
  },
  {
    "id": 116,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Upaya nyata pelajar dalam memperkuat rasa nasionalisme dan kemandirian ekonomi bangsa di tengah gempuran produk impor adalah ....",
    "pilihan": {
      "A": "menolak seluruh ilmu pengetahuan dan teknologi yang berasal dari luar negeri",
      "B": "menghapus pelajaran bahasa asing di sekolah agar siswa hanya berbahasa daerah",
      "C": "membatasi penggunaan produk lokal hanya pada acara peringatan hari kemerdekaan",
      "D": "mengutamakan pembelian dan penggunaan produk-produk asli buatan UMKM dalam negeri",
      "E": "membeli barang luar negeri bermerek agar diakui dalam pergaulan internasional"
    },
    "jawaban_benar": "D",
    "pembahasan": "Mencintai dan menggunakan produk dalam negeri merupakan bentuk konkret nasionalisme ekonomi untuk memperkuat daya saing bangsa."
  },
  {
    "id": 117,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Organisasi Kesehatan Dunia (WHO) secara resmi telah menetapkan kecanduan gim daring (gaming disorder) sebagai salah satu gangguan mental yang ditandai oleh ciri utama berikut, yakni ....",
    "pilihan": {
      "A": "merasa senang setelah menyelesaikan tantangan permainan tanpa mengganggu waktu tidur",
      "B": "mengikuti kompetisi olahraga elektronik (e-sports) resmi dengan jadwal latihan teratur",
      "C": "menggunakan aplikasi simulasi permainan untuk melatih kemampuan berbahasa asing",
      "D": "bermain gim edukasi bersama teman sekelas selama 30 menit pada akhir pekan",
      "E": "hilangnya kendali diri sehingga lebih memprioritaskan bermain gim dibandingkan aktivitas pendidikan, keluarga, maupun sosial selama minimal 12 bulan"
    },
    "jawaban_benar": "E",
    "pembahasan": "WHO mengkategorikan gaming disorder apabila individu kehilangan kontrol waktu, memprioritaskan gim di atas kebutuhan hidup lain, dan mengalami gangguan fungsi sosial/pendidikan selama setidaknya 12 bulan."
  },
  {
    "id": 118,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kejahatan Siber",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kementerian Komunikasi dan Informatika mengimbau masyarakat mewaspadai tren tantangan di media sosial seperti fitur 'Add Yours' pada Instagram Story yang meminta pengguna mengunggah foto swafoto bersama KTP, variasi tanda tangan, nama ibu kandung, atau tanggal lahir. Modus rekayasa sosial (social engineering) tersebut dimanfaatkan oleh pelaku kejahatan siber untuk mengumpulkan data pribadi korban secara sukarela guna membobol rekening perbankan maupun mengajukan pinjaman daring ilegal atas nama korban.",
    "pertanyaan": "Berdasarkan wacana di atas, faktor sosial psikologis utama yang membuat banyak pengguna media sosial terjebak dalam pencurian data jalur 'update story' tersebut adalah ....",
    "pilihan": {
      "A": "kerusakan sistem keamanan server perbankan nasional akibat serangan virus komputer",
      "B": "ketidakmampuan jaringan internet dalam menyaring unggahan foto beresolusi tinggi",
      "C": "keinginan mengikuti tren viral dan rendahnya kesadaran privasi mengenai batas informasi rahasia di ruang publik digital",
      "D": "tingginya harga perangkat lunak antivirus sehingga masyarakat memilih membagikan data pribadi",
      "E": "kewajiban dari penyedia aplikasi media sosial agar pengguna mengunggah dokumen kependudukan"
    },
    "jawaban_benar": "C",
    "pembahasan": "Pelaku memanfaatkan FOMO (takut ketinggalan tren) dan rendahnya literasi privasi digital sehingga korban menyerahkan data sensitif secara sukarela."
  },
  {
    "id": 119,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Kejahatan Siber",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Kementerian Komunikasi dan Informatika mengimbau masyarakat mewaspadai tren tantangan di media sosial seperti fitur 'Add Yours' pada Instagram Story yang meminta pengguna mengunggah foto swafoto bersama KTP, variasi tanda tangan, nama ibu kandung, atau tanggal lahir. Modus rekayasa sosial (social engineering) tersebut dimanfaatkan oleh pelaku kejahatan siber untuk mengumpulkan data pribadi korban secara sukarela guna membobol rekening perbankan maupun mengajukan pinjaman daring ilegal atas nama korban.",
    "pertanyaan": "Tindakan pencegahan paling tepat yang harus dilakukan pengguna internet agar terhindar dari kejahatan siber seperti pada wacana tersebut adalah ....",
    "pilihan": {
      "A": "mengakses akun perbankan menggunakan jaringan Wi-Fi publik gratis tanpa kata sandi di tempat umum",
      "B": "menggunakan tanggal lahir dan nomor KTP sebagai kata sandi seluruh akun agar mudah diingat",
      "C": "tidak pernah mengunggah data kependudukan pribadi di media sosial, mengaktifkan autentikasi dua faktor (2FA), dan memverifikasi tautan mencurigakan",
      "D": "menghapus seluruh akun surel dan kembali bertransaksi menggunakan uang tunai secara penuh",
      "E": "membagikan kode OTP kepada pihak yang mengaku petugas bank melalui pesan singkat"
    },
    "jawaban_benar": "C",
    "pembahasan": "Menjaga kerahasiaan data pribadi (PII), mengaktifkan 2FA/OTP, dan menghindari tautan phishing merupakan langkah perlindungan dasar keamanan siber."
  },
  {
    "id": 120,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam sektor industri garmen dan manufaktur padat karya, sering kali tenaga kerja perempuan lebih banyak direkrut pada posisi operator lini produksi dengan upah minimum, sementara posisi manajerial puncak didominasi laki-laki. Fenomena ini menunjukkan penyebab masalah sosial berupa ....",
    "pilihan": {
      "A": "disorganisasi keluarga karena berkurangnya jumlah lapangan kerja di perkotaan",
      "B": "dominasi struktural dan ketidaksetaraan gender dalam pembagian kerja industri",
      "C": "gegar budaya (culture shock) yang dialami pemilik modal saat mendirikan pabrik",
      "D": "ketidakmampuan pekerja perempuan dalam mempelajari teknologi mesin jahit modern",
      "E": "krisis identitas sosial akibat masuknya budaya kerja dari negara-negara maju"
    },
    "jawaban_benar": "B",
    "pembahasan": "Penempatan tenaga kerja berdasarkan stereotip gender yang membatasi akses posisi strategis dan upah layak mencerminkan dominasi dan ketimpangan gender."
  },
  {
    "id": 121,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Data kebahasaan menunjukkan bahwa sejumlah bahasa daerah di Indonesia—seperti bahasa Reta di NTT, Saponi di Papua, Ibo di Halmahera Barat, dan Meher di Maluku—berada dalam status kritis atau terancam punah. Dampak sosiologis jangka panjang apabila kepunahan bahasa daerah tersebut tidak dicegah adalah ....",
    "pilihan": {
      "A": "terciptanya integrasi nasional yang sempurna karena seluruh warga hanya menggunakan satu bahasa",
      "B": "hilangnya kearifan lokal, memori kolektif, dan identitas kultural masyarakat penutur asli secara permanen",
      "C": "meningkatnya kemampuan masyarakat daerah dalam menguasai berbagai bahasa asing secara cepat",
      "D": "menurunnya angka kemiskinan di wilayah timur Indonesia akibat terbukanya perdagangan bebas",
      "E": "berkurangnya konflik antarsuku karena hilangnya perbedaan dialek komunikasi sehari-hari"
    },
    "jawaban_benar": "B",
    "pembahasan": "Bahasa daerah adalah wadah nilai, pengetahuan lokal, dan identitas budaya; kepunahannya berarti hilangnya warisan intelektual dan jati diri komunitas."
  },
  {
    "id": 122,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kesehatan Fisik & Mental",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Survei kesehatan remaja menunjukkan meningkatnya risiko obesitas pada generasi muda akibat perubahan pola hidup di era digital. Kemudahan layanan pesan antar makanan siap saji secara daring mendorong tingginya konsumsi makanan tinggi gula, garam, dan penyedap (75,7%), sementara kurangnya konsumsi sayur dan buah (93,6%) serta rendahnya aktivitas fisik (42,5%) karena terlalu lama duduk menatap layar gawai memperbesar risiko penyakit tidak menular seperti diabetes dan hipertensi sejak usia muda.",
    "pertanyaan": "Berdasarkan wacana di atas, keterkaitan antara gaya hidup masyarakat era digital dan munculnya masalah kesehatan obesitas pada remaja disebabkan oleh ....",
    "pilihan": {
      "A": "kewajiban pelajar untuk menghabiskan waktu di depan komputer selama 15 jam setiap hari",
      "B": "penutupan seluruh fasilitas olahraga umum di kawasan permukiman perkotaan",
      "C": "pola konsumsi makanan instan berbasis aplikasi daring yang tidak diimbangi dengan aktivitas gerak fisik yang memadai",
      "D": "mahalnya harga buah dan sayuran lokal dibandingkan harga makanan cepat saji impor",
      "E": "kurangnya informasi mengenai bahaya penyakit diabetes di seluruh platform media sosial"
    },
    "jawaban_benar": "C",
    "pembahasan": "Kemudahan akses junk food melalui aplikasi daring dan gaya hidup sedentari (kurang gerak akibat gawai) memicu ketidakseimbangan energi dan obesitas remaja."
  },
  {
    "id": 123,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Survei kesehatan remaja menunjukkan meningkatnya risiko obesitas pada generasi muda akibat perubahan pola hidup di era digital. Kemudahan layanan pesan antar makanan siap saji secara daring mendorong tingginya konsumsi makanan tinggi gula, garam, dan penyedap (75,7%), sementara kurangnya konsumsi sayur dan buah (93,6%) serta rendahnya aktivitas fisik (42,5%) karena terlalu lama duduk menatap layar gawai memperbesar risiko penyakit tidak menular seperti diabetes dan hipertensi sejak usia muda.",
    "pertanyaan": "Upaya preventif yang paling efektif dilakukan oleh lingkungan sekolah dan keluarga untuk menekan risiko masalah kesehatan pada wacana tersebut adalah ....",
    "pilihan": {
      "A": "melarang siswa membawa uang saku maupun makanan dari rumah ke lingkungan sekolah",
      "B": "mewajibkan siswa mengonsumsi suplemen penurun berat badan secara rutin setiap pagi",
      "C": "mengganti seluruh jam pelajaran pendidikan jasmani dengan praktik literasi komputer",
      "D": "memutus jaringan internet di rumah agar remaja tidak dapat memesan makanan secara daring",
      "E": "membiasakan membawa bekal gizi seimbang dari rumah, membatasi durasi layar (screen time), dan menggiatkan aktivitas olahraga rutin"
    },
    "jawaban_benar": "E",
    "pembahasan": "Edukasi gizi seimbang, pembatasan screen time, dan pembiasaan aktivitas fisik mengatasi akar masalah pola makan instan dan kurang gerak."
  },
  {
    "id": 124,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perusahaan multinasional mendirikan pabrik di negara berkembang dengan memanfaatkan upah buruh yang murah dan regulasi pajak yang ringan, lalu mengekspor hasil produksinya dengan harga tinggi sehingga sebagian besar keuntungan mengalir kembali ke negara asal pemilik modal. Fenomena ini merupakan wujud nyata dari ....",
    "pilihan": {
      "A": "transfer teknologi yang setara dan berkeadilan",
      "B": "revitalisasi ekonomi kerakyatan nasional",
      "C": "neokolonialisme di bidang ekonomi",
      "D": "pemberdayaan komunitas berbasis kearifan lokal",
      "E": "proteksionisme perdagangan dalam negeri"
    },
    "jawaban_benar": "C",
    "pembahasan": "Eksploitasi tenaga kerja murah dan sumber daya negara berkembang demi akumulasi keuntungan pemilik modal asing merupakan bentuk neokolonialisme ekonomi."
  },
  {
    "id": 125,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Strategi pemasaran agresif di platform e-commerce seperti 'flash sale', 'gratis ongkir', dan 'beli 2 gratis 1' sering memicu perilaku konsumerisme di kalangan pelajar. Dampak negatif dari perilaku konsumtif tersebut terhadap kepribadian dan kepekaan sosial remaja adalah ....",
    "pilihan": {
      "A": "menguatnya solidaritas sosial karena sering membelikan barang mewah bagi teman sebaya",
      "B": "meningkatnya kemampuan mengelola keuangan pribadi dan investasi jangka panjang",
      "C": "tumbuhnya semangat kewirausahaan sosial untuk membantu masyarakat prasejahtera",
      "D": "berkurangnya ketergantungan pada produk bermerek luar negeri dalam pergaulan sehari-hari",
      "E": "mengutamakan kepuasan materi semu, bersikap apatis terhadap lingkungan sekitar, dan melemahnya daya pikir kritis"
    },
    "jawaban_benar": "E",
    "pembahasan": "Konsumerisme berlebihan mendorong hedonisme, orientasi materialistis, sikap apatis, dan menurunkan daya kritis remaja."
  },
  {
    "id": 126,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Peningkatan penggunaan kendaraan pribadi berbahan bakar fosil, penumpukan sampah plastik sekali pakai dari belanja daring, serta pembuangan limbah elektronik (e-waste) seperti ponsel rusak merupakan contoh kerusakan lingkungan yang dipicu oleh ....",
    "pilihan": {
      "A": "keberhasilan program ekonomi sirkular dalam mendaur ulang seluruh limbah rumah tangga",
      "B": "penerapan sistem pertanian organik tradisional oleh masyarakat adat di pedalaman",
      "C": "penggunaan transportasi massal ramah lingkungan secara serentak di kota besar",
      "D": "penurunan jumlah penduduk dunia yang mengurangi permintaan barang konsumsi",
      "E": "gaya hidup masyarakat modern dan digital yang serba instan tanpa kesadaran ekologis"
    },
    "jawaban_benar": "E",
    "pembahasan": "Kenyamanan instan era digital (kemasan paket plastik, pembaruan gawai cepat, kendaraan pribadi) meningkatkan jejak karbon dan limbah nonorganik."
  },
  {
    "id": 127,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kejahatan Siber",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam kajian kriminologi siber menurut McGuire dan Dowling, serangan peretasan jaringan komputer dan penyebaran perangkat lunak berbahaya (malware/virus) untuk melumpuhkan sistem layanan publik atau mencuri basis data dikategorikan sebagai ....",
    "pilihan": {
      "A": "traditional property crimes (kejahatan properti konvensional)",
      "B": "environmental exploitation (eksploitasi sumber daya alam fisik)",
      "C": "white-collar financial fraud (penipuan akuntansi tatap muka)",
      "D": "cultural diffusion crimes (pelanggaran hak cipta seni tradisional)",
      "E": "cyber-dependent crimes (kejahatan dunia maya murni)"
    },
    "jawaban_benar": "E",
    "pembahasan": "Cyber-dependent crimes adalah kejahatan yang hanya dapat dilakukan menggunakan komputer, jaringan komputer, atau teknologi informasi (seperti peretasan dan malware)."
  },
  {
    "id": 128,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kesehatan Fisik & Mental",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perundungan siber (cyberbullying) di media sosial sering kali menimbulkan dampak psikologis yang lebih berat dibandingkan perundungan tatap muka konvensional karena ....",
    "pilihan": {
      "A": "komentar negatif di internet otomatis terhapus dalam waktu 24 jam setelah diunggah",
      "B": "pelaku perundungan siber selalu dikenal secara langsung oleh korban dan keluarganya",
      "C": "perundungan siber tidak pernah memengaruhi kondisi emosional maupun prestasi belajar korban",
      "D": "jejak digital sulit dihapus, dapat tersebar luas secara anonim dalam hitungan detik, dan menyerang korban kapan saja tanpa batas ruang",
      "E": "seluruh platform media sosial memiliki sistem yang langsung menghukum pelaku secara pidana"
    },
    "jawaban_benar": "D",
    "pembahasan": "Sifat ruang digital yang persisten (jejak digital abadi), anonim, dan tanpa batas waktu membuat korban cyberbullying mengalami tekanan mental berkelanjutan."
  },
  {
    "id": 129,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Seorang pemuda menginisiasi aplikasi bank sampah digital yang menghubungkan ibu-ibu rumah tangga dengan pengepul daur ulang sekaligus memberikan edukasi pemilahan sampah anorganik di lingkungannya. Inisiatif tersebut merupakan contoh upaya mengatasi masalah era globalisasi melalui ....",
    "pilihan": {
      "A": "konsumerisme hijau",
      "B": "eksploitasi komersial",
      "C": "neokolonialisme digital",
      "D": "kewirausahaan sosial (social entrepreneurship)",
      "E": "proteksionisme pasar"
    },
    "jawaban_benar": "D",
    "pembahasan": "Kewirausahaan sosial menggabungkan inovasi model bisnis dengan misi sosial/lingkungan untuk memecahkan masalah masyarakat."
  },
  {
    "id": 130,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan indikator berikut:\n1) Mengikuti kegiatan ekstrakurikuler dan organisasi kepemudaan untuk melatih kepemimpinan.\n2) Mengisolasi diri dari pergaulan lintas suku agar tidak terpengaruh budaya lain.\n3) Meningkatkan literasi membaca dari berbagai sumber ilmiah yang tepercaya.\n4) Mengikuti pelatihan keterampilan vokasi sesuai minat dan bakat.\n5) Menghindari seluruh teknologi komunikasi modern demi menjaga ketenangan batin.\n\nUpaya mengembangkan kecakapan sosial untuk menghadapi tantangan era globalisasi ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "1), 3), dan 4)",
      "B": "2), 4), dan 5)",
      "C": "1), 2), dan 5)",
      "D": "2), 3), dan 4)",
      "E": "3), 4), dan 5)"
    },
    "jawaban_benar": "A",
    "pembahasan": "Berorganisasi (1), meningkatkan literasi (3), dan mengikuti pelatihan keterampilan (4) adalah langkah aktif membangun kecakapan sosial dan daya saing."
  },
  {
    "id": 131,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Krisis Identitas Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Keluarga memiliki peran fundamental dalam mencegah krisis identitas sosial pada remaja di era arus informasi digital yang deras, yaitu dengan cara ....",
    "pilihan": {
      "A": "menyerahkan sepenuhnya pembentukan karakter anak kepada algoritma media sosial dan teman sebaya",
      "B": "memenuhi seluruh keinginan barang mewah anak agar tidak kalah bersaing di media sosial",
      "C": "melarang remaja berinteraksi dengan teman dari latar belakang budaya yang berbeda",
      "D": "menghindari pembicaraan mengenai nilai moral karena dianggap kuno dan tidak relevan",
      "E": "menjadi agen sosialisasi primer yang menanamkan nilai agama, etika, dan dialog terbuka agar remaja memiliki filter jati diri yang kuat"
    },
    "jawaban_benar": "E",
    "pembahasan": "Keluarga adalah agen sosialisasi pertama dan utama yang membentuk fondasi nilai, norma, dan ketahanan jati diri anak."
  },
  {
    "id": 132,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Belanja barang melalui toko daring berisiko menimbulkan penipuan berupa ketidaksesuaian barang yang dikirim dengan foto iklan. Langkah verifikasi paling tepat sebelum melakukan transfer pembayaran kepada penjual online yang belum dikenal adalah ....",
    "pilihan": {
      "A": "memberikan kata sandi dompet digital kepada penjual agar proses pembayaran lebih cepat",
      "B": "memeriksa reputasi toko resmi, keaslian ulasan pembeli, foto asli produk, serta mengecek nomor rekening penjual di situs cekrekening.id",
      "C": "langsung mentransfer uang karena penjual menawarkan harga jauh di bawah harga pasar dengan batas waktu 5 menit",
      "D": "membuang bukti transfer segera setelah pembayaran berhasil agar memori ponsel tidak penuh",
      "E": "hanya mengandalkan tangkapan layar testimoni yang diunggah oleh akun penjual sendiri"
    },
    "jawaban_benar": "B",
    "pembahasan": "Verifikasi identitas toko, ulasan objektif, foto asli, dan pengecekan rekam jejak rekening tujuan mencegah penipuan transaksi daring."
  },
  {
    "id": 133,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam konteks memperkuat nasionalisme di kalangan peserta didik SMA untuk menghadapi tantangan globalisasi, pelaksanaan Proyek Penguatan Profil Pelajar Pancasila (P5) berperan penting karena ....",
    "pilihan": {
      "A": "menyeragamkan bakat dan minat seluruh siswa ke dalam satu bidang keahlian yang sama",
      "B": "menggantikan seluruh kegiatan pembelajaran intrakurikuler dengan kegiatan upacara setiap hari",
      "C": "membatasi wawasan siswa hanya pada sejarah lokal daerahnya masing-masing",
      "D": "melatih peserta didik mengimplementasikan nilai-nilai kebinekaan, gotong royong, dan bernalar kritis dalam memecahkan masalah nyata di masyarakat",
      "E": "menghafalkan seluruh pasal undang-undang tanpa perlu mempraktikkannya dalam kehidupan sehari-hari"
    },
    "jawaban_benar": "D",
    "pembahasan": "P5 dirancang untuk menginternalisasi karakter Pancasila (kebinekaan global, gotong royong, nalar kritis) melalui pembelajaran berbasis proyek kontekstual."
  },
  {
    "id": 134,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Eksploitasi pertambangan batu bara dan mineral secara terbuka yang meninggalkan lubang-lubang bekas galian (void) tanpa reklamasi di sekitar permukiman warga mencerminkan masalah sosial akibat globalisasi ekonomi berupa ....",
    "pilihan": {
      "A": "berkurangnya ketergantungan negara pada investasi asing di sektor sumber daya alam",
      "B": "pengabaian prinsip pembangunan berkelanjutan demi mengejar keuntungan komoditas ekspor",
      "C": "keberhasilan program rehabilitasi hutan dan konservasi keanekaragaman hayati",
      "D": "penerapan konsep ekonomi sirkular yang meminimalkan kerusakan bentang alam",
      "E": "peningkatan kesejahteraan jangka panjang bagi seluruh masyarakat adat di sekitar tambang"
    },
    "jawaban_benar": "B",
    "pembahasan": "Ekstraksi sumber daya alam tanpa reklamasi merusak ekosistem, membahayakan keselamatan warga, dan melanggar prinsip pembangunan berkelanjutan."
  },
  {
    "id": 135,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kesehatan Mental Era Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Sejumlah dokter spesialis kesehatan jiwa anak dan remaja mencatat peningkatan kasus gangguan perilaku pada anak dan remaja akibat penggunaan gawai dan akses internet secara berlebihan, mulai dari kecanduan gim daring hingga menonton video tanpa batas waktu. Paparan stimulasi digital yang terlalu intens membuat anak rentan mengalami gejala menyerupai Attention Deficit Hyperactivity Disorder (ADHD), yakni kesulitan memusatkan perhatian dalam komunikasi tatap muka, perilaku impulsif, agresif, serta kesulitan mengatur tugas sekolah dan aktivitas sehari-hari.",
    "pertanyaan": "Berdasarkan analisis sosiologis terhadap wacana tersebut, mengapa penggunaan gawai secara berlebihan dapat mengganggu kemampuan interaksi sosial tatap muka dan prestasi akademik remaja?",
    "pilihan": {
      "A": "Remaja yang menggunakan gawai tidak lagi memiliki kemampuan berbicara menggunakan bahasa lisan sehari-hari",
      "B": "Perangkat elektronik memancarkan gelombang radio yang secara langsung menghapus ingatan jangka panjang remaja di sekolah",
      "C": "Sistem pendidikan formal melarang penggunaan teknologi informasi sehingga terjadi konflik nilai di dalam kelas",
      "D": "Seluruh konten video di internet dirancang khusus untuk melatih perilaku agresif dan menolak otoritas guru",
      "E": "Stimulasi instan dan cepat dari layar digital menurunkan rentang fokus serta kemampuan regulasi emosi anak saat menghadapi proses sosialisasi dan belajar yang menuntut kesabaran"
    },
    "jawaban_benar": "E",
    "pembahasan": "Paparan stimulasi visual-auditori cepat secara terus-menerus membuat otak terbiasa dengan kepuasan instan, sehingga sulit berkonsentrasi pada interaksi langsung dan tugas akademik."
  },
  {
    "id": 136,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah Digital",
    "tingkat_kesulitan": "sulit",
    "wacana": "Wacana: Sejumlah dokter spesialis kesehatan jiwa anak dan remaja mencatat peningkatan kasus gangguan perilaku pada anak dan remaja akibat penggunaan gawai dan akses internet secara berlebihan, mulai dari kecanduan gim daring hingga menonton video tanpa batas waktu. Paparan stimulasi digital yang terlalu intens membuat anak rentan mengalami gejala menyerupai Attention Deficit Hyperactivity Disorder (ADHD), yakni kesulitan memusatkan perhatian dalam komunikasi tatap muka, perilaku impulsif, agresif, serta kesulitan mengatur tugas sekolah dan aktivitas sehari-hari.",
    "pertanyaan": "Apabila seorang remaja telah menunjukkan gejala kecanduan gawai berat yang disertai perilaku impulsif dan penurunan fungsi sosial seperti pada wacana tersebut, kombinasi intervensi paling komprehensif yang perlu dilakukan adalah ....",
    "pilihan": {
      "A": "mengganti kecanduan gim daring dengan kebebasan mengakses media sosial tanpa batasan waktu",
      "B": "memindahkan remaja ke sekolah berasrama tanpa memberikan pendampingan psikologis maupun medis",
      "C": "konsultasi dan terapi berkala dengan tenaga profesional kesehatan jiwa disertai pendampingan empatik keluarga dan pengaturan ulang jadwal aktivitas luring",
      "D": "membiarkan remaja bermain gim sepuasnya dengan harapan ia akan merasa bosan dengan sendirinya",
      "E": "merampas gawai secara paksa tanpa dialog serta mengurung remaja di kamar hingga perilakunya berubah"
    },
    "jawaban_benar": "C",
    "pembahasan": "Penanganan kecanduan digital berat membutuhkan pendekatan medis/psikologis profesional, dukungan hangat keluarga, serta substitusi kegiatan sosial-fisik yang sehat."
  },
  {
    "id": 137,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perhatikan indikator ekonomi-sosial berikut:\n1) Utang luar negeri membengkak akibat tingginya ketergantungan pada impor barang konsumsi.\n2) Cadangan devisa menipis karena nilai ekspor komoditas merosot.\n3) Terjadi pelarian modal asing (capital outflow) yang memicu inflasi tajam.\n4) Kelesuan ekonomi (resesi) yang berujung pada gelombang pemutusan hubungan kerja (PHK).\n\nAnalisis sosiologis yang paling tepat mengenai hubungan antara fenomena ekonomi tersebut dengan munculnya masalah sosial di era globalisasi adalah ....",
    "pilihan": {
      "A": "kerentanan ekonomi suatu negara dalam sistem pasar global dapat memicu krisis multidimensi yang berujung pada pengangguran massal, kemiskinan, dan instabilitas politik dalam negeri",
      "B": "resesi ekonomi akibat ketergantungan global dapat diselesaikan secara instan dengan mencetak uang tunai dalam jumlah besar",
      "C": "tingginya nilai impor barang konsumsi membuktikan bahwa industri manufaktur dalam negeri telah mencapai kemandirian penuh",
      "D": "krisis ekonomi global hanya berdampak pada kalangan investor pasar modal tanpa memengaruhi daya beli buruh dan masyarakat kecil",
      "E": "pelarian modal asing selalu diikuti oleh meningkatnya kesejahteraan petani dan pelaku usaha mikro di wilayah pedesaan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Dalam ekonomi global yang saling terhubung, ketergantungan pada modal asing dan impor membuat negara rentan terhadap guncangan eksternal yang berdampak langsung pada PHK, kemiskinan, dan gejolak sosial."
  },
  {
    "id": 138,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Neokolonialisme",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam kajian pascakolonial, neokolonialisme budaya di era digital berlangsung secara halus melalui hegemoni industri hiburan, standar kecantikan global, dan dominasi bahasa asing di platform digital. Dampak paling mendalam dari bentuk neokolonialisme ini terhadap generasi muda di negara berkembang adalah ....",
    "pilihan": {
      "A": "terjadinya alienasi budaya (keterasingan dari akar budaya sendiri) dan munculnya inferioritas terhadap identitas lokal",
      "B": "meningkatnya kebanggaan pemuda terhadap kesenian tradisional sebagai simbol status sosial tertinggi",
      "C": "terbentuknya kesetaraan posisi tawar antara produsen konten lokal dan konglomerasi media global",
      "D": "terputusnya seluruh akses komunikasi antara negara berkembang dan pusat-pusat industri hiburan dunia",
      "E": "berkurangnya konsumsi produk gaya hidup asing karena generasi muda lebih memilih barang kerajinan rakyat"
    },
    "jawaban_benar": "A",
    "pembahasan": "Neokolonialisme budaya menciptakan hegemoni nilai yang membuat masyarakat bekas jajahan merasa budayanya inferior dibandingkan budaya Barat/global."
  },
  {
    "id": 139,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Krisis Identitas Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Konsep 'looking-glass self' dari Charles Horton Cooley menjelaskan bahwa konsep diri seseorang terbentuk melalui bagaimana ia membayangkan penilaian orang lain terhadap dirinya. Di era media sosial, mekanisme ini kerap memicu krisis identitas remaja karena ....",
    "pilihan": {
      "A": "media sosial menghilangkan seluruh bentuk interaksi sosial sehingga remaja tidak lagi peduli pada pandangan orang lain",
      "B": "algoritma internet secara otomatis memperbaiki tingkat kepercayaan diri remaja tanpa perlu proses sosialisasi",
      "C": "penilaian diri remaja menjadi sangat bergantung pada validasi eksternal (jumlah likes dan komentar) sehingga mereka menciptakan persona palsu yang terpisah dari jati diri aslinya",
      "D": "penilaian teman sebaya di dunia maya selalu bersifat objektif dan mencerminkan kualitas karakter yang sebenarnya",
      "E": "remaja hanya berinteraksi dengan anggota keluarga inti di dalam platform media sosial tertutup"
    },
    "jawaban_benar": "C",
    "pembahasan": "Validasi instan melalui metrik media sosial mendistorsi cermin diri (looking-glass self), mendorong remaja mengonstruksi identitas artifisial demi pengakuan publik."
  },
  {
    "id": 140,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perubahan regulasi ketenagakerjaan, otomatisasi perbankan, dan integrasi pasar bebas yang terjadi secara serentak dalam waktu singkat sering kali memicu 'anomie' sebagaimana dikemukakan Emile Durkheim. Dalam konteks masalah sosial era digital, kondisi anomie tersebut terwujud dalam bentuk ....",
    "pilihan": {
      "A": "hilangnya seluruh bentuk penyimpangan sosial karena sistem pengawasan digital berjalan tanpa celah",
      "B": "meningkatnya solidaritas mekanik di wilayah perkotaan akibat kesamaan profesi di sektor teknologi",
      "C": "terciptanya keseimbangan sempurna antara kemajuan teknologi informasi dan tingkat kesejahteraan buruh",
      "D": "menguatnya kepatuhan mutlak seluruh warga negara terhadap hukum adat tradisional yang diwariskan leluhur",
      "E": "kekaburan standar nilai dan norma sosial akibat aturan lama tidak lagi relevan sementara konsensus etika digital baru belum terbentuk"
    },
    "jawaban_benar": "E",
    "pembahasan": "Anomie adalah keadaan tanpa norma/ketidakpastian aturan akibat perubahan sosial yang terlalu cepat, yang sering terjadi pada transisi menuju masyarakat digital."
  },
  {
    "id": 141,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Maraknya fenomena judi daring (online gambling) dan pinjaman daring ilegal yang menyasar masyarakat berpenghasilan rendah melalui iklan terselubung di aplikasi permainan dan media sosial merupakan masalah sosial kompleks karena ....",
    "pilihan": {
      "A": "dapat diatasi sepenuhnya hanya dengan memblokir satu situs web tanpa perlu edukasi literasi masyarakat",
      "B": "tidak memiliki dampak terhadap ketahanan keluarga maupun tingkat kriminalitas di lingkungan nyata",
      "C": "merupakan bentuk kewirausahaan sosial yang bertujuan mempercepat perputaran modal di tingkat pedesaan",
      "D": "mengombinasikan kerentanan literasi finansial-digital, tekanan ekonomi, serta eksploitasi algoritma untuk menjerat korban dalam lingkaran kemiskinan dan kriminalitas",
      "E": "hanya melibatkan kelompok masyarakat kelas atas yang memiliki kelebihan dana investasi di pasar modal"
    },
    "jawaban_benar": "D",
    "pembahasan": "Judi online dan pinjol ilegal mengeksploitasi kerentanan ekonomi dan rendahnya literasi digital, yang berdampak luas pada kehancuran ekonomi keluarga, stres, hingga tindak kriminal."
  },
  {
    "id": 142,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Penerapan prinsip ekonomi sirkular (circular economy) melalui 5R (Reduce, Reuse, Recycle, Repair, Recovery) dalam mengatasi krisis sampah global menuntut perubahan paradigma sosial dari ekonomi linier ('ambil-pakai-buang') menuju ....",
    "pilihan": {
      "A": "pelarangan seluruh aktivitas industri manufaktur agar tidak menghasilkan emisi karbon maupun limbah padat",
      "B": "kewajiban konsumen membeli produk baru setiap bulan untuk menjaga pertumbuhan sektor ritel nasional",
      "C": "sistem produksi dan konsumsi regeneratif yang menjaga nilai guna material selama mungkin serta meminimalkan limbah ke alam",
      "D": "ekspor seluruh sampah elektronik dan plastik dari negara maju ke negara berkembang untuk dimusnahkan",
      "E": "peningkatan kapasitas tempat pembuangan akhir (TPA) di setiap pinggiran kota besar untuk menimbun sampah plastik"
    },
    "jawaban_benar": "C",
    "pembahasan": "Ekonomi sirkular mengubah siklus hidup barang agar terus berputar melalui perbaikan, guna ulang, dan daur ulang, sehingga menekan ekstraksi bahan mentah dan polusi."
  },
  {
    "id": 143,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Ketimpangan budaya (cultural lag) di ruang digital terlihat jelas ketika kecepatan masyarakat dalam mengadopsi fitur siaran langsung (live streaming) tidak diimbangi dengan pemahaman etika privasi dan hukum. Contoh konkret dari fenomena tersebut adalah ....",
    "pilihan": {
      "A": "penyelenggaraan seminar daring oleh perguruan tinggi untuk menyosialisasikan pencegahan kejahatan siber kepada pelajar",
      "B": "penggunaan aplikasi panggilan video oleh keluarga perantau untuk menjaga silaturahmi dengan orang tua di kampung halaman",
      "C": "kebiasaan merekam dan menyiarkan secara langsung musibah kecelakaan atau kondisi pribadi orang lain demi konten viral tanpa izin dan empati",
      "D": "pelatihan penyuntingan video bagi anggota karang taruna untuk mendokumentasikan festival budaya desa",
      "E": "pemanfaatan fitur siaran langsung oleh pelaku UMKM untuk mempromosikan kerajinan tenun tradisional kepada pembeli luar kota"
    },
    "jawaban_benar": "C",
    "pembahasan": "Adopsi teknologi live streaming (budaya material) jauh melampaui kematangan etika digital dan empati sosial (budaya nonmaterial), sehingga memicu pelanggaran privasi demi viralitas."
  },
  {
    "id": 144,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Untuk mencegah paparan iklan judi daring, pinjaman ilegal, dan konten pornografi di kalangan remaja, sekolah perlu merancang pendekatan yang bersifat preventif-edukatif dibandingkan sekadar represif. Strategi sekolah yang paling sesuai dengan pendekatan tersebut adalah ....",
    "pilihan": {
      "A": "menghapus seluruh fasilitas Wi-Fi sekolah dan melarang guru menggunakan media pembelajaran berbasis internet",
      "B": "mengabaikan aktivitas siswa di luar jam pelajaran sekolah karena dianggap bukan tanggung jawab institusi pendidikan",
      "C": "menyerahkan sepenuhnya penanganan kasus pelanggaran digital siswa kepada aparat kepolisian tanpa pembinaan",
      "D": "melakukan razia ponsel secara acak setiap hari dan mengeluarkan siswa yang kedapatan membuka media sosial",
      "E": "membangun kurikulum literasi digital kritis, mengaktifkan konseling sebaya (peer counseling), dan melibatkan komite orang tua dalam pengawasan ekosistem digital"
    },
    "jawaban_benar": "E",
    "pembahasan": "Pendekatan preventif-edukatif memberdayakan siswa dengan daya kritis, dukungan psikologis (konseling sebaya), dan sinergi sekolah-keluarga."
  },
  {
    "id": 145,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kejahatan Siber",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kebocoran data pribadi berskala besar dari berbagai platform layanan digital dapat memicu efek domino kejahatan siber. Mengapa kombinasi kebocoran nomor induk kependudukan (NIK), tanggal lahir, dan nomor ponsel sangat berbahaya bagi keamanan finansial individu?",
    "pilihan": {
      "A": "Pelaku kejahatan siber dapat mengubah status kewarganegaraan korban hanya dengan mengetahui tanggal lahir",
      "B": "Data tersebut membuat perangkat telepon pintar korban mengalami kerusakan komponen fisik secara permanen",
      "C": "Data tersebut sering digunakan sebagai pertanyaan verifikasi keamanan perbankan dan mempermudah pelaku melakukan pengambilalihan akun (account takeover) melalui teknik social engineering",
      "D": "Nomor ponsel dan tanggal lahir dapat langsung digunakan untuk mencetak uang kertas palsu secara otomatis",
      "E": "Kebocoran data kependudukan secara otomatis menghapus seluruh saldo tabungan di bank tanpa perlu akses akun"
    },
    "jawaban_benar": "C",
    "pembahasan": "Data identitas dasar (NIK, tanggal lahir, ibu kandung, nomor HP) adalah kunci autentikasi awal yang dimanfaatkan penipu untuk meyakinkan korban atau melewati verifikasi layanan keuangan."
  },
  {
    "id": 146,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Fenomena 'fear of missing out' (FOMO) pada generasi digital mendorong perilaku konsumsi impulsif terhadap tren sesaat—mulai dari antrean panjang produk viral hingga pembelian aset digital spekulatif tanpa pemahaman risiko. Secara sosiologis, FOMO mencerminkan ....",
    "pilihan": {
      "A": "konformitas berlebihan terhadap tekanan kelompok maya yang mengaburkan rasionalitas kebutuhan individu",
      "B": "resistensi budaya lokal terhadap strategi pemasaran algoritmik perusahaan multinasional",
      "C": "penguatan solidaritas sosial nyata melalui kegiatan gotong royong di lingkungan tempat tinggal",
      "D": "keberhasilan literasi finansial dalam mencegah perilaku spekulatif di kalangan generasi muda",
      "E": "kemandirian berpikir kritis dalam mengevaluasi manfaat jangka panjang setiap produk yang ditawarkan pasar"
    },
    "jawaban_benar": "A",
    "pembahasan": "FOMO adalah bentuk konformitas sosial digital: ketakutan tertinggal dari tren kelompok referensi di media sosial yang mendorong keputusan konsumtif irasional."
  },
  {
    "id": 147,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Upaya Mengatasi Masalah",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kearifan lokal masyarakat adat Kajang di Sulawesi Selatan yang menjaga kelestarian hutan melalui aturan adat 'Pasang ri Kajang' terbukti efektif mencegah pembalakan liar dan menjaga keseimbangan iklim mikro. Pelajaran sosiologis yang dapat diambil untuk mengatasi krisis lingkungan era globalisasi adalah ....",
    "pilihan": {
      "A": "pelestarian hutan hanya dapat berhasil apabila seluruh masyarakat adat dipindahkan ke wilayah perkotaan",
      "B": "integrasi nilai moral, sanksi sosial adat, dan pandangan kosmologis yang menyelaraskan manusia dengan alam mampu menjadi kontrol sosial ekologis yang efektif",
      "C": "hukum modern berbasis teknologi satelit sepenuhnya menggantikan peran partisipasi komunitas lokal",
      "D": "eksploitasi kayu hutan secara komersial merupakan satu-satunya cara untuk meningkatkan kesejahteraan warga adat",
      "E": "aturan adat hanya berlaku pada masa pramodern dan tidak memiliki relevansi terhadap isu pemanasan global"
    },
    "jawaban_benar": "B",
    "pembahasan": "Kearifan lokal berfungsi sebagai mekanisme kontrol sosial yang mengikat perilaku warga secara moral dan kultural untuk menjaga kelestarian ekosistem."
  },
  {
    "id": 148,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Penyebab Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Runtuhnya Uni Soviet dan berakhirnya Perang Dingin pada awal 1990-an memicu transformasi geopolitik dan ekonomi global yang luas. Mengapa peristiwa politik di satu kawasan besar dunia tersebut dapat melahirkan masalah sosial baru di negara-negara berkembang?",
    "pilihan": {
      "A": "Perubahan tatanan politik dunia mendorong perluasan liberalisasi pasar global, persaingan dagang ketat, dan arus migrasi yang menekan stabilitas sosial ekonomi negara berkembang",
      "B": "Runtuhnya Uni Soviet mengakibatkan hilangnya seluruh teknologi komunikasi satelit dan jaringan internet dunia",
      "C": "Konflik ideologi antarblok digantikan oleh penyeragaman budaya adat di seluruh benua secara damai",
      "D": "Berakhirnya Perang Dingin menyebabkan seluruh negara berkembang menutup diri dari perdagangan internasional",
      "E": "Negara-negara berkembang terpaksa menghentikan seluruh program pembangunan infrastruktur dan pendidikan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Berakhirnya Perang Dingin mempercepat ekspansi kapitalisme global dan perdagangan bebas (WTO), menciptakan tekanan persaingan ekonomi dan transformasi sosial lintas negara."
  },
  {
    "id": 149,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Kesehatan Fisik & Mental",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Selain dampak psikologis seperti kecemasan dan depresi, paparan standar tubuh dan gaya hidup tidak realistis yang dimodifikasi melalui filter digital di media sosial sering memicu gangguan citra tubuh (body dysmorphia) pada remaja. Upaya paling strategis untuk membangun ketahanan mental remaja menghadapi fenomena ini adalah ....",
    "pilihan": {
      "A": "melarang remaja mengikuti kegiatan olahraga dan seni agar fokus pada pencapaian akademik semata",
      "B": "mengedukasi literasi media visual agar remaja memahami konstruksi artifisial konten digital serta menumbuhkan penerimaan diri (self-acceptance)",
      "C": "mewajibkan seluruh remaja menggunakan aplikasi penyunting foto agar tampil sempurna di dunia maya",
      "D": "menghapus seluruh layanan bimbingan konseling di sekolah karena dianggap tidak memahami tren digital",
      "E": "mengukur harga diri dan keberhasilan siswa berdasarkan jumlah pengikut di akun media sosial mereka"
    },
    "jawaban_benar": "B",
    "pembahasan": "Memahami bahwa konten media sosial sering kali merupakan hasil kurasi/rekayasa filter membantu remaja melepas tekanan standar semu dan membangun konsep diri yang sehat."
  },
  {
    "id": 150,
    "bab": "Bab 3: Masalah Sosial Globalisasi & Digital",
    "topik": "Ragam Masalah Sosial",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Perdagangan karbon (carbon trading) dan relokasi industri berpolusi tinggi dari negara maju ke negara berkembang merupakan isu krusial dalam sosiologi lingkungan global. Kritik utama terhadap praktik relokasi industri kotor tersebut adalah ....",
    "pilihan": {
      "A": "perdagangan karbon menghentikan seluruh aktivitas penambangan dan pembukaan lahan di negara pinggiran",
      "B": "terjadinya ketimpangan ekologis global di mana negara berkembang menanggung beban pencemaran dan kerusakan kesehatan warga demi memenuhi konsumsi negara maju",
      "C": "masyarakat lokal di sekitar pabrik memperoleh jaminan kesehatan dan lingkungan bersih tanpa risiko limbah",
      "D": "relokasi industri selalu disertai dengan pemulihan ekosistem hutan dan sungai secara menyeluruh",
      "E": "negara maju mengalami peningkatan polusi udara yang jauh lebih parah dibandingkan negara berkembang"
    },
    "jawaban_benar": "B",
    "pembahasan": "Ketimpangan ekologis terjadi saat negara kaya mengalihkan beban polusi dan ekstraksi sumber daya ke negara berkembang yang regulasi lingkungannya lebih longgar."
  },
  {
    "id": 151,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Komunitas & Kearifan Lokal",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kelompok sosial yang bertempat tinggal di suatu wilayah tertentu serta memiliki kesamaan tujuan, nilai, norma, dan rasa saling membutuhkan (sense of belonging) disebut ....",
    "pilihan": {
      "A": "publik maya (netizen)",
      "B": "kerumunan sementara (crowd)",
      "C": "komunitas lokal",
      "D": "kelas sosial borjuis",
      "E": "birokrasi pemerintahan"
    },
    "jawaban_benar": "C",
    "pembahasan": "Komunitas lokal adalah kesatuan hidup manusia yang menempati wilayah tertentu dengan ikatan rasa seperasaan, sepenanggungan, dan tujuan bersama."
  },
  {
    "id": 152,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Sistem irigasi pertanian tradisional di Bali yang diakui UNESCO sebagai warisan budaya dunia dan berlandaskan pada filosofi Tri Hita Karana disebut ....",
    "pilihan": {
      "A": "Bapongka",
      "B": "Tana' Ulen",
      "C": "Subak",
      "D": "Awig-awig Laut",
      "E": "Sasi"
    },
    "jawaban_benar": "C",
    "pembahasan": "Subak adalah organisasi kemasyarakatan petani Bali yang mengatur sistem pengairan sawah secara adil dan harmonis berdasarkan filosofi Tri Hita Karana."
  },
  {
    "id": 153,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Falsafah Tri Hita Karana yang menjadi landasan kearifan lokal Subak di Bali mengajarkan tiga hubungan harmonis dalam kehidupan, yaitu ....",
    "pilihan": {
      "A": "perpaduan antara teknologi pertanian modern, modal investasi asing, dan tenaga kerja lokal",
      "B": "hubungan harmonis manusia dengan Tuhan (Parahyangan), sesama manusia (Pawongan), dan alam lingkungan (Palemahan)",
      "C": "keseimbangan antara kegiatan produksi pabrik, distribusi ekspor, dan konsumsi masyarakat",
      "D": "keselarasan antara pendidikan formal di sekolah, pendidikan informal di keluarga, dan pelatihan kerja",
      "E": "hubungan harmonis antara pemerintah pusat, pemerintah daerah, dan lembaga swadaya masyarakat"
    },
    "jawaban_benar": "B",
    "pembahasan": "Tri Hita Karana terdiri atas Parahyangan (manusia-Tuhan), Pawongan (manusia-sesama), dan Palemahan (manusia-lingkungan)."
  },
  {
    "id": 154,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Contoh bentuk kearifan lokal adaptif yang berkembang di wilayah perkotaan modern dengan lahan terbatas untuk menjaga ketahanan pangan keluarga adalah ....",
    "pilihan": {
      "A": "menangkap ikan di sungai perkotaan menggunakan bahan peledak dan racun",
      "B": "mengandalkan pasokan sayuran impor untuk seluruh kebutuhan konsumsi harian",
      "C": "berkebun menggunakan metode hidroponik dan pengelolaan bank sampah warga",
      "D": "membuang limbah organik rumah tangga ke saluran air agar menyuburkan ekosistem",
      "E": "membuka lahan pertanian dengan sistem tebang bakar di tengah permukiman padat"
    },
    "jawaban_benar": "C",
    "pembahasan": "Pertanian urban seperti hidroponik dan pengelolaan sampah (bank sampah) merupakan bentuk kearifan lokal kontekstual masyarakat perkotaan."
  },
  {
    "id": 155,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Konsep Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Tujuan utama dari kegiatan pemberdayaan komunitas lokal (community empowerment) dalam pembangunan masyarakat adalah ....",
    "pilihan": {
      "A": "menciptakan ketergantungan jangka panjang masyarakat miskin terhadap bantuan tunai pemerintah",
      "B": "memindahkan seluruh penduduk desa ke kota besar agar bekerja di sektor industri manufaktur",
      "C": "menjadikan masyarakat lokal sekadar sebagai objek penonton dalam proyek pembangunan swasta",
      "D": "meningkatkan kapasitas, kemandirian, dan hak bersuara masyarakat agar mampu menyelesaikan masalah serta menyejahterakan hidupnya sendiri",
      "E": "menggantikan seluruh tradisi dan kearifan lokal masyarakat dengan budaya modern dari luar"
    },
    "jawaban_benar": "D",
    "pembahasan": "Pemberdayaan bertujuan memandirikan masyarakat sebagai subjek/agen pembangunan yang memiliki kontrol atas kehidupannya sendiri."
  },
  {
    "id": 156,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aktor Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Program pemberdayaan masyarakat dan pelestarian lingkungan yang dijalankan oleh perusahaan swasta sebagai wujud tanggung jawab sosial terhadap komunitas sekitar disebut ....",
    "pilihan": {
      "A": "Good Corporate Governance (GCG)",
      "B": "Corporate Social Responsibility (CSR)",
      "C": "Initial Public Offering (IPO)",
      "D": "Foreign Direct Investment (FDI)",
      "E": "Management of Social Transformation (MOST)"
    },
    "jawaban_benar": "B",
    "pembahasan": "CSR (Corporate Social Responsibility) adalah komitmen dan tanggung jawab sosial-lingkungan perusahaan terhadap masyarakat di sekitarnya."
  },
  {
    "id": 157,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Model Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Model pemberdayaan masyarakat yang dirancang, diinisiasi, dan didanai sepenuhnya oleh pemerintah dari tingkat pusat hingga daerah disebut model ....",
    "pilihan": {
      "A": "horizontal",
      "B": "swadaya mandiri",
      "C": "partisipatif murni",
      "D": "bottom-up",
      "E": "top-down"
    },
    "jawaban_benar": "E",
    "pembahasan": "Model top-down berasal dari atas (pemerintah/lembaga pusat) ke bawah (masyarakat), dengan keunggulan jangkauan luas namun partisipasi warga sering kali terbatas."
  },
  {
    "id": 158,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Model Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Salah satu keunggulan utama dari model pemberdayaan masyarakat yang bersifat bottom-up adalah ....",
    "pilihan": {
      "A": "dominasi tenaga ahli dari luar negeri dalam menentukan seluruh keputusan komunitas",
      "B": "birokrasi perizinan yang sangat kaku sehingga mencegah perubahan rencana di lapangan",
      "C": "tingginya partisipasi aktif masyarakat karena program lahir dari inisiatif dan kebutuhan nyata warga setempat",
      "D": "jangkauan wilayah pelaksanaan yang langsung mencakup seluruh provinsi secara serentak",
      "E": "ketersediaan anggaran dana yang tidak terbatas dari lembaga keuangan internasional"
    },
    "jawaban_benar": "C",
    "pembahasan": "Model bottom-up tumbuh dari inisiatif masyarakat bawah sehingga lebih sesuai dengan kebutuhan lokal dan memiliki tingkat partisipasi tinggi."
  },
  {
    "id": 159,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pemilihan dan pelatihan duta pelajar antikekerasan di lingkungan sekolah untuk mengedukasi teman sebaya dalam mencegah perundungan (bullying) merupakan contoh aksi pemberdayaan di bidang ....",
    "pilihan": {
      "A": "lingkungan fisik",
      "B": "ekonomi",
      "C": "sosial",
      "D": "pertanian pangan",
      "E": "infrastruktur"
    },
    "jawaban_benar": "C",
    "pembahasan": "Pencegahan kekerasan, kampanye anti-bullying, konseling sebaya, dan advokasi korban termasuk aksi pemberdayaan di bidang sosial."
  },
  {
    "id": 160,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Penyelenggaraan Balai Latihan Kerja (BLK) yang memberikan kursus keterampilan bersertifikat bagi pemuda putus sekolah merupakan contoh pemberdayaan di bidang pendidikan melalui jalur ....",
    "pilihan": {
      "A": "pendidikan nonformal",
      "B": "pendidikan militer wajib",
      "C": "pendidikan informal keluarga",
      "D": "pendidikan formal",
      "E": "pendidikan adat tertutup"
    },
    "jawaban_benar": "A",
    "pembahasan": "BLK dan kursus keterampilan bersertifikat diselenggarakan oleh lembaga resmi di luar sekolah reguler sehingga termasuk pendidikan nonformal."
  },
  {
    "id": 161,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Pengembangan Usaha Mikro, Kecil, dan Menengah (UMKM) melalui pelatihan kewirausahaan, bantuan peralatan produksi, dan pendampingan pemasaran daring merupakan aksi pemberdayaan di bidang ....",
    "pilihan": {
      "A": "seni budaya murni",
      "B": "ekonomi",
      "C": "konservasi satwa langka",
      "D": "advokasi hukum",
      "E": "layanan kesehatan dasar"
    },
    "jawaban_benar": "B",
    "pembahasan": "Penguatan kapasitas UMKM membuka lapangan kerja, mengurangi pengangguran, dan meningkatkan kemandirian ekonomi komunitas."
  },
  {
    "id": 162,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Kearifan lokal 'Bapongka' pada komunitas Suku Bajo di Sulawesi Tengah mengatur sejumlah pantangan saat melaut—seperti larangan membuang sisa cucian beras, kulit jeruk, dan sampah ke laut—yang berfungsi sebagai ....",
    "pilihan": {
      "A": "upacara penyambutan wisatawan mancanegara yang berkunjung ke pesisir",
      "B": "sistem kontrol sosial dan pelestarian ekosistem laut secara berkelanjutan",
      "C": "strategi pemasaran hasil tangkapan ikan ke pasar ekspor internasional",
      "D": "metode penangkapan ikan skala besar menggunakan pukat harimau modern",
      "E": "aturan pembagian keuntungan antara nelayan tradisional dan perusahaan tambang"
    },
    "jawaban_benar": "B",
    "pembahasan": "Bapongka memuat norma dan pantangan adat yang menjaga kebersihan serta kelestarian ekosistem pesisir dan laut."
  },
  {
    "id": 163,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Tahapan Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Urutan tahapan pelaksanaan pemberdayaan komunitas lokal yang sistematis menurut Mardikanto adalah ....",
    "pilihan": {
      "A": "perencanaan anggaran, pelatihan teknis, pembubaran komunitas, lalu identifikasi potensi",
      "B": "penyusunan laporan akhir, pembentukan panitia, pencarian dana, lalu survei lokasi",
      "C": "pelaksanaan kegiatan, pembagian anggaran, evaluasi akhir, lalu sosialisasi ide",
      "D": "monitoring dan evaluasi, pelaksanaan kegiatan, perencanaan, lalu identifikasi masalah",
      "E": "identifikasi potensi/masalah dan peluang, perencanaan kegiatan, pelaksanaan kegiatan, serta monitoring dan evaluasi"
    },
    "jawaban_benar": "E",
    "pembahasan": "Siklus pemberdayaan dimulai dari analisis kebutuhan (identifikasi potensi, masalah, peluang), perencanaan, implementasi/pelaksanaan, hingga monitoring dan evaluasi."
  },
  {
    "id": 164,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Tahapan Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Dalam analisis SWOT yang digunakan pada tahap awal pemetaan kebutuhan pemberdayaan komunitas, komponen 'Opportunities' merujuk pada ....",
    "pilihan": {
      "A": "kelemahan internal komunitas seperti rendahnya tingkat pendidikan dan keterbatasan modal",
      "B": "ancaman luar yang membahayakan stabilitas lingkungan dan keberlanjutan usaha warga",
      "C": "jumlah anggaran dana bantuan pemerintah yang telah dibelanjakan selama kegiatan",
      "D": "peluang eksternal seperti terbukanya pasar daring dan dukungan teknologi yang dapat dimanfaatkan komunitas",
      "E": "kekuatan asli yang dimiliki komunitas seperti melimpahnya sumber daya alam dan kearifan lokal"
    },
    "jawaban_benar": "D",
    "pembahasan": "Opportunities (peluang) adalah faktor positif dari lingkungan eksternal yang dapat dioptimalkan oleh komunitas untuk berkembang."
  },
  {
    "id": 165,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Evaluasi pemberdayaan yang dilakukan pada saat program sedang berlangsung (on-going evaluation) bertujuan untuk ....",
    "pilihan": {
      "A": "menghentikan seluruh pendanaan program meskipun partisipasi masyarakat sangat tinggi",
      "B": "memeriksa kelengkapan proposal dan kesiapan lokasi sebelum kegiatan dimulai",
      "C": "mengetahui hambatan atau kendala di lapangan secara dini agar segera ditemukan solusi perbaikannya",
      "D": "mengukur dampak kesejahteraan ekonomi masyarakat lima tahun setelah program berakhir",
      "E": "menentukan sanksi pidana bagi peserta pelatihan yang tidak hadir tepat waktu"
    },
    "jawaban_benar": "C",
    "pembahasan": "On-going evaluation dilaksanakan selama program berjalan untuk memantau kelancaran dan segera mengatasi hambatan teknis maupun sosial."
  },
  {
    "id": 166,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Teknik pengumpulan data dalam evaluasi pemberdayaan yang dilakukan melalui diskusi terarah bersama kelompok kecil (5–10 orang) yang dipandu oleh seorang moderator disebut ....",
    "pilihan": {
      "A": "Focus Group Discussion (FGD)",
      "B": "studi dokumentasi arsip",
      "C": "observasi partisipatif tertutup",
      "D": "survei sensus nasional",
      "E": "angket tertutup daring"
    },
    "jawaban_benar": "A",
    "pembahasan": "FGD (Focus Group Discussion) adalah wawancara berkelompok skala kecil (5–10 peserta) untuk menggali persepsi dan masukan secara mendalam."
  },
  {
    "id": 167,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "mudah",
    "wacana": "",
    "pertanyaan": "Komponen evaluasi pemberdayaan menurut Sudjana yang mengukur perbandingan antara sumber daya yang dikeluarkan (waktu dan biaya) dengan hasil yang diperoleh disebut ....",
    "pilihan": {
      "A": "efisiensi",
      "B": "efektivitas",
      "C": "kegunaan",
      "D": "legitimasi",
      "E": "mutu"
    },
    "jawaban_benar": "A",
    "pembahasan": "Sudjana membedakan empat aspek evaluasi: efektivitas (ketercapaian tujuan), efisiensi (perbandingan input waktu/biaya dengan output), mutu (kualitas hasil), dan kegunaan (manfaat bagi sasaran)."
  },
  {
    "id": 168,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Analisis Kebutuhan (SWOT)",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Di Desa Ujung, komunitas perempuan penangkap udang rebon selama ini menjual hasil tangkapannya secara mentah kepada tengkulak dengan harga rendah, yakni Rp15.000–Rp20.000, karena ketiadaan koperasi maupun akses pasar lain. Padahal, di sekitar pantai Desa Ujung terdapat banyak restoran dan toko oleh-oleh wisata, serta peluang penjualan melalui toko daring. Melihat kondisi tersebut, sekelompok pelajar SMA bersama guru tata boga, Kepala Desa, dan Kelompok Sadar Wisata (POKDARWIS) merancang program pendampingan pengolahan udang rebon menjadi produk peyek dan abon kemasan bernilai jual tinggi.",
    "pertanyaan": "Berdasarkan wacana pemberdayaan komunitas di Desa Ujung tersebut, faktor yang termasuk ke dalam kategori 'Weakness' (kelemahan internal) komunitas penerima manfaat adalah ....",
    "pilihan": {
      "A": "melimpahnya hasil tangkapan udang rebon dan tingginya semangat kerja ibu-ibu pesisir",
      "B": "ketergantungan penjualan pada tengkulak serta keterbatasan modal dan keterampilan pengolahan produk",
      "C": "persaingan dengan produk olahan udang rebon dari daerah lain yang sudah lebih dulu masuk pasar",
      "D": "banyaknya restoran, toko oleh-oleh wisata, dan tersedianya platform jual beli daring",
      "E": "dukungan penuh dari kepala desa, guru tata boga, dan pengurus POKDARWIS setempat"
    },
    "jawaban_benar": "B",
    "pembahasan": "Weakness adalah keterbatasan internal komunitas: ketergantungan pada tengkulak, minimnya modal, dan rendahnya keterampilan pengolahan nilai tambah."
  },
  {
    "id": 169,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Perencanaan & Pelaksanaan Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Di Desa Ujung, komunitas perempuan penangkap udang rebon selama ini menjual hasil tangkapannya secara mentah kepada tengkulak dengan harga rendah, yakni Rp15.000–Rp20.000, karena ketiadaan koperasi maupun akses pasar lain. Padahal, di sekitar pantai Desa Ujung terdapat banyak restoran dan toko oleh-oleh wisata, serta peluang penjualan melalui toko daring. Melihat kondisi tersebut, sekelompok pelajar SMA bersama guru tata boga, Kepala Desa, dan Kelompok Sadar Wisata (POKDARWIS) merancang program pendampingan pengolahan udang rebon menjadi produk peyek dan abon kemasan bernilai jual tinggi.",
    "pertanyaan": "Langkah tim pelajar yang terlebih dahulu berkomunikasi dengan Kepala Desa dan POKDARWIS sebelum menemui ibu-ibu penangkap udang rebon pada wacana di atas mencerminkan prinsip penting dalam pemberdayaan, yakni ....",
    "pilihan": {
      "A": "menyerahkan seluruh tanggung jawab pelaksanaan pelatihan kepada aparat pemerintah desa",
      "B": "membangun legitimasi sosial dan melibatkan tokoh/lembaga lokal sebagai jembatan komunikasi agar program diterima masyarakat",
      "C": "membatasi ruang diskusi peserta agar sosialisasi program dapat selesai dalam waktu singkat",
      "D": "menghindari keterlibatan langsung masyarakat penerima manfaat dalam tahap perencanaan kegiatan",
      "E": "menerapkan model pemberdayaan top-down yang memaksa warga mengikuti seluruh instruksi panitia"
    },
    "jawaban_benar": "B",
    "pembahasan": "Melibatkan tokoh masyarakat dan organisasi lokal (POKDARWIS) membangun kepercayaan, kesesuaian budaya, dan partisipasi aktif komunitas."
  },
  {
    "id": 170,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Model Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Sebuah pemerintah daerah menyalurkan bantuan mesin traktor modern secara seragam ke seluruh desa tanpa melakukan pemetaan kondisi geografis terlebih dahulu. Akibatnya, mesin tersebut tidak dapat digunakan di desa berbukit dengan sawah terasering sempit. Kelemahan model pemberdayaan top-down yang tampak pada kasus ini adalah ....",
    "pilihan": {
      "A": "program sering kali kurang sesuai dengan karakteristik lingkungan dan kebutuhan spesifik masyarakat lokal",
      "B": "lambatnya proses pengambilan keputusan karena terlalu banyak melibatkan musyawarah adat",
      "C": "keterbatasan anggaran pemerintah daerah dalam menyediakan sarana produksi pertanian",
      "D": "munculnya inovasi teknologi lokal yang menyaingi produk mesin buatan pabrik",
      "E": "terlalu tingginya partisipasi warga desa dalam merancang spesifikasi alat pertanian"
    },
    "jawaban_benar": "A",
    "pembahasan": "Model top-down kerap bersifat seragam dan kurang peka terhadap variasi kondisi ekologis maupun sosial budaya setempat."
  },
  {
    "id": 171,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Selain berfungsi melestarikan lingkungan, kearifan lokal seperti tradisi 'Pela Gandong' di Maluku atau 'Dalihan Na Tolu' di Sumatera Utara memiliki peran sosiologis yang sangat krusial dalam masyarakat majemuk, yaitu ....",
    "pilihan": {
      "A": "sebagai aturan ekonomi yang mewajibkan seluruh warga bekerja di sektor pertanian tradisional",
      "B": "sebagai instrumen politik untuk membatasi interaksi warga pendatang dengan penduduk asli",
      "C": "sebagai simbol superioritas budaya daerah terhadap kebudayaan suku bangsa lainnya",
      "D": "sebagai penghambat masuknya seluruh fasilitas pendidikan dan kesehatan modern ke daerah",
      "E": "sebagai perekat kohesi sosial dan mekanisme resolusi konflik antarkelompok masyarakat"
    },
    "jawaban_benar": "E",
    "pembahasan": "Kearifan lokal berfungsi memperkuat integrasi/kohesi sosial, menjadi pedoman hidup bersama, dan meredam potensi konflik sosial."
  },
  {
    "id": 172,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan beberapa kegiatan berikut:\n1) Membentuk sanggar tari dan karawitan tradisional bagi remaja.\n2) Memberikan bantuan hibah modal usaha bergulir bagi kelompok perajin.\n3) Mengembangkan inovasi motif batik kontemporer sesuai selera pasar modern.\n4) Menyelenggarakan festival seni budaya daerah berbasis wisata edukasi.\n5) Mendirikan rumah singgah bagi anak jalanan putus sekolah.\n\nAksi pemberdayaan komunitas di bidang seni budaya ditunjukkan oleh nomor ....",
    "pilihan": {
      "A": "1), 2), dan 5)",
      "B": "1), 3), dan 4)",
      "C": "2), 3), dan 4)",
      "D": "2), 4), dan 5)",
      "E": "3), 4), dan 5)"
    },
    "jawaban_benar": "B",
    "pembahasan": "Sanggar seni (1), inovasi produk budaya lokal (3), dan festival wisata budaya (4) merupakan bentuk pemberdayaan di bidang seni budaya."
  },
  {
    "id": 173,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pendirian taman baca masyarakat (TBM) di kawasan pertanian yang menyediakan buku-buku teknik budi daya organik, pengelolaan keuangan keluarga, serta pendampingan literasi baca-tulis bagi petani merupakan aksi pemberdayaan di bidang pendidikan yang bersifat ....",
    "pilihan": {
      "A": "top-down murni karena melarang warga memilih bahan bacaan sesuai minat mereka",
      "B": "komersial karena mewajibkan setiap pengunjung membayar iuran keanggotaan bulanan",
      "C": "informal dan kontekstual karena disesuaikan dengan kebutuhan praktis kehidupan komunitas sasaran",
      "D": "formal dan kaku karena mewajibkan petani mengikuti ujian nasional setiap semester",
      "E": "eksklusif karena hanya diperuntukkan bagi warga yang telah memiliki ijazah perguruan tinggi"
    },
    "jawaban_benar": "C",
    "pembahasan": "Taman baca masyarakat merupakan sarana pendidikan informal yang efektif meningkatkan literasi fungsional sesuai kebutuhan komunitas."
  },
  {
    "id": 174,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pembangunan pusat konservasi terumbu karang yang dikelola langsung oleh kelompok nelayan lokal dan dikembangkan menjadi destinasi ekowisata bahari memberikan dampak ganda bagi komunitas, yaitu ....",
    "pilihan": {
      "A": "menurunnya kesadaran masyarakat terhadap bahaya sampah plastik di kawasan pantai wisata",
      "B": "terjaganya kelestarian ekosistem laut sekaligus terciptanya sumber pendapatan alternatif yang berkelanjutan bagi warga",
      "C": "meningkatnya penangkapan ikan menggunakan pukat harimau untuk memenuhi konsumsi wisatawan",
      "D": "beralihnya seluruh nelayan menjadi pekerja pabrik pengolahan ikan kaleng milik investor asing",
      "E": "hilangnya aturan adat kelautan karena kawasan pesisir sepenuhnya dikuasai pengelola hotel"
    },
    "jawaban_benar": "B",
    "pembahasan": "Ekowisata berbasis konservasi menyelaraskan pelestarian lingkungan dengan pemberdayaan ekonomi masyarakat lokal."
  },
  {
    "id": 175,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Perencanaan Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam menyusun proposal kegiatan pemberdayaan komunitas, bagian 'metode pelaksanaan' harus dirumuskan secara tepat agar ....",
    "pilihan": {
      "A": "seluruh anggaran biaya kegiatan dapat dialokasikan sepenuhnya untuk konsumsi panitia pelaksana",
      "B": "langkah-langkah transfer pengetahuan dan pendampingan (seperti diskusi, simulasi, dan praktik) sesuai dengan karakteristik pendidikan dan budaya penerima manfaat",
      "C": "kegiatan pemberdayaan cukup dilakukan satu kali tanpa memerlukan rencana tindak lanjut",
      "D": "pihak pemerintah desa tidak perlu mengetahui jadwal maupun lokasi pelaksanaan pelatihan",
      "E": "fasilitator dapat menghindari sesi tanya jawab dan kritik dari masyarakat penerima program"
    },
    "jawaban_benar": "B",
    "pembahasan": "Metode pelaksanaan menjabarkan strategi intervensi teknis yang partisipatif dan mudah dipahami oleh komunitas sasaran."
  },
  {
    "id": 176,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Pelaksanaan Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Saat memfasilitasi diskusi pemberdayaan bersama komunitas petani atau perajin di desa, fasilitator mengatur posisi tempat duduk berbentuk setengah lingkaran dan menggunakan bahasa yang sederhana serta komunikatif. Tujuan sosiologis dari pengaturan tersebut adalah ....",
    "pilihan": {
      "A": "menciptakan suasana egaliter, akrab, dan nyaman sehingga peserta berani menyampaikan pendapat secara terbuka",
      "B": "menegaskan jarak hierarki status sosial antara fasilitator terdidik dan warga desa",
      "C": "membatasi jumlah peserta yang dapat mengajukan pertanyaan selama sesi diskusi",
      "D": "mempercepat proses penyampaian materi satu arah tanpa perlu umpan balik peserta",
      "E": "memudahkan fasilitator mengawasi peserta yang tidak setuju dengan kebijakan pemerintah"
    },
    "jawaban_benar": "A",
    "pembahasan": "Pengaturan ruang egaliter (setengah lingkaran) dan bahasa yang membumi menghilangkan sekat hierarkis serta mendorong partisipasi aktif."
  },
  {
    "id": 177,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perbedaan mendasar antara evaluasi internal dan evaluasi eksternal dalam program pemberdayaan komunitas terletak pada ....",
    "pilihan": {
      "A": "waktu pelaksanaannya; evaluasi internal dilakukan sebelum program, sedangkan evaluasi eksternal dilakukan saat program berjalan",
      "B": "teknik pengumpulan datanya; evaluasi internal hanya menggunakan angket tertutup, sedangkan evaluasi eksternal hanya menggunakan observasi",
      "C": "tujuan akhirnya; evaluasi internal bertujuan menghentikan program, sedangkan evaluasi eksternal bertujuan mencari tambahan dana",
      "D": "pihak pelaksananya; evaluasi internal dilakukan oleh pelaksana dan anggota komunitas lokal sendiri, sedangkan evaluasi eksternal melibatkan pihak luar yang independen",
      "E": "objek penilaiannya; evaluasi internal menilai anggaran dana, sedangkan evaluasi eksternal menilai kehadiran panitia"
    },
    "jawaban_benar": "D",
    "pembahasan": "Evaluasi internal dilakukan oleh pelaku/komunitas di dalam program, sedangkan evaluasi eksternal melibatkan mitra independen (akademisi, LSM, pemerintah) untuk objektivitas."
  },
  {
    "id": 178,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Instrumen Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Dalam mengevaluasi program pelatihan pengolahan pangan lokal, tim fasilitator membagikan lembar instrumen berisi daftar pertanyaan tertulis kepada 40 peserta pelatihan. Sebagian butir pertanyaan menyediakan pilihan jawaban 'Ya' atau 'Tidak' (misalnya terkait ketepatan waktu kehadiran), sementara pada bagian akhir disediakan kolom isian bagi peserta untuk menuliskan alasan serta saran perbaikan program menurut pendapat mereka sendiri.",
    "pertanyaan": "Berdasarkan wacana tersebut, jenis instrumen pengumpulan data yang digunakan oleh tim fasilitator dalam evaluasi pemberdayaan adalah ....",
    "pilihan": {
      "A": "pedoman wawancara mendalam tidak terstruktur",
      "B": "lembar observasi partisipatif lapangan",
      "C": "angket campuran (kombinasi angket tertutup dan angket terbuka)",
      "D": "panduan Focus Group Discussion (FGD)",
      "E": "angket tertutup murni dengan skala Likert"
    },
    "jawaban_benar": "C",
    "pembahasan": "Angket campuran memadukan pertanyaan dengan opsi jawaban tertutup ('Ya'/'Tidak') dan pertanyaan terbuka untuk menggali alasan/opini responden."
  },
  {
    "id": 179,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Instrumen Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "Wacana: Dalam mengevaluasi program pelatihan pengolahan pangan lokal, tim fasilitator membagikan lembar instrumen berisi daftar pertanyaan tertulis kepada 40 peserta pelatihan. Sebagian butir pertanyaan menyediakan pilihan jawaban 'Ya' atau 'Tidak' (misalnya terkait ketepatan waktu kehadiran), sementara pada bagian akhir disediakan kolom isian bagi peserta untuk menuliskan alasan serta saran perbaikan program menurut pendapat mereka sendiri.",
    "pertanyaan": "Keunggulan utama penggunaan instrumen seperti pada wacana tersebut dalam mengevaluasi program pemberdayaan komunitas adalah ....",
    "pilihan": {
      "A": "tidak memerlukan kemampuan membaca dan menulis bagi seluruh responden di daerah terpencil",
      "B": "hanya dapat diisi oleh lima orang perwakilan tokoh masyarakat dalam waktu bersamaan",
      "C": "menghilangkan kebutuhan untuk melakukan analisis data karena kesimpulan langsung tersedia otomatis",
      "D": "membatasi kebebasan peserta dalam memberikan kritik terhadap kinerja tim fasilitator",
      "E": "memudahkan pengolahan data kuantitatif sekaligus memperoleh pemahaman kualitatif mengenai aspirasi dan kendala peserta"
    },
    "jawaban_benar": "E",
    "pembahasan": "Angket campuran menggabungkan efisiensi tabulasi data tertutup dengan kedalaman penjelasan deskriptif dari jawaban terbuka."
  },
  {
    "id": 180,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Perhatikan indikator evaluasi berikut:\n1) Tingkat kehadiran peserta dalam setiap sesi pelatihan.\n2) Keaktifan peserta dalam menyampaikan pendapat dan saran.\n3) Kesediaan peserta mengikuti seluruh tahapan kegiatan hingga selesai.\n4) Komitmen peserta untuk melanjutkan usaha secara berkelompok setelah program berakhir.\n\nKeempat subindikator tersebut digunakan untuk mengukur aspek keberhasilan pemberdayaan berupa ....",
    "pilihan": {
      "A": "kemampuan pemasaran ekspor luar negeri",
      "B": "relevansi regulasi pemerintah pusat",
      "C": "efisiensi anggaran belanja barang",
      "D": "kelayakan infrastruktur lokasi pelatihan",
      "E": "keterlibatan (partisipasi) komunitas"
    },
    "jawaban_benar": "E",
    "pembahasan": "Kehadiran, penyampaian pendapat, kesediaan mengikuti sesi, dan komitmen tindak lanjut merupakan subindikator utama aspek keterlibatan/partisipasi peserta."
  },
  {
    "id": 181,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Pelaporan Evaluasi",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Laporan hasil evaluasi pemberdayaan komunitas perlu disusun secara tertulis dan disosialisasikan kembali kepada pemangku kepentingan. Manfaat utama laporan tersebut bagi pemerintah atau lembaga donor penyelenggara program adalah ....",
    "pilihan": {
      "A": "sebagai dokumen administratif untuk menghapus tanggung jawab pendampingan lanjutan di lapangan",
      "B": "sebagai bukti bahwa seluruh masalah kemiskinan di daerah tersebut telah selesai secara permanen",
      "C": "sebagai sarana promosi komersial untuk menjual produk hasil pelatihan tanpa melibatkan komunitas",
      "D": "sebagai alat untuk membandingkan tingkat kecerdasan antaranggota komunitas penerima manfaat",
      "E": "sebagai landasan empiris dalam merumuskan kebijakan dan menyempurnakan rancangan program pemberdayaan berikutnya"
    },
    "jawaban_benar": "E",
    "pembahasan": "Bagi pemerintah/lembaga penyelenggara, laporan evaluasi menjadi dasar pengambilan keputusan, akuntabilitas, dan perbaikan program masa depan."
  },
  {
    "id": 182,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Konsep Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Pemberian bantuan langsung tunai (BLT) secara terus-menerus tanpa disertai pelatihan keterampilan dan penguatan kelembagaan ekonomi sering dinilai kurang efektif dalam jangka panjang dibandingkan pemberdayaan UMKM karena ....",
    "pilihan": {
      "A": "bantuan konsumtif bersifat sementara dan berisiko menciptakan ketergantungan, sedangkan pemberdayaan membangun kapasitas produksi mandiri",
      "B": "seluruh penerima bantuan tunai otomatis memiliki kemampuan manajerial untuk membuka pabrik besar",
      "C": "pemberdayaan komunitas dapat menghilangkan kemiskinan dalam waktu satu hari tanpa proses belajar",
      "D": "pemberdayaan UMKM tidak membutuhkan modal usaha maupun pendampingan pemasaran sama sekali",
      "E": "bantuan langsung tunai dilarang oleh organisasi internasional dalam program pengentasan kemiskinan"
    },
    "jawaban_benar": "A",
    "pembahasan": "Pemberdayaan berfokus pada pembangunan kapasitas (capacity building) dan kemandirian produktif berkelanjutan, bukan sekadar bantuan konsumtif sesaat."
  },
  {
    "id": 183,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Kelompok penyandang disabilitas sering mengalami marginalisasi dalam akses pekerjaan formal. Bentuk aksi pemberdayaan komunitas yang paling tepat untuk meningkatkan kemandirian dan kesetaraan kelompok difabel adalah ....",
    "pilihan": {
      "A": "menempatkan seluruh penyandang disabilitas di panti khusus yang terpisah dari kehidupan masyarakat umum",
      "B": "memberikan santunan sosial setahun sekali tanpa membuka akses pendidikan maupun pelatihan kerja",
      "C": "membatasi ruang gerak komunitas difabel hanya pada kegiatan hiburan di tingkat kelurahan",
      "D": "menyelenggarakan pelatihan keterampilan vokasi yang aksesibel, menyediakan ruang kerja inklusif, dan membuka jejaring pemasaran karya mereka",
      "E": "mewajibkan penyandang disabilitas bersaing tanpa penyesuaian aksesibilitas fasilitas kerja"
    },
    "jawaban_benar": "D",
    "pembahasan": "Pemberdayaan inklusif memberikan akses pelatihan, fasilitas ramah difabel, dan ruang partisipasi setara agar mereka berdaya secara ekonomi dan sosial."
  },
  {
    "id": 184,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Tahapan Pemberdayaan",
    "tingkat_kesulitan": "menengah",
    "wacana": "",
    "pertanyaan": "Dalam menyusun rencana anggaran biaya (RAB) proposal pemberdayaan komunitas, langkah yang harus dilakukan apabila perkiraan biaya kegiatan ternyata melampaui dana bantuan yang tersedia adalah ....",
    "pilihan": {
      "A": "menggunakan dana pribadi penerima manfaat dengan mewajibkan mereka membayar biaya pendaftaran mahal",
      "B": "mengurangi kualitas bahan praktik secara diam-diam tanpa menginformasikannya kepada peserta",
      "C": "meninjau ulang prioritas kebutuhan kegiatan serta menggalang swadaya masyarakat atau kemitraan dengan pihak terkait",
      "D": "menghapus tahapan monitoring dan evaluasi agar sisa anggaran dapat digunakan untuk konsumsi panitia",
      "E": "membatalkan seluruh rencana pemberdayaan meskipun komunitas sangat membutuhkan program tersebut"
    },
    "jawaban_benar": "C",
    "pembahasan": "Peninjauan ulang skala prioritas, efisiensi anggaran, dan penggalangan swadaya/mitra merupakan solusi partisipatif dalam manajemen anggaran pemberdayaan."
  },
  {
    "id": 185,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Konsep & Filosofi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam sosiologi pembangunan, terdapat perbedaan mendasar antara pendekatan 'charity' (karitas/belas kasihan) dan pendekatan 'empowerment' (pemberdayaan). Apabila sebuah perusahaan menjalankan program CSR dengan membagi-bagikan paket sembako setiap hari raya tanpa pernah melibatkan warga dalam perencanaan usaha produktif, kelemahan struktural dari pendekatan tersebut adalah ....",
    "pilihan": {
      "A": "memberikan hak bersuara yang terlalu besar kepada kelompok marginal dalam menentukan kebijakan perusahaan",
      "B": "meningkatkan kapasitas kewirausahaan warga desa secara terlalu cepat sehingga memicu inflasi lokal",
      "C": "menghilangkan seluruh kearifan lokal gotong royong karena warga sibuk mengelola modal usaha mandiri",
      "D": "memposisikan masyarakat sebagai objek pasif penerima bantuan sehingga melanggengkan relasi ketergantungan (dependency) daripada kemandirian",
      "E": "mengubah struktur sosial masyarakat adat menjadi komunitas industri modern dalam waktu singkat"
    },
    "jawaban_benar": "D",
    "pembahasan": "Pendekatan karitas hanya meredakan gejala sesaat dan menempatkan warga sebagai objek pasif; pemberdayaan mengubah mereka menjadi subjek mandiri yang memiliki kontrol atas sumber daya."
  },
  {
    "id": 186,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal & Globalisasi",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Kearifan lokal sering kali dianggap statis dan bertentangan dengan modernisasi. Namun, keberhasilan sistem irigasi Subak di Bali dalam bertahan menghadapi tekanan pariwisata global maupun keberhasilan pertanian hidroponik di perkotaan membuktikan bahwa kearifan lokal memiliki sifat dinamis dan adaptif karena ....",
    "pilihan": {
      "A": "kearifan lokal hanya dapat bertahan apabila seluruh akses teknologi informasi dan wisatawan ditutup total",
      "B": "keuntungan ekonomi jangka pendek selalu ditempatkan di atas kelestarian lingkungan dan kohesi sosial",
      "C": "masyarakat lokal menghapus seluruh aturan adat tidak tertulis dan menggantinya dengan hukum perusahaan multinasional",
      "D": "nilai-nilai filosofis kearifan lokal mampu ditransformasikan ke dalam praktik dan teknologi kontekstual tanpa kehilangan substansi keharmonisan sosial-ekologisnya",
      "E": "pemerintah pusat memaksa seluruh daerah di Indonesia menerapkan sistem irigasi dan pertanian yang seragam"
    },
    "jawaban_benar": "D",
    "pembahasan": "Kearifan lokal adalah pengetahuan hidup yang adaptif; prinsip harmoninya tetap relevan ketika dipadukan dengan inovasi pengelolaan modern."
  },
  {
    "id": 187,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Sintesis Model Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Model pemberdayaan top-down unggul dalam hal dukungan pendanaan dan jangkauan kebijakan luas, namun lemah dalam sensitivitas budaya lokal. Sebaliknya, model bottom-up unggul dalam partisipasi akar rumput, namun sering terkendala keterbatasan modal dan tenaga ahli. Strategi sintesis terbaik untuk mengatasi dilema kedua model tersebut adalah ....",
    "pilihan": {
      "A": "menyerahkan seluruh anggaran negara kepada individu tanpa adanya mekanisme pendampingan maupun evaluasi",
      "B": "menerapkan kemitraan kolaboratif (co-creation) di mana pemerintah/swasta menyediakan dukungan dana dan fasilitasi teknis berdasarkan perencanaan partisipatif komunitas lokal",
      "C": "membatasi program pemberdayaan hanya pada komunitas yang sudah memiliki modal finansial besar",
      "D": "menghapus seluruh peran lembaga swadaya masyarakat dan perguruan tinggi dalam program pembangunan desa",
      "E": "menerapkan sistem komando terpusat agar masyarakat desa tidak perlu repot merumuskan kebutuhan mereka"
    },
    "jawaban_benar": "B",
    "pembahasan": "Pendekatan kolaboratif menggabungkan kekuatan sumber daya makro (top-down) dengan inisiatif serta kepemilikan program oleh masyarakat (bottom-up)."
  },
  {
    "id": 188,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "David M. Fetterman mendefinisikan evaluasi pemberdayaan (empowerment evaluation) sebagai penggunaan konsep, teknik, dan temuan evaluasi untuk menumbuhkan perbaikan dan penentuan nasib sendiri (self-determination). Implikasi metodologis dari konsep Fetterman tersebut adalah ....",
    "pilihan": {
      "A": "hasil evaluasi digunakan semata-mata untuk menghukum fasilitator yang gagal mencapai target kuantitatif",
      "B": "evaluasi hanya boleh dilakukan oleh konsultan asing secara rahasia tanpa diketahui oleh masyarakat sasaran",
      "C": "komunitas penerima manfaat dilibatkan secara aktif sebagai evaluator internal yang menilai capaian dan merancang perbaikan program mereka sendiri",
      "D": "kegiatan evaluasi baru boleh dirancang setelah seluruh anggaran program habis terpakai di akhir tahun",
      "E": "masyarakat dianggap tidak memiliki kapasitas intelektual untuk memahami indikator keberhasilan program"
    },
    "jawaban_benar": "C",
    "pembahasan": "Empowerment evaluation menekankan partisipasi demokratis: masyarakat belajar mengevaluasi kinerjanya sendiri sehingga tumbuh kemandirian (self-determination)."
  },
  {
    "id": 189,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Tahapan Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Sebuah tim fasilitator pemberdayaan gagal menjalankan program pengembangan wisata budaya di sebuah desa adat karena langsung mengadakan pelatihan pemandu wisata tanpa terlebih dahulu meminta restu tetua adat dan memahami pantangan ritual setempat. Kesalahan fatal pada tahap awal siklus pemberdayaan tersebut terletak pada ....",
    "pilihan": {
      "A": "terlalu banyaknya jumlah wisatawan mancanegara yang datang sebelum infrastruktur hotel dibangun",
      "B": "penggunaan instrumen angket terbuka dalam mengukur tingkat kepuasan pengunjung desa wisata",
      "C": "ketidakmampuan tim fasilitator dalam menyusun laporan keuangan akhir berbasis aplikasi akuntansi",
      "D": "pembagian tugas yang terlalu rinci di antara anggota tim pelaksana kegiatan pemberdayaan",
      "E": "pengabaian pemetaan sosial-budaya dan komunikasi legitimasi dengan pemangku otoritas adat (gatekeeper) komunitas"
    },
    "jawaban_benar": "E",
    "pembahasan": "Dalam komunitas adat, tetua adat adalah penjaga gerbang sosial (gatekeeper); mengabaikan komunikasi dan pemahaman norma lokal memicu resistensi warga."
  },
  {
    "id": 190,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Sebuah program pelatihan menjahit bagi ibu rumah tangga prasejahtera berhasil meluluskan 100% peserta dengan nilai praktik sangat baik dan anggaran yang hemat. Namun, enam bulan setelah program selesai, tidak ada satu pun peserta yang membuka usaha maupun memperoleh penghasilan tambahan karena tidak adanya akses modal dan pemasaran. Berdasarkan empat komponen evaluasi Sudjana, program tersebut berhasil pada aspek ..., tetapi gagal pada aspek ....",
    "pilihan": {
      "A": "kegunaan dan dampak sosial; efisiensi waktu dan biaya pelatihan",
      "B": "inklusi sosial; legitimasi tokoh masyarakat dan pemerintah desa",
      "C": "efektivitas pemasaran global; mutu keterampilan teknis peserta",
      "D": "mutu dan efisiensi; kegunaan (manfaat nyata) dan efektivitas jangka panjang",
      "E": "keberlanjutan ekonomi; perencanaan anggaran dan kehadiran peserta"
    },
    "jawaban_benar": "D",
    "pembahasan": "Output keterampilan (mutu) dan penghematan biaya (efisiensi) tercapai, tetapi manfaat jangka panjang (kegunaan) dan tujuan akhir kesejahteraan (efektivitas) belum terwujud."
  },
  {
    "id": 191,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Komunitas nelayan tradisional di sebuah pulau kecil mulai meninggalkan kearifan lokal penangkapan ikan ramah lingkungan dan beralih menggunakan potasium/racun ikan karena terdesak tengkulak serta tingginya permintaan pasar ekspor. Intervensi pemberdayaan paling komprehensif untuk memulihkan ekologi sekaligus ekonomi warga adalah ....",
    "pilihan": {
      "A": "mengganti seluruh mata pencarian nelayan menjadi pekerja tambang pasir laut untuk ekspor",
      "B": "membentuk koperasi nelayan berbasis komunitas, menyediakan alat tangkap ramah lingkungan, memutus rantai tengkulak melalui akses pasar langsung, serta merevitalisasi hukum adat laut",
      "C": "menangkap seluruh nelayan lokal dan melarang masyarakat mendekati wilayah pesisir selama sepuluh tahun",
      "D": "memberikan bantuan kapal motor berkapasitas besar agar nelayan dapat mengeksploitasi ikan hingga ke laut dalam",
      "E": "membagikan bantuan uang tunai setiap bulan tanpa memperbaiki tata kelola rantai pasok hasil laut"
    },
    "jawaban_benar": "B",
    "pembahasan": "Akar masalahnya adalah tekanan ekonomi dan jerat tengkulak; solusi holistik harus membenahi akses pasar/koperasi, alat produksi berkelanjutan, dan norma adat."
  },
  {
    "id": 192,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam penelitian evaluasi pemberdayaan, penggunaan metode triangulasi—yakni memadukan survei angket, observasi lapangan, dan Focus Group Discussion (FGD)—sangat dianjurkan karena ....",
    "pilihan": {
      "A": "mempercepat proses pembubaran kelompok masyarakat penerima manfaat setelah pelatihan usai",
      "B": "memungkinkan evaluator memanipulasi data kuantitatif agar terlihat sesuai dengan harapan sponsor",
      "C": "menghilangkan kebutuhan untuk menyusun indikator dan subindikator keberhasilan program sejak awal",
      "D": "meminimalkan bias subjektivitas dan memvalidasi kesesuaian antara pengakuan tertulis responden dengan praktik perilaku nyata di lapangan",
      "E": "menghemat seluruh biaya transportasi dan konsumsi tim evaluator selama berada di lokasi desa"
    },
    "jawaban_benar": "D",
    "pembahasan": "Triangulasi teknik pengumpulan data meningkatkan validitas dan reliabilitas temuan evaluasi dengan saling menguji data angka (angket), perilaku nyata (observasi), dan persepsi mendalam (FGD)."
  },
  {
    "id": 193,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Perencanaan Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Pembagian peran dan tugas (job description) yang jelas antara tim fasilitator dan perwakilan komunitas lokal sejak tahap perencanaan pemberdayaan berfungsi untuk mencegah konflik internal sekaligus bertujuan untuk ....",
    "pilihan": {
      "A": "melatih kapasitas kepemimpinan dan rasa kepemilikan (sense of ownership) komunitas agar siap mengambil alih pengelolaan program secara mandiri",
      "B": "memastikan seluruh keputusan strategis tetap berada di tangan pihak sponsor hingga program berakhir",
      "C": "membatasi ruang gerak tokoh pemuda desa agar tidak mengubah susunan acara yang telah ditetapkan",
      "D": "mengurangi jumlah warga yang terlibat dalam kepanitiaan agar proses koordinasi tidak memerlukan musyawarah",
      "E": "mengalihkan seluruh beban pekerjaan berat kepada warga desa sementara fasilitator hanya mengawasi dari jauh"
    },
    "jawaban_benar": "A",
    "pembahasan": "Keterlibatan aktif komunitas dalam struktur pengelolaan merupakan proses kaderisasi kepemimpinan lokal demi keberlanjutan (sustainability) pascaprogram."
  },
  {
    "id": 194,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Digitalisasi pemasaran produk kriya lokal melalui marketplace sering kali menghadapi kendala berupa penurunan keaslian nilai filosofis produk karena perajin dipaksa memproduksi barang secara massal dan seragam mengikuti selera pasar global (komodifikasi budaya). Solusi pemberdayaan yang menjaga keseimbangan antara nilai budaya dan nilai ekonomi adalah ....",
    "pilihan": {
      "A": "menghapus makna filosofis setiap motif tradisional karena dianggap tidak dipahami oleh pembeli daring",
      "B": "menutup seluruh akses penjualan daring dan hanya menjual produk kriya kepada penduduk desa setempat",
      "C": "menerapkan strategi penceritaan nilai budaya (cultural storytelling), sertifikasi indikasi geografis, dan segmentasi produk kriya premium bernilai seni tinggi",
      "D": "mengganti seluruh bahan baku alami dengan plastik sintetis impor agar biaya produksi menjadi sangat murah",
      "E": "menyerahkan hak paten seluruh motif warisan leluhur kepada perusahaan ritel multinasional"
    },
    "jawaban_benar": "C",
    "pembahasan": "Cultural storytelling dan sertifikasi indikasi geografis melindungi keaslian warisan budaya sekaligus memberikan nilai tambah ekonomi yang tinggi di pasar global."
  },
  {
    "id": 195,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Tahapan Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Pada analisis SWOT pemberdayaan komunitas pengolah hasil hutan bukan kayu (madu hutan dan rotan), ditemukan kondisi berikut: (1) kualitas madu hutan sangat murni dan dipanen secara lestari oleh masyarakat adat; (2) kemasan produk masih menggunakan botol bekas tanpa label izin edar; (3) tren gaya hidup sehat masyarakat kota meningkatkan permintaan madu organik; (4) ekspansi pembukaan lahan perkebunan besar mengancam kawasan hutan lebah. Pasangan strategi yang tepat untuk mengatasi kelemahan (2) dengan memanfaatkan peluang (3) adalah ....",
    "pilihan": {
      "A": "mengganti metode panen lestari masyarakat adat dengan penebangan pohon sarang lebah secara massal",
      "B": "menutup akses informasi mengenai khasiat madu organik agar permintaan pasar tidak terus meningkat",
      "C": "memberikan pendampingan desain kemasan higienis, pengurusan izin P-IRT/halal, serta pemasaran digital untuk menjangkau konsumen gaya hidup sehat di perkotaan",
      "D": "melakukan demonstrasi penutupan jalan untuk menghentikan seluruh aktivitas perdagangan madu di wilayah kota",
      "E": "menjual seluruh madu hutan secara curah kepada tengkulak dengan harga murah agar cepat habis terjual"
    },
    "jawaban_benar": "C",
    "pembahasan": "Strategi W-O (Weakness-Opportunity) mengatasi kelemahan internal (kemasan dan legalitas) untuk menangkap peluang pasar eksternal (tren hidup sehat konsumen kota)."
  },
  {
    "id": 196,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Evaluasi pascaprogram (ex-post evaluation) yang dilakukan satu tahun setelah program pemberdayaan UMKM desa selesai memiliki peran paling strategis dibandingkan evaluasi awal maupun evaluasi proses, yaitu untuk mengukur ....",
    "pilihan": {
      "A": "tingkat keberlanjutan (sustainability) dan kemandirian komunitas dalam mempertahankan serta mengembangkan usaha tanpa pendampingan intensif fasilitator",
      "B": "kelancaran konsumsi dan ketepatan waktu pembukaan acara sosialisasi oleh kepala desa",
      "C": "kemampuan peserta dalam menghafal definisi teoretis pemberdayaan komunitas menurut para ahli",
      "D": "jumlah proposal kegiatan yang berhasil dicetak oleh panitia mahasiswa sebelum turun ke lapangan",
      "E": "kesiapan ruang kelas, proyektor, dan daftar hadir narasumber sebelum hari pertama pelatihan dimulai"
    },
    "jawaban_benar": "A",
    "pembahasan": "Ex-post evaluation menilai dampak jangka panjang (impact) dan keberlanjutan kemandirian komunitas setelah fasilitator menarik diri."
  },
  {
    "id": 197,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Aksi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Program pemberdayaan sosial bagi anak jalanan dan remaja putus sekolah melalui rumah singgah sering kali mengalami tingkat putus program (drop-out) yang tinggi apabila hanya berfokus pada ceramah moral semata. Pendekatan sosiologis yang membuat rumah singgah efektif memberdayakan mereka adalah ....",
    "pilihan": {
      "A": "memisahkan anak jalanan dari seluruh interaksi sosial dengan masyarakat sekitar selama bertahun-tahun",
      "B": "menerapkan disiplin militer yang kaku dan menghukum setiap anak yang terlambat mengikuti pelajaran membaca",
      "C": "hanya memberikan bantuan makanan gratis tanpa membekali keterampilan kerja maupun literasi dasar",
      "D": "mewajibkan seluruh anak jalanan langsung mengikuti ujian masuk perguruan tinggi dalam waktu tiga bulan",
      "E": "mengombinasikan pendampingan psikososial yang empatik, pendidikan kecakapan hidup (life skills) berbasis minat, serta keterlibatan keluarga/lingkungan sekitar"
    },
    "jawaban_benar": "E",
    "pembahasan": "Anak jalanan memiliki pengalaman hidup jalanan yang keras; pendekatan humanis, penguatan keterampilan praktis yang menghasilkan kemandirian, dan pemulihan jejaring sosial jauh lebih efektif."
  },
  {
    "id": 198,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Kearifan Lokal",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Dalam perspektif sosiologi, kearifan lokal tidak hanya berwujud artefak fisik (tangible) seperti rumah adat atau alat musik, tetapi juga berwujud tak benda (intangible) seperti pepatah adat, hukum tidak tertulis (awig-awig), dan sistem gotong royong. Tantangan terbesar pelestarian kearifan lokal tak benda di era masyarakat digital adalah ....",
    "pilihan": {
      "A": "terlalu banyaknya jumlah museum fisik di setiap desa yang menyimpan naskah kuno beraksara daerah",
      "B": "terputusnya transmisi lisan antargenerasi akibat dominasi konten hiburan global dan berkurangnya ruang interaksi komunal di kehidupan sehari-hari",
      "C": "penolakan lembaga pendidikan tinggi untuk meneliti tradisi lisan yang berkembang di masyarakat adat",
      "D": "tingginya biaya perawatan fisik terhadap pepatah adat dan nilai-nilai gotong royong masyarakat",
      "E": "berkurangnya jumlah pengguna internet di kalangan remaja pedesaan sehingga tradisi tidak terdokumentasi"
    },
    "jawaban_benar": "B",
    "pembahasan": "Kearifan lokal tak benda diwariskan melalui interaksi sosial dan praktik hidup bersama; dominasi gawai dan memudarnya ruang komunal mengancam pewarisan nilai tersebut."
  },
  {
    "id": 199,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Konsep Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Ketimpangan kekuasaan (power asymmetry) antara fasilitator dari kalangan akademisi/pemerintah dengan masyarakat marginal sering kali membuat warga merasa sungkan mengemukakan kebutuhan aslinya dan hanya menyetujui usulan fasilitator. Upaya metodologis untuk mereduksi ketimpangan relasi kuasa tersebut adalah ....",
    "pilihan": {
      "A": "menyerahkan seluruh penyusunan rencana kerja desa kepada konsultan ahli dari ibu kota tanpa survei lapangan",
      "B": "menggunakan istilah-istilah akademik berbahasa asing selama musyawarah desa untuk menunjukkan kredibilitas",
      "C": "membatasi peserta musyawarah hanya pada perangkat desa dan pemilik lahan terluas di wilayah tersebut",
      "D": "menerapkan metode Participatory Rural Appraisal (PRA) di mana warga menjadi pemeta utama potensi, masalah, dan solusi wilayahnya sendiri",
      "E": "menetapkan target keberhasilan program secara sepihak oleh lembaga pemberi dana sebelum bertemu warga"
    },
    "jawaban_benar": "D",
    "pembahasan": "PRA (Participatory Rural Appraisal) membalik relasi kuasa dengan memposisikan masyarakat sebagai peneliti dan perencana utama atas realitas hidupnya sendiri."
  },
  {
    "id": 200,
    "bab": "Bab 4: Pemberdayaan Komunitas",
    "topik": "Evaluasi Pemberdayaan",
    "tingkat_kesulitan": "sulit",
    "wacana": "",
    "pertanyaan": "Ketika menyusun instrumen angket evaluasi untuk mengukur perubahan sikap dan keterampilan peserta pemberdayaan, tim evaluator harus menghindari pertanyaan yang bersifat 'leading' (mengarahkan jawaban), contohnya ....",
    "pilihan": {
      "A": "'Kendala apa saja yang Anda hadapi saat memasarkan produk olahan secara mandiri setelah pelatihan?'",
      "B": "'Seberapa sering Anda mempraktikkan teknik pengolahan produk yang diajarkan selama satu bulan terakhir?'",
      "C": "'Berapa rata-rata jumlah produk kemasan yang berhasil Anda jual setiap minggu setelah mengikuti pendampingan?'",
      "D": "'Setujukah Anda bahwa program pelatihan kami sangat bermanfaat dan berhasil meningkatkan pendapatan keluarga Anda?'",
      "E": "'Bagian materi pelatihan manakah yang menurut Anda paling perlu diperbaiki pada kegiatan berikutnya?'"
    },
    "jawaban_benar": "D",
    "pembahasan": "Pertanyaan 'Setujukah Anda bahwa program kami sangat bermanfaat...' menggiring responden untuk menjawab setuju sehingga menimbulkan bias data evaluasi."
  }
];

/**
 * Fungsi helper untuk mengambil paket soal acak per sesi ujian/latihan
 * @param {Object} options - Pengaturan paket soal
 * @param {number} options.mudah - Jumlah soal mudah (default: 10)
 * @param {number} options.menengah - Jumlah soal menengah (default: 10)
 * @param {number} options.sulit - Jumlah soal sulit (default: 10)
 * @param {string|null} options.bab - Filter bab tertentu (opsional, misal: "Bab 1: Perubahan Sosial")
 * @returns {Array} Daftar soal teracak untuk sesi tersebut
 */
function ambilPaketSoalSesi({ mudah = 10, menengah = 10, sulit = 10, bab = null } = {}) {
  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const sumber = bab
    ? bankSoalSosiologiXII.filter((item) => item.bab.toLowerCase().includes(bab.toLowerCase()))
    : bankSoalSosiologiXII;

  const soalMudah = shuffle(sumber.filter((s) => s.tingkat_kesulitan === "mudah")).slice(0, mudah);
  const soalMenengah = shuffle(sumber.filter((s) => s.tingkat_kesulitan === "menengah")).slice(0, menengah);
  const soalSulit = shuffle(sumber.filter((s) => s.tingkat_kesulitan === "sulit")).slice(0, sulit);

  return shuffle([...soalMudah, ...soalMenengah, ...soalSulit]);
}

// Mendukung penggunaan di Browser (window), Node.js (CommonJS), maupun ES Module (import)
if (typeof window !== "undefined") {
  window.bankSoalSosiologiXII = bankSoalSosiologiXII;
  window.FULL_BANK_SOSIOLOGI = bankSoalSosiologiXII;
  window.ambilPaketSoalSesi = ambilPaketSoalSesi;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    bankSoalSosiologiXII,
    FULL_BANK_SOSIOLOGI: bankSoalSosiologiXII,
    ambilPaketSoalSesi
  };
}

export const FULL_BANK_SOSIOLOGI = bankSoalSosiologiXII;
export { bankSoalSosiologiXII, ambilPaketSoalSesi };
export default bankSoalSosiologiXII;

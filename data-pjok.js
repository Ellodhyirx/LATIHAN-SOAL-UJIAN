/**
 * Bank Soal PJOK Kelas XII SMA/SMK
 * Total: 200 Soal Pilihan Ganda (70 Mudah, 70 Menengah, 60 Sulit)
 * Dilengkapi Kunci Jawaban Merata (A-E: masing-masing 40 soal) dan Pembahasan Lengkap
 */

const bankSoalPJOK = [
  {
    "id": 1,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam permainan sepak bola, pola pertahanan yang menugaskan setiap pemain bertahan untuk menjaga satu pemain lawan secara khusus ke mana pun ia bergerak disebut...",
    "opsi": {
      "A": "Man-to-man marking",
      "B": "Offside trap",
      "C": "Total football",
      "D": "Combination defense",
      "E": "Zone defense"
    },
    "kunci": "A",
    "pembahasan": "Man-to-man marking adalah sistem pertahanan satu lawan satu, di mana setiap pemain belakang bertanggung jawab penuh mengawal satu pemain penyerang lawan."
  },
  {
    "id": 2,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Formasi permainan sepak bola 4-4-2 memiliki fokus utama pada keseimbangan antara lini tengah dan lini depan karena menempatkan...",
    "opsi": {
      "A": "Empat penyerang murni dan dua gelandang bertahan",
      "B": "Empat pemain belakang, empat gelandang, dan dua penyerang",
      "C": "Empat penjaga gawang cadangan dan dua libero",
      "D": "Empat pemain belakang, dua gelandang, dan empat penyerang",
      "E": "Dua pemain belakang, empat gelandang, dan empat penyerang"
    },
    "kunci": "B",
    "pembahasan": "Angka pada formasi sepak bola dibaca dari belakang ke depan (tidak termasuk kiper), sehingga 4-4-2 berarti 4 bek, 4 gelandang, dan 2 penyerang."
  },
  {
    "id": 3,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Pada permainan bola voli, pemain yang bertugas khusus sebagai pengumpan (tosser) dan pengatur serangan tim disebut...",
    "opsi": {
      "A": "Spiker",
      "B": "Libero",
      "C": "Set-upper",
      "D": "Blocker",
      "E": "Server"
    },
    "kunci": "C",
    "pembahasan": "Set-upper (atau tosser) adalah pemain yang bertugas menyajikan umpan matang kepada smasher/spiker untuk melakukan serangan."
  },
  {
    "id": 4,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Pemain bertahan khusus dalam permainan bola voli yang memakai seragam berbeda warna dan tidak diperbolehkan melakukan smash maupun blok adalah...",
    "opsi": {
      "A": "Playmaker",
      "B": "Quick spiker",
      "C": "Universal player",
      "D": "Libero",
      "E": "Open spiker"
    },
    "kunci": "D",
    "pembahasan": "Libero adalah pemain spesialis pertahanan (defense) dan penerima servis yang memiliki aturan khusus, seperti memakai jersey kontras dan dilarang menyerang dari atas net."
  },
  {
    "id": 5,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam permainan bola basket, teknik mengoper bola dengan cara memantulkannya ke lantai terlebih dahulu sebelum diterima rekan setim disebut...",
    "opsi": {
      "A": "Baseball pass",
      "B": "Behind the back pass",
      "C": "Overhead pass",
      "D": "Chest pass",
      "E": "Bounce pass"
    },
    "kunci": "E",
    "pembahasan": "Bounce pass adalah operan pantul yang efektif digunakan untuk melewati penjagaan lawan yang bertubuh tinggi atau saat ruang operan mendatar tertutup."
  },
  {
    "id": 6,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Pola penyerangan dalam permainan bola basket yang dilakukan dengan pergerakan pemain tanpa bola secara teratur dan saling bertukar posisi untuk mencari celah tembakan disebut...",
    "opsi": {
      "A": "Pattern offense (pola berpola)",
      "B": "Man-to-man defense",
      "C": "Zone press",
      "D": "Fast break",
      "E": "Box-and-one"
    },
    "kunci": "A",
    "pembahasan": "Pattern offense atau penyerangan berpola mengandalkan pergerakan terstruktur (cutting, screening) dari seluruh pemain untuk membuka ruang tembak."
  },
  {
    "id": 7,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Tendangan sudut (corner kick) dalam pertandingan sepak bola diberikan oleh wasit apabila bola keluar melewati garis gawang setelah terakhir kali disentuh oleh...",
    "opsi": {
      "A": "Penonton di tribun belakang gawang",
      "B": "Pemain tim yang sedang bertahan",
      "C": "Wasit utama di kotak penalti",
      "D": "Penyerang tim lawan",
      "E": "Pemain cadangan di pinggir lapangan"
    },
    "kunci": "B",
    "pembahasan": "Corner kick diberikan kepada tim penyerang jika bola melewati garis gawang (bukan masuk ke gawang) akibat sentuhan terakhir pemain bertahan."
  },
  {
    "id": 8,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Jumlah maksimal sentuhan bola yang diperbolehkan bagi satu regu dalam permainan bola voli sebelum bola harus diseberangkan ke area lawan adalah...",
    "opsi": {
      "A": "Dua kali sentuhan",
      "B": "Tidak terbatas",
      "C": "Tiga kali sentuhan",
      "D": "Empat kali sentuhan",
      "E": "Lima kali sentuhan"
    },
    "kunci": "C",
    "pembahasan": "Setiap regu bola voli maksimal diperbolehkan menyentuh bola sebanyak 3 kali (tidak termasuk sentuhan saat melakukan blocking)."
  },
  {
    "id": 9,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Tembakan hukuman bebas (free throw) dalam permainan bola basket yang berhasil masuk ke dalam ring bernilai...",
    "opsi": {
      "A": "3 poin",
      "B": "2 poin",
      "C": "4 poin",
      "D": "1 poin",
      "E": "5 poin"
    },
    "kunci": "D",
    "pembahasan": "Setiap tembakan bebas (free throw) yang masuk bernilai 1 poin, tembakan di dalam garis busur bernilai 2 poin, dan di luar garis busur bernilai 3 poin."
  },
  {
    "id": 10,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Istilah 'offside' dalam permainan sepak bola terjadi apabila seorang pemain penyerang berada lebih dekat ke garis gawang lawan daripada bola dan pemain bertahan kedua terakhir pada saat...",
    "opsi": {
      "A": "Pemain tersebut berada di area lapangan timnya sendiri",
      "B": "Bola berasal dari tendangan gawang (goal kick)",
      "C": "Bola diterima dari lemparan ke dalam (throw-in)",
      "D": "Bola diambil dari tendangan sudut (corner kick)",
      "E": "Bola ditendang atau diumpan oleh rekan setimnya"
    },
    "kunci": "E",
    "pembahasan": "Pelanggaran offside dinilai pada momen bola disentuh/diumpan oleh rekan setim, kecuali jika bola berasal dari throw-in, goal kick, corner kick, atau pemain berada di daerah sendiri."
  },
  {
    "id": 11,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Teknik membendung serangan smash lawan tepat di atas jaring net dalam permainan bola voli disebut...",
    "opsi": {
      "A": "Blocking",
      "B": "Dribbling",
      "C": "Passing",
      "D": "Service",
      "E": "Digging"
    },
    "kunci": "A",
    "pembahasan": "Blocking adalah upaya pertahanan pertama di dekat net untuk menahan atau memantulkan kembali bola hasil smash lawan."
  },
  {
    "id": 12,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan memutar badan dengan bertumpu pada satu kaki sebagai poros sambil memegang bola dalam permainan bola basket disebut...",
    "opsi": {
      "A": "Jump shoot",
      "B": "Pivot",
      "C": "Rebound",
      "D": "Lay-up",
      "E": "Dribble"
    },
    "kunci": "B",
    "pembahasan": "Pivot adalah gerakan memutar tubuh dengan satu kaki tetap menempel di lantai sebagai poros untuk melindungi bola dari rebutan lawan atau mencari ruang operan."
  },
  {
    "id": 13,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Sebuah tim sepak bola menghadapi lawan yang memiliki pemain sayap dengan kecepatan eksplosif dan sering melakukan umpan silang (crossing) ke kotak penalti. Strategi pertahanan yang paling efektif untuk meredam taktik tersebut adalah...",
    "opsi": {
      "A": "Menerapkan garis pertahanan tinggi (high defensive line) tanpa pemain pelapis",
      "B": "Mengandalkan perangkap offside di garis tengah lapangan secara terus-menerus",
      "C": "Menggunakan pola zone defense rapat di kotak penalti disertai double-team pada pemain sayap",
      "D": "Memfokuskan seluruh gelandang untuk menyerang agar lawan tertekan di lini belakang",
      "E": "Menginstruksikan bek tengah untuk maju membantu serangan setiap kali terjadi lemparan ke dalam"
    },
    "kunci": "C",
    "pembahasan": "Zone defense yang rapat di kotak penalti mengamankan ruang duel udara, sementara double-team pada sayap membatasi ruang gerak pemain lawan untuk melepas umpan silang."
  },
  {
    "id": 14,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan bola voli, sistem penyerangan 4 Sm - 2 Su (4 Smasher dan 2 Set-upper) memiliki karakteristik utama yaitu...",
    "opsi": {
      "A": "Tidak memperbolehkan pemain baris belakang melakukan serangan back-attack",
      "B": "Membutuhkan lima penyerang utama untuk memaksimalkan serangan dari lini belakang",
      "C": "Seluruh pemain memiliki peran ganda sebagai libero dan smasher secara bergantian",
      "D": "Selalu terdapat dua pemain pengumpan yang posisinya saling berseberangan",
      "E": "Hanya memiliki satu pengumpan di garis depan sepanjang pertandingan"
    },
    "kunci": "D",
    "pembahasan": "Pada sistem 4 Sm - 2 Su, dua orang set-upper ditempatkan secara diagonal (berseberangan) sehingga dalam setiap rotasi selalu ada satu pengumpan di garis depan dan satu di garis belakang."
  },
  {
    "id": 15,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Pada pertandingan bola basket, tim A unggul 2 poin dengan sisa waktu 18 detik, sementara tim B menguasai bola di area pertahanannya sendiri. Jika tim B ingin segera mencetak angka tanpa kehabisan waktu serangan, pola yang paling tepat diterapkan adalah...",
    "opsi": {
      "A": "Isolasi pemain center di luar garis tiga angka",
      "B": "Freeze ball di area tengah lapangan hingga detik terakhir",
      "C": "Full-court zone press untuk mengulur waktu pertandingan",
      "D": "Set offense dengan sirkulasi bola lambat di perimeter",
      "E": "Fast break atau quick transition offense sebelum pertahanan lawan tertata"
    },
    "kunci": "E",
    "pembahasan": "Transisi cepat (fast break) memanfaatkan momen sebelum pemain bertahan lawan kembali ke posisinya (set defense), sehingga peluang mencetak poin lebih tinggi dalam waktu singkat."
  },
  {
    "id": 16,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan mendasar antara teknik smash normal (open spike) dan smash semi (quick spike) dalam permainan bola voli terletak pada...",
    "opsi": {
      "A": "Tinggi lambungan bola umpan dan waktu tolakan melompat smasher",
      "B": "Penggunaan telapak tangan terbuka versus kepalan tangan saat memukul bola",
      "C": "Posisi awalan smasher yang harus selalu berada di belakang garis serang 3 meter",
      "D": "Kewajiban melakukan pendaratan menggunakan satu kaki agar tidak menyentuh net",
      "E": "Arah pukulan bola yang hanya diperbolehkan menuju sudut belakang lapangan"
    },
    "kunci": "A",
    "pembahasan": "Open spike menggunakan umpan tinggi sehingga smasher melompat setelah bola diumpan, sedangkan quick spike menggunakan umpan rendah dan cepat sehingga smasher sudah melompat sebelum atau bersamaan saat tosser menyentuh bola."
  },
  {
    "id": 17,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam taktik penyerangan sepak bola, variasi permainan 'wall pass' (umpan satu-dua) sangat efektif digunakan untuk membongkar pertahanan ketat lawan karena...",
    "opsi": {
      "A": "Memaksa penjaga gawang lawan keluar dari sarangnya untuk memotong bola",
      "B": "Memanfaatkan ruang kosong di belakang pemain bertahan melalui pergerakan cepat tanpa bola",
      "C": "Mengubah arah permainan dari sayap kiri ke sayap kanan melalui umpan lambung jauh",
      "D": "Mengulur tempo permainan agar pemain bertahan lawan kehilangan fokus dan stamina",
      "E": "Menghindari risiko terjadinya pelanggaran handball di dalam kotak penalti lawan"
    },
    "kunci": "B",
    "pembahasan": "Wall pass melibatkan operan cepat ke rekan yang berfungsi sebagai 'dinding' pemantul, sementara pengumpan pertama langsung berlari melewati bek ke ruang kosong di belakangnya."
  },
  {
    "id": 18,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Saat melakukan teknik lay-up shoot dari sisi kanan ring dalam permainan bola basket, urutan langkah kaki yang benar sebelum melompat melepaskan bola adalah...",
    "opsi": {
      "A": "Melompat dengan kedua kaki secara bersamaan tepat di bawah papan pantul",
      "B": "Kaki kiri melangkah dua kali berturut-turut dan menembak menggunakan tangan kiri",
      "C": "Kaki kanan melangkah lebar, kaki kiri melangkah pendek, lalu tolakan menggunakan kaki kiri",
      "D": "Kaki kanan melangkah dua kali berturut-turut sebelum melompat dengan kaki kanan",
      "E": "Kaki kiri melangkah lebar, kaki kanan melangkah pendek, lalu tolakan menggunakan kaki kanan"
    },
    "kunci": "C",
    "pembahasan": "Lay-up dari sisi kanan menggunakan irama langkah kanan-kiri-lompat (tumpuan kaki kiri) agar tubuh terangkat optimal dan tangan kanan dapat menjangkau ring dengan seimbang."
  },
  {
    "id": 19,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Seorang pemain bola voli melakukan servis bawah, namun bola menyentuh bagian atas jaring net dan tetap jatuh masuk ke area lapangan lawan. Keputusan wasit yang tepat berdasarkan peraturan resmi FIVB adalah...",
    "opsi": {
      "A": "Bola dinyatakan keluar dan tim lawan mendapatkan hak servis berikutnya",
      "B": "Pemain yang melakukan servis diberikan kartu kuning peringatan",
      "C": "Servis dianggap gagal dan poin diberikan kepada tim lawan",
      "D": "Permainan tetap dilanjutkan karena servis yang menyentuh net dan masuk adalah sah",
      "E": "Servis diulang satu kali karena terjadi gangguan jaring net"
    },
    "kunci": "D",
    "pembahasan": "Berdasarkan peraturan FIVB terkini, bola servis yang menyentuh net dan berhasil menyeberang masuk ke area lawan dinyatakan sah (play on)."
  },
  {
    "id": 20,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan bola basket, pelanggaran 'backcourt violation' (bola kembali ke daerah belakang) terjadi apabila...",
    "opsi": {
      "A": "Pemain menguasai bola di daerah pertahanan sendiri selama lebih dari 5 detik",
      "B": "Pemain bertahan merebut bola di daerah sendiri dan menggiringnya ke daerah lawan",
      "C": "Penembak melakukan tembakan tiga angka namun bola memantul keluar garis belakang",
      "D": "Pemain melakukan dribble dua kali secara berturut-turut di area tengah lapangan",
      "E": "Tim yang menguasai bola di frontcourt mengoper atau membawa bola kembali ke backcourt mereka"
    },
    "kunci": "E",
    "pembahasan": "Setelah tim menguasai bola melewati garis tengah ke frontcourt (daerah depan), bola tidak boleh dikembalikan ke backcourt (daerah belakang) oleh tim yang sama."
  },
  {
    "id": 21,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Formasi 3-5-2 dalam sepak bola memberikan keunggulan dominasi penguasaan bola di lini tengah, namun memiliki titik lemah yang sering dieksploitasi lawan, yaitu...",
    "opsi": {
      "A": "Kosongnya ruang di sisi sayap belakang (flank) saat wing-back terlambat turun bertahan",
      "B": "Terlalu banyak pemain yang menumpuk di dalam kotak penalti sendiri",
      "C": "Ketidakmampuan gelandang tengah untuk mengalirkan bola ke dua penyerang",
      "D": "Minimnya jumlah pemain yang membantu serangan balik cepat",
      "E": "Sulitnya melakukan rotasi posisi antar tiga bek tengah saat tendangan sudut"
    },
    "kunci": "A",
    "pembahasan": "Dalam formasi 3-5-2, lebar lapangan hanya dijaga oleh dua wing-back. Jika mereka naik menyerang dan kehilangan bola, ruang di sisi kanan/kiri tiga bek tengah sangat rentan diserang."
  },
  {
    "id": 22,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Pada permainan bola voli, ketika tim lawan melancarkan serangan smash tajam dari posisi 4 (left wing), pola pertahanan formasi 2-1-3 berarti...",
    "opsi": {
      "A": "Dua pemain menjaga garis belakang, satu pemain melakukan blok, dan tiga pemain bersiap serangan balik",
      "B": "Dua pemain melakukan blok, satu pemain menjaga area belakang blok, dan tiga pemain menjaga garis belakang",
      "C": "Dua pemain berdiri di depan net tanpa melompat, satu libero di tengah, dan tiga pemain di luar lapangan",
      "D": "Dua set-upper mengatur posisi, satu blocker melompat, dan tiga smasher menunggu umpan",
      "E": "Dua pemain bertahan di sisi kiri, satu di tengah, dan tiga pemain berkumpul di sisi kanan"
    },
    "kunci": "B",
    "pembahasan": "Formasi pertahanan 2-1-3 adalah sistem klasik bola voli: 2 blocker di net, 1 pemain cover di belakang blok (untuk bola tip/pantulan pelan), dan 3 pemain bertahan di lini belakang."
  },
  {
    "id": 23,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Teknik 'screen' atau 'pick and roll' dalam permainan bola basket bertujuan untuk...",
    "opsi": {
      "A": "Menjatuhkan pemain lawan yang sedang melompat melakukan rebound di bawah ring",
      "B": "Merebut bola langsung dari tangan lawan saat melakukan gerakan pivot",
      "C": "Menghalangi pergerakan pemain bertahan lawan secara legal agar rekan yang membawa bola bebas bergerak",
      "D": "Mengalihkan perhatian wasit saat rekan setim berada di area key-hole lebih dari 3 detik",
      "E": "Memperlambat tempo serangan agar waktu 24 detik habis secara maksimal"
    },
    "kunci": "C",
    "pembahasan": "Screen adalah teknik berdiri diam secara legal untuk menghalangi jalur lari pemain bertahan lawan, kemudian pemain pembuat screen berguling (roll) menuju ring untuk menerima umpan."
  },
  {
    "id": 24,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan sepak bola, apabila seorang pemain bertahan dengan sengaja menggunakan tangannya untuk menggagalkan peluang gol pasti lawan di dalam kotak penalti, sanksi yang dijatuhkan wasit adalah...",
    "opsi": {
      "A": "Tendangan bebas tidak langsung dan kartu kuning",
      "B": "Tendangan penalti tanpa pemberian kartu kepada pemain",
      "C": "Drop ball di titik terjadinya pelanggaran tangan",
      "D": "Tendangan penalti dan kartu merah (pengusiran pemain)",
      "E": "Tendangan sudut bagi tim penyerang dan peringatan lisan"
    },
    "kunci": "D",
    "pembahasan": "Berdasarkan Laws of the Game IFAB, menggagalkan gol atau peluang mencetak gol yang jelas (DOGSO) menggunakan tangan secara sengaja dihukum kartu merah dan tendangan penalti jika terjadi di kotak penalti."
  },
  {
    "id": 25,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan situasi pertandingan sepak bola berikut: Tim X unggul 1-0 hingga menit ke-80 melawan Tim Y yang sangat agresif melakukan pressing tinggi (high pressing) dengan formasi 4-3-3. Pelatih Tim X mengganti satu penyerang dengan gelandang bertahan dan mengubah formasi menjadi 5-4-1. Analisis taktis paling tepat di balik keputusan pelatih Tim X adalah...",
    "opsi": {
      "A": "Menerapkan perangkap offside berlapis di garis tengah lapangan dengan memanfaatkan lima pemain bertahan sejajar",
      "B": "Memaksa seluruh pemain Tim Y melakukan tendangan jarak jauh dari luar kotak penalti karena tidak ada lagi pemain Tim X di area tengah",
      "C": "Mengubah gaya permainan menjadi penguasaan bola penuh di kotak penalti sendiri agar lawan kelelahan mengejar bola hingga peluit akhir",
      "D": "Memaksimalkan serangan melalui umpan-umpan silang dari kedua bek sayap menuju lima penyerang di kotak penalti lawan",
      "E": "Menciptakan keunggulan jumlah pemain di lini belakang untuk menutup ruang antar-lini dan memancing lawan keluar agar dapat melakukan serangan balik cepat"
    },
    "kunci": "E",
    "pembahasan": "Formasi 5-4-1 membentuk dua lapis pertahanan padat (low block) yang menutup ruang antar-lini dari serangan 4-3-3 lawan, sekaligus menyisakan satu penyerang cepat sebagai target serangan balik langsung."
  },
  {
    "id": 26,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam permainan bola voli modern, strategi penyerangan 'pipe attack' sering digunakan untuk mengecoh blocker lawan. Mekanisme eksekusi serangan ini yang benar adalah...",
    "opsi": {
      "A": "Quick spiker melompat di depan net sebagai umpan tipuan, sementara pemain posisi 6 melompat dari belakang garis serang untuk menyambar umpan tengah",
      "B": "Blocker tengah bergerak ke sisi kanan net untuk melakukan smash bola pantul hasil blok tim sendiri",
      "C": "Dua pemain sayap melompat bersamaan di sisi kiri net untuk menerima umpan silang mendatar dari libero",
      "D": "Set-upper langsung memukul bola ke arah lapangan lawan pada sentuhan kedua saat berada di posisi belakang",
      "E": "Pemain posisi 1 melakukan servis lompat keras menuju area kosong di antara dua pemain penerima servis lawan"
    },
    "kunci": "A",
    "pembahasan": "Pipe attack adalah kombinasi serangan di mana middle blocker melakukan gerakan tipuan (fake quick) di depan net, sementara pemain belakang (posisi 6) melompat di belakang garis 3 meter untuk memukul bola di tengah."
  },
  {
    "id": 27,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Sebuah tim bola basket menggunakan pertahanan 'zone defense 2-3' melawan tim lawan yang memiliki akurasi tembakan tiga angka (three-point shooting) sangat tinggi, namun lemah dalam duel post di bawah ring. Evaluasi paling akurat terhadap kesesuaian taktik bertahan tersebut adalah...",
    "opsi": {
      "A": "Kurang efektif karena pertahanan 2-3 hanya boleh digunakan saat tim sedang tertinggal lebih dari sepuluh poin",
      "B": "Kurang tepat karena formasi 2-3 menyisakan banyak celah terbuka di area perimeter dan sudut (corner) untuk penembak tiga angka",
      "C": "Sangat efektif karena tiga pemain di garis belakang dapat langsung menjaga setiap penembak lawan secara man-to-man",
      "D": "Tepat sekali karena menumpuk tiga pemain di bawah ring akan otomatis menutup jalur operan ke area perimeter",
      "E": "Sangat tepat karena formasi 2-3 memaksa penembak jitu lawan melepaskan tembakan dari jarak yang jauh dari ring"
    },
    "kunci": "B",
    "pembahasan": "Zone defense 2-3 menumpuk tiga pemain di area bawah ring (paint area) dan hanya dua di atas, sehingga meninggalkan celah kosong di sayap dan sudut luar yang menjadi surga bagi penembak 3 angka."
  },
  {
    "id": 28,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam situasi tendangan bebas tidak langsung (indirect free kick) di dalam kotak penalti lawan pada permainan sepak bola, seorang pemain menendang bola langsung masuk ke gawang lawan tanpa menyentuh pemain lain terlebih dahulu. Keputusan wasit yang sesuai dengan peraturan permainan adalah...",
    "opsi": {
      "A": "Gol tidak disahkan dan diberikan tendangan sudut (corner kick) kepada tim penyerang",
      "B": "Gol disahkan karena bola melewati garis gawang sepenuhnya tanpa pelanggaran",
      "C": "Gol tidak disahkan dan permainan dilanjutkan dengan tendangan gawang (goal kick) untuk tim bertahan",
      "D": "Tendangan bebas diulang karena penjaga gawang belum memberikan isyarat siap",
      "E": "Pemain penendang diberikan kartu kuning karena tidak mengoper bola ke rekannya"
    },
    "kunci": "C",
    "pembahasan": "Pada tendangan bebas tidak langsung, bola harus menyentuh pemain lain sebelum masuk ke gawang agar sah menjadi gol. Jika langsung masuk ke gawang lawan, hasilnya adalah tendangan gawang (goal kick)."
  },
  {
    "id": 29,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan dinamika rotasi bola voli berikut: Tim A menggunakan sistem 5-1 dengan posisi set-upper berada di posisi 1 (belakang kanan) saat tim A akan melakukan servis. Agar set-upper dapat menjalankan perannya secara optimal tanpa melanggar aturan posisi, langkah yang harus dilakukan saat bola diservis adalah...",
    "opsi": {
      "A": "Set-upper wajib tetap bertahan di garis belakang dan dilarang berpindah ke dekat net selama reli berlangsung",
      "B": "Set-upper bertukar tempat dengan libero sebelum peluit servis dibunyikan oleh wasit utama",
      "C": "Set-upper melompat melakukan blok bersama pemain posisi 3 saat lawan mengembalikan bola",
      "D": "Setelah bola dipukul oleh server, set-upper segera berlari menyusup (penetrate) ke posisi ideal dekat net di antara posisi 2 dan 3",
      "E": "Pemain di posisi 4 mundur ke posisi 1 untuk menggantikan tugas set-upper menerima serangan pertama lawan"
    },
    "kunci": "D",
    "pembahasan": "Aturan rotasi hanya berlaku pada saat bola dipukul saat servis. Begitu bola diservis, pemain bebas bergerak ke posisi spesialisasinya; set-upper dari posisi 1 akan menyusup ke depan net (penetration) dan tetap tidak boleh melompat blok/smash di atas net karena berstatus pemain belakang."
  },
  {
    "id": 30,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam permainan bola basket, ketika seorang pemain berada di udara setelah melompat untuk melakukan jump shoot, namun jalur tembakannya tertutup rapat oleh blocker lawan, ia memutuskan mengoper bola kepada rekannya sebelum kakinya menyentuh lantai kembali. Bagaimana status gerak tersebut menurut peraturan FIBA?",
    "opsi": {
      "A": "Pelanggaran travelling karena pemain melompat sambil memegang bola tanpa melepaskannya ke ring",
      "B": "Pelanggaran double dribble jika bola diterima kembali oleh pemain yang sama setelah memantul papan",
      "C": "Pelanggaran carrying ball karena tangan berada di bawah permukaan bola saat melayang",
      "D": "Sah hanya jika operan dilakukan menggunakan teknik bounce pass ke arah rekan di luar garis busur",
      "E": "Sah dan legal selama bola sudah lepas dari tangan sebelum salah satu atau kedua kakinya mendarat di lantai"
    },
    "kunci": "E",
    "pembahasan": "Menurut peraturan FIBA, pemain yang melompat sambil memegang bola diperbolehkan mengoper atau menembak bola di udara secara sah asalkan bola terlepas dari tangannya sebelum kaki menyentuh lantai kembali."
  },
  {
    "id": 31,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Menengah",
    "pertanyaan": "Analisis biomekanika pada teknik sundulan melompat (jumping header) dalam sepak bola menunjukkan bahwa kekuatan sundulan yang maksimal tidak hanya berasal dari ayunan leher, melainkan kombinasi dari...",
    "opsi": {
      "A": "Ekstensi otot punggung, kontraksi otot perut (core), dan momentum tolakan tungkai ke atas",
      "B": "Relaksasi seluruh otot leher saat perkenaan bola agar bola memantul lebih jauh secara alami",
      "C": "Fleksi pergelangan kaki, putaran bahu ke samping, dan penguncian sendi siku di samping badan",
      "D": "Pendaratan dengan kedua lutut terkunci lurus untuk menjaga keseimbangan pusat gravitasi",
      "E": "Ayunan kedua lengan ke belakang secara terus-menerus setelah bola mengenai bagian ubun-ubun"
    },
    "kunci": "A",
    "pembahasan": "Kekuatan sundulan dihasilkan oleh rantai kinetik: tolakan tungkai mengangkat tubuh, lengkungan punggung (ekstensi) menyimpan energi elastis, dan kontraksi cepat otot perut serta leher melepaskan tenaga ke bola (perkenaan di dahi)."
  },
  {
    "id": 32,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Pada pertandingan bola voli dengan skor kritis 24-24 di set penentuan (set ke-5), sistem perhitungan poin yang berlaku sesuai standar internasional adalah...",
    "opsi": {
      "A": "Tim yang mencapai poin ke-25 lebih dulu langsung dinyatakan sebagai pemenang pertandingan",
      "B": "Set ke-5 hanya dimainkan hingga poin 15, sehingga skor 24-24 tidak mungkin terjadi",
      "C": "Wasit menghentikan pertandingan dan menetapkan hasil imbang jika skor mencapai 25-25",
      "D": "Pertandingan dilanjutkan hingga salah satu tim unggul selisih dua poin (misalnya 26-24 atau 27-25)",
      "E": "Dilakukan adu servis tunggal oleh kapten masing-masing tim untuk menentukan pemenang"
    },
    "kunci": "B",
    "pembahasan": "Set ke-5 (deciding set) dalam bola voli hanya dimainkan hingga 15 poin (dengan selisih minimal 2 poin jika deuce 14-14), bukan 25 poin seperti set 1 hingga 4."
  },
  {
    "id": 33,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam pertandingan bola basket, shot clock menunjukkan sisa waktu 2 detik ketika pemain A melepaskan tembakan tiga angka. Bola melayang di udara saat bel shot clock berbunyi (0.0), kemudian bola mengenai ring (rim) tanpa masuk dan memantul ke arah pemain B (rekan setim pemain A). Keputusan wasit yang tepat adalah...",
    "opsi": {
      "A": "Dilakukan jump ball di lingkaran tengah karena penguasaan bola terjadi bersamaan dengan bunyi bel",
      "B": "Bola diberikan kepada tim bertahan melalui lemparan ke dalam dari garis samping lapangan",
      "C": "Permainan berlanjut dan shot clock di-reset menjadi 14 detik karena bola menyentuh ring",
      "D": "Permainan berlanjut dan shot clock di-reset penuh menjadi 24 detik karena terjadi offensive rebound",
      "E": "Pelanggaran 24-second violation karena bola tidak masuk ke dalam ring sebelum bel berbunyi"
    },
    "kunci": "C",
    "pembahasan": "Berdasarkan aturan FIBA terkini, jika bola ditembakkan sebelum shot clock habis dan menyentuh ring (rim) lalu direbound oleh tim penyerang (offensive rebound), permainan berlanjut dan shot clock di-reset menjadi 14 detik."
  },
  {
    "id": 34,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang pelatih sepak bola menginstruksikan pemainnya melakukan 'gegenpressing' (counter-pressing) sesaat setelah kehilangan penguasaan bola di area pertahanan lawan. Prasyarat fisik dan taktis utama agar strategi ini berhasil tanpa membahayakan pertahanan sendiri adalah...",
    "opsi": {
      "A": "Kemampuan penjaga gawang untuk selalu maju hingga lingkaran tengah lapangan sebagai penyapu bola",
      "B": "Penggunaan formasi bertahan ultra-defensif dengan menumpuk sembilan pemain di dalam kotak penalti sendiri",
      "C": "Penempatan seluruh bek tengah di garis tengah lapangan sambil membiarkan pemain sayap lawan bebas bergerak tanpa pengawalan",
      "D": "Kepadatan jarak antar-pemain (compactness) saat menyerang serta daya tahan anaerobik tinggi untuk menutup jalur umpan dalam 5 detik pertama",
      "E": "Penerapan tempo permainan sangat lambat dengan umpan-umpan pendek di area pertahanan sendiri"
    },
    "kunci": "D",
    "pembahasan": "Gegenpressing menuntut pemain berada dalam jarak yang rapat saat menyerang (compact) sehingga ketika bola hilang, 2-3 pemain terdekat langsung mengepung pembawa bola lawan secara intensif sebelum lawan sempat melakukan transisi."
  },
  {
    "id": 35,
    "kategori": "Permainan Bola Besar",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam teknik menerima bola servis (receive) pada permainan bola voli dengan servis melayang (float serve) yang arahnya bergoyang tidak menentu, penyesuaian biomekanik terbaik yang harus dilakukan penerima servis adalah...",
    "opsi": {
      "A": "Meluruskan kedua lutut secara penuh agar tubuh lebih tinggi menjangkau bola di atas kepala",
      "B": "Menerima bola menggunakan teknik passing atas dengan jari-jari tangan yang diregangkan lebar",
      "C": "Mengayunkan kedua lengan dari bawah ke atas secara eksplosif sambil melompat saat bola datang",
      "D": "Mencondongkan badan jauh ke belakang sambil menggerakkan pergelangan tangan ke arah samping",
      "E": "Merendahkan titik pusat gravitasi, mengunci sendi siku, dan mengarahkan sudut papan lengan tanpa ayunan berlebih"
    },
    "kunci": "E",
    "pembahasan": "Float serve tidak memiliki putaran sehingga terpengaruh hambatan udara dan bergerak liar. Penerima harus merendahkan pusat gravitasi agar stabil dan menggunakan sudut lengan yang kokoh (minimal ayunan) untuk meredam liar bola."
  },
  {
    "id": 36,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam permainan softball, pemain yang bertugas melambungkan bola kepada pemukul (batter) dari tengah lapangan disebut...",
    "opsi": {
      "A": "Pitcher",
      "B": "Shortstop",
      "C": "Catcher",
      "D": "First baseman",
      "E": "Outfielder"
    },
    "kunci": "A",
    "pembahasan": "Pitcher adalah pelambung bola dalam permainan softball/baseball yang berdiri di pitcher's plate."
  },
  {
    "id": 37,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Pukulan keras dan menukik tajam ke arah bidang lapangan lawan dengan tujuan mematikan permainan secara langsung dalam bulu tangkis disebut...",
    "opsi": {
      "A": "Lob",
      "B": "Smash",
      "C": "Netting",
      "D": "Drive",
      "E": "Dropshot"
    },
    "kunci": "B",
    "pembahasan": "Smash adalah pukulan serangan utama dalam bulu tangkis yang dilakukan dari atas kepala dengan tenaga penuh dan arah menukik tajam."
  },
  {
    "id": 38,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Cara memegang bet tenis meja yang menyerupai gerakan berjabat tangan disebut teknik...",
    "opsi": {
      "A": "Backhand grip",
      "B": "Penhold grip",
      "C": "Shakehand grip",
      "D": "Forehand grip",
      "E": "Seemiller grip"
    },
    "kunci": "C",
    "pembahasan": "Shakehand grip adalah cara memegang bet seperti berjabat tangan yang paling populer karena memudahkan pukulan forehand maupun backhand."
  },
  {
    "id": 39,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Lama waktu atau babak permainan dalam pertandingan softball resmi ditentukan berdasarkan...",
    "opsi": {
      "A": "3 set kemenangan",
      "B": "4 x 10 menit",
      "C": "21 poin rally point",
      "D": "7 inning",
      "E": "2 x 45 menit"
    },
    "kunci": "D",
    "pembahasan": "Pertandingan softball resmi berlangsung selama 7 inning, di mana setiap inning terdiri atas satu kali kesempatan memukul dan satu kali menjaga bagi masing-masing tim."
  },
  {
    "id": 40,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam pertandingan bulu tangkis tunggal putra maupun putri, sistem perhitungan poin yang berlaku secara resmi menurut BWF adalah...",
    "opsi": {
      "A": "5 x 11 poin rally point",
      "B": "3 x 20 poin pindah bola",
      "C": "2 x 25 poin rally point",
      "D": "3 x 15 poin pindah bola",
      "E": "3 x 21 poin rally point"
    },
    "kunci": "E",
    "pembahasan": "Sistem skor resmi BWF menggunakan format best of three games dengan 21 poin sistem rally point pada setiap gimnya."
  },
  {
    "id": 41,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Pukulan dalam bulu tangkis yang mengarahkan shuttlecock melambung tinggi jauh ke arah garis belakang lapangan lawan disebut...",
    "opsi": {
      "A": "Pukulan lob",
      "B": "Pukulan chop",
      "C": "Pukulan smash",
      "D": "Pukulan drive",
      "E": "Pukulan netting"
    },
    "kunci": "A",
    "pembahasan": "Pukulan lob bertujuan menerbangkan shuttlecock tinggi ke bagian belakang lapangan lawan, baik untuk bertahan (defensive lob) maupun menyerang (attacking lob)."
  },
  {
    "id": 42,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam permainan softball, seorang pemukul (batter) dinyatakan berhasil melakukan 'home run' apabila...",
    "opsi": {
      "A": "Memukul bola keluar garis batas lapangan di sisi kiri atau kanan (foul ball)",
      "B": "Memukul bola jauh dan berhasil berlari melewati base I, II, III hingga kembali ke home plate dalam satu pukulan",
      "C": "Berhasil menghindari lemparan pitcher sebanyak empat kali berturut-turut (base on balls)",
      "D": "Melakukan pukulan tumbuk (bunt) pelan di depan home plate",
      "E": "Menangkap bola pukulan lawan secara langsung sebelum menyentuh tanah"
    },
    "kunci": "B",
    "pembahasan": "Home run terjadi ketika batter memukul bola (biasanya melewati pagar batas outfield) sehingga ia dan pelari di base dapat berlari mengitari seluruh base hingga home plate dan mencetak angka."
  },
  {
    "id": 43,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Posisi penjaga dalam permainan softball yang berada di antara base kedua dan base ketiga disebut...",
    "opsi": {
      "A": "Left fielder",
      "B": "First baseman",
      "C": "Shortstop",
      "D": "Catcher",
      "E": "Pitcher"
    },
    "kunci": "C",
    "pembahasan": "Shortstop adalah pemain infield yang menempati posisi strategis di antara base 2 dan base 3 untuk mengantisipasi bola pukulan keras di sisi kiri infield."
  },
  {
    "id": 44,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam permainan tenis meja, pukulan pertahanan yang dilakukan dengan gerakan memotong bola dari atas ke bawah sehingga menghasilkan putaran balik (backspin) disebut...",
    "opsi": {
      "A": "Smash",
      "B": "Topspin",
      "C": "Drive",
      "D": "Chop",
      "E": "Block"
    },
    "kunci": "D",
    "pembahasan": "Chop adalah teknik pukulan defensif dengan gerakan menebang/memotong ke bawah untuk memberikan efek backspin pada bola."
  },
  {
    "id": 45,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Pada permainan bulu tangkis ganda, apabila skor tim yang sedang melakukan servis berjumlah ganjil (misalnya 3-2), maka servis dilakukan dari petak lapangan sebelah...",
    "opsi": {
      "A": "Belakang garis",
      "B": "Kanan",
      "C": "Bebas memilih",
      "D": "Tengah",
      "E": "Kiri"
    },
    "kunci": "E",
    "pembahasan": "Dalam aturan bulu tangkis, skor genap (0, 2, 4, dst.) melakukan servis dari petak kanan, sedangkan skor ganjil (1, 3, 5, dst.) melakukan servis dari petak kiri."
  },
  {
    "id": 46,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan bulu tangkis ganda, formasi bertahan 'side-by-side' (berdampingan kanan-kiri) lebih dipilih dibandingkan formasi 'front-and-back' (depan-belakang) ketika...",
    "opsi": {
      "A": "Tim baru saja melepaskan pukulan lob tinggi ke belakang dan bersiap menerima smash lawan",
      "B": "Salah satu pemain melakukan servis pendek ke arah garis tengah",
      "C": "Pemain depan melakukan permainan netting tipis di dekat jaring",
      "D": "Tim sedang melancarkan serangan smash bertubi-tubi ke arah lawan",
      "E": "Lawan berada dalam posisi terpojok di sudut belakang lapangan"
    },
    "kunci": "A",
    "pembahasan": "Formasi side-by-side membagi lapangan menjadi dua area pertahanan kanan dan kiri secara seimbang, sehingga sangat efektif mengantisipasi serangan smash lawan setelah tim melepaskan bola lob."
  },
  {
    "id": 47,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Pada situasi permainan softball, terdapat pelari di base I dan baru terjadi 1 out. Pemukul berikutnya memukul bola menyusur tanah (ground ball) ke arah shortstop. Taktik penjagaan paling efektif untuk langsung mematikan dua pelari sekaligus (double play) adalah...",
    "opsi": {
      "A": "Shortstop menahan bola sambil menunggu pelari dari base I menyentuhnya",
      "B": "Shortstop melempar bola ke penjaga base II untuk menginjak base, lalu diteruskan ke base I sebelum pemukul tiba",
      "C": "Shortstop melempar bola tinggi ke arah center fielder untuk mencegah pelari maju ke base III",
      "D": "Shortstop melempar bola ke catcher, lalu catcher berlari mengejar pelari menuju base I",
      "E": "Shortstop langsung melempar bola ke penjaga base III dan membiarkan pemukul aman di base I"
    },
    "kunci": "B",
    "pembahasan": "Karena pelari di base I wajib berlari ke base II (force play), lemparan ke base II cukup menginjak base untuk mematikan pelari pertama, lalu segera dilempar ke base I untuk mematikan pemukul."
  },
  {
    "id": 48,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan prinsipil antara pukulan dropshot dan smash dalam permainan bulu tangkis terletak pada...",
    "opsi": {
      "A": "Arah ayunan raket yang dilakukan dari bawah ke atas sejajar dengan pinggang",
      "B": "Posisi kaki saat melakukan tolakan melompat di area tengah lapangan",
      "C": "Kecepatan laju shuttlecock dan titik jatuh bola yang diarahkan sedekat mungkin dengan net",
      "D": "Jenis pegangan raket yang wajib diubah menjadi backhand grip sebelum memukul",
      "E": "Area sasaran bola yang harus selalu jatuh tepat di garis belakang lapangan lawan"
    },
    "kunci": "C",
    "pembahasan": "Gerakan awal dropshot dibuat menyerupai smash untuk mengecoh lawan, tetapi saat perkenaan tenaga dikurangi sehingga shuttlecock meluncur pelan dan jatuh tipis di dekat net lawan."
  },
  {
    "id": 49,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan tenis meja, seorang pemain melakukan servis dengan menggesek bagian bawah bola secara cepat ke arah depan sehingga bola memiliki putaran backspin tajam. Jika lawan ingin mengembalikan bola tersebut tanpa menyangkut di net, teknik yang tepat adalah...",
    "opsi": {
      "A": "Menahan bola menggunakan sisi samping bet hingga putaran bola berhenti sendiri",
      "B": "Melakukan pukulan block pasif dengan sudut bet tertutup menghadap ke bawah",
      "C": "Menggesek bagian atas bola ke arah bawah secara kuat agar bola menukik ke net",
      "D": "Melakukan pukulan push atau mengangkat bola dengan sudut bet sedikit terbuka menghadap ke atas",
      "E": "Memukul bola dengan gerakan smash datar dari bawah ketinggian permukaan meja"
    },
    "kunci": "D",
    "pembahasan": "Bola backspin cenderung memantul turun ke bawah saat mengenai bet. Untuk menetralkannya agar melewati net, sudut bet harus dibuka (menghadap ke atas) melalui gerakan push atau loop."
  },
  {
    "id": 50,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Teknik pukulan 'bunt' (pukulan tumbuk) dalam permainan softball tidak dilakukan dengan mengayunkan pemukul secara penuh, melainkan hanya menahan bola agar jatuh pelan di sekitar home plate. Tujuan utama strategi ini adalah...",
    "opsi": {
      "A": "Menghindari hukuman strike out ketika hitungan sudah mencapai dua strike",
      "B": "Mengincar pemain infield lawan agar terkena pantulan bola secara langsung",
      "C": "Membuat pitcher lawan kelelahan karena harus melempar bola berkali-kali",
      "D": "Mencetak home run secara langsung melalui sudut lapangan yang tidak terjaga",
      "E": "Mengorbankan diri agar pelari yang sudah berada di base sebelumnya dapat maju ke base berikutnya dengan aman"
    },
    "kunci": "E",
    "pembahasan": "Sacrifice bunt bertujuan menempatkan bola di area yang jauh dari base tujuan pelari sebelumnya, sehingga penjaga terpaksa mematikan pemukul di base I sementara pelari lain maju ke base berikutnya."
  },
  {
    "id": 51,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Pada permainan bulu tangkis tunggal, setelah pemain melepaskan pukulan ke sudut depan kiri lapangan lawan, ia harus segera kembali ke posisi tengah lapangan (base position) dengan langkah kaki (footwork) yang efisien. Alasan taktis di balik keharusan ini adalah...",
    "opsi": {
      "A": "Menjaga jarak jangkauan yang sama ke seluruh empat sudut lapangan dari serangan balasan lawan",
      "B": "Memudahkan pergantian tangan pemegang raket dari tangan kanan ke tangan kiri",
      "C": "Menghemat tenaga dengan cara berdiri diam di titik tengah hingga reli selesai",
      "D": "Memberi ruang bagi wasit garis untuk melihat jatuhnya shuttlecock secara jelas",
      "E": "Menghindari pelanggaran sentuhan tubuh terhadap tiang net di pinggir lapangan"
    },
    "kunci": "A",
    "pembahasan": "Titik tengah (center/base position) memberikan jarak tempuh terpendek dan paling seimbang ke keempat sudut lapangan, sehingga pemain siap mengantisipasi segala arah pengembalian lawan."
  },
  {
    "id": 52,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam pertandingan tenis meja nomor ganda, aturan pergantian pemukul bola antar-rekan satu tim yang benar adalah...",
    "opsi": {
      "A": "Pergantian pemukul hanya dilakukan setiap kali terjadi perpindahan servis per dua poin",
      "B": "Pemain A memukul, lawan mengembalikan, lalu pemain B wajib memukul bola berikutnya secara bergantian",
      "C": "Satu pemain bertugas khusus memukul bola di sisi kiri meja dan rekannya di sisi kanan meja",
      "D": "Pemain yang melakukan servis dilarang memukul bola lagi hingga reli tersebut berakhir",
      "E": "Bebas dipukul oleh siapa saja dalam satu tim asalkan bola memantul di meja lawan"
    },
    "kunci": "B",
    "pembahasan": "Dalam tenis meja ganda, kedua pemain dalam satu pasangan wajib memukul bola secara bergantian (A1 -> B1 -> A2 -> B2) pada setiap reli."
  },
  {
    "id": 53,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Seorang pitcher softball melepaskan lemparan yang melintas di atas home plate pada ketinggian antara ketiak dan lutut pemukul, namun pemukul tidak mengayunkan tongkatnya. Keputusan wasit (umpire) terhadap lemparan tersebut adalah...",
    "opsi": {
      "A": "Ball",
      "B": "Foul ball",
      "C": "Strike",
      "D": "Dead ball",
      "E": "Out"
    },
    "kunci": "C",
    "pembahasan": "Area di atas home plate antara lutut dan ketiak pemukul adalah strike zone. Jika bola masuk ke zona tersebut tanpa dipukul, umpire menyatakan strike."
  },
  {
    "id": 54,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Pukulan 'drive' dalam permainan bulu tangkis memiliki karakteristik lintasan shuttlecock yang mendatar dan cepat di atas net. Pukulan ini paling efektif diterapkan untuk...",
    "opsi": {
      "A": "Mengulur waktu agar rekan setim dapat mengganti raket yang putus senarnya",
      "B": "Memperlambat tempo permainan saat pemain mengalami kelelahan fisik",
      "C": "Mengembalikan bola yang jatuh sangat rendah di dekat tiang net bagian bawah",
      "D": "Menekan lawan agar tidak memiliki kesempatan mengangkat bola untuk menyerang dalam nomor ganda",
      "E": "Memancing lawan agar maju ke depan net sebelum melepaskan bola lob"
    },
    "kunci": "D",
    "pembahasan": "Pukulan drive yang cepat dan datar memaksa lawan mengembalikan bola dalam posisi tertekan dan mencegah lawan melakukan serangan balik (smash)."
  },
  {
    "id": 55,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam permainan tenis meja, teknik 'footwork' (gerakan kaki) menyamping (side-step) lebih dianjurkan daripada menyilangkan kaki (cross-step) saat bergerak di dekat meja karena...",
    "opsi": {
      "A": "Aturan ITTF melarang pemain menyilangkan kaki di belakang garis akhir meja",
      "B": "Menyilangkan kaki dapat menyentuh net dan mengakibatkan poin bagi lawan",
      "C": "Side-step tidak membutuhkan kontraksi otot betis maupun paha saat bergeser cepat",
      "D": "Gerakan menyamping memungkinkan pemain memukul bola menggunakan kedua tangan sekaligus",
      "E": "Side-step menjaga pusat gravitasi tubuh tetap stabil dan posisi bahu tetap menghadap meja"
    },
    "kunci": "E",
    "pembahasan": "Side-step mempertahankan keseimbangan tubuh dan orientasi pinggul/bahu tetap menghadap ke meja sehingga pemain selalu siap melakukan pukulan forehand maupun backhand."
  },
  {
    "id": 56,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan situasi pertandingan softball berikut: Pada inning ke-7 (inning terakhir), tim tuan rumah tertinggal 3-4 dengan posisi 2 out, serta pelari berada di base II dan base III. Pemukul berikutnya memukul bola melambung tinggi ke arah right fielder, namun bola tersebut terlepas dari tangkapan (error) sehingga kedua pelari berhasil menyentuh home plate sebelum bola dikembalikan ke infield. Analisis hasil akhir pertandingan tersebut adalah...",
    "opsi": {
      "A": "Tim tuan rumah menang 5-4 dan pertandingan langsung dihentikan saat itu juga (walk-off win)",
      "B": "Hanya pelari dari base III yang dihitung sebagai poin sehingga skor berakhir imbang 4-4",
      "C": "Skor menjadi 5-4 namun tim tamu tetap mendapatkan satu kali kesempatan memukul tambahan",
      "D": "Pertandingan dilanjutkan ke babak tambahan (extra inning) karena angka tercipta akibat kesalahan penjaga",
      "E": "Kedua angka tidak disahkan karena terjadi 2 out sebelum bola berhasil ditangkap oleh fielder"
    },
    "kunci": "A",
    "pembahasan": "Pada paruh bawah (bottom) inning terakhir, jika tim tuan rumah berhasil membalikkan keadaan menjadi unggul, pertandingan langsung selesai saat poin kemenangan menyentuh home plate (walk-off). Error fielder tidak membatalkan poin pelari."
  },
  {
    "id": 57,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam pertandingan bulu tangkis ganda putra tingkat tinggi, pasangan A menerapkan rotasi 'attacking formation' di mana pemain depan (front player) terus mencegat bola pengembalian datar lawan di depan net. Kunci keberhasilan taktis pemain depan agar tidak mudah ditembus pukulan silang lawan adalah...",
    "opsi": {
      "A": "Selalu berdiri menempel di garis servis pendek dengan posisi raket diturunkan ke bawah lutut",
      "B": "Mengangkat raket tinggi di atas bibir net (racket up) serta membaca arah ayunan raket dan posisi bahu lawan",
      "C": "Bergerak mundur ke garis belakang setiap kali pasangannya melepaskan pukulan dropshot",
      "D": "Hanya menjaga sisi lapangan sebelah kanan dan menyerahkan seluruh sisi kiri kepada pemain belakang",
      "E": "Melakukan lompatan smash dari area depan net setiap kali shuttlecock melambung tinggi"
    },
    "kunci": "B",
    "pembahasan": "Pemain depan wajib menjaga posisi raket tetap di atas (racket up) untuk mempercepat refleks pencegatan (interception) dan membaca bahasa tubuh lawan sebelum bola dipukul."
  },
  {
    "id": 58,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang pemain tenis meja bertipe penyerang (offensive looper) menghadapi lawan bertipe bertahan jauh (defensive chopper) yang konsisten mengembalikan bola dengan backspin berat. Strategi variasi pukulan paling efektif untuk menembus pertahanan chopper tersebut adalah...",
    "opsi": {
      "A": "Membalas setiap bola dengan pukulan chop pasif dari jarak tiga meter di belakang meja hingga lawan kelelahan",
      "B": "Melakukan smash keras secara terus-menerus pada setiap bola backspin tanpa memperhatikan ketinggian pantulan",
      "C": "Mengombinasikan pukulan loop (topspin berat) dalam ke sudut meja dengan dropshot pendek untuk memaksa lawan maju-mundur",
      "D": "Menggunakan servis panjang tanpa putaran ke bagian tengah meja agar lawan mudah melakukan serangan balik",
      "E": "Mengubah pegangan bet dari shakehand menjadi penhold di tengah berlangsungnya reli panjang"
    },
    "kunci": "C",
    "pembahasan": "Chopper nyaman bermain di jarak jauh menghadapi serangan ritme konstan. Kombinasi loop berat (menarik lawan mundur) dan dropshot pendek (memaksa lawan maju mendadak) menghancurkan keseimbangan dan ritme bertahannya."
  },
  {
    "id": 59,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam peraturan bulu tangkis resmi BWF, seorang pemain melakukan pukulan smash keras ke arah lawan, namun sebelum shuttlecock menyentuh lantai di lapangan lawan, raket pemain tersebut terlepas atau bagian tubuhnya menyentuh net. Keputusan wasit yang tepat adalah...",
    "opsi": {
      "A": "Pemain diberikan peringatan lisan dan pertandingan dilanjutkan dari skor sebelumnya",
      "B": "Reli dinyatakan let (diulang) karena benturan dengan net tidak disengaja",
      "C": "Poin diberikan kepada pemukul apabila shuttlecock sudah melewati bidang vertikal net",
      "D": "Terjadi fault (pelanggaran) oleh pemain yang melakukan smash dan poin diberikan kepada lawan",
      "E": "Poin tetap diberikan kepada pemain yang melakukan smash karena bola sudah tidak mungkin dijangkau lawan"
    },
    "kunci": "D",
    "pembahasan": "Selama shuttlecock masih dalam permainan (in play, belum menyentuh lantai), pemain dilarang menyentuh net atau tiangnya dengan raket, tubuh, maupun pakaian. Pelanggaran ini langsung mematikan bola dan memberi poin bagi lawan."
  },
  {
    "id": 60,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Pada permainan softball, situasi 'infield fly rule' diberlakukan oleh umpire ketika terdapat pelari di base I dan II (atau penuh) dengan jumlah kurang dari 2 out, dan pemukul memukul bola melambung tinggi di area infield yang dapat ditangkap dengan mudah oleh infielder. Tujuan utama adanya peraturan ini adalah...",
    "opsi": {
      "A": "Memaksa pelari di base I dan II untuk segera kembali ke home plate sebelum bola ditangkap",
      "B": "Menghukum tim pemukul karena memukul bola terlalu tinggi di dalam area garis berlian",
      "C": "Menghentikan pertandingan sementara waktu apabila bola menyentuh lampu stadion",
      "D": "Memberikan kesempatan kepada pemukul untuk berlari bebas menuju base II tanpa risiko dimatikan",
      "E": "Mencegah pemain bertahan sengaja menjatuhkan bola lambung untuk mendapatkan double play atau triple play yang tidak adil"
    },
    "kunci": "E",
    "pembahasan": "Tanpa aturan infield fly, infielder bisa sengaja menjatuhkan bola mudah lalu melempar ke base III dan II untuk mematikan dua pelari yang terpaksa diam menunggu bola ditangkap. Aturan ini langsung menyatakan pemukul out sehingga pelari tidak terjebak force play."
  },
  {
    "id": 61,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Analisis biomekanika pukulan forehand overhead smash dalam bulu tangkis menunjukkan bahwa kecepatan maksimal kepala raket dihasilkan oleh urutan gerakan rantai kinetik berikut...",
    "opsi": {
      "A": "Rotasi pinggul dan bahu -> ekstensi siku -> pronasi lengan bawah dan fleksi pergelangan tangan",
      "B": "Penguncian sendi bahu dan siku secara kaku sambil mengayunkan seluruh lengan dari pinggang",
      "C": "Gerakan mendorong raket lurus ke depan tanpa memutar tubuh bagian atas",
      "D": "Supinasi lengan bawah diikuti langkah kaki kanan ke belakang saat perkenaan shuttlecock",
      "E": "Fleksi pergelangan tangan -> rotasi pinggul -> ekstensi lutut -> ayunan bahu ke belakang"
    },
    "kunci": "A",
    "pembahasan": "Tenaga ledak smash dihasilkan dari transfer momentum mulai dari kaki, rotasi pinggul, putaran bahu, pelurusan siku, hingga diakhiri dengan pronasi lengan bawah (forearm pronation) yang sangat cepat saat impact."
  },
  {
    "id": 62,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam pertandingan tenis meja, pemain A melakukan servis di mana bola memantul di mejanya sendiri, melewati net, lalu memantul di meja lawan dan kembali memantul ke meja pemain A sendiri akibat efek backspin ekstrem tanpa sempat disentuh pemain B. Keputusan wasit yang sesuai dengan regulasi ITTF adalah...",
    "opsi": {
      "A": "Servis diulang (let) karena efek putaran bola dianggap tidak wajar",
      "B": "Poin untuk pemain A karena pemain B gagal menyentuh bola setelah bola memantul di mejanya",
      "C": "Poin untuk pemain B karena bola kembali masuk ke area meja pemain A",
      "D": "Poin untuk pemain B apabila bola menyentuh garis putih tepi meja pemain A",
      "E": "Pemain A dikenakan pelanggaran servis karena melambungkan bola terlalu tinggi"
    },
    "kunci": "B",
    "pembahasan": "Setelah bola servis memantul sah di meja penerima, penerima wajib memukul bola tersebut. Jika bola memantul kembali melewati net tanpa disentuh penerima, poin sah milik pelaku servis."
  },
  {
    "id": 63,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Mudah",
    "pertanyaan": "Pada permainan bulu tangkis nomor ganda, ketika skor mencapai 20-20 (setting/deuce), penentuan pemenang gim berdasarkan aturan BWF adalah...",
    "opsi": {
      "A": "Dilakukan adu servis penalti masing-masing 3 kali untuk menentukan pemenang gim tersebut",
      "B": "Pertandingan dilanjutkan tanpa batas poin maksimal hingga salah satu tim unggul selisih 2 poin penuh",
      "C": "Tim yang lebih dulu unggul selisih 2 poin menang, namun jika skor mencapai 29-29 maka tim yang meraih poin ke-30 langsung menang",
      "D": "Tim yang meraih poin ke-21 langsung dinyatakan menang tanpa adanya sistem selisih dua poin",
      "E": "Gim dinyatakan seri dan kedua pasangan langsung memainkan gim tambahan ketiga"
    },
    "kunci": "C",
    "pembahasan": "Pada skor 20-20, dibutuhkan selisih 2 poin untuk menang (misal 22-20). Namun, batas maksimal skor (sudden death) adalah 30, sehingga pada posisi 29-29 pemenang poin ke-30 langsung memenangkan gim."
  },
  {
    "id": 64,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam permainan softball, seorang pelari sedang berlari dari base II menuju base III. Tiba-tiba bola hasil pukulan keras rekannya mengenai tubuh pelari tersebut di luar area base sebelum sempat disentuh oleh pemain bertahan infield. Keputusan umpire terhadap kejadian ini adalah...",
    "opsi": {
      "A": "Pitcher diberikan hukuman ball karena mengarahkan bola ke jalur lari pemain",
      "B": "Permainan tetap berlanjut karena sentuhan bola dianggap bagian alami dari jalannya pertandingan",
      "C": "Seluruh pelari di lapangan maju satu base secara gratis karena bola terhalang di infield",
      "D": "Pelari tersebut dinyatakan out dan bola menjadi mati (dead ball), sedangkan pemukul diberikan base I",
      "E": "Pemukul dinyatakan out dan pelari wajib kembali ke base II tempat asalnya semula"
    },
    "kunci": "D",
    "pembahasan": "Jika bola pukulan yang sah (fair batted ball) mengenai pelari sebelum melewati atau disentuh fielder (kecuali pitcher), pelari tersebut dinyatakan out, bola mati, dan pemukul mendapatkan base I."
  },
  {
    "id": 65,
    "kategori": "Permainan Bola Kecil",
    "tingkat": "Sulit",
    "pertanyaan": "Peraturan servis dalam tenis meja modern mewajibkan pelaku servis melambungkan bola secara vertikal minimal setinggi 16 cm dari telapak tangan terbuka yang diam di atas permukaan meja. Tujuan utama diberlakukannya aturan teknis ini adalah...",
    "opsi": {
      "A": "Menyamakan ketinggian pantulan bola pertama di meja pelaku servis dan meja penerima",
      "B": "Mengurangi risiko bola menyentuh jaring net saat pertama kali dipukul ke arah lawan",
      "C": "Memberikan waktu bagi wasit untuk menghitung kecepatan angin di dalam ruangan pertandingan",
      "D": "Memaksa pemain bertahan untuk mundur sejauh dua meter dari garis belakang meja",
      "E": "Memastikan bola tidak disembunyikan dari pandangan penerima serta mencegah pemberian putaran menggunakan jari tangan saat melambung"
    },
    "kunci": "E",
    "pembahasan": "Aturan lambungan vertikal minimal 16 cm dari telapak tangan terbuka bertujuan menjamin transparansi servis agar pelaku tidak memberi efek putaran (spin) menggunakan jari saat melempar bola."
  },
  {
    "id": 66,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Perbedaan mendasar antara jalan cepat dan lari terletak pada...",
    "opsi": {
      "A": "Adanya fase melayang di udara pada lari, sedangkan pada jalan cepat salah satu kaki harus selalu kontak dengan tanah",
      "B": "Kecepatan ayunan kedua lengan di samping badan",
      "C": "Arah lintasan perlombaan yang berlawanan jarum jam pada lari dan searah jarum jam pada jalan cepat",
      "D": "Penggunaan sepatu khusus berpaku (spikes) yang hanya boleh dipakai saat jalan cepat",
      "E": "Posisi start berdiri pada jalan cepat dan start melayang pada lari jarak jauh"
    },
    "kunci": "A",
    "pembahasan": "Definisi jalan cepat mengharuskan salah satu kaki selalu menyentuh tanah (tidak boleh ada fase melayang/loss of contact yang terlihat mata telanjang)."
  },
  {
    "id": 67,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Nomor lari estafet (lari sambung) yang umum diperlombakan dalam kejuaraan atletik resmi tingkat internasional adalah...",
    "opsi": {
      "A": "2 x 100 meter dan 2 x 400 meter",
      "B": "4 x 100 meter dan 4 x 400 meter",
      "C": "4 x 800 meter dan 4 x 1500 meter",
      "D": "4 x 50 meter dan 4 x 200 meter",
      "E": "4 x 110 meter gawang dan 4 x 300 meter"
    },
    "kunci": "B",
    "pembahasan": "Nomor resmi lari estafet di Olimpiade dan Kejuaraan Dunia Atletik adalah 4 x 100 meter dan 4 x 400 meter."
  },
  {
    "id": 68,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Teknik pergantian tongkat estafet di mana pelari penerima tidak menoleh ke belakang saat menerima tongkat dari pelari pemberi disebut cara...",
    "opsi": {
      "A": "Push pass",
      "B": "Downsweep",
      "C": "Non-visual",
      "D": "Visual",
      "E": "Upsweep"
    },
    "kunci": "C",
    "pembahasan": "Cara non-visual (tanpa melihat) biasanya digunakan pada lari estafet 4 x 100 meter agar kecepatan lari pelari penerima tidak berkurang."
  },
  {
    "id": 69,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Gaya lompat jauh yang ditandai dengan gerakan kedua kaki di udara seperti sedang berjalan di atas udara disebut...",
    "opsi": {
      "A": "Gaya jongkok (tuck)",
      "B": "Gaya gunting (scissors)",
      "C": "Gaya straddle",
      "D": "Gaya berjalan di udara (walking in the air)",
      "E": "Gaya menggantung (hang style)"
    },
    "kunci": "D",
    "pembahasan": "Gaya berjalan di udara (walking in the air / hitch-kick) dilakukan dengan mengayunkan kaki secara bergantian di udara untuk menjaga keseimbangan rotasi tubuh ke depan."
  },
  {
    "id": 70,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Gaya tolak peluru yang diawali dengan posisi tubuh membelakangi arah tolakan dan melakukan gerakan meluncur ke belakang disebut...",
    "opsi": {
      "A": "Gaya ortodoks (menyamping)",
      "B": "Gaya flop",
      "C": "Gaya spin (berputar)",
      "D": "Gaya guling perut",
      "E": "Gaya O'Brien (membelakangi)"
    },
    "kunci": "E",
    "pembahasan": "Gaya O'Brien (glide) diperkenalkan oleh Parry O'Brien dengan awalan membelakangi sektor tolakan untuk memperoleh lintasan dorongan yang lebih panjang."
  },
  {
    "id": 71,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Panjang zona pergantian tongkat (wissel zone) pada perlombaan lari estafet 4 x 100 meter menurut peraturan World Athletics terbaru adalah...",
    "opsi": {
      "A": "30 meter",
      "B": "40 meter",
      "C": "20 meter",
      "D": "10 meter",
      "E": "50 meter"
    },
    "kunci": "A",
    "pembahasan": "Berdasarkan aturan terbaru World Athletics, zona pergantian tongkat pada estafet 4 x 100 m diperpanjang menjadi 30 meter (menggabungkan zona akselerasi 10 m dan zona tukar 20 m)."
  },
  {
    "id": 72,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Start yang digunakan oleh pelari pertama dalam perlombaan lari estafet 4 x 100 meter adalah...",
    "opsi": {
      "A": "Start duduk",
      "B": "Start jongkok (crouching start)",
      "C": "Start berdiri (standing start)",
      "D": "Start melayang (flying start)",
      "E": "Start menyamping"
    },
    "kunci": "B",
    "pembahasan": "Pelari pertama pada lari estafet 4 x 100 m dan 4 x 400 m wajib menggunakan start jongkok dengan menggunakan balok start (starting block)."
  },
  {
    "id": 73,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Dalam perlombaan lompat tinggi, gaya melompat di mana pelompat melewati mistar dengan posisi punggung menghadap ke bawah (ke arah mistar) disebut...",
    "opsi": {
      "A": "Gaya guling perut (straddle)",
      "B": "Gaya jongkok",
      "C": "Gaya Fosbury Flop",
      "D": "Gaya guling sisi (western roll)",
      "E": "Gaya gunting (scissors)"
    },
    "kunci": "C",
    "pembahasan": "Fosbury Flop adalah gaya lompat tinggi modern di mana pelompat melengkungkan punggungnya melewati mistar dan mendarat menggunakan punggung/bahu di atas matras busa."
  },
  {
    "id": 74,
    "kategori": "Atletik",
    "tingkat": "Mudah",
    "pertanyaan": "Pada saat melakukan awalan tolak peluru, peluru diletakkan dan menempel pada bagian...",
    "opsi": {
      "A": "Ujung jari-jari tangan dengan siku mengarah lurus ke bawah",
      "B": "Dada bagian tengah sebelum didorong dengan kedua tangan",
      "C": "Telapak tangan bagian dalam yang digenggam erat",
      "D": "Pangkal jari-jari tangan dan ditempelkan di leher di bawah rahang",
      "E": "Bahu bagian belakang dekat tulang belikat"
    },
    "kunci": "D",
    "pembahasan": "Peluru diletakkan pada pangkal jari-jari tangan (bukan telapak tangan) dan ditempelkan erat di bagian samping leher tepat di bawah rahang/telinga."
  },
  {
    "id": 75,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam perlombaan jalan cepat, selain kewajiban salah satu kaki selalu kontak dengan tanah, aturan teknis kedua yang sering menyebabkan atlet terkena kartu peringatan (paddle) dari juri adalah...",
    "opsi": {
      "A": "Ayunan siku tidak membentuk sudut tepat 90 derajat saat melangkah",
      "B": "Kepala menunduk melihat garis lintasan di depan sejauh dua meter",
      "C": "Telapak tangan mengepal terlalu erat saat mengayunkan lengan ke depan",
      "D": "Panjang langkah kaki melebihi tinggi pinggul atlet yang bersangkutan",
      "E": "Kaki yang melangkah ke depan tidak diluruskan pada sendi lutut sejak saat menyentuh tanah hingga posisi vertikal"
    },
    "kunci": "E",
    "pembahasan": "Dua aturan mutlak jalan cepat: (1) tidak boleh melayang (loss of contact), dan (2) kaki tumpu depan harus diluruskan pada lutut sejak menyentuh tanah pertama kali sampai badan melewati posisi vertikal."
  },
  {
    "id": 76,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Penempatan pelari dalam tim estafet 4 x 100 meter memerlukan strategi khusus. Pelari ke-2 dan ke-3 idealnya memiliki karakteristik utama berupa...",
    "opsi": {
      "A": "Daya tahan kecepatan (speed endurance) tinggi serta kelincahan berlari di tikungan (khusus pelari ke-3)",
      "B": "Kemampuan berlari paling lambat untuk menghemat tenaga pelari terakhir",
      "C": "Kemampuan reaksi start jongkok paling eksplosif di antara seluruh anggota tim",
      "D": "Postur tubuh paling pendek agar mudah menunduk saat menerima tongkat",
      "E": "Keahlian menggunakan teknik pergantian tongkat secara visual sambil menoleh"
    },
    "kunci": "A",
    "pembahasan": "Pelari ke-2 berlari di lintasan lurus terpanjang (termasuk akselerasi), sedangkan pelari ke-3 harus mahir berlari di tikungan (curve running) dan terampil menerima sekaligus memberi tongkat."
  },
  {
    "id": 77,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Kesalahan fatal dalam lompat jauh yang menyebabkan hasil lompatan dinyatakan diskualifikasi (tidak sah) oleh juri adalah...",
    "opsi": {
      "A": "Mengayunkan kedua lengan ke atas saat tubuh melayang di udara",
      "B": "Ujung sepatu kaki tumpu melewati garis batas papan tolakan (plastisin) saat menolak",
      "C": "Berjalan keluar meninggalkan bak pasir melalui bagian depan setelah mendarat",
      "D": "Melakukan awalan lari dengan kecepatan penuh sejak garis awal lintasan",
      "E": "Mendarat di bak pasir dengan posisi kedua lutut mengeper ke depan"
    },
    "kunci": "B",
    "pembahasan": "Jika kaki tumpu menginjak atau melewati tepi depan papan tolakan (ditandai bekas pada papan plastisin), lompatan dinyatakan batal (foul)."
  },
  {
    "id": 78,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Pada teknik pemberian tongkat estafet cara 'downsweep' (ayunan dari atas ke bawah), posisi telapak tangan pelari penerima yang benar saat bersiap menerima tongkat adalah...",
    "opsi": {
      "A": "Menghadap ke belakang lurus sejajar dengan bahu pelari pemberi",
      "B": "Menghadap ke bawah dengan jari-jari rapat mengarah ke samping",
      "C": "Menghadap ke atas dengan ibu jari mengarah ke dalam membentuk huruf V terbalik",
      "D": "Menghadap ke atas tepat di depan dada sambil berlari mundur",
      "E": "Mengepal di samping pinggang hingga pelari pemberi menyentuh bahunya"
    },
    "kunci": "C",
    "pembahasan": "Pada teknik downsweep, penerima menjulurkan tangan ke belakang dengan telapak menghadap ke atas (ibu jari terpisah ke arah dalam) sehingga pemberi mengayunkan tongkat dari atas ke bawah ke telapak tersebut."
  },
  {
    "id": 79,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam perlombaan tolak peluru, seorang atlet berhasil menolak peluru sangat jauh ke sektor pendaratan, namun setelah peluru jatuh ia langsung keluar lingkaran melalui bagian depan garis tengah. Keputusan juri adalah...",
    "opsi": {
      "A": "Tolakan tetap sah asalkan peluru jatuh di dalam garis batas sektor tolakan",
      "B": "Atlet diberikan kesempatan mengulang tolakan satu kali tanpa mengurangi jatah percobaan",
      "C": "Jarak tolakan dikurangi satu meter sebagai sanksi pelanggaran cara keluar lingkaran",
      "D": "Tolakan dinyatakan tidak sah (diskualifikasi) karena atlet keluar lingkaran melalui bagian depan",
      "E": "Tolakan disahkan dan jarak diukur dari tepi dalam balok penahan"
    },
    "kunci": "D",
    "pembahasan": "Atlet tolak peluru wajib meninggalkan lingkaran melalui bagian belakang (separuh belakang lingkaran) setelah peluru menyentuh tanah. Keluar dari bagian depan membatalkan tolakan."
  },
  {
    "id": 80,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Faktor penentu utama jarak lompatan pada cabang lompat jauh setelah pelompat lepas dari papan tolakan adalah...",
    "opsi": {
      "A": "Banyaknya gerakan kayuhan kaki yang dilakukan selama melayang di udara",
      "B": "Kemampuan pelompat menahan napas selama berada di udara",
      "C": "Tinggi badan pelompat serta panjang rentang kedua lengannya",
      "D": "Berat badan pelompat dan kekasaran permukaan pasir di bak pendaratan",
      "E": "Kecepatan horizontal saat awalan dan sudut tolakan yang optimal"
    },
    "kunci": "E",
    "pembahasan": "Secara fisika proyektil, jarak tempuh lompatan ditentukan oleh kecepatan lepas (kombinasi kecepatan horizontal awalan dan vertikal tolakan) serta sudut tolakan (ideal sekitar 18–22 derajat)."
  },
  {
    "id": 81,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Pada nomor lari estafet 4 x 400 meter, setelah pelari pertama menyelesaikan satu putaran penuh di lintasannya masing-masing dan menyerahkan tongkat kepada pelari kedua, pelari kedua diperbolehkan masuk ke lintasan paling dalam (lintasan 1) setelah melewati...",
    "opsi": {
      "A": "Garis breakline setelah tikungan pertama pada putaran kedua",
      "B": "Zona pergantian tongkat antara pelari kedua dan ketiga",
      "C": "Garis start awal di tikungan pertama",
      "D": "Garis tengah lapangan yang sejajar dengan tribun utama",
      "E": "Tikungan terakhir sebelum memasuki garis finis"
    },
    "kunci": "A",
    "pembahasan": "Pada estafet 4 x 400 m, tiga tikungan pertama ditempuh di lintasan masing-masing (pelari 1 penuh + tikungan pertama pelari 2). Setelah melewati breakline di akhir tikungan pertama pelari 2, seluruh pelari boleh berebut masuk lintasan 1."
  },
  {
    "id": 82,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Tujuan utama gerakan pendaratan pada lompat jauh dengan menjatuhkan berat badan ke depan dan mendorong kedua lengan ke depan saat tumit menyentuh pasir adalah...",
    "opsi": {
      "A": "Mengurangi rasa sakit pada tulang ekor saat berbenturan dengan pasir",
      "B": "Mencegah tubuh jatuh terduduk ke belakang yang akan mengurangi jarak hasil pengukuran lompatan",
      "C": "Mempercepat langkah pelompat untuk segera keluar dari bak pasir",
      "D": "Mempermudah juri melihat bekas jejak kaki pertama di permukaan pasir",
      "E": "Menghindari cedera pada pergelangan tangan akibat menopang berat badan di belakang"
    },
    "kunci": "B",
    "pembahasan": "Pengukuran lompat jauh diambil dari bekas pendaratan bagian tubuh mana pun yang paling dekat dengan papan tolakan. Jika tubuh jatuh ke belakang, bekas tangan atau pantat di belakang tumitlah yang diukur."
  },
  {
    "id": 83,
    "kategori": "Atletik",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam perlombaan jalan cepat tingkat internasional, seorang atlet akan langsung didiskualifikasi apabila menerima...",
    "opsi": {
      "A": "Dua kartu merah dari juri yang sama",
      "B": "Dua peringatan lisan dari ketua wasit lapangan",
      "C": "Tiga kartu merah dari tiga juri yang berbeda",
      "D": "Satu kartu kuning dari satu juri lintasan",
      "E": "Satu kartu merah pada putaran terakhir perlombaan"
    },
    "kunci": "C",
    "pembahasan": "Sesuai regulasi World Athletics, atlet jalan cepat didiskualifikasi setelah mendapatkan 3 kartu merah (red cards) dari 3 juri jalan cepat yang berbeda."
  },
  {
    "id": 84,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Analisis biomekanika pada fase tolakan lompat tinggi gaya Fosbury Flop menunjukkan bahwa pelompat melakukan awalan melengkung (berbentuk huruf J) sebelum menolak dengan kaki luar (kaki yang lebih jauh dari mistar). Fungsi mekanis utama dari lintasan awalan melengkung tersebut adalah...",
    "opsi": {
      "A": "Memperpanjang jarak langkah terakhir sehingga pelompat tidak perlu mengayunkan lutut kaki bebas",
      "B": "Menghindari benturan bahu dengan tiang penyangga mistar saat tubuh mulai melayang ke atas",
      "C": "Memaksa titik pusat gravitasi tubuh berpindah ke sisi depan dada sebelum kaki lepas dari tanah",
      "D": "Menciptakan gaya sentrifugal yang membuat tubuh miring ke dalam sehingga memudahkan rotasi punggung melewati mistar saat menolak",
      "E": "Mengurangi kecepatan lari secara drastis agar kaki tumpu tidak terpeleset di depan tiang mistar"
    },
    "kunci": "D",
    "pembahasan": "Lintasan awalan melengkung menghasilkan kemiringan tubuh ke arah dalam (lean-in) akibat gaya sentrifugal. Saat menolak, gaya tersebut dikonversi menjadi rotasi membelakangi mistar tanpa memerlukan tenaga puntir berlebih."
  },
  {
    "id": 85,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perlombaan lari estafet 4 x 100 meter, tim A memiliki pelari ke-1 dengan catatan waktu 10,4 detik dan pelari ke-2 dengan catatan waktu 10,1 detik. Agar perpindahan tongkat terjadi pada titik kecepatan puncak keduanya di dalam zona 30 meter, tanda kontrol (check-mark) tempat pelari ke-2 mulai berlari harus ditempatkan dengan mempertimbangkan...",
    "opsi": {
      "A": "Posisi pelari ke-2 yang harus menunggu hingga pelari ke-1 menginjak garis awal zona tukar",
      "B": "Kecepatan maksimal pelari ke-3 yang sudah bersiap di tikungan berikutnya",
      "C": "Jarak aman minimal 5 meter di belakang garis masuk zona agar tongkat tidak terjatuh",
      "D": "Panjang lengan pelari ke-1 agar dapat berlari berdampingan dengan pelari ke-2 sepanjang 30 meter penuh",
      "E": "Waktu reaksi dan akselerasi awal pelari ke-2 sehingga kedua pelari mencapai kecepatan relatif yang hampir sama di bagian akhir zona tukar"
    },
    "kunci": "E",
    "pembahasan": "Check-mark diukur berdasarkan jarak yang ditempuh pelari pemberi selama pelari penerima berakselerasi dari diam hingga kecepatan optimal, sehingga tongkat berpindah mulus pada kecepatan puncak tanpa saling menabrak atau tertinggal."
  },
  {
    "id": 86,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Pada cabang tolak peluru gaya O'Brien, transisi dari fase meluncur (glide) menuju fase pelepasan (delivery) membutuhkan 'power position' di mana berat badan bertumpu pada kaki belakang yang tertekuk, pinggul berputar lebih dulu menghadap sektor tolakan sebelum bahu dan lengan mendorong peluru. Mengapa urutan rotasi pinggul-bahu-lengan ini krusial secara biomekanik?",
    "opsi": {
      "A": "Menciptakan efek cambuk (stretch-shortening cycle) pada otot torso dan dada sehingga kecepatan lepas peluru meningkat maksimal",
      "B": "Mengurangi tekanan pada sendi pergelangan tangan agar peluru tidak tergelincir ke samping",
      "C": "Menurunkan sudut pelepasan peluru menjadi di bawah 15 derajat agar peluru meluncur mendatar",
      "D": "Mengalihkan seluruh beban tolakan hanya pada kekuatan otot bisep dan trisep lengan",
      "E": "Memastikan kedua kaki tetap menempel penuh di lantai hingga peluru menyentuh tanah"
    },
    "kunci": "A",
    "pembahasan": "Pemisahan rotasi antara pinggul (yang sudah menghadap depan) dan bahu (yang masih menghadap belakang) menciptakan torsi/regangan pada otot inti dan dada, melepaskan energi elastis berantai menuju lengan penolak."
  },
  {
    "id": 87,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang atlet lompat jauh memiliki kecepatan lari awalan yang sangat baik, namun sering mengalami penurunan kecepatan pada dua langkah terakhir sebelum papan tolakan (stuttering/mencari-cari papan). Dampak negatif paling signifikan dari kebiasaan ini terhadap kualitas lompatan adalah...",
    "opsi": {
      "A": "Menurunnya kelenturan otot betis pada saat melakukan pendaratan di pasir",
      "B": "Hilangnya momentum horizontal sehingga sudut tolakan menjadi terlalu vertikal dan jarak lompatan memendek drastis",
      "C": "Meningkatnya gaya dorong ke depan secara berlebihan sehingga pelompat melampaui bak pasir",
      "D": "Terjadinya rotasi tubuh ke samping yang membuat pelompat mendarat di luar garis batas bak",
      "E": "Berubahnya gaya lompatan dari walking in the air menjadi gaya jongkok secara otomatis"
    },
    "kunci": "B",
    "pembahasan": "Langkah pendek/ragu-ragu (stuttering) menjelang papan tolakan mengerem kecepatan horizontal yang telah dibangun saat awalan, mengurangi gaya reaksi tanah saat tolakan, dan memperpendek jarak lompatan."
  },
  {
    "id": 88,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perlombaan jalan cepat jarak 20 km, seorang atlet mengalami kelelahan pada 3 km terakhir sehingga frekuensi langkahnya menurun. Jika atlet tersebut memaksakan diri memperpanjang langkah secara berlebihan dengan melempar tumit jauh ke depan pusat gravitasi tubuh, risiko pelanggaran teknis yang paling mungkin terjadi adalah...",
    "opsi": {
      "A": "Terjadinya kram otot leher akibat pandangan mata yang terlalu fokus ke garis finis",
      "B": "Terjadinya fase melayang yang terlalu lama akibat dorongan ujung jari kaki ke atas",
      "C": "Timbulnya gaya pengereman (braking force) dan kecenderungan lutut menekuk saat kontak awal dengan tanah (bent knee)",
      "D": "Berubahnya arah gerakan menjadi lari sprint karena ayunan lengan melebar keluar",
      "E": "Pelanggaran keluar jalur lintasan karena hilangnya keseimbangan pinggul"
    },
    "kunci": "C",
    "pembahasan": "Overstriding (langkah terlalu jauh ke depan pusat massa) menimbulkan gaya rem yang menghambat laju dan membuat atlet sulit mengunci sendi lutut secara lurus saat tumit mendarat (bent knee)."
  },
  {
    "id": 89,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perlombaan lari estafet 4 x 100 meter, tongkat estafet terjatuh di dalam zona pergantian saat pelari ke-2 hendak menyerahkannya kepada pelari ke-3. Peraturan resmi World Athletics mengenai cara pengambilan tongkat yang terjatuh tersebut adalah...",
    "opsi": {
      "A": "Juri lintasan akan memungut tongkat dan memberikannya kembali kepada pelari ke-3",
      "B": "Tim otomatis didiskualifikasi seketika saat tongkat menyentuh permukaan lintasan",
      "C": "Salah satu dari kedua pelari bebas mengambil tongkat asalkan tidak menggunakan tangan kiri",
      "D": "Tongkat hanya boleh diambil kembali oleh pelari yang menjatuhkannya (pelari ke-2) tanpa menghalangi pelari lintasan lain",
      "E": "Pelari ke-3 wajib mengambil tongkat tersebut karena posisi tongkat sudah berada di dalam zona pergantian"
    },
    "kunci": "D",
    "pembahasan": "Sesuai regulasi atletik, tongkat yang terjatuh wajib dipungut kembali oleh atlet yang menjatuhkannya. Ia boleh meninggalkan lintasannya untuk mengambil tongkat asalkan tidak memperpendek jarak tempuh dan tidak menghalangi pelari lain."
  },
  {
    "id": 90,
    "kategori": "Atletik",
    "tingkat": "Sulit",
    "pertanyaan": "Pada lompat tinggi gaya Fosbury Flop, setelah kepala dan bahu pelompat melewati mistar, posisi pinggul berada di titik tertinggi melengkung di atas mistar sementara tungkai bawah masih berada di sisi depan mistar. Gerakan teknis tepat waktu yang harus dilakukan agar betis dan tumit tidak menyenggol jatuh mistar adalah...",
    "opsi": {
      "A": "Menekuk kedua lutut rapat ke arah perut dan menahan napas hingga punggung menyentuh matras",
      "B": "Memutar seluruh tubuh ke arah samping seperti gerakan pada gaya guling perut (straddle)",
      "C": "Mendongakkan kepala jauh ke belakang sambil meluruskan kedua lengan lurus ke samping badan",
      "D": "Mendorong pinggul lebih tinggi ke atas sambil menurunkan kedua tumit ke arah mistar",
      "E": "Menundukkan dagu ke arah dada secara cepat sehingga pinggul turun dan kedua tungkai otomatis terangkat ke atas (flicking the legs)"
    },
    "kunci": "E",
    "pembahasan": "Setelah pinggul melewati mistar, pelompat menarik dagu ke dada (fleksi leher). Reaksi aksi-reaksi mekanis ini menurunkan tubuh bagian atas dan secara otomatis melecutkan kedua kaki naik melewati mistar."
  },
  {
    "id": 91,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Usaha pembelaan diri dalam pencak silat yang dilakukan dengan cara memindahkan sasaran dari arah serangan lawan tanpa melakukan kontak langsung disebut...",
    "opsi": {
      "A": "Elakan",
      "B": "Pukulan",
      "C": "Tendangan",
      "D": "Kuncian",
      "E": "Tangkisan"
    },
    "kunci": "A",
    "pembahasan": "Elakan adalah pembelaan dengan memindahkan posisi tubuh/sasaran dari lintasan serangan lawan tanpa kontak fisik, berbeda dengan tangkisan yang membendung serangan."
  },
  {
    "id": 92,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Teknik membendung serangan lawan dalam pencak silat dengan cara mengayunkan lengan dari arah dalam ke arah luar sejajar bahu disebut...",
    "opsi": {
      "A": "Tangkisan atas",
      "B": "Tangkisan luar",
      "C": "Tangkisan siku",
      "D": "Tangkisan dalam",
      "E": "Tangkisan bawah"
    },
    "kunci": "B",
    "pembahasan": "Tangkisan luar dilakukan dari dalam ke luar untuk membuang serangan lawan ke sisi luar tubuh pesilat."
  },
  {
    "id": 93,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Tendangan dalam pencak silat yang dilakukan dengan posisi tubuh menyamping dan perkenaan pada bagian pisau kaki (tepi luar telapak kaki) disebut...",
    "opsi": {
      "A": "Tendangan lurus (depan)",
      "B": "Tendangan gajul",
      "C": "Tendangan T",
      "D": "Tendangan sabit",
      "E": "Tendangan belakang"
    },
    "kunci": "C",
    "pembahasan": "Tendangan T dilakukan dengan tubuh menyamping membentuk huruf T dan menggunakan bagian tumit atau pisau kaki sebagai alat serang."
  },
  {
    "id": 94,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Posisi kaki yang menjadi dasar tumpuan untuk melakukan sikap pasang, serangan, maupun pembelaan dalam pencak silat disebut...",
    "opsi": {
      "A": "Tangkapan",
      "B": "Jatuhan",
      "C": "Hindaran",
      "D": "Kuda-kuda",
      "E": "Pola langkah"
    },
    "kunci": "D",
    "pembahasan": "Kuda-kuda adalah posisi menapakkan kaki untuk memperkokoh posisi tubuh agar tidak mudah dijatuhkan lawan dan siap melakukan gerak lanjutan."
  },
  {
    "id": 95,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Sasaran serangan yang sah dan menghasilkan poin dalam pertandingan pencak silat kategori tanding adalah bagian tubuh...",
    "opsi": {
      "A": "Kepala dan leher",
      "B": "Wajah bagian depan dan tengkuk",
      "C": "Telapak kaki dan ujung jari tangan",
      "D": "Kemaluan dan persendian lutut",
      "E": "Dada, perut, punggung, dan pinggang (togok)"
    },
    "kunci": "E",
    "pembahasan": "Dalam kategori tanding pencak silat, bagian tubuh yang sah menjadi sasaran adalah togok (dada, perut, rusuk kiri-kanan, dan punggung), sedangkan kepala, leher, dan kemaluan terlarang."
  },
  {
    "id": 96,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Pukulan dalam pencak silat yang dilancarkan lurus ke depan dengan sasaran dada lawan dan posisi telapak tangan mengepal telungkup disebut...",
    "opsi": {
      "A": "Pukulan lurus (depan)",
      "B": "Pukulan melingkar",
      "C": "Pukulan bandul (sengkol)",
      "D": "Pukulan tebak",
      "E": "Pukulan pedang"
    },
    "kunci": "A",
    "pembahasan": "Pukulan lurus/depan dilakukan dengan lintasan lurus ke depan mengarah ke ulu hati/dada lawan dengan bahu yang ikut mendorong ke depan."
  },
  {
    "id": 97,
    "kategori": "Pencak Silat",
    "tingkat": "Mudah",
    "pertanyaan": "Teknik menjatuhkan lawan dalam pencak silat dengan cara menyapu kaki tumpu lawan dari arah bawah disebut...",
    "opsi": {
      "A": "Guntingan",
      "B": "Sapuan",
      "C": "Bantingan",
      "D": "Hindaran",
      "E": "Tangkisan"
    },
    "kunci": "B",
    "pembahasan": "Sapuan adalah teknik serangan bawah menggunakan kaki untuk menyapu kaki tumpu lawan sehingga lawan kehilangan keseimbangan dan terjatuh."
  },
  {
    "id": 98,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam pertandingan pencak silat kategori tanding, seorang pesilat berhasil menangkap tendangan lawan, kemudian langsung menyapu kaki tumpu lawan hingga lawan terjatuh sempurna di matras. Perolehan nilai untuk teknik jatuhan yang sah tersebut berdasarkan peraturan pertandingan IPSI/PERSILAT adalah...",
    "opsi": {
      "A": "1 poin",
      "B": "4 poin",
      "C": "3 poin",
      "D": "2 poin",
      "E": "5 poin"
    },
    "kunci": "C",
    "pembahasan": "Sesuai peraturan pertandingan pencak silat kategori tanding: pukulan masuk bernilai 1 poin, tendangan masuk bernilai 2 poin, dan teknik jatuhan yang sah bernilai 3 poin."
  },
  {
    "id": 99,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Ketika lawan melancarkan tendangan lurus ke arah perut, pesilat melakukan elakan bawah dengan cara merendahkan tubuh dan menekuk kedua lutut tanpa memindahkan telapak kaki dari tempat semula. Keunggulan taktis dari pembelaan ini adalah...",
    "opsi": {
      "A": "Pesilat memperoleh tambahan 2 poin karena berhasil menghindari serangan tanpa menyentuh lawan",
      "B": "Pesilat terhindar dari kewajiban melakukan kuda-kuda sepanjang sisa babak",
      "C": "Serangan lawan akan memantul kembali dan mengenai wajah lawan sendiri",
      "D": "Pesilat dapat langsung melancarkan serangan balik berupa sapuan bawah atau pukulan bandul",
      "E": "Lawan otomatis mendapatkan peringatan karena tendangannya meleset di atas kepala"
    },
    "kunci": "D",
    "pembahasan": "Elakan bawah menjaga jarak tetap dekat dan pusat gravitasi rendah sehingga pesilat langsung berada pada posisi ideal untuk melancarkan sapuan bawah atau serangan balik cepat."
  },
  {
    "id": 100,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan mendasar antara teknik 'hindaran' dan 'elakan' dalam pencak silat terletak pada...",
    "opsi": {
      "A": "Posisi tubuh yang harus selalu membelakangi lawan saat melakukan hindaran",
      "B": "Kontak fisik yang wajib dilakukan dengan lengan pada hindaran",
      "C": "Arah pandangan mata yang harus menunduk pada elakan dan menengadah pada hindaran",
      "D": "Penggunaan senjata tradisional saat menghadapi serangan lawan",
      "E": "Perpindahan posisi kaki (melangkah) pada hindaran, sedangkan elakan dilakukan tanpa memindahkan tumpuan kaki"
    },
    "kunci": "E",
    "pembahasan": "Hindaran dilakukan dengan memindahkan kaki/posisi tubuh menjauhi lintasan serangan (melangkah/geser), sedangkan elakan memindahkan sasaran tubuh dengan tumpuan kaki tetap di tempat."
  },
  {
    "id": 101,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Pada saat lawan melakukan serangan pukulan lurus dengan tangan kanan ke arah dada, pesilat melakukan tangkisan luar menggunakan lengan kiri, diikuti dengan langkah maju kaki kanan ke sisi luar kuda-kuda lawan. Strategi ini bertujuan untuk...",
    "opsi": {
      "A": "Membuka ruang pertahanan samping/punggung lawan sekaligus mengunci pergerakan tangan kanan lawan",
      "B": "Mempersiapkan diri untuk melakukan lompatan ke belakang keluar gelanggang",
      "C": "Memaksa wasit menghentikan pertandingan karena jarak kedua pesilat terlalu dekat",
      "D": "Menghindari kontak fisik agar stamina tetap terjaga hingga babak ketiga",
      "E": "Memberikan kesempatan bagi lawan untuk memukul dengan tangan kirinya secara leluasa"
    },
    "kunci": "A",
    "pembahasan": "Menangkis ke arah luar sambil melangkah ke sisi luar kuda-kuda lawan membuat posisi pesilat berada di sudut buta (blind spot) lawan dan membuka sasaran punggung/rusuk untuk serangan balik."
  },
  {
    "id": 102,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Pola langkah 'segitiga' dan 'ladam' (tapal kuda) dalam pencak silat sangat efektif diterapkan dalam strategi bertanding karena...",
    "opsi": {
      "A": "Menjamin pesilat selalu berada tepat di titik tengah gelanggang pertandingan",
      "B": "Memudahkan pesilat bergerak mengubah sudut serangan dan keluar dari garis lurus serangan lawan",
      "C": "Menghalangi pergerakan wasit saat memantau jatuhnya pesilat di sudut matras",
      "D": "Mengurangi kebutuhan penggunaan kuda-kuda tengah maupun kuda-kuda samping",
      "E": "Membuat gerakan pesilat terlihat lebih indah sehingga mendapat poin seni dalam kategori tanding"
    },
    "kunci": "B",
    "pembahasan": "Pola langkah segitiga dan ladam melatih perpindahan arah secara diagonal dan melingkar sehingga pesilat tidak menjadi sasaran statis pada garis lurus."
  },
  {
    "id": 103,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam kategori tanding pencak silat, apabila seorang pesilat melakukan serangan tendangan yang mengenai bagian wajah/kepala lawan secara tidak sengaja hingga lawan terjatuh, keputusan wasit adalah...",
    "opsi": {
      "A": "Memberikan nilai 3 poin untuk teknik jatuhan yang sempurna",
      "B": "Melanjutkan pertandingan tanpa menghentikan waktu karena wajah termasuk sasaran sah",
      "C": "Menghentikan pertandingan sementara, memeriksa kondisi lawan, dan memberikan teguran/peringatan kepada penendang",
      "D": "Langsung mendiskualifikasi pesilat yang terkena tendangan karena gagal menangkis",
      "E": "Memberikan nilai 2 poin kepada penendang karena lawan berhasil dijatuhkan"
    },
    "kunci": "C",
    "pembahasan": "Kepala dan wajah adalah daerah terlarang dalam pencak silat tanding. Serangan yang mengenai area terlarang adalah pelanggaran dan dijatuhi sanksi teguran/peringatan sesuai tingkat pelanggarannya."
  },
  {
    "id": 104,
    "kategori": "Pencak Silat",
    "tingkat": "Menengah",
    "pertanyaan": "Teknik 'guntingan' dalam pencak silat dilakukan dengan cara...",
    "opsi": {
      "A": "Melompat melewati kepala lawan saat lawan melakukan serangan sapuan bawah",
      "B": "Menyapu pergelangan kaki lawan menggunakan telapak tangan dari arah samping",
      "C": "Melancarkan dua pukulan lurus secara bersamaan ke arah bahu kiri dan kanan lawan",
      "D": "Menjepit tungkai atau pinggang lawan menggunakan kedua kaki sambil menjatuhkan diri hingga lawan terbanting",
      "E": "Menahan serangan tendangan lawan menggunakan kedua lengan yang disilangkan di depan dada"
    },
    "kunci": "D",
    "pembahasan": "Guntingan adalah teknik menjatuhkan lawan dengan menjepit bagian kaki atau tubuh lawan menggunakan kedua tungkai secara menyilang (seperti gunting) lalu memutar badan."
  },
  {
    "id": 105,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan skenario pertandingan pencak silat berikut: Pesilat sudut merah memiliki keunggulan postur tinggi dan jangkauan tendangan panjang, sehingga ia mendominasi serangan dari jarak jauh menggunakan tendangan sabit dan tendangan T. Pesilat sudut biru bertubuh lebih pendek dan kalah jangkauan. Strategi taktis terbaik yang harus diterapkan pesilat sudut biru untuk membalikkan keadaan adalah...",
    "opsi": {
      "A": "Terus bergerak mundur mengitari tepi gelanggang agar tendangan lawan tidak mengenai sasaran hingga waktu habis",
      "B": "Mengandalkan tangkisan lengan secara pasif di tempat tanpa melakukan perpindahan pola langkah",
      "C": "Melakukan serangan sapuan bawah dari jarak dua meter sebelum lawan mengangkat kakinya",
      "D": "Tetap bertahan di jarak jauh sambil membalas setiap tendangan dengan tendangan lurus",
      "E": "Memotong jarak (closing the distance) saat lawan bersiap menendang, melakukan tangkapan/elakan masuk, lalu melancarkan serangan jarak dekat dan teknik jatuhan"
    },
    "kunci": "E",
    "pembahasan": "Petarung jarak dekat harus menutup ruang (closing the distance) agar tendangan panjang lawan tidak memiliki ruang ayun maksimal, lalu memanfaatkan tangkapan kaki atau clinch untuk menjatuhkan lawan (3 poin)."
  },
  {
    "id": 106,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam pertandingan pencak silat kategori tanding dengan peraturan terkini (peraturan baru PERSILAT/IPSI), teknik 'tarikan' dan 'bantingan' diperbolehkan dengan batasan tertentu. Apabila pesilat A menangkap tendangan pesilat B, kemudian pesilat A melakukan proses bantingan namun gagal menjatuhkan pesilat B dalam batas waktu yang ditentukan wasit, tindakan wasit yang tepat adalah...",
    "opsi": {
      "A": "Memberikan aba-aba 'henti' (berhenti) setelah 5 detik tanpa hasil jatuhan dan tidak memberikan poin kepada kedua pesilat",
      "B": "Memberikan 3 poin kepada pesilat B karena berhasil mempertahankan keseimbangan tubuhnya",
      "C": "Menjatuhkan hukuman peringatan kepada pesilat A karena dilarang menangkap kaki lawan",
      "D": "Membiarkan kedua pesilat bergulat di lantai selama 30 detik hingga salah satu menyerah",
      "E": "Memberikan 1 poin kepada pesilat A karena berhasil menangkap kaki lawan dengan sempurna"
    },
    "kunci": "A",
    "pembahasan": "Dalam aturan baru pencak silat, tangkapan/tarikan untuk proses bantingan diberi batas waktu (maksimal sekitar 5 detik). Jika tidak menghasilkan jatuhan yang sah, wasit menghentikan laga tanpa poin."
  },
  {
    "id": 107,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Analisis biomekanika pada tendangan sabit (tendangan melingkar) dalam pencak silat menunjukkan bahwa tenaga ledak dan kecepatan maksimal pada punggung kaki tercapai apabila...",
    "opsi": {
      "A": "Kaki tumpu tetap terkunci menghadap lurus ke depan tanpa berputar agar keseimbangan tetap terjaga",
      "B": "Kaki tumpu berputar (pivot) ke arah luar bersamaan dengan rotasi pinggul ke arah sasaran sehingga garis gaya sejajar dengan target",
      "C": "Lutut kaki penendang diluruskan sejak awal sebelum kaki diangkat dari permukaan matras",
      "D": "Kedua lengan diturunkan lurus ke samping paha untuk mengurangi hambatan udara",
      "E": "Tubuh dicondongkan jauh ke depan ke arah lawan saat punggung kaki mengenai sasaran"
    },
    "kunci": "B",
    "pembahasan": "Poros kaki tumpu (pivot) yang berputar membuka pinggul sehingga otot-otot inti dan paha dapat melepaskan torsi penuh ke arah sasaran, sekaligus mencegah cedera puntir pada lutut kaki tumpu."
  },
  {
    "id": 108,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam kategori seni tunggal baku pencak silat, penilaian dewan juri tidak hanya didasarkan pada kebenaran urutan jurus (tangan kosong, golok, dan toya), tetapi juga aspek 'kemantapan, penghayatan, dan stamina'. Indikator teknis utama yang menunjukkan aspek 'kemantapan' seorang pesilat adalah...",
    "opsi": {
      "A": "Kemampuan memodifikasi urutan jurus baku sesuai dengan kreativitas gerak pribadi pesilat",
      "B": "Kecepatan gerakan yang konstan dari awal hingga akhir tanpa adanya variasi irama lambat dan cepat",
      "C": "Kekokohan kuda-kuda tanpa goyah, ketajaman fokus pandangan mata, serta ketegasan hentakan gerak di setiap akhir jurus",
      "D": "Volume suara teriakan yang sangat keras setiap kali melakukan perpindahan pola langkah",
      "E": "Ketepatan waktu penyelesaian seluruh rangkaian jurus tepat pada menit ke-3 dengan selisih nol detik"
    },
    "kunci": "C",
    "pembahasan": "Kemantapan (firmness) dalam kategori seni dinilai dari keseimbangan/kekokohan kuda-kuda (tidak goyah), ketegasan power gerak, fokus pandangan, serta kontrol senjata."
  },
  {
    "id": 109,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang pesilat mengalami kondisi di mana lawan sering melakukan serangan balik cepat (counter-attack) menggunakan pukulan lurus setiap kali ia melancarkan tendangan sabit yang gagal mengenai sasaran. Penyebab teknis utama kerentanan tersebut dan solusinya adalah...",
    "opsi": {
      "A": "Terlalu kuatnya tolakan kaki tumpu ke atas; solusinya mengurangi tenaga tendangan hingga setengah kekuatan",
      "B": "Jarak awalan yang terlalu dekat dengan lawan; solusinya selalu melompat mundur sebelum mengangkat kaki",
      "C": "Penggunaan kuda-kuda belakang sebelum menendang; solusinya mengganti seluruh awalan tendangan dengan posisi berdiri tegak",
      "D": "Terlambatnya menarik kembali kaki penendang (retraction) dan turunnya posisi tangan penjaga (guard) saat menendang; solusinya mempercepat tarikan lutut dan menjaga tangan tetap melindungi dada/rahang",
      "E": "Arah pandangan yang terlalu fokus pada sasaran perut lawan; solusinya menundukkan kepala melihat matras saat menendang"
    },
    "kunci": "D",
    "pembahasan": "Banyak pesilat menurunkan tangan untuk menyeimbangkan tendangan dan membiarkan kaki jatuh lambat ke depan (over-committing), membuka jalur serangan balik lurus. Retraction cepat dan guard rapat menutup celah ini."
  },
  {
    "id": 110,
    "kategori": "Pencak Silat",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam pertandingan pencak silat kategori tanding, pesilat A telah mendapatkan Teguran I dan Teguran II pada babak kedua. Pada babak ketiga, pesilat A kembali melakukan pelanggaran ringan berupa keluar dari garis batas gelanggang secara sengaja untuk menghindari serangan lawan. Akumulasi hukuman yang diterima pesilat A adalah...",
    "opsi": {
      "A": "Teguran II ulang tanpa adanya pengurangan poin pada papan skor",
      "B": "Langsung diskualifikasi karena melakukan pelanggaran di babak terakhir",
      "C": "Teguran III dengan pengurangan nilai sebesar 1 poin",
      "D": "Peringatan II dengan pengurangan nilai sebesar 10 poin",
      "E": "Peringatan I dengan pengurangan nilai sebesar 5 poin"
    },
    "kunci": "E",
    "pembahasan": "Dalam hierarki sanksi pencak silat, setelah Teguran I dan Teguran II dalam satu babak atau akumulasi sesuai aturan, pelanggaran berikutnya naik tingkat menjadi Peringatan I (pengurangan 5 poin)."
  },
  {
    "id": 111,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Kemampuan seseorang untuk melakukan aktivitas sehari-hari secara efisien tanpa mengalami kelelahan yang berarti dan masih memiliki cadangan tenaga untuk mengisi waktu luang disebut...",
    "opsi": {
      "A": "Kebugaran jasmani",
      "B": "Daya ledak",
      "C": "Keseimbangan statis",
      "D": "Kekuatan otot",
      "E": "Kelentukan tubuh"
    },
    "kunci": "A",
    "pembahasan": "Definisi baku kebugaran jasmani (physical fitness) adalah kesanggupan tubuh melakukan penyesuaian terhadap pembebasan fisik tanpa menimbulkan kelelahan berlebihan."
  },
  {
    "id": 112,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Bentuk latihan kebugaran jasmani yang bertujuan utama untuk meningkatkan kekuatan dan daya tahan otot lengan, bahu, serta dada adalah...",
    "opsi": {
      "A": "Shuttle run",
      "B": "Push-up",
      "C": "Squat jump",
      "D": "Back-up",
      "E": "Sit-up"
    },
    "kunci": "B",
    "pembahasan": "Push-up melibatkan kontraksi otot pectoralis major (dada), deltoid anterior (bahu), dan triceps brachii (lengan)."
  },
  {
    "id": 113,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Kemampuan seseorang untuk mengubah arah gerak tubuh dengan cepat dan tepat tanpa kehilangan keseimbangan disebut...",
    "opsi": {
      "A": "Kekuatan (strength)",
      "B": "Koordinasi (coordination)",
      "C": "Kelincahan (agility)",
      "D": "Kecepatan (speed)",
      "E": "Kelentukan (flexibility)"
    },
    "kunci": "C",
    "pembahasan": "Kelincahan (agility) adalah kombinasi kecepatan dan koordinasi untuk mengubah posisi atau arah gerakan secara tiba-tiba dengan tetap terkendali."
  },
  {
    "id": 114,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Latihan lari bolak-balik secepat-cepatnya menempuh jarak 4 hingga 5 meter sebanyak beberapa kali pengulangan disebut...",
    "opsi": {
      "A": "Interval training",
      "B": "Fartlek",
      "C": "Cross country",
      "D": "Shuttle run",
      "E": "Zig-zag run"
    },
    "kunci": "D",
    "pembahasan": "Shuttle run (lari bolak-balik) adalah bentuk latihan spesifik untuk melatih kelincahan dan akselerasi-deselerasi."
  },
  {
    "id": 115,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Komponen kebugaran jasmani yang berkaitan dengan kemampuan jantung, paru-paru, dan pembuluh darah dalam menyuplai oksigen ke seluruh jaringan tubuh selama aktivitas berlangsung lama disebut...",
    "opsi": {
      "A": "Komposisi tubuh (body composition)",
      "B": "Kecepatan reaksi (reaction time)",
      "C": "Kekuatan maksimal (maximal strength)",
      "D": "Keseimbangan dinamis (dynamic balance)",
      "E": "Daya tahan kardiorespirasi (cardiorespiratory endurance)"
    },
    "kunci": "E",
    "pembahasan": "Daya tahan kardiorespirasi (sering diukur melalui VO2 Max) adalah kemampuan sistem jantung-paru memasok oksigen untuk kerja aerobik jangka panjang."
  },
  {
    "id": 116,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan sit-up dan plank dalam program latihan kebugaran jasmani berfungsi utama untuk melatih otot bagian...",
    "opsi": {
      "A": "Perut dan inti tubuh (core)",
      "B": "Lengan bawah dan pergelangan tangan",
      "C": "Telapak kaki dan pergelangan kaki",
      "D": "Betis dan paha belakang",
      "E": "Leher dan bahu bagian atas"
    },
    "kunci": "A",
    "pembahasan": "Sit-up melatih otot rectus abdominis secara dinamis, sedangkan plank melatih stabilitas otot inti (core) secara isometrik."
  },
  {
    "id": 117,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Metode latihan daya tahan yang berasal dari Swedia dengan arti 'bermain-main dengan kecepatan' (kombinasi lari lambat, sedang, dan cepat di alam terbuka) disebut...",
    "opsi": {
      "A": "Isometric training",
      "B": "Fartlek",
      "C": "Circuit training",
      "D": "Plyometrics",
      "E": "Weight training"
    },
    "kunci": "B",
    "pembahasan": "Fartlek (speed play) adalah variasi latihan daya tahan aerobik dan anaerobik dengan mengubah-ubah tempo kecepatan lari di berbagai medan."
  },
  {
    "id": 118,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Kemampuan sendi-sendi tubuh untuk melakukan gerakan dalam ruang gerak yang seluas-luasnya tanpa mengalami cedera disebut...",
    "opsi": {
      "A": "Keseimbangan (balance)",
      "B": "Stamina",
      "C": "Kelentukan (flexibility)",
      "D": "Daya ledak (power)",
      "E": "Ketepatan (accuracy)"
    },
    "kunci": "C",
    "pembahasan": "Kelentukan (flexibility) ditentukan oleh elastisitas otot, tendon, dan ligamen di sekitar persendian."
  },
  {
    "id": 119,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Mudah",
    "pertanyaan": "Latihan squat thrust (burpees) merupakan bentuk latihan yang efektif untuk melatih...",
    "opsi": {
      "A": "Keseimbangan statis dengan berdiri menggunakan satu kaki",
      "B": "Kelentukan tulang belakang ke arah belakang secara pasif",
      "C": "Kecepatan reaksi mata terhadap rangsangan cahaya",
      "D": "Kombinasi kekuatan otot tubuh bagian atas, bawah, serta daya tahan kardiovaskular",
      "E": "Kelentukan pergelangan kaki saja"
    },
    "kunci": "D",
    "pembahasan": "Burpees menggabungkan gerakan squat, plank/push-up, dan lompatan vertikal sehingga melatih hampir seluruh kelompok otot utama sekaligus memacu denyut jantung."
  },
  {
    "id": 120,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Seorang siswa SMA berusia 17 tahun ingin meningkatkan kebugaran kardiorespirasinya melalui latihan lari aerobik. Jika zona latihan efektif ditetapkan pada intensitas 70% hingga 85% dari Denyut Nadi Maksimal (DNM), maka rentang denyut nadi latihan yang harus dicapainya adalah...",
    "opsi": {
      "A": "80 – 110 denyut per menit",
      "B": "100 – 120 denyut per menit",
      "C": "195 – 215 denyut per menit",
      "D": "180 – 203 denyut per menit",
      "E": "142 – 173 denyut per menit"
    },
    "kunci": "E",
    "pembahasan": "DNM = 220 - Usia = 220 - 17 = 203 bpm. Batas bawah (70% x 203 = 142,1 bpm) dan batas atas (85% x 203 = 172,55 ≈ 173 bpm)."
  },
  {
    "id": 121,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Sistem latihan 'Circuit Training' (latihan sirkuit) dirancang dengan menyusun 6 hingga 12 pos latihan berbeda yang dikerjakan secara berurutan dengan waktu istirahat minimal antar-pos. Keunggulan utama metode ini adalah...",
    "opsi": {
      "A": "Mampu mengembangkan berbagai komponen kebugaran (kekuatan, daya tahan otot, dan kardiovaskular) secara simultan dalam waktu efisien",
      "B": "Khusus diperuntukkan bagi atlet angkat besi kelas berat sebelum pertandingan",
      "C": "Hanya melatih satu kelompok otot kecil secara terisolasi dalam waktu dua jam",
      "D": "Menghilangkan risiko kelelahan otot meskipun dilakukan dengan beban maksimal setiap hari",
      "E": "Tidak memerlukan pemanasan maupun pendinginan karena intensitasnya selalu sangat rendah"
    },
    "kunci": "A",
    "pembahasan": "Circuit training memadukan latihan beban/kekuatan dengan perpindahan cepat antar-pos sehingga denyut jantung tetap terjaga di zona aerobik-anaerobik sekaligus melatih kekuatan otot."
  },
  {
    "id": 122,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Prinsip latihan 'Overload' (beban berlebih) dalam penyusunan program kebugaran jasmani memiliki makna bahwa...",
    "opsi": {
      "A": "Latihan harus dilakukan hingga atlet mengalami cedera otot agar terjadi pemulihan",
      "B": "Beban latihan harus ditingkatkan secara bertahap melampaui ambang batas kebiasaan tubuh agar terjadi adaptasi fisiologis",
      "C": "Setiap sesi latihan wajib menggunakan beban maksimal 100% dari kemampuan atlet sejak hari pertama",
      "D": "Frekuensi latihan harus dilakukan dua kali sehari tanpa adanya hari istirahat (rest day)",
      "E": "Jenis latihan harus diganti total setiap hari tanpa mengulang gerakan yang sama"
    },
    "kunci": "B",
    "pembahasan": "Prinsip overload menyatakan bahwa tubuh hanya akan beradaptasi menjadi lebih kuat/bugar jika diberikan stimulus beban yang sedikit lebih tinggi daripada beban yang biasa diterimanya."
  },
  {
    "id": 123,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan mendasar antara latihan kontraksi otot 'isometrik' dan 'isotonik' dalam latihan kekuatan adalah...",
    "opsi": {
      "A": "Pada isometrik terjadi pemanjangan dan pemendekan otot disertai gerakan sendi, sedangkan pada isotonik panjang otot tetap",
      "B": "Latihan isometrik tidak memerlukan suplai energi ATP selama kontraksi berlangsung",
      "C": "Pada isometrik otot berkontraksi menahan beban tanpa terjadi perubahan panjang otot maupun gerakan sendi (misal wall sit/plank), sedangkan pada isotonik terjadi gerakan sendi (misal push-up/squat)",
      "D": "Latihan isotonik hanya melatih serabut otot merah, sedangkan isometrik hanya melatih serabut otot putih",
      "E": "Latihan isometrik selalu menggunakan alat beban eksternal yang berat, sedangkan isotonik hanya menggunakan berat badan sendiri"
    },
    "kunci": "C",
    "pembahasan": "Isometrik = tegangan otot meningkat tanpa perubahan panjang otot/sudut sendi (contoh: plank, wall sit). Isotonik = tegangan otot menggerakkan beban dengan perubahan panjang otot (konsentrik & eksentrik)."
  },
  {
    "id": 124,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Seorang pelari jarak jauh rutin melakukan latihan kardio selama 6 bulan, namun kemudian berhenti berlatih total selama 2 bulan karena cedera. Akibatnya, kapasitas VO2 Max dan massa ototnya menurun kembali. Fenomena ini dalam ilmu kepelatihan olahraga dikenal sebagai prinsip...",
    "opsi": {
      "A": "Periodization (periodisasi)",
      "B": "Individuality (individualitas)",
      "C": "Specificity (kekhususan)",
      "D": "Reversibility (kembali asal / detraining)",
      "E": "Overcompensation (superkompensasi)"
    },
    "kunci": "D",
    "pembahasan": "Prinsip reversibility ('use it or lose it') menjelaskan bahwa adaptasi kebugaran yang telah dicapai akan berangsur hilang apabila latihan dihentikan dalam jangka waktu tertentu."
  },
  {
    "id": 125,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam tes kebugaran jasmani (seperti Tes Kebugaran Jasmani Indonesia / TKJI untuk remaja usia 16-19 tahun), item tes yang digunakan untuk mengukur daya ledak (explosive power) otot tungkai adalah...",
    "opsi": {
      "A": "Lari cepat 60 meter",
      "B": "Lari jarak sedang 1200 meter",
      "C": "Gantung angkat tubuh (pull-up)",
      "D": "Baring duduk (sit-up) 60 detik",
      "E": "Loncat tegak (vertical jump)"
    },
    "kunci": "E",
    "pembahasan": "Loncat tegak (vertical jump) mengukur selisih tinggi raihan loncatan dengan raihan berdiri untuk mengetahui daya ledak otot tungkai."
  },
  {
    "id": 126,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Latihan 'plyometrics' (seperti box jump dan bounding) sangat efektif untuk meningkatkan komponen daya ledak (power) karena memanfaatkan mekanisme fisiologis berupa...",
    "opsi": {
      "A": "Peregangan otot secara cepat (fase eksentrik) yang segera diikuti kontraksi memendek secara eksplosif (fase konsentrik)",
      "B": "Penahanan kontraksi otot pada sudut 90 derajat selama lebih dari dua menit tanpa bergerak",
      "C": "Peregangan statis pasif pada otot hamstring hingga mencapai ambang batas rasa nyeri",
      "D": "Pengurangan suplai oksigen ke otot tungkai melalui lari jarak jauh bertempo lambat",
      "E": "Relaksasi penuh seluruh serabut saraf motorik sebelum melakukan tolakan"
    },
    "kunci": "A",
    "pembahasan": "Plyometrics memanfaatkan Stretch-Shortening Cycle (SSC): otot diregangkan cepat (menyimpan energi elastis dan memicu refleks regang) lalu langsung berkontraksi eksplosif."
  },
  {
    "id": 127,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Apabila tujuan utama program latihan beban (weight training) seorang atlet adalah meningkatkan 'daya tahan otot' (muscular endurance) dan bukan pembesaran massa otot (hypertrophy) maupun kekuatan maksimal, maka pengaturan dosis beban dan repetisi yang paling tepat adalah...",
    "opsi": {
      "A": "Beban maksimal (100% 1-RM) dilakukan satu kali setiap minggu tanpa pemanasan",
      "B": "Beban ringan hingga sedang (40–60% 1-RM) dengan repetisi tinggi (15–25 repetisi) dan istirahat singkat",
      "C": "Tanpa beban dengan gerakan sangat lambat sebanyak 3 repetisi per set",
      "D": "Beban berat (85–95% 1-RM) dengan repetisi rendah (1–5 repetisi) dan istirahat lama",
      "E": "Beban sedang (70–80% 1-RM) dengan repetisi sangat rendah (2–3 repetisi) dan istirahat 5 menit"
    },
    "kunci": "B",
    "pembahasan": "Daya tahan otot dilatih menggunakan beban ringan-sedang (40-60% 1-RM) dengan jumlah pengulangan tinggi (15-25+ repetisi) dan jeda istirahat antar-set yang singkat (30-45 detik)."
  },
  {
    "id": 128,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Menengah",
    "pertanyaan": "Tahap pendinginan (cooling down) berupa jalan santai dan peregangan statis setelah melakukan latihan fisik intensitas tinggi sangat penting dilakukan untuk...",
    "opsi": {
      "A": "Meningkatkan suhu inti tubuh agar otot tetap berkontraksi keras selama tidur",
      "B": "Meningkatkan denyut jantung secara mendadak agar jantung tidak berhenti berdetak",
      "C": "Membantu memperlancar aliran balik darah vena ke jantung (mencegah blood pooling) serta mempercepat pembersihan asam laktat",
      "D": "Menggantikan cairan elektrolit yang hilang melalui keringat secara langsung",
      "E": "Memicu produksi hormon adrenalin secara maksimal sebelum tubuh beristirahat"
    },
    "kunci": "C",
    "pembahasan": "Berhenti mendadak setelah olahraga berat menyebabkan darah menumpuk di ekstremitas bawah (blood pooling) sehingga memicu pusing/pingsan. Cooling down menjaga pompa otot tetap mengembalikan darah ke jantung."
  },
  {
    "id": 129,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan kasus berikut: Seorang atlet bulu tangkis mengeluhkan performa pukulan smash dan kecepatan geraknya justru menurun drastis dalam 3 minggu terakhir, disertai gangguan tidur, denyut nadi istirahat pagi hari yang meningkat 12 denyut/menit di atas normal, serta mudah tersinggung. Padahal, ia menambah porsi latihannya menjadi 2 kali lipat tanpa mengurangi intensitas. Diagnosis fisiologis paling tepat terhadap kondisi atlet tersebut adalah...",
    "opsi": {
      "A": "Adaptasi superkompensasi yang menandakan tubuh siap menghadapi pertandingan puncak",
      "B": "Efek detraining karena jenis latihan yang dipilih terlalu ringan bagi sistem kardiovaskular",
      "C": "Reaksi normal dari prinsip specificity yang akan hilang dengan menambah beban latihan lagi",
      "D": "Sindrom Overtraining akibat ketidakseimbangan antara beban latihan berlebih dan waktu pemulihan (recovery) yang tidak memadai",
      "E": "Peningkatan kapasitas VO2 Max secara mendadak yang memengaruhi sistem saraf pusat"
    },
    "kunci": "D",
    "pembahasan": "Penurunan performa kronis, insomnia, iritabilitas, dan kenaikan denyut nadi istirahat (resting heart rate) merupakan gejala klasik Overtraining Syndrome akibat defisit pemulihan."
  },
  {
    "id": 130,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perencanaan latihan fisik menggunakan konsep FITT (Frequency, Intensity, Time, Type), seorang pelatih ingin meningkatkan kapasitas sistem energi 'anaerobik laktasid' (glikolisis anaerobik) bagi pelari 400 meter melalui interval training. Desain parameter latihan yang paling sesuai dengan tujuan fisiologis tersebut adalah...",
    "opsi": {
      "A": "Sprint sangat pendek 20 meter dengan intensitas 100% selama 3 detik dan istirahat penuh 5 menit",
      "B": "Latihan kelentukan statis pada otot tungkai dengan durasi tahanan 30 detik per posisi",
      "C": "Jalan cepat santai selama 45 menit di lintasan datar dengan intensitas 50% DNM",
      "D": "Lari lari jarak jauh selama 60 menit dengan intensitas 65% DNM tanpa jeda istirahat",
      "E": "Sprint jarak 200–300 meter dengan intensitas 85–95% kecepatan maksimal, durasi kerja 30–60 detik, dan rasio kerja-istirahat 1:2 atau 1:3"
    },
    "kunci": "E",
    "pembahasan": "Sistem anaerobik laktasid dominan pada aktivitas intensitas tinggi berdurasi 30–90 detik (seperti lari 400 m). Interval 200-300 m intensitas tinggi dengan istirahat tidak penuh (rasio 1:2/1:3) melatih toleransi tubuh terhadap akumulasi laktat."
  },
  {
    "id": 131,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang siswa memiliki berat badan 84 kg dan tinggi badan 170 cm (IMT = 29,06 kg/m²). Ia berencana menurunkan berat badan secara sehat dan aman tanpa mengalami cedera sendi lutut. Pilihan kombinasi program latihan awal yang paling rasional secara fisiologis dan biomekanis adalah...",
    "opsi": {
      "A": "Kombinasi latihan aerobik low-impact (seperti berenang, sepeda statis, atau jalan cepat) dengan latihan kekuatan otot inti dan tungkai",
      "B": "Melakukan lari maraton 21 km pada minggu pertama latihan untuk menciptakan defisit kalori besar",
      "C": "Fokus hanya pada latihan sit-up 500 kali sehari untuk membakar lemak di area perut secara lokal (spot reduction)",
      "D": "Melakukan puasa total tanpa minum air putih selama latihan beban maksimal setiap pagi",
      "E": "Melakukan latihan plyometrics box jump tinggi dan lari sprint menuruni bukit curam setiap hari"
    },
    "kunci": "A",
    "pembahasan": "Individu dengan obesitas memiliki beban mekanis tinggi pada sendi lutut/pergelangan kaki. Aktivitas low-impact membakar kalori secara aman tanpa benturan sendi berlebih, sementara latihan beban menjaga massa otot dan laju metabolisme basal (serta membantah mitos spot reduction)."
  },
  {
    "id": 132,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Konsep 'Superkompensasi' menjelaskan siklus adaptasi tubuh terhadap stimulus latihan. Jika seorang atlet memberikan stimulus latihan berat berikutnya terlalu cepat (saat tubuh masih berada pada fase kelelahan akut sebelum mencapai garis dasar pemulihan), dampak jangka panjang yang akan terjadi adalah...",
    "opsi": {
      "A": "Cadangan glikogen otot dan hati akan terisi penuh secara otomatis dalam waktu kurang dari satu jam",
      "B": "Kurva kebugaran akan terus menurun secara progresif menuju kondisi overreaching fungsional negatif hingga overtraining",
      "C": "Otot akan mengalami hipertrofi maksimal tanpa memerlukan asupan protein tambahan",
      "D": "Peningkatan performa atlet akan melonjak dua kali lipat lebih cepat dibandingkan jadwal pemulihan normal",
      "E": "Sistem saraf parasimpatis akan mendominasi dan meningkatkan kualitas tidur secara instan"
    },
    "kunci": "B",
    "pembahasan": "Superkompensasi terjadi hanya jika beban berikutnya diberikan pada puncak pemulihan. Jika diberikan saat masih kelelahan, titik dasar kebugaran terus merosot ke bawah."
  },
  {
    "id": 133,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Mengapa seseorang yang terlatih secara aerobik memiliki denyut nadi istirahat (resting heart rate) yang jauh lebih rendah (misalnya 48–55 bpm) dibandingkan orang yang tidak terlatih (70–80 bpm), meskipun kebutuhan suplai darah tubuh saat istirahat relatif sama?",
    "opsi": {
      "A": "Karena penyempitan pembuluh darah arteri memaksa jantung berdetak lebih lambat untuk mencegah tekanan darah tinggi",
      "B": "Karena sistem saraf simpatis bekerja lebih aktif saat atlet sedang tidur atau beristirahat",
      "C": "Karena hipertrofi bilik kiri jantung meningkatkan volume sekuncup (stroke volume), sehingga jantung memompa lebih banyak darah dalam satu kali detakan",
      "D": "Karena kapasitas paru-paru mengecil sehingga oksigen yang masuk ke sirkulasi darah lebih sedikit",
      "E": "Karena jumlah sel darah merah pada atlet terlatih berkurang drastis sehingga jantung memperlambat alirannya"
    },
    "kunci": "C",
    "pembahasan": "Curah jantung (Cardiac Output) = Heart Rate x Stroke Volume. Latihan aerobik memperbesar ruang dan kekuatan bilik kiri jantung (stroke volume meningkat), sehingga untuk curah jantung istirahat yang sama, frekuensi detak jantung (HR) menjadi lebih rendah."
  },
  {
    "id": 134,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam tes kebugaran jasmani menggunakan metode Bleep Test (Multistage Fitness Test), peserta berlari bolak-balik sejauh 20 meter mengikuti irama bunyi 'bip' yang semakin lama semakin cepat. Tes ini dirancang untuk mengestimasi kapasitas VO2 Max karena...",
    "opsi": {
      "A": "Gerakan berbalik arah setiap 20 meter mengukur kelentukan sendi panggul dan tulang belakang bagian bawah",
      "B": "Jarak 20 meter merupakan jarak maksimal yang dapat ditempuh manusia menggunakan energi ATP-PC murni tanpa oksigen",
      "C": "Tes ini hanya mengukur kekuatan isometrik otot betis saat menahan berat badan di garis batas",
      "D": "Peningkatan kecepatan lari secara bertahap memaksa tubuh berpindah dari metabolisme aerobik menuju batas maksimal konsumsi oksigen sebelum kelelahan menghentikan peserta",
      "E": "Bunyi bip berfungsi untuk menyamakan frekuensi napas peserta dengan irama detak jantung istirahat"
    },
    "kunci": "D",
    "pembahasan": "Bleep test merupakan tes bertingkat (graded exercise test) di mana beban kerja meningkat secara sistematis hingga peserta mencapai kelelahan volisional (titik puncak konsumsi oksigen/VO2 Max)."
  },
  {
    "id": 135,
    "kategori": "Kebugaran Jasmani",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang pelari 100 meter membutuhkan energi ledak instan dalam waktu sekitar 10 detik. Sistem energi utama yang menyuplai kebutuhan ATP secara paling cepat pada durasi tersebut dan limbah metabolik yang dihasilkannya adalah...",
    "opsi": {
      "A": "Sistem katabolisme protein otot yang mengubah asam amino menjadi glukosa di dalam darah",
      "B": "Sistem aerobik oksidatif yang memecah cadangan lemak tubuh menjadi karbon dioksida dan air",
      "C": "Sistem glikolisis aerobik yang membutuhkan waktu 3 menit untuk memulai produksi ATP di mitokondria",
      "D": "Sistem fermentasi alkoholik di dalam serabut otot merah untuk mempertahankan kontraksi lambat",
      "E": "Sistem ATP-PC (fosfagen) yang menghasilkan energi instan tanpa pembentukan asam laktat secara signifikan"
    },
    "kunci": "E",
    "pembahasan": "Aktivitas maksimal berdurasi 0–10 detik mengandalkan sistem fosfagen (ATP-PC) yang tersedia langsung di sel otot tanpa memerlukan oksigen dan tanpa akumulasi asam laktat tinggi."
  },
  {
    "id": 136,
    "kategori": "Senam Lantai",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan senam lantai di mana pesenam berdiri bertumpu pada kedua telapak tangan dengan posisi tubuh lurus terbalik di atas (kaki di atas, kepala di bawah) tanpa bantuan kepala menyentuh matras disebut...",
    "opsi": {
      "A": "Handstand",
      "B": "Meroda (cartwheel)",
      "C": "Kayang",
      "D": "Guling lenting",
      "E": "Headstand"
    },
    "kunci": "A",
    "pembahasan": "Handstand adalah sikap berdiri tegak bertumpu pada kedua tangan dengan lengan lurus dan tubuh vertikal seimbang."
  },
  {
    "id": 137,
    "kategori": "Senam Lantai",
    "tingkat": "Mudah",
    "pertanyaan": "Bagian tubuh pertama yang harus menyentuh matras setelah kedua telapak tangan bertumpu saat melakukan gerakan guling depan (forward roll) adalah...",
    "opsi": {
      "A": "Dahi bagian depan",
      "B": "Tengkuk (leher bagian belakang)",
      "C": "Punggung bagian bawah",
      "D": "Ubun-ubun kepala",
      "E": "Panggul sebelah kanan"
    },
    "kunci": "B",
    "pembahasan": "Saat melakukan guling depan, dagu ditempelkan ke dada sehingga bagian yang menyentuh matras setelah tangan adalah tengkuk, bukan ubun-ubun atau dahi (untuk mencegah cedera leher)."
  },
  {
    "id": 138,
    "kategori": "Senam Lantai",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan senam lantai yang diawali dengan posisi tidur telentang, kedua tangan menumpu di dekat telinga dengan jari mengarah ke bahu, lalu mendorong pinggul dan dada terangkat melengkung ke atas seperti busur disebut...",
    "opsi": {
      "A": "Guling belakang",
      "B": "Handspring",
      "C": "Kayang",
      "D": "Sikap lilin",
      "E": "Lompat harimau"
    },
    "kunci": "C",
    "pembahasan": "Kayang adalah posisi tubuh melengkung membusur bertumpu pada kedua telapak tangan dan telapak kaki yang melatih kelentukan otot perut, punggung, dan bahu."
  },
  {
    "id": 139,
    "kategori": "Senam Lantai",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan memutar tubuh ke samping dengan bertumpu secara bergantian pada tangan kiri, tangan kanan, kaki kanan, dan kaki kiri menyerupai jari-jari roda yang berputar disebut...",
    "opsi": {
      "A": "Round-off",
      "B": "Guling lenting",
      "C": "Loncat kangkang",
      "D": "Meroda (cartwheel)",
      "E": "Salto depan"
    },
    "kunci": "D",
    "pembahasan": "Meroda (cartwheel) adalah gerakan berputar ke samping dengan tumpuan tangan dan kaki secara bergantian dalam satu garis lurus."
  },
  {
    "id": 140,
    "kategori": "Senam Lantai",
    "tingkat": "Mudah",
    "pertanyaan": "Alat bantu utama yang wajib digunakan sebagai alas untuk meredam benturan dan mencegah cedera pada seluruh latihan senam lantai adalah...",
    "opsi": {
      "A": "Kuda-kuda pelana",
      "B": "Papan tolak",
      "C": "Peti lompat",
      "D": "Palang sejajar",
      "E": "Matras"
    },
    "kunci": "E",
    "pembahasan": "Matras adalah alas empuk berbahan busa padat yang berfungsi menyerap benturan tubuh saat melakukan gulingan, lentingan, maupun pendaratan."
  },
  {
    "id": 141,
    "kategori": "Senam Lantai",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan prinsipil antara gerakan 'guling depan' (forward roll) dan 'guling lenting' (neckspring) terletak pada fase...",
    "opsi": {
      "A": "Melecutkan kedua tungkai ke depan atas disertai tolakan kuat kedua tangan saat tengkuk menyentuh matras sehingga tubuh melayang sebelum mendarat",
      "B": "Posisi kedua kaki yang harus selalu terbuka lebar (kangkang) sejak awal hingga akhir gerakan",
      "C": "Arah putaran tubuh yang dilakukan menyamping sejajar dengan garis tepi matras",
      "D": "Awalan lari cepat dan tolakan dua kaki melewati peti lompat",
      "E": "Pendaratan yang wajib dilakukan menggunakan kedua lutut secara bersamaan"
    },
    "kunci": "A",
    "pembahasan": "Guling lenting bukan sekadar berguling, melainkan memiliki fase lecutan tungkai (whipping action) dan tolakan tangan dari tengkuk sehingga tubuh melenting melayang ke depan."
  },
  {
    "id": 142,
    "kategori": "Senam Lantai",
    "tingkat": "Menengah",
    "pertanyaan": "Pada gerakan guling belakang (backward roll), banyak pemula gagal mengangkat pinggulnya melewati kepala karena kesalahan teknis berupa...",
    "opsi": {
      "A": "Menempelkan dagu ke dada saat mulai menggulingkan punggung ke belakang",
      "B": "Kedua telapak tangan tidak diletakkan di samping telinga menghadap ke atas untuk menolak matras saat pinggul naik",
      "C": "Menggunakan awalan posisi jongkok membelakangi matras",
      "D": "Menekuk kedua lutut rapat ke arah dada saat punggung menyentuh matras",
      "E": "Mendarat dengan kedua ujung telapak kaki secara bersamaan"
    },
    "kunci": "B",
    "pembahasan": "Tanpa penempatan telapak tangan di samping telinga yang siap mendorong matras ke atas, beban tubuh akan tertahan di leher dan pinggul gagal berputar melewati kepala."
  },
  {
    "id": 143,
    "kategori": "Senam Lantai",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan utama antara gerakan 'meroda' (cartwheel) dan 'round-off' dalam rangkaian senam lantai terletak pada...",
    "opsi": {
      "A": "Pada round-off tubuh tidak mengalami fase terbalik sama sekali",
      "B": "Meroda dilakukan tanpa menyentuhkan tangan ke matras, sedangkan round-off menggunakan tumpuan kepala",
      "C": "Pada meroda kedua kaki mendarat secara bergantian satu per satu, sedangkan pada round-off kedua kaki dirapatkan di udara dan mendarat bersamaan menghadap arah awalan",
      "D": "Meroda hanya boleh dilakukan ke arah kiri, sedangkan round-off wajib ke arah kanan",
      "E": "Round-off dilakukan dengan gerakan sangat lambat untuk melatih keseimbangan statis"
    },
    "kunci": "C",
    "pembahasan": "Round-off diawali seperti meroda, namun di atas titik vertikal tubuh berputar 90 derajat dan kedua kaki dirapatkan (snap down) mendarat bersamaan menghadap arah datang, biasanya sebagai awalan salto belakang."
  },
  {
    "id": 144,
    "kategori": "Senam Lantai",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam gerakan 'lompat harimau' (tiger sprong), fase kritis yang membedakannya dengan guling depan biasa adalah...",
    "opsi": {
      "A": "Posisi kedua kaki yang disilangkan saat melompati rintangan di depan matras",
      "B": "Pendaratan menggunakan kedua tangan dengan siku terkunci kaku tanpa menekuk kepala",
      "C": "Awalan berjalan mundur sebelum melompat ke belakang",
      "D": "Adanya fase melayang lurus ke depan di udara setelah tolakan kedua kaki sebelum kedua tangan menyentuh matras untuk meredam dan berguling",
      "E": "Gerakan memutar tubuh di udara sebanyak dua kali sebelum menyentuh matras"
    },
    "kunci": "D",
    "pembahasan": "Lompat harimau memiliki fase melayang (flight phase) menyerupai harimau menerkam, diikuti pendaratan lembut dengan tangan yang menekuk meredam beban dan langsung menyambung ke gerakan guling depan."
  },
  {
    "id": 145,
    "kategori": "Senam Lantai",
    "tingkat": "Menengah",
    "pertanyaan": "Saat melakukan latihan headstand (berdiri dengan kepala), penempatan titik tumpu pada kepala dan kedua tangan harus membentuk...",
    "opsi": {
      "A": "Tumpuan pada bagian tengkuk belakang dan kedua siku tangan",
      "B": "Sudut 180 derajat dengan kedua siku terbuka lurus ke samping",
      "C": "Satu garis lurus horizontal sejajar dengan bahu",
      "D": "Posisi telapak tangan menumpuk di bawah dagu untuk menahan leher",
      "E": "Segitiga sama sisi antara dahi bagian atas (hairline) dan kedua telapak tangan"
    },
    "kunci": "E",
    "pembahasan": "Titik tumpu segitiga sama sisi (antara ubun-ubun/dahi atas dan kedua telapak tangan) memberikan dasar penopang (base of support) yang luas dan stabil serta menjaga keselarasan tulang leher."
  },
  {
    "id": 146,
    "kategori": "Senam Lantai",
    "tingkat": "Sulit",
    "pertanyaan": "Analisis biomekanika pada gerakan 'handspring depan' (front handspring) menunjukkan bahwa keberhasilan tubuh terangkat melayang setelah tumpuan tangan sangat bergantung pada 'blocking' bahu dan tangan. Mekanisme blocking yang benar saat kedua tangan menyentuh matras adalah...",
    "opsi": {
      "A": "Mempertahankan siku tetap lurus dan mendorong matras secara eksplosif melalui elevasi gelang bahu (shoulder shrug) memanfaatkan momentum ayunan kaki",
      "B": "Menundukkan dagu rapat ke dada saat kedua tangan masih menempel kuat di matras",
      "C": "Menghentikan ayunan tungkai belakang tepat di titik vertikal agar tubuh berhenti sejenak seperti handstand",
      "D": "Melepaskan satu tangan lebih dulu dari matras sementara tangan lainnya menahan seluruh berat badan",
      "E": "Menekuk kedua siku hingga dada menyentuh matras lalu mendorong perlahan ke atas"
    },
    "kunci": "A",
    "pembahasan": "Blocking pada handspring memanfaatkan gaya reaksi tanah (ground reaction force) melalui lengan yang lurus dan dorongan cepat gelang bahu (shrug) untuk memantulkan momentum tubuh ke atas dan ke depan."
  },
  {
    "id": 147,
    "kategori": "Senam Lantai",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang pesenam melakukan rangkaian gerakan: lari awalan -> round-off -> back handspring (flak-flak) -> salto belakang (back tuck). Secara prinsip fisika momentum sudut (angular momentum), mengapa pesenam menarik kedua lututnya rapat ke arah dada saat berada di puncak ketinggian salto belakang?",
    "opsi": {
      "A": "Untuk menggeser sumbu putaran tubuh dari sumbu transversal menjadi sumbu longitudinal",
      "B": "Untuk memperkecil momen inersia tubuh sehingga kecepatan putaran rotasi (angular velocity) meningkat drastis sebelum mendarat",
      "C": "Untuk memperbesar hambatan udara agar tubuh melayang lebih lama di atas matras",
      "D": "Untuk menurunkan titik pusat gravitasi tubuh agar gerakan berhenti berputar di udara",
      "E": "Untuk mengurangi gaya gravitasi bumi yang menarik tubuh ke bawah saat mendarat"
    },
    "kunci": "B",
    "pembahasan": "Berdasarkan hukum kekekalan momentum sudut (L = I x ω), ketika pesenam meringkuk (tuck), jari-jari rotasi mengecil sehingga momen inersia (I) turun dan kecepatan sudut putaran (ω) meningkat tajam."
  },
  {
    "id": 148,
    "kategori": "Senam Lantai",
    "tingkat": "Sulit",
    "pertanyaan": "Pada saat seorang penolong (spotter) membantu pesenam pemula yang sedang berlatih gerakan guling lenting (neckspring), posisi dan tindakan bantuan yang paling aman dan tepat secara teknis adalah...",
    "opsi": {
      "A": "Berdiri di belakang pesenam dan mendorong kedua lututnya sebelum tangan menyentuh matras",
      "B": "Berdiri tepat di depan jalur pendaratan pesenam sambil menahan kedua kaki pesenam agar tidak menyentuh matras",
      "C": "Berdiri di samping pesenam dan menopang bagian tengkuk serta punggung bawah dengan kedua tangan saat fase lecutan kaki terjadi",
      "D": "Mendorong bagian kepala pesenam ke bawah matras agar lehernya melengkung sempurna",
      "E": "Menarik kedua pergelangan tangan pesenam ke arah belakang saat tubuh pesenam mulai melayang"
    },
    "kunci": "C",
    "pembahasan": "Spotter berdiri di samping untuk menjaga keselamatan leher/tengkuk serta membantu mengangkat punggung bawah (pinggul) agar rotasi lentingan pesenam sempurna tanpa terjatuh terduduk."
  },
  {
    "id": 149,
    "kategori": "Senam Lantai",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam posisi handstand, seorang pesenam merasakan tubuhnya mulai miring jatuh ke arah punggung (overbalance ke depan arah jari tangan). Penyesuaian motorik halus paling efektif untuk mengembalikan keseimbangan pusat gravitasi tanpa melangkahkan tangan adalah...",
    "opsi": {
      "A": "Menekan pangkal telapak tangan (heel of the hand) lebih keras sambil mengendurkan jari-jari tangan",
      "B": "Mengayunkan kedua kaki membuka lebar ke samping kiri dan kanan",
      "C": "Menekuk kedua lutut ke arah perut dan mengangkat kepala menatap ke arah langit-langit",
      "D": "Menekan ujung-ujung jari tangan (fingertips) secara kuat ke matras sambil mengencangkan otot inti dan bahu",
      "E": "Melemaskan seluruh otot lengan dan membiarkan siku menekuk secara perlahan"
    },
    "kunci": "D",
    "pembahasan": "Dalam handstand, ujung jari tangan berfungsi seperti jari kaki saat berdiri. Jika tubuh condong ke arah jari (overbalance), menekan ujung jari ke matras menciptakan torsi balik untuk mengembalikan tubuh ke garis vertikal."
  },
  {
    "id": 150,
    "kategori": "Senam Lantai",
    "tingkat": "Sulit",
    "pertanyaan": "Kesalahan paling berbahaya secara anatomis yang harus dihindari saat melakukan pendaratan dari rangkaian lompatan tinggi atau salto dalam senam lantai adalah...",
    "opsi": {
      "A": "Mengayunkan kedua lengan ke depan sejajar bahu untuk menjaga keseimbangan saat lutut mengeper",
      "B": "Menjaga pandangan mata tetap fokus lurus ke depan tanpa menunduk ke arah lutut",
      "C": "Mendarat dengan ujung kaki terlebih dahulu diikuti penurunan tumit dan fleksi lutut serta pinggul",
      "D": "Merapatkan kedua telapak kaki sejajar selebar bahu saat menyentuh permukaan matras",
      "E": "Mendarat dengan kedua sendi lutut terkunci lurus (hyperextension) dan berat badan condong ke belakang"
    },
    "kunci": "E",
    "pembahasan": "Mendarat dengan lutut terkunci lurus menyalurkan seluruh gaya benturan langsung ke sendi lutut (risiko robekan ACL/meniskus) dan tulang belakang bawah. Lutut dan pinggul wajib mengeper (fleksi) untuk meredam impuls gaya."
  },
  {
    "id": 151,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Mudah",
    "pertanyaan": "Tiga unsur utama yang harus menyatu secara harmonis dalam aktivitas gerak berirama (senam irama) adalah...",
    "opsi": {
      "A": "Kelentukan (fleksibilitas), kesinambungan gerak (kontinuitas), dan ketepatan dengan irama",
      "B": "Kekuatan maksimal, kecepatan sprint, dan ketahanan anaerobik",
      "C": "Ketahanan beban berat, kelincahan mengubah arah, dan refleks tangkapan",
      "D": "Keseimbangan statis, daya ledak pukulan, dan ketepatan sasaran",
      "E": "Kecepatan reaksi start, akurasi lemparan, dan kelentukan pergelangan"
    },
    "kunci": "A",
    "pembahasan": "Tiga pilar utama senam irama adalah kelentukan tubuh, kontinuitas gerak yang mengalir tanpa terputus-putus, serta kesesuaian gerak dengan ketukan irama."
  },
  {
    "id": 152,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan langkah kaki dalam senam irama yang dilakukan dengan melangkahkan kaki kiri ke depan, diikuti kaki kanan merapat di samping kaki kiri, kemudian kaki kanan melangkah ke depan dan kaki kiri merapat disebut...",
    "opsi": {
      "A": "Langkah silang (kruispas)",
      "B": "Langkah rapat (bijtrekpas)",
      "C": "Langkah depan (galoppas)",
      "D": "Langkah keseimbangan (balanspas)",
      "E": "Langkah biasa (looppas)"
    },
    "kunci": "B",
    "pembahasan": "Langkah rapat (bijtrekpas) memiliki ciri khas setiap langkah kaki diikuti oleh gerakan merapatkan kaki yang lain sebelum melangkah berikutnya."
  },
  {
    "id": 153,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Mudah",
    "pertanyaan": "Urutan sistematika latihan yang benar dalam pelaksanaan senam aerobik atau aktivitas gerak berirama adalah...",
    "opsi": {
      "A": "Pendinginan -> Pemanasan -> Gerakan Inti",
      "B": "Gerakan Inti -> Pendinginan -> Pemanasan",
      "C": "Pemanasan (warming up) -> Gerakan Inti -> Pendinginan (cooling down)",
      "D": "Inti -> Pemanasan -> Pendinginan",
      "E": "Pemanasan -> Peregangan statis berat -> Selesai"
    },
    "kunci": "C",
    "pembahasan": "Sistematika senam irama/aerobik wajib berurutan mulai dari pemanasan (menyiapkan otot & kardiovaskular), inti (latihan utama), hingga pendinginan (menurunkan denyut nadi secara bertahap)."
  },
  {
    "id": 154,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan kaki pada senam aerobik di mana salah satu kaki tetap menempel atau menyentuh lantai sementara kaki yang lain bergerak melangkah atau mengayun tanpa ada fase melompat disebut kategori...",
    "opsi": {
      "A": "High impact",
      "B": "Mixed impact",
      "C": "Zero gravity",
      "D": "Low impact",
      "E": "Plyometric impact"
    },
    "kunci": "D",
    "pembahasan": "Low impact ditandai dengan selalu adanya kontak minimal satu kaki dengan lantai sepanjang gerakan, sehingga minim benturan pada persendian."
  },
  {
    "id": 155,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan dalam senam aerobik dengan melangkahkan satu kaki ke samping dan diikuti kaki lainnya menyentuh di sampingnya (tanpa memindahkan berat badan penuh) secara berulang ke kanan dan ke kiri disebut...",
    "opsi": {
      "A": "V-step",
      "B": "Jumping jack",
      "C": "Marching",
      "D": "Grapevine",
      "E": "Single step"
    },
    "kunci": "E",
    "pembahasan": "Single step adalah langkah dasar satu langkah ke kanan lalu ditutup sentuhan kaki kiri, dan sebaliknya satu langkah ke kiri ditutup sentuhan kaki kanan."
  },
  {
    "id": 156,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan mendasar antara gerakan 'langkah biasa' (looppas) dan 'langkah keseimbangan' (balanspas) dalam senam irama terletak pada...",
    "opsi": {
      "A": "Pada langkah biasa terdapat gerakan mengeper pada lutut saat pergantian langkah, sedangkan pada langkah keseimbangan kedua tumit diangkat jinjit dan diturunkan bersamaan sebelum kaki melangkah kembali",
      "B": "Langkah biasa tidak boleh disertai ayunan lengan, sedangkan langkah keseimbangan wajib memakai gada",
      "C": "Langkah keseimbangan mewajibkan kedua kaki disilangkan di belakang secara terus-menerus",
      "D": "Langkah biasa hanya menggunakan irama 3/4, sedangkan langkah keseimbangan hanya menggunakan irama 4/4",
      "E": "Langkah biasa dilakukan sambil melompat tinggi, sedangkan langkah keseimbangan dilakukan dengan posisi duduk"
    },
    "kunci": "A",
    "pembahasan": "Pada balanspas (langkah keseimbangan), sebelum kaki belakang melangkah ke depan, kedua tumit diangkat tinggi (jinjit) untuk menahan keseimbangan sesaat, lalu diturunkan sebelum melangkah."
  },
  {
    "id": 157,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam koreografi senam irama menggunakan alat pita (ribbon), agar pita dapat membentuk pola spiral atau ular (snakes) di udara secara indah tanpa kusut atau menyentuh lantai, teknik penggerakan yang benar adalah...",
    "opsi": {
      "A": "Berlari mundur dengan kecepatan penuh sambil memegang ujung kain pita dengan kedua tangan",
      "B": "Menggerakkan tongkat pita secara cepat dan berkelanjutan menggunakan poros pergelangan tangan (wrist action)",
      "C": "Mengayunkan seluruh lengan dari sendi bahu dengan pergelangan tangan terkunci kaku",
      "D": "Memutar tubuh di tempat dengan posisi tongkat pita diarahkan lurus ke lantai",
      "E": "Menghentikan ayunan tongkat setiap dua ketukan agar pita jatuh lurus ke bawah"
    },
    "kunci": "B",
    "pembahasan": "Pola spiral dan snakes pada pita dihasilkan oleh gerakan melingkar/zig-zag yang cepat dari pergelangan tangan, bukan ayunan lambat dari bahu."
  },
  {
    "id": 158,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Menengah",
    "pertanyaan": "Gerakan 'grapevine' dalam senam aerobik merupakan pengembangan dari langkah samping yang memiliki pola gerakan...",
    "opsi": {
      "A": "Melangkah dua kali ke depan membentuk huruf V lalu melompat mundur ke posisi awal",
      "B": "Menendangkan tungkai lurus ke depan secara bergantian diikuti pukulan tinju ke atas",
      "C": "Melangkah ke samping, menyilangkan kaki yang lain di belakang, melangkah ke samping lagi, dan menutup dengan sentuhan ujung kaki",
      "D": "Melompat membuka kedua kaki lebar ke samping lalu merapatkannya kembali di tempat",
      "E": "Mengangkat lutut setinggi pinggul secara bergantian sambil bertepuk tangan di bawah paha"
    },
    "kunci": "C",
    "pembahasan": "Grapevine terdiri atas 4 hitungan: (1) langkah samping, (2) silang belakang, (3) langkah samping lagi, dan (4) tutup/touch."
  },
  {
    "id": 159,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Menengah",
    "pertanyaan": "Pemilihan tempo musik (Beats Per Minute / BPM) sangat menentukan efektivitas fisiologis dalam senam aerobik. Pada fase latihan inti (aerobik), tempo musik ideal yang digunakan agar peserta mencapai zona latihan kardiorespirasi yang optimal adalah sekitar...",
    "opsi": {
      "A": "60 – 80 BPM",
      "B": "40 – 55 BPM",
      "C": "90 – 110 BPM",
      "D": "130 – 155 BPM",
      "E": "180 – 210 BPM"
    },
    "kunci": "D",
    "pembahasan": "Fase pemanasan umumnya menggunakan 115–125 BPM, fase inti aerobik menggunakan 130–155 BPM untuk memacu denyut jantung optimal, dan pendinginan kembali turun ke 90–110 BPM."
  },
  {
    "id": 160,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Menengah",
    "pertanyaan": "Gerakan 'V-step' dalam senam aerobik dilakukan dengan urutan langkah membentuk huruf V pada lantai, yaitu...",
    "opsi": {
      "A": "Berjalan memutar membentuk lingkaran penuh sebanyak delapan ketukan",
      "B": "Kedua kaki melompat ke belakang secara bersamaan lalu melangkah menyilang ke depan",
      "C": "Kaki kanan melangkah ke belakang kanan, kaki kiri ke belakang kiri, lalu melompat ke depan",
      "D": "Melangkah ke samping kanan dua kali lalu berputar 180 derajat ke arah berlawanan",
      "E": "Kaki kanan melangkah serong depan kanan, kaki kiri melangkah serong depan kiri (terbuka), lalu kaki kanan dan kiri kembali mundur merapat ke titik awal"
    },
    "kunci": "E",
    "pembahasan": "V-step (4 ketukan) membuka langkah serong ke depan kanan dan depan kiri (membentuk ujung atas huruf V), kemudian kembali mundur merapat ke titik pangkal V."
  },
  {
    "id": 161,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang instruktur senam aerobik merancang sesi latihan berdurasi 45 menit untuk kelompok peserta lanjut usia (lansia) serta peserta pemula yang mengalami kelebihan berat badan. Jika instruktur ingin tetap meningkatkan intensitas kerja jantung tanpa meningkatkan risiko cedera sendi (high impact), strategi modifikasi gerak yang paling tepat adalah...",
    "opsi": {
      "A": "Menggunakan langkah low-impact (satu kaki selalu di lantai) namun memperbesar ruang gerak langkah (traveling), merendahkan tekukan lutut, dan menambah ayunan lengan di atas kepala (overhead arm levers)",
      "B": "Menghilangkan fase pemanasan dan langsung masuk ke gerakan inti agar kalori lebih cepat terbakar",
      "C": "Menambahkan gerakan lompatan vertikal tinggi (jumping jack dan tuck jump) pada setiap akhir rangkaian",
      "D": "Meminta peserta menahan napas selama melakukan gerakan koordinasi lengan dan tungkai",
      "E": "Menaikkan tempo musik hingga 170 BPM agar peserta bergerak secepat mungkin mengikuti ketukan"
    },
    "kunci": "A",
    "pembahasan": "Secara fisiologis, intensitas latihan aerobik dapat ditingkatkan pada gerakan low-impact dengan memperluas jangkauan langkah, memperdalam fleksi lutut, dan mengangkat lengan di atas tinggi jantung (meningkatkan resistensi pompa darah) tanpa benturan sendi."
  },
  {
    "id": 162,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam penyusunan koreografi senam irama kompetitif (ritmik), kontinuitas gerak (continuity) menuntut transisi yang mulus antar-elemen gerak (misalnya dari ayunan lengan ke putaran tubuh dan langkah kaki). Kegagalan menjaga kontinuitas gerak biasanya disebabkan oleh...",
    "opsi": {
      "A": "Penggunaan musik pengiring dengan ketukan 4/4 yang memiliki aksen kuat pada hitungan pertama",
      "B": "Terhentinya aliran momentum energi di titik mati (dead point) akibat penguncian sendi yang terlalu kaku dan kurangnya gerakan mengeper pada lutut serta pergelangan kaki",
      "C": "Perpindahan berat badan yang halus dari kaki tumpu belakang ke kaki tumpu depan",
      "D": "Penyesuaian arah pandangan mata yang mengikuti ujung jari tangan saat melakukan ayunan melingkar",
      "E": "Pemanfaatan fase tarikan napas saat gerakan mengangkat kedua lengan ke atas"
    },
    "kunci": "B",
    "pembahasan": "Gerakan mengeper (elastic bouncing) pada sendi pergelangan kaki, lutut, dan pinggul berfungsi menyimpan dan meneruskan momentum gerak sehingga transisi tidak patah atau terhenti kaku."
  },
  {
    "id": 163,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Sulit",
    "pertanyaan": "Pada senam ritmik menggunakan alat bola (ball), teknik menangkap bola setelah dilemparkan tinggi ke udara agar tidak memantul lepas dari telapak tangan dan tetap terlihat estetis dilakukan dengan cara...",
    "opsi": {
      "A": "Menahan bola menggunakan punggung telapak tangan dengan posisi siku terkunci lurus ke atas",
      "B": "Membiarkan bola memantul sekali di lantai sebelum ditangkap menggunakan kedua lengan",
      "C": "Menyambut bola dengan telapak tangan terbuka rileks, jari-jari mengikuti lengkungan bola, serta meredam momentum bola dengan menarik lengan searah jatuhnya bola",
      "D": "Mencengkeram bola secara mendadak dengan kedua ujung jari tangan yang ditegangkan kuat",
      "E": "Menangkap bola tepat di depan wajah dengan posisi kedua tangan merapat seperti bertepuk"
    },
    "kunci": "C",
    "pembahasan": "Prinsip impuls (F x Δt = Δp): memperpanjang waktu kontak dengan menarik lengan searah lintasan jatuh bola menurunkan gaya benturan seketika sehingga bola tidak memantul lepas dari tangan."
  },
  {
    "id": 164,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam metode pembelajaran dan pengajaran senam aerobik, seorang instruktur menggunakan teknik 'linear progression' dibandingkan 'add-on method' ketika melatih kelompok pemula. Alasan metodologis di balik pemilihan linear progression adalah...",
    "opsi": {
      "A": "Seluruh gerakan dilakukan hanya pada satu garis lurus ke depan dan ke belakang tanpa belokan",
      "B": "Peserta langsung diminta menciptakan variasi gerakan sendiri tanpa adanya aba-aba dari instruktur",
      "C": "Instruktur menggabungkan delapan gerakan rumit sekaligus pada menit pertama pemanasan",
      "D": "Setiap gerakan baru diajarkan secara berurutan tanpa harus mengulang-ulang kombinasi gerakan sebelumnya dari awal, sehingga peserta pemula tidak terbebani menghafal rangkaian panjang",
      "E": "Musik pengiring dimatikan sepenuhnya agar peserta hanya fokus menghitung ketukan secara lisan"
    },
    "kunci": "D",
    "pembahasan": "Linear progression mengalirkan gerakan satu demi satu secara berkelanjutan tanpa merangkai blok koreografi kompleks (berbeda dengan add-on yang terus menumpuk pola A+B+C), sehingga sangat ramah bagi pemula."
  },
  {
    "id": 165,
    "kategori": "Aktivitas Gerak Berirama",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan analisis koordinasi gerak berikut: Saat melakukan ayunan dua lengan silang di depan dada yang dilanjutkan dengan membuka kedua lengan ke samping sambil melangkahkan kaki kanan (langkah samping) dan mengeperkan lutut, kesalahan irama yang paling sering terjadi adalah...",
    "opsi": {
      "A": "Kontraksi otot inti menjaga postur tulang belakang tetap tegak lurus selama ayunan",
      "B": "Pandangan mata mengarah lurus ke depan mengikuti orientasi gerakan tubuh",
      "C": "Bahu tetap rileks tidak terangkat ke arah telinga saat lengan dibuka selebar bahu",
      "D": "Lutut mengeper lembut bersamaan dengan jatuhnya telapak kaki pada ketukan utama",
      "E": "Gerakan puncak bukaan lengan tiba lebih cepat daripada jatuhnya kaki tumpu pada hitungan ketukan musik"
    },
    "kunci": "E",
    "pembahasan": "Sinkronisasi dalam gerak berirama menuntut titik puncak (aksen) ayunan lengan jatuh tepat bersamaan dengan pendaratan kaki tumpu pada ketukan musik (beat), bukan mendahului atau tertinggal."
  },
  {
    "id": 166,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Gaya renang yang memiliki posisi tubuh telungkup menghadap permukaan air dengan gerakan kedua lengan memutar ke depan secara bergantian seperti kincir angin disebut...",
    "opsi": {
      "A": "Gaya bebas (crawl)",
      "B": "Gaya samping (sidestroke)",
      "C": "Gaya kupu-kupu (butterfly)",
      "D": "Gaya punggung (backstroke)",
      "E": "Gaya dada (breaststroke)"
    },
    "kunci": "A",
    "pembahasan": "Gaya bebas (front crawl) menggunakan gerakan lengan bergantian ke depan dan gerakan kaki naik-turun (flutter kick) dalam posisi tubuh telungkup."
  },
  {
    "id": 167,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Gaya renang satu-satunya yang pelaksanaannya dimulai dengan posisi start dari dalam kolam air (bukan melompat dari atas balok start) adalah...",
    "opsi": {
      "A": "Gaya kupu-kupu",
      "B": "Gaya punggung",
      "C": "Gaya bebas",
      "D": "Gaya dada",
      "E": "Renang estafet gaya bebas"
    },
    "kunci": "B",
    "pembahasan": "Start renang gaya punggung dilakukan dari dalam air dengan kedua tangan memegang pegangan besi pada balok start dan kedua telapak kaki menempel di dinding kolam."
  },
  {
    "id": 168,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Teknik pengambilan napas (inhale) pada renang gaya bebas dilakukan dengan cara...",
    "opsi": {
      "A": "Membuka mulut lebar di dalam air sebelum kepala muncul ke permukaan",
      "B": "Menengadahkan kepala ke belakang saat kedua lengan berada lurus di depan kepala",
      "C": "Memutar kepala ke samping kiri atau kanan sejajar permukaan air saat lengan di sisi tersebut sedang dalam fase dorongan akhir/recovery",
      "D": "Mengangkat kepala lurus ke depan atas hingga dagu keluar dari permukaan air",
      "E": "Menahan napas sepanjang satu lintasan kolam tanpa mengeluarkan udara di dalam air"
    },
    "kunci": "C",
    "pembahasan": "Pengambilan napas gaya bebas dilakukan dengan memutar kepala ke samping (bukan mendongak ke depan) memanfaatkan cekungan gelombang air di sisi kepala."
  },
  {
    "id": 169,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Gerakan kedua tungkai pada renang gaya dada (katak) memiliki urutan gerak yang benar yaitu...",
    "opsi": {
      "A": "Mengayuh kedua kaki seperti gerakan mengendarai sepeda di dalam air",
      "B": "Menggerakkan kedua kaki naik dan turun secara bergantian dari pangkal paha",
      "C": "Menyilangkan kedua kaki di belakang secara bergantian sambil menekuk lutut",
      "D": "Menarik kedua tumit ke arah pinggul, memutar telapak kaki ke luar, menendang/mendorong ke belakang melingkar, lalu merapatkan kedua kaki lurus",
      "E": "Menggerakkan kedua kaki secara bersamaan naik dan turun menyerupai ekor lumba-lumba"
    },
    "kunci": "D",
    "pembahasan": "Gerakan kaki gaya dada (whip kick) terdiri atas fase tarikan (recovery), putaran telapak kaki ke luar (catch), tendangan melingkar ke belakang (propulsion), dan merapatkan kaki meluncur (glide)."
  },
  {
    "id": 170,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Prinsip utama dalam upaya penyelamatan kecelakaan di air bagi penolong yang tidak memiliki sertifikasi penjaga pantai (lifeguard) adalah urutan tindakan yang aman, yaitu...",
    "opsi": {
      "A": "Langsung melompat berenang mendekati korban yang panik tanpa membawa pelampung",
      "B": "Melompat dengan kepala terlebih dahulu tepat di atas tubuh korban yang sedang meronta",
      "C": "Menunggu korban tenggelam ke dasar kolam baru kemudian menyelam untuk mengangkatnya",
      "D": "Meminta korban memegang leher penolong seerat mungkin saat berenang menuju tepi kolam",
      "E": "Reach (menjangkau dengan alat), Throw (melempar pelampung), Row (mendekat dengan perahu), dan Go (berenang sebagai pilihan terakhir)"
    },
    "kunci": "E",
    "pembahasan": "Prinsip 'Reach, Throw, Row, Go' mengutamakan keselamatan penolong agar tidak ikut tenggelam ditarik oleh korban yang sedang dalam kondisi panik."
  },
  {
    "id": 171,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Gaya renang yang menggerakkan kedua lengan secara bersamaan ke depan di atas permukaan air disertai gerakan kedua kaki bersamaan seperti gerakan lumba-lumba (dolphin kick) adalah...",
    "opsi": {
      "A": "Gaya kupu-kupu",
      "B": "Gaya punggung",
      "C": "Gaya dada",
      "D": "Gaya bebas",
      "E": "Gaya anjing"
    },
    "kunci": "A",
    "pembahasan": "Gaya kupu-kupu (butterfly) memadukan ayunan kedua lengan simetris ke depan dengan dua kali lecutan dolphin kick dalam setiap satu siklus lengan."
  },
  {
    "id": 172,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Mudah",
    "pertanyaan": "Posisi tubuh 'streamline' saat meluncur setelah tolakan dinding kolam bertujuan utama untuk...",
    "opsi": {
      "A": "Memperbesar hambatan air agar perenang segera berhenti di tengah kolam",
      "B": "Memperkecil hambatan gesekan air (drag) sehingga luncuran tubuh melaju jauh dan cepat",
      "C": "Memudahkan perenang melihat dasar kolam dengan membuka kedua lengan lebar ke samping",
      "D": "Melatih kekuatan otot leher dengan mendongakkan kepala ke atas",
      "E": "Menjaga agar kepala selalu berada tegak di atas permukaan air"
    },
    "kunci": "B",
    "pembahasan": "Streamline (tubuh lurus memanjang, kedua lengan merapat lurus menjepit telinga, kepala menunduk) meminimalkan luas penampang tubuh yang menabrak air sehingga mengurangi frontal drag."
  },
  {
    "id": 173,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam perlombaan renang resmi FINA/World Aquatics, koordinasi antara gerakan lengan dan kaki pada renang gaya dada yang benar adalah...",
    "opsi": {
      "A": "Kedua lengan dan kedua kaki digerakkan secara bergantian sisi kiri dan kanan",
      "B": "Kaki terus menendang tanpa henti sementara kedua lengan diam di samping paha",
      "C": "Tarikan lengan dilakukan lebih dulu untuk mengangkat kepala bernapas, kemudian saat kedua lengan diluruskan kembali ke depan barulah kaki menendang mendorong tubuh meluncur",
      "D": "Tendangan kaki dilakukan bersamaan saat kedua lengan mendorong air ke belakang",
      "E": "Pengambilan napas dilakukan setelah kaki selesai menendang dan tubuh dalam posisi meluncur lurus"
    },
    "kunci": "C",
    "pembahasan": "Urutan gaya dada: Pull (tarik lengan + angkat kepala ambil napas) -> Kick (saat lengan kembali lurus ke depan, kaki menendang) -> Glide (meluncur dalam posisi streamline)."
  },
  {
    "id": 174,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Pada renang gaya bebas, kesalahan umum yang menyebabkan pinggul dan kedua tungkai perenang tenggelam ke bawah (sehingga hambatan air membesar) adalah...",
    "opsi": {
      "A": "Pandangan mata diarahkan ke dasar kolam dengan leher rileks",
      "B": "Rotasi tubuh (body roll) ke kiri dan kanan mengikuti irama kayuhan lengan",
      "C": "Membuang napas (exhale) secara perlahan melalui hidung/mulut di dalam air",
      "D": "Posisi kepala terlalu mendongak menatap lurus ke arah dinding depan kolam",
      "E": "Gerakan tendangan kaki bersumber dari pangkal paha dengan pergelangan kaki rileks"
    },
    "kunci": "D",
    "pembahasan": "Tubuh di air bekerja seperti jungkat-jungkit. Jika kepala mendongak terlalu tinggi ke atas, pinggul dan kaki otomatis akan turun tenggelam dan meningkatkan hambatan air."
  },
  {
    "id": 175,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Ketika menolong korban tenggelam yang masih sadar namun sangat panik di kolam yang dalam, penolong terpaksa berenang mendekati korban dengan membawa pelampung (rescue tube). Cara pendekatan yang paling aman adalah...",
    "opsi": {
      "A": "Mengangkat kepala korban tinggi-tinggi dengan kedua tangan sambil berdiri menginjak air tanpa pelampung",
      "B": "Menyelam dan menarik kedua pergelangan kaki korban ke dasar kolam agar korban tenang",
      "C": "Berenang lurus dari arah depan dan langsung meraih kedua pergelangan tangan korban",
      "D": "Membiarkan korban memeluk bahu penolong dari depan sebelum mulai berenang ke tepi",
      "E": "Berhenti pada jarak aman di depan korban, menyodorkan pelampung di antara penolong dan korban, atau mendekat dari arah belakang korban"
    },
    "kunci": "E",
    "pembahasan": "Korban panik memiliki refleks mencengkeram apa pun di depannya untuk naik ke permukaan (membuat penolong tenggelam). Menjaga jarak dengan alat pelampung atau mendekat dari belakang menghindari cengkeraman tersebut."
  },
  {
    "id": 176,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Dalam renang gaya kupu-kupu, dalam satu siklus lengkap ayunan lengan (arm stroke), jumlah lecutan kaki lumba-lumba (dolphin kick) yang ideal dilakukan adalah...",
    "opsi": {
      "A": "Dua kali lecutan: lecutan pertama saat kedua tangan masuk ke dalam air (entry), dan lecutan kedua saat kedua tangan mendorong ke belakang keluar air (exit)",
      "B": "Tidak ada lecutan kaki selama kedua lengan sedang menarik air di bawah dada",
      "C": "Tiga kali lecutan ke samping kiri dan kanan secara bergantian",
      "D": "Satu kali lecutan saat lengan berada di atas udara",
      "E": "Empat kali lecutan cepat sebelum kepala diangkat untuk mengambil napas"
    },
    "kunci": "A",
    "pembahasan": "Gaya kupu-kupu menggunakan ritme 2-beat dolphin kick: tendangan pertama menjaga pinggul tetap tinggi saat tangan masuk ke air, dan tendangan kedua membantu mengangkat tubuh bagian atas untuk bernapas saat tangan keluar dari air."
  },
  {
    "id": 177,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Peraturan pembalikan (turn) dan sentuhan finis (finish) pada nomor renang gaya dada dan gaya kupu-kupu menurut standar World Aquatics mewajibkan perenang untuk...",
    "opsi": {
      "A": "Berhenti meluncur sejauh satu meter di depan dinding kolam",
      "B": "Menyentuh dinding kolam dengan kedua tangan secara bersamaan pada ketinggian yang sama",
      "C": "Melakukan salto balik (flip turn) tanpa menyentuhkan tangan ke dinding kolam",
      "D": "Menyentuh dinding kolam dengan menggunakan salah satu tangan saja secara bergantian",
      "E": "Menyentuh dinding kolam menggunakan kepala terlebih dahulu sebelum tangan"
    },
    "kunci": "B",
    "pembahasan": "Pada gaya dada dan gaya kupu-kupu, sentuhan pembalikan maupun finis wajib dilakukan dengan kedua tangan menyentuh dinding secara serentak/bersamaan."
  },
  {
    "id": 178,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Gerakan 'sculling' (mengayunkan telapak tangan membentuk angka delapan di dalam air) dalam olahraga air berfungsi utama untuk...",
    "opsi": {
      "A": "Melakukan lompatan vertikal dari dasar kolam menuju permukaan",
      "B": "Mengeringkan wajah dari percikan air saat beristirahat di tengah lintasan",
      "C": "Mengapung di tempat (treading water) menjaga kepala tetap di atas permukaan air dengan hemat energi",
      "D": "Menambah kecepatan renang gaya bebas pada 5 meter terakhir menjelang finis",
      "E": "Mengubah arah renang dari gaya punggung menjadi gaya kupu-kupu"
    },
    "kunci": "C",
    "pembahasan": "Sculling menciptakan gaya angkat hidrodinamis (lift force) dari sapuan telapak tangan ke dalam dan ke luar, memungkinkan perenang bertahan mengapung di air dalam secara efisien."
  },
  {
    "id": 179,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Menengah",
    "pertanyaan": "Pada renang gaya punggung, perenang tidak dapat melihat dinding akhir kolam secara langsung. Cara teknis yang digunakan perenang untuk mengetahui jarak menuju dinding pembalikan/finis agar tidak membentur kepala adalah...",
    "opsi": {
      "A": "Berhenti berenang dan berdiri di dasar kolam setiap kali mendekati ujung lintasan",
      "B": "Meraba tali pembatas lintasan dengan tangan untuk memperkirakan jarak dinding",
      "C": "Menolehkan kepala ke belakang setiap dua kali kayuhan lengan",
      "D": "Menggunakan bendera penanda (backstroke flags) yang tergantung 5 meter sebelum dinding kolam sebagai patokan menghitung jumlah kayuhan lengan",
      "E": "Mendengarkan teriakan pelatih dari pinggir kolam sebagai tanda untuk berbalik"
    },
    "kunci": "D",
    "pembahasan": "Bendera gaya punggung dipasang tepat 5 meter dari kedua ujung dinding kolam. Perenang sudah melatih jumlah kayuhan tepat (stroke count) dari titik bendera menuju dinding."
  },
  {
    "id": 180,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Analisis hidrodinamika pada fase tarikan bawah air (underwater pull) renang gaya bebas menunjukkan bahwa teknik 'high elbow catch' (siku tinggi saat menangkap air) jauh lebih efisien menghasilkan daya dorong maju dibandingkan menarik air dengan lengan lurus ke bawah. Penjelasan mekanis di balik keunggulan teknik ini adalah...",
    "opsi": {
      "A": "Mencegah terjadinya rotasi pinggul (body roll) agar tubuh tetap datar sempurna di permukaan air",
      "B": "Mengurangi beban kerja otot latissimus dorsi sehingga perenang hanya mengandalkan otot jari tangan",
      "C": "Memperlambat frekuensi kayuhan lengan sehingga oksigen di dalam paru-paru bertahan dua kali lebih lama",
      "D": "Memperbesar hambatan gesekan pada bahu agar tubuh bagian atas terangkat tinggi keluar dari permukaan air",
      "E": "Lengan bawah dan telapak tangan membentuk bidang vertikal lebih luas yang mendorong massa air langsung ke arah belakang (menciptakan gaya dorong maju), bukan menekan air ke bawah"
    },
    "kunci": "E",
    "pembahasan": "Berdasarkan Hukum III Newton, untuk melaju ke depan perenang harus mendorong air ke belakang. High elbow mengarahkan telapak tangan dan lengan bawah menghadap ke belakang sejak awal fase tarikan, sementara lengan lurus mendorong air ke bawah (mengangkat badan ke atas secara sia-sia)."
  },
  {
    "id": 181,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perlombaan renang gaya ganti perorangan (Individual Medley / IM) nomor 200 meter atau 400 meter, urutan gaya renang yang wajib ditempuh oleh setiap perenang secara berurutan dari start hingga finis adalah...",
    "opsi": {
      "A": "Gaya kupu-kupu -> Gaya punggung -> Gaya dada -> Gaya bebas",
      "B": "Gaya kupu-kupu -> Gaya dada -> Gaya punggung -> Gaya bebas",
      "C": "Gaya bebas -> Gaya punggung -> Gaya dada -> Gaya kupu-kupu",
      "D": "Gaya punggung -> Gaya dada -> Gaya kupu-kupu -> Gaya bebas",
      "E": "Gaya dada -> Gaya kupu-kupu -> Gaya punggung -> Gaya bebas"
    },
    "kunci": "A",
    "pembahasan": "Urutan Individual Medley (IM) adalah: Kupu-kupu, Punggung, Dada, dan Bebas. (Catatan: pada Estafet Gaya Ganti/Medley Relay urutannya berbeda karena start punggung di air, yaitu: Punggung, Dada, Kupu-kupu, Bebas)."
  },
  {
    "id": 182,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Seorang korban kecelakaan tenggelam berhasil dievakuasi ke tepi kolam dalam kondisi tidak sadarkan diri, tidak bernapas, dan tidak teraba denyut nadi karotisnya. Berdasarkan panduan pertolongan pertama gawat darurat (Bantuan Hidup Dasar / RJP) bagi korban tenggelam, tindakan prioritas utama setelah memastikan keamanan lingkungan adalah...",
    "opsi": {
      "A": "Menggantung korban dengan posisi kepala di bawah untuk mengeluarkan seluruh air dari paru-paru selama 5 menit",
      "B": "Segera memberikan bantuan napas buatan (ventilasi) dan kompresi dada (RJP/CPR) dengan rasio 30 kompresi : 2 napas buatan sambil memanggil bantuan medis darurat",
      "C": "Menekan perut korban secara berulang-ulang (Heimlich maneuver) hingga korban memuntahkan air kolam",
      "D": "Membiarkan korban telentang miring tanpa tindakan apa pun hingga ambulans tiba di lokasi",
      "E": "Memberikan minuman air hangat dan membungkus korban dengan selimut tebal sebelum memeriksa jalan napas"
    },
    "kunci": "B",
    "pembahasan": "Henti jantung pada korban tenggelam disebabkan oleh kekurangan oksigen (hipoksia). Prioritas utama adalah memulihkan oksigenasi dan sirkulasi darah melalui RJP (30 kompresi : 2 ventilasi), bukan membuang waktu mengeluarkan air dari lambung yang berisiko memicu aspirasi muntahan."
  },
  {
    "id": 183,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam perlombaan renang resmi, batas jarak maksimal seorang perenang diperbolehkan berenang di bawah permukaan air (underwater dolphin kick / streamline) setelah melakukan start maupun setiap kali melakukan pembalikan dinding (kecuali gaya dada) adalah...",
    "opsi": {
      "A": "10 meter dari dinding kolam",
      "B": "Tidak ada batas jarak asalkan perenang mampu menahan napas di bawah air",
      "C": "15 meter dari dinding kolam (ditandai tanda pada tali lintasan dan dasar kolam)",
      "D": "5 meter dari dinding kolam (ditandai bendera gaya punggung)",
      "E": "25 meter atau setengah panjang kolam standar Olimpiade"
    },
    "kunci": "C",
    "pembahasan": "Regulasi World Aquatics membatasi fase bawah air (underwater phase) maksimal 15 meter setelah start dan setiap pembalikan pada gaya bebas, punggung, dan kupu-kupu. Kepala perenang harus memecah permukaan air sebelum atau tepat di garis 15 meter."
  },
  {
    "id": 184,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Pada renang gaya dada, terjadi kesalahan teknis serius yang sering mengakibatkan diskualifikasi pada perenang pemula saat melakukan tendangan kaki, yaitu 'screw kick' atau 'scissor kick'. Karakteristik kesalahan gerak yang menyebabkan diskualifikasi tersebut adalah...",
    "opsi": {
      "A": "Kedua lutut dibuka selebar bahu saat melakukan dorongan melingkar ke belakang",
      "B": "Perenang melakukan satu kali tarikan lengan dan satu kali tendangan kaki di bawah air setelah start",
      "C": "Kedua kaki dirapatkan lurus sejajar selama fase meluncur di permukaan air",
      "D": "Gerakan kedua tungkai tidak simetris pada bidang horizontal yang sama atau salah satu telapak kaki melakukan gerakan menendang ke bawah seperti gaya bebas",
      "E": "Kedua tumit ditarik mendekati pantat sebelum telapak kaki diputar ke arah luar"
    },
    "kunci": "D",
    "pembahasan": "Aturan gaya dada mewajibkan gerakan kedua kaki dilakukan secara simultan dan simetris pada bidang horizontal yang sama. Gerakan kaki menggunting (scissor) atau menendang bergantian ke bawah (flutter/dolphin) berujung diskualifikasi."
  },
  {
    "id": 185,
    "kategori": "Aktivitas Air & Renang",
    "tingkat": "Sulit",
    "pertanyaan": "Mengapa dalam renang gaya bebas jarak jauh (seperti 800 m dan 1500 m), perenang cenderung menggunakan ritme '2-beat kick' (dua tendangan kaki per siklus lengan) dibandingkan '6-beat kick' yang digunakan oleh sprinter 50 m dan 100 m?",
    "opsi": {
      "A": "Tendangan 2-beat kick membuat tubuh perenang bergerak mundur untuk menghemat tenaga",
      "B": "Gerakan 2-beat kick menghasilkan kecepatan maksimal dua kali lebih tinggi daripada 6-beat kick",
      "C": "Tendangan 6-beat kick dilarang oleh peraturan FINA pada nomor renang jarak lebih dari 400 meter",
      "D": "Pada jarak jauh perenang tidak diperbolehkan memutar kepala untuk mengambil napas di setiap siklus",
      "E": "Otot tungkai merupakan kelompok otot besar yang mengonsumsi sangat banyak oksigen; 2-beat kick menghemat energi dan oksigen bagi otot lengan untuk daya tahan jangka panjang"
    },
    "kunci": "E",
    "pembahasan": "Otot paha dan betis membutuhkan suplai darah beroksigen sangat besar. Dalam renang jarak jauh, 2-beat kick cukup untuk menjaga keseimbangan rotasi pinggul sambil menghemat suplai oksigen agar tidak cepat terjadi kelelahan aerobik."
  },
  {
    "id": 186,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Mudah",
    "pertanyaan": "Kepanjangan dari singkatan HIV yang merupakan virus penyebab menurunnya sistem kekebalan tubuh manusia adalah...",
    "opsi": {
      "A": "Human Immunodeficiency Virus",
      "B": "High Immunodeficiency Viral",
      "C": "Human Immune Variance",
      "D": "Human Infection Vector",
      "E": "Health Immunological Virus"
    },
    "kunci": "A",
    "pembahasan": "HIV adalah singkatan dari Human Immunodeficiency Virus, yaitu retrovirus yang menyerang sel darah putih (limfosit T CD4) pada sistem imun manusia."
  },
  {
    "id": 187,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Mudah",
    "pertanyaan": "Salah satu contoh pergaulan sehat di kalangan remaja yang mendukung perkembangan karakter dan kebugaran fisik adalah...",
    "opsi": {
      "A": "Melakukan perundungan (bullying) terhadap teman yang memiliki perbedaan pendapat",
      "B": "Mengikuti kegiatan ekstrakurikuler olahraga, pecinta alam, atau organisasi kepemudaan di sekolah",
      "C": "Mencoba mengonsumsi minuman beralkohol dan rokok elektronik karena ajakan teman sebaya",
      "D": "Mengikuti balapan motor liar di jalan raya pada malam hari untuk menunjukkan solidaritas",
      "E": "Menghabiskan seluruh waktu malam untuk bermain gim daring hingga melupakan jam istirahat"
    },
    "kunci": "B",
    "pembahasan": "Pergaulan sehat mengarah pada aktivitas positif yang membangun potensi diri, solidaritas yang konstruktif, serta menjaga kesehatan fisik dan mental."
  },
  {
    "id": 188,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Mudah",
    "pertanyaan": "Penyakit Menular Seksual (PMS) yang disebabkan oleh bakteri Treponema pallidum dan ditandai dengan munculnya luka tidak nyeri (chancre) pada tahap awal disebut...",
    "opsi": {
      "A": "Hepatitis B",
      "B": "Kandidiasis",
      "C": "Sifilis (raja singa)",
      "D": "Gonore (kencing nanah)",
      "E": "Herpes genitalis"
    },
    "kunci": "C",
    "pembahasan": "Sifilis (raja singa) disebabkan oleh bakteri Treponema pallidum yang berkembang dalam beberapa stadium (primer, sekunder, laten, dan tersier)."
  },
  {
    "id": 189,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Mudah",
    "pertanyaan": "Aktivitas sosial sehari-hari di bawah ini yang TIDAK menularkan virus HIV dari Orang Dengan HIV/AIDS (ODHA) kepada orang lain adalah...",
    "opsi": {
      "A": "Penularan dari ibu hamil positif HIV kepada bayinya selama kehamilan atau persalinan",
      "B": "Penggunaan jarum suntik secara bergantian pada pengguna narkoba suntik",
      "C": "Transfusi darah yang tidak melalui proses skrining laboratorium yang ketat",
      "D": "Berjabat tangan, berpelukan, dan menggunakan peralatan makan yang sama",
      "E": "Hubungan seksual berisiko tanpa pengaman dengan pasangan yang terinfeksi"
    },
    "kunci": "D",
    "pembahasan": "HIV tidak menular melalui kontak sosial sehari-hari seperti berjabat tangan, berpelukan, keringat, air mata, gigitan nyamuk, maupun berbagi alat makan atau toilet."
  },
  {
    "id": 190,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Mudah",
    "pertanyaan": "Pencegahan primer paling efektif dan bermoral bagi kalangan pelajar/remaja untuk terhindar dari Penyakit Menular Seksual (PMS) dan HIV/AIDS dikenal dengan prinsip 'Abstinence', yang berarti...",
    "opsi": {
      "A": "Mengonsumsi suplemen vitamin C untuk membunuh bakteri penyebab PMS",
      "B": "Menggunakan obat antibiotik dosis tinggi setiap minggu sebagai pencegahan",
      "C": "Menghindari seluruh interaksi sosial dengan lawan jenis di lingkungan sekolah",
      "D": "Melakukan pemeriksaan darah rutin setiap hari di puskesmas terdekat",
      "E": "Tidak melakukan hubungan seksual di luar ikatan pernikahan yang sah"
    },
    "kunci": "E",
    "pembahasan": "Dalam rumus pencegahan ABCDE, huruf A (Abstinence) berarti puasa/tidak melakukan hubungan seksual sebelum menikah, yang merupakan benteng utama bagi remaja."
  },
  {
    "id": 191,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Menengah",
    "pertanyaan": "Perbedaan mendasar antara seseorang yang terinfeksi 'HIV' dan seseorang yang telah memasuki tahap 'AIDS' terletak pada...",
    "opsi": {
      "A": "HIV adalah fase awal ketika virus baru masuk dan sistem imun masih mampu mengendalikan gejala, sedangkan AIDS adalah stadium lanjut ketika sistem kekebalan tubuh rusak berat sehingga muncul berbagai infeksi oportunistik",
      "B": "HIV hanya menyerang saluran pernapasan bagian atas, sedangkan AIDS hanya menyerang sistem pencernaan",
      "C": "Pengidap HIV tidak dapat menularkan virus kepada orang lain, sedangkan penderita AIDS dapat menularkan melalui udara",
      "D": "HIV disebabkan oleh infeksi bakteri menular, sedangkan AIDS disebabkan oleh kekurangan gizi kronis",
      "E": "Seseorang dengan HIV tidak memerlukan pengobatan medis, sedangkan AIDS dapat sembuh total dalam satu minggu"
    },
    "kunci": "A",
    "pembahasan": "HIV adalah nama virusnya; seseorang dapat hidup bertahun-tahun sebagai HIV-positif tanpa gejala luar. AIDS (Acquired Immune Deficiency Syndrome) adalah kumpulan gejala penyakit akibat rusaknya sel CD4 secara parah."
  },
  {
    "id": 192,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Menengah",
    "pertanyaan": "Penyakit menular seksual 'Gonore' (kencing nanah) yang disebabkan oleh bakteri Neisseria gonorrhoeae sering kali tidak menimbulkan gejala yang jelas pada penderita perempuan pada tahap awal. Dampak komplikasi jangka panjang yang paling berbahaya jika infeksi ini tidak segera diobati adalah...",
    "opsi": {
      "A": "Pengeroposan tulang belakang secara mendadak dalam waktu kurang dari satu bulan",
      "B": "Penyakit radang panggul (Pelvic Inflammatory Disease) yang dapat menyebabkan kerusakan saluran tuba falopi hingga kemandulan (infertilitas)",
      "C": "Kekebalan tubuh terhadap seluruh jenis virus influenza secara permanen",
      "D": "Perubahan warna rambut menjadi putih seluruhnya akibat gangguan pigmen kulit",
      "E": "Peningkatan kapasitas paru-paru secara tidak normal saat melakukan aktivitas fisik"
    },
    "kunci": "B",
    "pembahasan": "Gonore dan klamidia yang tidak diobati pada perempuan dapat menjalar ke organ reproduksi atas memicu radang panggul (PID), kehamilan ektopik, dan infertilitas permanen."
  },
  {
    "id": 193,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Menengah",
    "pertanyaan": "Tekanan teman sebaya (peer pressure) sering menjadi faktor pemicu remaja terjerumus ke dalam pergaulan tidak sehat seperti penyalahgunaan zat adiktif dan seks bebas. Keterampilan psikososial paling efektif yang harus dimiliki remaja untuk menolak ajakan negatif tersebut tanpa memicu permusuhan adalah...",
    "opsi": {
      "A": "Komunikasi agresif dengan memarahi dan mempermalukan teman di depan umum",
      "B": "Mengisolasi diri sepenuhnya di dalam kamar dan memutus komunikasi dengan seluruh teman sekolah",
      "C": "Komunikasi asertif, yaitu kemampuan menyampaikan penolakan secara tegas, jujur, sopan, dan menghargai hak diri sendiri maupun orang lain",
      "D": "Sikap pasif dengan mengikuti saja ajakan teman agar tetap diterima di dalam kelompok",
      "E": "Berbohong secara terus-menerus setiap kali diajak berdiskusi mengenai masalah kesehatan remaja"
    },
    "kunci": "C",
    "pembahasan": "Komunikasi asertif memungkinkan remaja berkata 'tidak' secara jelas, tenang, dan berprinsip terhadap perilaku berisiko tanpa bersikap agresif maupun pasif tunduk."
  },
  {
    "id": 194,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Menengah",
    "pertanyaan": "Terapi Antiretroviral (ARV) yang diberikan secara rutin kepada Orang Dengan HIV/AIDS (ODHA) memiliki mekanisme kerja dan tujuan utama yaitu...",
    "opsi": {
      "A": "Meningkatkan nafsu makan secara instan tanpa memengaruhi jumlah sel darah putih",
      "B": "Membunuh dan memusnahkan seluruh materi genetik virus HIV hingga hilang 100% dari tubuh dalam 30 hari",
      "C": "Menggantikan fungsi sel darah merah untuk mengangkut oksigen ke seluruh jaringan otot",
      "D": "Menghambat replikasi (perkembangbiakan) virus HIV di dalam tubuh sehingga jumlah virus (viral load) tertekan sangat rendah dan sel kekebalan CD4 dapat pulih kembali",
      "E": "Mencegah penularan penyakit demam berdarah dan malaria pada penderita gangguan imun"
    },
    "kunci": "D",
    "pembahasan": "Hingga saat ini belum ada obat yang memusnahkan HIV sepenuhnya, namun terapi ARV menekan replikasi virus hingga tidak terdeteksi (undetectable), memulihkan sistem imun, dan mencegah penularan."
  },
  {
    "id": 195,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Menengah",
    "pertanyaan": "Mengapa perilaku menato tubuh atau menindik bagian tubuh di tempat yang tidak menjamin sterilitas peralatan medis memiliki risiko tinggi terhadap penularan HIV dan Hepatitis B/C?",
    "opsi": {
      "A": "Karena proses pembuatan tato mengharuskan seseorang meminum obat penekan sistem kekebalan tubuh",
      "B": "Karena luka pada kulit akibat tindik menarik nyamuk pembawa virus HIV untuk hinggap",
      "C": "Karena tinta tato mengandung zat kimia yang secara alami berubah menjadi virus HIV di bawah kulit",
      "D": "Karena sinar lampu di studio tato merusak struktur sel darah putih di pembuluh vena",
      "E": "Karena jarum tato atau tindik yang dipakai berulang kali tanpa sterilisasi autoklaf dapat memindahkan darah segar yang mengandung virus langsung ke aliran darah pengguna berikutnya"
    },
    "kunci": "E",
    "pembahasan": "Virus HIV, Hepatitis B, dan Hepatitis C ditularkan melalui cairan darah (blood-borne pathogens). Jarum tidak steril menjadi media transfer langsung darah antar-individu."
  },
  {
    "id": 196,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam epidemiologi HIV/AIDS dikenal istilah 'Window Period' (periode jendela), yaitu rentang waktu sejak virus HIV pertama kali masuk ke dalam tubuh hingga tubuh membentuk antibodi yang cukup untuk dapat dideteksi oleh tes skrining standar (seperti rapid test antibodi). Implikasi klinis dan kesehatan masyarakat paling kritis dari periode jendela ini adalah...",
    "opsi": {
      "A": "Seseorang yang berada dalam periode jendela dapat menunjukkan hasil tes 'non-reaktif' (negatif palsu), padahal ia sudah terinfeksi dan memiliki kadar virus sangat tinggi yang berpotensi besar menularkan HIV ke orang lain",
      "B": "Pada masa periode jendela, virus HIV berada dalam kondisi tidur total sehingga sama sekali tidak dapat menular melalui darah maupun hubungan seksual",
      "C": "Hasil tes pada periode jendela selalu menunjukkan positif palsu sehingga memicu pemberian obat ARV yang tidak perlu",
      "D": "Periode jendela berlangsung selama sepuluh tahun dan selama masa tersebut tubuh kebal terhadap seluruh infeksi bakteri",
      "E": "Satu-satunya cara mendeteksi HIV pada periode jendela adalah dengan mengukur tekanan darah dan suhu tubuh setiap pagi"
    },
    "kunci": "A",
    "pembahasan": "Selama window period (umumnya 2–12 minggu pasca-paparan), antibodi belum terbentuk cukup untuk terbaca tes antibodi standar, namun replikasi virus (viral load) sedang sangat tinggi sehingga risiko penularan sangat besar."
  },
  {
    "id": 197,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Sulit",
    "pertanyaan": "Perhatikan analisis kasus kesehatan remaja berikut: Seorang remaja putri mengalami keputihan abnormal berbau menyengat disertai rasa nyeri saat buang air kecil setelah melakukan perilaku berisiko. Ia memutuskan membeli antibiotik secara bebas di warung tanpa resep dokter dan menghentikannya setelah dua hari karena merasa gejalanya berkurang. Dampak medis paling berbahaya dari tindakan swamedikasi yang tidak tuntas tersebut adalah...",
    "opsi": {
      "A": "Penghentian antibiotik lebih awal mempercepat proses penyembuhan luka pada saluran reproduksi",
      "B": "Terjadinya resistensi bakteri terhadap antibiotik sehingga infeksi menjadi jauh lebih sulit disembuhkan serta berisiko merusak organ reproduksi bagian dalam secara diam-diam",
      "C": "Tubuh otomatis membentuk kekebalan permanen terhadap seluruh jenis penyakit menular seksual di masa depan",
      "D": "Bakteri penyebab PMS langsung berubah menjadi virus HIV yang menyerang sistem kekebalan tubuh",
      "E": "Obat antibiotik yang diminum dua hari akan menghilangkan seluruh flora normal bakteri baik secara permanen tanpa efek samping"
    },
    "kunci": "B",
    "pembahasan": "Penggunaan antibiotik tanpa diagnosis tepat dan durasi tidak tuntas memicu resistensi antimikroba (superbugs) dan hanya meredakan gejala luar sementara bakteri terus merusak organ reproduksi internal."
  },
  {
    "id": 198,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Sulit",
    "pertanyaan": "Dalam upaya penanggulangan HIV/AIDS modern dikenal kampanye global 'U=U' (Undetectable = Untransmittable). Makna ilmiah yang akurat di balik prinsip U=U tersebut adalah...",
    "opsi": {
      "A": "Seseorang yang tidak pernah melakukan tes HIV dianggap tidak mungkin terinfeksi maupun menularkan virus kepada pasangannya",
      "B": "Virus HIV yang tidak terdeteksi melalui pemeriksaan mata telanjang berarti telah musnah sepenuhnya dari kelenjar getah bening",
      "C": "Orang dengan HIV yang rutin mengonsumsi terapi ARV hingga jumlah virus dalam darahnya (viral load) tidak terdeteksi selama minimal 6 bulan, memiliki risiko nol (tidak menularkan) HIV melalui hubungan seksual",
      "D": "Pasangan suami istri yang keduanya positif HIV tidak perlu lagi mengikuti aturan minum obat teratur",
      "E": "Penggunaan suplemen herbal tanpa ARV mampu membuat virus HIV menghilang dari hasil pemeriksaan laboratorium"
    },
    "kunci": "C",
    "pembahasan": "Berbagai studi klinis besar (seperti PARTNER dan HPTN 052) membuktikan secara ilmiah bahwa ketika viral load ditekan hingga tingkat tidak terdeteksi (<200 kopi/mL) secara konsisten lewat ARV, transmisi seksual tidak terjadi (U=U)."
  },
  {
    "id": 199,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Sulit",
    "pertanyaan": "Stigma dan diskriminasi sosial terhadap Orang Dengan HIV/AIDS (ODHA) di masyarakat maupun lingkungan sekolah justru menjadi penghambat terbesar dalam memutus mata rantai penularan HIV. Analisis hubungan sebab-akibat yang paling tepat menjelaskan fenomena ini adalah...",
    "opsi": {
      "A": "Stigma masyarakat meningkatkan jumlah tenaga medis di fasilitas kesehatan sehingga antrean pemeriksaan menjadi sangat panjang",
      "B": "Stigma sosial hanya berdampak pada penurunan prestasi olahraga tanpa memengaruhi perilaku pencarian pengobatan",
      "C": "Diskriminasi sosial menyebabkan virus HIV bermutasi menjadi lebih ganas dan dapat menyebar melalui udara pernapasan",
      "D": "Ketakutan akan pengucilan sosial membuat individu berisiko enggan melakukan tes HIV secara sukarela (VCT) dan menyembunyikan statusnya, sehingga mereka tidak mendapatkan terapi ARV dan penularan terus terjadi tanpa terpantau",
      "E": "Pengucilan terhadap ODHA membuat anggaran pembelian obat ARV dialihkan untuk membangun gedung sekolah baru"
    },
    "kunci": "D",
    "pembahasan": "Stigma dan diskriminasi menciptakan ketakutan yang menghalangi akses layanan VCT (Voluntary Counseling and Testing) dan kepatuhan terapi ARV, padahal deteksi dini dan pengobatan adalah kunci pemutusan rantai penularan."
  },
  {
    "id": 200,
    "kategori": "Pergaulan Sehat & Pencegahan PMS",
    "tingkat": "Sulit",
    "pertanyaan": "Infeksi Human Papillomavirus (HPV) tipe risiko tinggi (seperti HPV tipe 16 dan 18) merupakan salah satu infeksi menular seksual yang paling sering terjadi secara global. Mengapa edukasi pencegahan dan vaksinasi HPV pada usia remaja (sebelum aktif secara seksual) menjadi strategi kesehatan masyarakat yang sangat krusial?",
    "opsi": {
      "A": "Karena infeksi HPV ditularkan terutama melalui air kolam renang umum dan gigitan serangga",
      "B": "Karena vaksin HPV hanya dapat diberikan kepada seseorang yang sudah menderita kanker stadium akhir",
      "C": "Karena virus HPV menyebabkan kerusakan akut pada otot jantung dalam waktu 24 jam setelah kontak kulit",
      "D": "Karena pengobatan antibiotik dosis tunggal mampu menghilangkan seluruh sel kanker akibat HPV",
      "E": "Karena infeksi persisten HPV tipe risiko tinggi merupakan penyebab utama terjadinya kanker serviks pada perempuan serta kanker anogenital dan orofaring, dan vaksin bekerja paling efektif sebelum terjadi paparan virus"
    },
    "kunci": "E",
    "pembahasan": "HPV tipe 16 dan 18 bertanggung jawab atas sekitar 70% kasus kanker serviks. Vaksinasi HPV bersifat profilaksis (pencegahan), sehingga efektivitas imunitasnya paling optimal jika diberikan pada remaja sebelum terpapar virus."
  }
];

// Dukungan Global Browser (window)
if (typeof window !== 'undefined') {
  window.bankSoalPJOK = bankSoalPJOK;
  window.bankSoalPJOKXII = bankSoalPJOK;
  window.FULL_BANK_PJOK = bankSoalPJOK;
}

// Ekspor modul jika digunakan dalam lingkungan Node.js / CommonJS
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = bankSoalPJOK;
}

// Ekspor ES Module (untuk dynamic import() di HTML)
export { bankSoalPJOK };
export const bankSoalPJOKXII = bankSoalPJOK;
export const FULL_BANK_PJOK = bankSoalPJOK;
export default bankSoalPJOK;

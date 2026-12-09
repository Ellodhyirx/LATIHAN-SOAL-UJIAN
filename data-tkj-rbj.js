/**
 * Bank Soal Pilihan Ganda - Rancang Bangun Jaringan (RBJ)
 * Total: 200 Soal (70 Mudah, 70 Menengah, 60 Sulit)
 * Distribusi Kunci Jawaban Merata: A (40), B (40), C (40), D (40), E (40)
 * Siap untuk index_v2.6_alpha_tkj.html (ES Module & Global Binding)
 */

const bankSoalRBJ = [
  {
    "id": 1,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Apabila administrator menggunakan alat `Tools > Netwatch` sebagai alternatif dari `Check Gateway = ping` untuk menjalankan Failover dengan memantau alamat `8.8.8.8` setiap 5 detik (`Interval = 00:00:05`, `Timeout = 1000ms`), konfigurasi rute statis pendukung yang wajib ada di tabel `IP > Routes` agar Netwatch tidak salah mengecek `8.8.8.8` melalui ISP 2 adalah...",
    "pilihan": {
      "a": "Mengatur nilai parameter Distance pada rute ISP 1 dan ISP 2 menjadi angka yang sama persis yaitu nol",
      "b": "Mengaktifkan fitur SOCKS5 Proxy pada porta 1080 dan mengarahkan lalu lintas Netwatch melalui terowongan terenkripsi",
      "c": "Membuat aturan Firewall NAT Redirect untuk membelokkan seluruh paket ICMP tujuan 8.8.8.8 menuju layanan Web Proxy porta 8080",
      "d": "Membuat rute statis spesifik menuju 8.8.8.8/32 dengan gateway diarahkan secara tetap ke gerbang ISP 1 sehingga pengecekan Netwatch selalu melewati jalur ISP 1",
      "e": "Menghapus rute default milik ISP 2 dari tabel perutean utama dan hanya menambahkannya kembali melalui skrip saat Netwatch berstatus down"
    },
    "jawaban": "d",
    "pembahasan": "Jika tidak ada rute spesifik `8.8.8.8/32 via Gateway_ISP1`, saat failover terjadi (`ISP 1` mati), Netwatch akan menge-ping `8.8.8.8` lewat `ISP 2` dan mendapat balasan `UP`, lalu mengira ISP 1 sudah sembuh dan membalikkan rute kembali ke ISP 1 yang masih mati (flapping/looping)."
  },
  {
    "id": 2,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Nama berkas standar di dalam direktori `webproxy` yang berfungsi menampilkan pesan pemberitahuan ketika pengguna mengakses situs web yang diblokir oleh aturan Web Proxy Access adalah...",
    "pilihan": {
      "a": "login.html",
      "b": "index.php",
      "c": "redirect.html",
      "d": "error.html",
      "e": "status.html"
    },
    "jawaban": "d",
    "pembahasan": "Berkas `error.html` adalah templat HTML bawaan yang dikirimkan oleh MikroTik Web Proxy ke browser klien saat terjadi error atau pemblokiran akses (HTTP 403 Forbidden)."
  },
  {
    "id": 3,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Apabila seorang administrator memaksakan aturan Firewall NAT Redirect untuk membelokkan lalu lintas TCP porta 443 (HTTPS) langsung ke porta 8080 milik Web Proxy MikroTik, dampak yang langsung dialami pengguna di perambannya adalah...",
    "pilihan": {
      "a": "Seluruh situs HTTPS berubah menjadi situs HTTP biasa dan dapat diblokir dengan halaman custom error.html",
      "b": "Peramban secara otomatis mengunduh dan memasang sertifikat keamanan dari router tanpa peringatan apa pun",
      "c": "Koneksi gagal dan peramban menampilkan pesan galat keamanan SSL/TLS karena Web Proxy MikroTik tidak mendukung terminasi SSL",
      "d": "Lalu lintas HTTPS dialihkan secara mulus ke peladen DNS eksternal tanpa mengganggu sesi penjelajahan",
      "e": "Kecepatan pengunduhan video dari situs HTTPS meningkat drastis berkat penyimpanan lokal Cache on Disk"
    },
    "jawaban": "c",
    "pembahasan": "Web Proxy bawaan MikroTik bukan SSL-bump proxy. Membelokkan port 443 ke port 8080 menyebabkan kegagalan handshake TLS sehingga browser memunculkan error koneksi aman."
  },
  {
    "id": 4,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Sebuah Parent Queue dikonfigurasi dengan `Max-Limit = 10 Mbps`. Di bawahnya terdapat dua Child Queue (Klien A dan Klien B) yang masing-masing disetel dengan `Limit-At = 5 Mbps` dan `Max-Limit = 10 Mbps`. Apabila kedua klien tersebut mengunduh berkas besar secara bersamaan, kecepatan maksimal yang didapat masing-masing klien adalah...",
    "pilihan": {
      "a": "2,5 Mbps untuk Klien A dan 7,5 Mbps untuk Klien B",
      "b": "5 Mbps untuk Klien A dan 5 Mbps untuk Klien B",
      "c": "10 Mbps untuk Klien A dan 0 Mbps untuk Klien B",
      "d": "10 Mbps untuk Klien A dan 10 Mbps untuk Klien B",
      "e": "8 Mbps untuk Klien A dan 2 Mbps untuk Klien B"
    },
    "jawaban": "b",
    "pembahasan": "Kapasitas Parent 10 Mbps terbagi habis untuk memenuhi garansi `Limit-At` masing-masing klien (5 Mbps + 5 Mbps = 10 Mbps)."
  },
  {
    "id": 5,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Parameter penciri (`Classifier`) pada konfigurasi PCQ Queue Types yang tepat digunakan untuk membagi kecepatan unggahan (`Upload`) secara adil antar-pengguna lokal adalah...",
    "pilihan": {
      "a": "Src. Address",
      "b": "Dst. Port",
      "c": "Protocol",
      "d": "Src. Port",
      "e": "Dst. Address"
    },
    "jawaban": "a",
    "pembahasan": "Untuk lalu lintas Upload, paket berasal dari masing-masing komputer klien menuju internet, sehingga identitas tiap klien dibedakan berdasarkan alamat IP sumber (`Src. Address`)."
  },
  {
    "id": 6,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Administrator menetapkan parameter Max. Cache Object Size sebesar 4096 KiB pada Web Proxy sekolah. Apabila seorang guru mengunduh dokumen panduan berformat HTTP sebesar 12 MB dari situs kementerian, bagaimana perlakuan Web Proxy terhadap lalu lintas data tersebut?",
    "pilihan": {
      "a": "Memutus koneksi pengunduhan secara otomatis ketika ukuran data yang diterima mencapai batas 4096 KiB",
      "b": "Memecah berkas 12 MB menjadi tiga bagian terpisah berukuran 4 MB agar semuanya dapat disimpan ke diska",
      "c": "Mengompresi berkas secara otomatis ke dalam format arsip ZIP agar ukurannya menyusut di bawah 4096 KiB",
      "d": "Tetap meneruskan unduhan ke komputer guru hingga selesai, namun berkas tersebut tidak disimpan ke dalam cache lokal",
      "e": "Menampilkan halaman pesan galat error.html yang menginformasikan bahwa kapasitas memori cache tidak mencukupi"
    },
    "jawaban": "d",
    "pembahasan": "Objek yang melebihi Max. Cache Object Size tetap dilewatkan (forwarded) ke klien agar tidak mengganggu aktivitas pengguna, tetapi tidak ditulis ke dalam cache."
  },
  {
    "id": 7,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Porta bawaan (default) yang tertera pada jendela konfigurasi IP > Web Proxy > Settings saat pertama kali layanan Web Proxy diaktifkan pada MikroTik RouterOS adalah...",
    "pilihan": {
      "a": "80",
      "b": "8080",
      "c": "443",
      "d": "8291",
      "e": "1080"
    },
    "jawaban": "b",
    "pembahasan": "Secara default, MikroTik Web Proxy mendengarkan permintaan pada TCP port 8080 (sering juga diubah ke 3128 sesuai standar Squid)."
  },
  {
    "id": 8,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Pada sebuah ujian kompetensi keahlian, peserta diminta membuat halaman blokir kustom `error.html` yang secara otomatis mengarahkan pengguna ke portal literasi sekolah (`http://literasi.smk.sch.id`) setelah jeda waktu 5 detik, sambil tetap menampilkan pesan informasi mengapa situs sebelumnya diblokir. Peserta menyisipkan tag `<meta http-equiv=\"refresh\" content=\"5;url=http://literasi.smk.sch.id\">` ke dalam `error.html`. Namun saat diuji, setelah 5 detik peramban justru terjebak dalam pengalihan berulang tanpa henti (redirect loop) dan halaman literasi tidak pernah terbuka. Analisis penyebab kegagalan skenario tersebut adalah...",
    "pilihan": {
      "a": "Variabel $(url) di dalam berkas error.html menimpa atribut url pada tag meta refresh dengan alamat situs terlarang yang sebelumnya diakses pengguna",
      "b": "Aturan pemblokiran pada IP > Web Proxy > Access memiliki cakupan yang terlalu luas (misalnya memblokir semua *.sch.id atau semua situs tanpa pengecualian) sehingga situs literasi.smk.sch.id sendiri ikut terblokir oleh proxy",
      "c": "Layanan Transparent Proxy secara otomatis menghapus seluruh tag <meta> dari berkas HTML sebelum mengirimkannya ke komputer klien",
      "d": "Tag meta http-equiv refresh tidak didukung oleh mesin perender Web Proxy MikroTik sehingga menghasilkan kode status HTTP 500 Internal Server Error",
      "e": "Jeda waktu 5 detik melebihi batas waktu tunggu (timeout) tabel pelacakan koneksi NAT sehingga sesi TCP klien diputus sebelum pengalihan terjadi"
    },
    "jawaban": "b",
    "pembahasan": "Jika `literasi.smk.sch.id` tidak diizinkan (allow) di atas aturan blokir pada Web Proxy Access, maka saat browser me-redirect ke situs literasi setelah 5 detik, proxy akan memblokirnya lagi dan menampilkan `error.html` berulang-ulang (infinite loop)."
  },
  {
    "id": 9,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Dalam perancangan jaringan perusahaan dengan Load Balancing PCC dan Failover, administrator menemukan bahwa ketika ISP 1 mati, klien yang sedang mengunduh berkas besar melalui protokol HTTP/HTTPS dengan fitur *Resume* (seperti unduhan melalui peramban Chrome atau IDM) harus menekan tombol jeda dan lanjutkan (Pause/Resume) secara manual agar unduhan kembali berjalan melalui ISP 2. Mengapa peramban tidak dapat melanjutkan aliran byte unduhan secara otomatis tanpa mengulang jabat tangan TCP baru?",
    "pilihan": {
      "a": "Karena pada protokol TCP, setiap sesi diidentifikasi secara ketat oleh pasangan (IP Sumber, Port Sumber, IP Tujuan, Port Tujuan); perubahan IP Publik akibat NAT Failover membuat paket dari IP baru ditolak (TCP RST) oleh peladen tujuan",
      "b": "Karena nilai MTU pada antarmuka ISP 2 selalu lebih kecil daripada ISP 1 sehingga ukuran segmen TCP menjadi tidak cocok di tengah proses transfer",
      "c": "Karena algoritma PCC mengunci nomor urut (sequence number) paket TCP pada antarmuka fisik yang pertama kali digunakan hingga komputer klien dimatikan",
      "d": "Karena fitur Web Proxy pada MikroTik menyimpan potongan berkas yang belum selesai diunduh ke dalam memori RAM dan melarang pengiriman sisa paket melalui gerbang lain",
      "e": "Karena modem ISP 2 secara otomatis memblokir paket HTTP yang memiliki header Range-Request apabila sesi sebelumnya tidak dimulai melalui jaringannya"
    },
    "jawaban": "a",
    "pembahasan": "TCP adalah protokol stateful yang terikat pada alamat IP. Saat IP publik berubah karena NAT masquerade berpindah dari ISP 1 ke ISP 2, server tujuan menganggap paket dari IP ISP 2 sebagai koneksi asing yang tidak memiliki state TCP aktif."
  },
  {
    "id": 10,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Nomor porta jaringan standar yang digunakan oleh protokol komunikasi web aman terenkripsi (HTTPS) yang tidak dapat dicegat secara langsung oleh Transparent Web Proxy konvensional adalah...",
    "pilihan": {
      "a": "443",
      "b": "25",
      "c": "161",
      "d": "80",
      "e": "53"
    },
    "jawaban": "a",
    "pembahasan": "HTTPS (HTTP Secure) secara standar beroperasi pada TCP port 443, berbeda dengan HTTP biasa yang menggunakan port 80."
  },
  {
    "id": 11,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Pada jaringan perusahaan yang menggunakan MikroTik sebagai router utama dan sebuah mesin Ubuntu Server (IP: 10.10.10.2) yang terhubung di ether3 sebagai peladen Squid Proxy eksternal terdedikasi. Jika administrator ingin menerapkan Transparent Proxy massal untuk klien di ether2 (192.168.1.0/24) dengan memanfaatkan peladen Ubuntu tersebut, konfigurasi Firewall NAT yang paling akurat adalah...",
    "pilihan": {
      "a": "chain=dstnat in-interface=ether2 src-address=192.168.1.0/24 protocol=tcp dst-port=80 action=dst-nat to-addresses=10.10.10.2 to-ports=3128",
      "b": "chain=dstnat in-interface=ether1 dst-address=10.10.10.2 protocol=tcp dst-port=3128 action=redirect to-ports=80",
      "c": "chain=forward in-interface=ether2 out-interface=ether3 protocol=udp dst-port=80 action=dst-nat to-addresses=10.10.10.2",
      "d": "chain=dstnat in-interface=ether2 src-address=192.168.1.0/24 protocol=tcp dst-port=80 action=redirect to-ports=3128",
      "e": "chain=srcnat out-interface=ether3 src-address=192.168.1.0/24 protocol=tcp dst-port=80 action=masquerade"
    },
    "jawaban": "a",
    "pembahasan": "Karena layanan proxy berada di mesin eksternal (10.10.10.2) bukan di dalam router MikroTik, harus digunakan action=dst-nat menuju IP 10.10.10.2 dan port 3128 (bukan redirect)."
  },
  {
    "id": 12,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam struktur `Queue Tree` yang terpasang pada `Parent = global` dibandingkan dengan `Parent = ether2-LAN` untuk pembatasan bandwidth unduh (Download) klien lokal, perbedaan perilaku yang terjadi apabila router memiliki dua antarmuka lokal (misal `ether2-LAN` dan `wlan1-Hotspot`) serta satu Parent Queue `Max-Limit = 20 Mbps` adalah...",
    "pilihan": {
      "a": "Jika Parent dipasang pada ether2-LAN, lalu lintas dari internet menuju wlan1-Hotspot tetap ikut terpotong di dalam antrean ether2-LAN secara otomatis",
      "b": "Penggunaan Parent global menonaktifkan seluruh aturan pembatasan Limit-At pada antrean anak dan mengubahnya menjadi metode pembagian PCQ",
      "c": "Jika Parent dipasang pada global, parameter Max-Limit akan diabaikan dan seluruh klien mendapatkan kecepatan penuh sesuai kapasitas fisik Ethernet",
      "d": "Pemasangan Parent pada global hanya berlaku untuk protokol UDP sedangkan pemasangan pada antarmuka fisik hanya berlaku untuk protokol TCP",
      "e": "Jika Parent dipasang pada global dengan Max-Limit 20 Mbps, kedua antarmuka lokal berbagi satu pipa induk maksimal 20 Mbps secara bersama-sama, sedangkan jika dipasang pada masing-masing antarmuka maka masing-masing memiliki pipa terpisah"
    },
    "jawaban": "e",
    "pembahasan": "Interface `global` (HTB global) menyatukan lalu lintas menuju seluruh interface di bawah satu akar pohon (root) bandwidth maksimal 20 Mbps, sehingga kedua segmen lokal berbagi kapasitas total 20 Mbps tersebut."
  },
  {
    "id": 13,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam skenario penerapan Transparent Proxy secara massal yang dipadukan dengan fitur MikroTik Hotspot pada antarmuka yang sama (misal wlan1), seorang teknisi mendapati bahwa pengguna yang belum melakukan login Hotspot gagal dialihkan ke halaman login (walled garden / captive portal) apabila aturan NAT Redirect Web Proxy ditempatkan di urutan paling atas (urutan #0) pada tabel IP > Firewall > NAT. Mengapa penempatan aturan NAT tersebut mengganggu mekanisme Hotspot?",
    "pilihan": {
      "a": "Aktifnya Web Proxy menyebabkan DNS Server router berhenti merespons permintaan kueri domain lokal milik sistem captive portal Hotspot",
      "b": "Web Proxy secara otomatis menghapus sesi autentikasi pengguna Hotspot setiap kali terjadi proses pembacaan berkas dari penyimpanan Cache on Disk",
      "c": "Layanan MikroTik Hotspot menggunakan protokol UDP pada porta 80 sehingga bertabrakan dengan aturan NAT Redirect yang menggunakan protokol TCP",
      "d": "Aturan NAT dievaluasi secara berurutan dari atas ke bawah, sehingga permintaan HTTP pengguna sebelum login langsung dibelokkan ke Web Proxy sebelum sempat ditangani oleh aturan dinamis Hotspot",
      "e": "Fitur Hotspot memerlukan parameter action=masquerade pada chain=dstnat agar dapat menampilkan halaman login pada peramban perangkat mobile"
    },
    "jawaban": "d",
    "pembahasan": "Firewall NAT diproses top-down. Jika rule redirect proxy berada di atas rule dinamis `hs-unauth` milik Hotspot, trafik user belum login langsung masuk ke proxy dan gagal muncul halaman login."
  },
  {
    "id": 14,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah Parent Queue memiliki kapasitas Max-Limit sebesar 10 Mbps. Di bawahnya terdapat dua antrean anak: Child 1 (Ruang Guru) memiliki Limit-At=2 Mbps, Max-Limit=8 Mbps, Priority=1; sementara Child 2 (Lab Siswa) memiliki Limit-At=2 Mbps, Max-Limit=8 Mbps, Priority=8. Ketika kedua bagian tersebut mengunduh data secara maksimal bersamaan, bagaimana pembagian kecepatan aktual yang terjadi?",
    "pilihan": {
      "a": "Ruang Guru mendapatkan 8 Mbps (2 Mbps garansi ditambah 6 Mbps sisa lebar pita karena Priority 1), sedangkan Lab Siswa mendapatkan 2 Mbps sesuai jaminan Limit-At",
      "b": "Lab Siswa mendapatkan 8 Mbps terlebih dahulu karena beban jumlah komputer lebih banyak, sedangkan Ruang Guru mendapatkan sisa 2 Mbps",
      "c": "Ruang Guru dan Lab Siswa masing-masing mendapatkan kecepatan imbang sebesar 5 Mbps karena keduanya memiliki nilai Limit-At dan Max-Limit yang identik",
      "d": "Ruang Guru mendapatkan 10 Mbps penuh karena memiliki Priority 1, sedangkan Lab Siswa terputus koneksinya sementara waktu",
      "e": "Kedua antrean hanya mendapatkan 2 Mbps masing-masing dan sisa lebar pita sebesar 6 Mbps dibuang oleh router untuk menjaga stabilitas latensi"
    },
    "jawaban": "a",
    "pembahasan": "Garansi Limit-At terpenuhi dulu: Guru 2 Mbps, Siswa 2 Mbps (total 4 Mbps). Sisa 6 Mbps diperebutkan berdasarkan Priority: Guru (Priority 1) menang dan mengambil semua sisa 6 Mbps hingga mentok Max-Limit 8 Mbps, sedangkan Siswa tetap di 2 Mbps."
  },
  {
    "id": 15,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Pada konfigurasi Load Balancing PCC di MikroTik, menu Firewall yang digunakan untuk menandai koneksi (`mark-connection`) dan menandai rute (`mark-routing`) sebelum paket diarahkan ke masing-masing gerbang ISP adalah...",
    "pilihan": {
      "a": "IP > Socks > Connections",
      "b": "IP > Firewall > NAT",
      "c": "IP > Firewall > Mangle",
      "d": "IP > Web Proxy > Access",
      "e": "IP > Firewall > Filter Rules"
    },
    "jawaban": "c",
    "pembahasan": "Seluruh logika klasifikasi PCC dan penandaan rute (`routing-mark`) dikonfigurasi pada tabel `IP > Firewall > Mangle`."
  },
  {
    "id": 16,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Administrator mengonfigurasi SOCKS5 Proxy pada router perusahaan agar teknisi lapangan dapat mengakses peladen internal perusahaan dari luar kantor secara aman. Namun, setelah teknisi terhubung dari internet ke porta 1080 router dan mencoba membuka peladen internal `192.168.50.10`, permintaan terhubung terkirim tetapi paket balasan dari peladen tidak pernah sampai kembali ke aplikasi teknisi. Setelah diperiksa, peladen `192.168.50.10` tidak memiliki konfigurasi default gateway yang mengarah ke router MikroTik tersebut. Mengapa hal ini memutus paket balasan?",
    "pilihan": {
      "a": "Layanan SOCKS5 pada MikroTik hanya mendukung komunikasi satu arah (unggah) dan memerlukan aturan Web Proxy terpisah untuk jalur unduh",
      "b": "SOCKS Proxy meneruskan koneksi ke peladen tujuan menggunakan alamat IP antarmuka lokal router sebagai sumber, atau jika rute balik tidak diketahui peladen, paket balasan gagal kembali ke router",
      "c": "Tabel Connection Tracking pada router menghapus sesi koneksi SOCKS setiap kali paket melewati antarmuka yang tidak memiliki aturan masquerade",
      "d": "Protokol TCP memerlukan sinkronisasi waktu NTP antara peladen internal dan aplikasi klien sebelum paket balasan dapat dikirimkan",
      "e": "Peladen internal secara otomatis memblokir seluruh paket data yang berasal dari porta 1080 karena dianggap sebagai serangan port scanning"
    },
    "jawaban": "b",
    "pembahasan": "Jika server tujuan di segmen lain tidak memiliki rute balik ke IP interface router yang digunakan SOCKS untuk meneruskan koneksi (dan tidak ada src-nat ke arah server), paket balasan tidak akan pernah kembali ke router."
  },
  {
    "id": 17,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Skenario lazim: ISP 1 memiliki metrik `Distance = 1` dan ISP 2 memiliki metrik `Distance = 2`. Apabila kabel optik luar ruangan milik ISP 1 putus tertimpa pohon, namun perangkat Modem/ONT di ruangan server tetap menyala sehingga antarmuka `ether1` MikroTik masih berstatus `Running`, apa yang terjadi jika fitur `Check Gateway = ping` TIDAK diaktifkan?",
    "pilihan": {
      "a": "Router otomatis memindahkan seluruh koneksi ke ISP 2 dalam waktu kurang dari satu detik tanpa kehilangan paket",
      "b": "Tabel perutean menghapus entri ISP 1 secara permanen dan mengubah nilai Distance ISP 2 menjadi angka nol",
      "c": "Failover gagal berjalan karena router tetap menganggap rute ISP 1 aktif akibat tautan fisik ke modem lokal masih tersambung",
      "d": "Layanan Web Proxy mengambil alih perutean dan meneruskan seluruh permintaan web melalui porta 8080",
      "e": "Router melakukan restart antarmuka ether1 setiap satu menit hingga sambungan optik kembali pulih"
    },
    "jawaban": "c",
    "pembahasan": "Tanpa `Check Gateway = ping`, router hanya melihat status link fisik port `ether1` ke modem lokal. Selama modem menyala, port tetap `UP` dan router terus mengirim paket ke rute `Distance=1` yang internetnya mati."
  },
  {
    "id": 18,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Fitur opsional pada Simple Queue yang memberikan alokasi kecepatan ekstra pada detik-detik awal pengunduhan agar aktivitas penjelajahan web (browsing) terasa responsif sebelum akhirnya turun kembali ke kecepatan normal adalah...",
    "pilihan": {
      "a": "SOCKS5 Proxy dengan autentikasi pengguna",
      "b": "Cache on Disk pada penyimpanan eksternal",
      "c": "Firewall NAT Redirect pada porta 8080",
      "d": "Burst (Burst Limit, Burst Threshold, dan Burst Time)",
      "e": "Check Gateway berbasis protokol ICMP"
    },
    "jawaban": "d",
    "pembahasan": "Mekanisme Burst mengizinkan trafik melampaui Max-Limit hingga mencapai Burst-Limit selama rata-rata konsumsi dalam periode Burst-Time masih di bawah Burst-Threshold."
  },
  {
    "id": 19,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi memeriksa konfigurasi antrean seorang klien yang mengeluhkan koneksi video call-nya sering patah-patah setiap kali ia mulai mengunduh berkas besar. Konfigurasi antrean klien tersebut adalah `Max-Limit=5M/5M`, `Burst-Limit=10M/10M`, `Burst-Threshold=4M/4M`, `Burst-Time=10s/10s`, dengan jenis antrean (Queue Type) bawaan `default-small` (pfifo 10 paket). Mengapa antrean `default-small` memperburuk kualitas video call saat klien tersebut melakukan unduhan penuh?",
    "pilihan": {
      "a": "Kapasitas penyangga (queue size) default-small hanya menampung 10 paket sehingga ketika batas kecepatan tercapai, paket-paket real-time video call langsung dibuang (tail drop) dalam jumlah besar",
      "b": "Jenis antrean default-small menonaktifkan perhitungan Burst-Threshold sehingga kecepatan klien terus bertahan di angka 10 Mbps",
      "c": "Parameter default-small memaksa router membagi kecepatan 5 Mbps menjadi dua jalur terpisah masing-masing 2,5 Mbps",
      "d": "Antrean default-small hanya memproses paket data yang menggunakan protokol TCP dan membuang seluruh paket protokol UDP",
      "e": "Antrean default-small mengubah prioritas paket video call dari angka 1 menjadi angka 8 secara otomatis setiap 10 detik"
    },
    "jawaban": "a",
    "pembahasan": "`default-small` memiliki panjang antrean (pfifo limit) hanya 10 paket. Pada bandwidth besar atau trafik campuran, buffer 10 paket langsung meluap dan menyebabkan packet drop tinggi."
  },
  {
    "id": 20,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Dalam menyusun aturan Firewall Mangle untuk Load Balancing PCC, terdapat praktik standar untuk menambahkan parameter `connection-state=new` pada aturan `mark-connection` PCC. Tujuan teknis utama penambahan parameter tersebut adalah...",
    "pilihan": {
      "a": "Menghemat beban prosesor router dengan hanya menjalankan perhitungan hash PCC pada paket pertama saat koneksi baru terbentuk, sementara paket-paket berikutnya dalam sesi yang sama otomatis mewarisi tanda koneksi tersebut",
      "b": "Memastikan bahwa koneksi lama yang sedang berlangsung segera dipindahkan ke jalur ISP cadangan setiap kali terjadi perubahan beban trafik",
      "c": "Mencegah tabel pelacakan koneksi (Connection Tracking) menyimpan informasi sesi yang berasal dari protokol ICMP dan kueri DNS",
      "d": "Menghapus tanda rute (routing-mark) pada paket yang menuju jaringan lokal agar tidak terjadi perulangan paket di antarmuka bridge",
      "e": "Memaksa seluruh komputer klien untuk melakukan jabat tangan ulang TCP setiap sepuluh detik agar pembagian beban tetap merata"
    },
    "jawaban": "a",
    "pembahasan": "Menjalankan klasifikasi PCC pada setiap paket sangat boros CPU dan bisa memecah aliran jika paket berubah. Dengan `connection-state=new`, hash PCC cukup dihitung sekali di awal koneksi, lalu `mark-routing` membaca `connection-mark` tersebut untuk seluruh paket berikutnya."
  },
  {
    "id": 21,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Pada konfigurasi Simple Queue, seorang administrator mengisi parameter `Target` pada Parent Queue dengan alamat jaringan `192.168.10.0/24`, lalu membuat Child Queue di bawahnya dengan parameter `Target` diisi `192.168.20.5/32`. Mengapa Child Queue tersebut tidak dapat menerima aliran paket data secara semestinya di dalam hierarki tersebut?",
    "pilihan": {
      "a": "Prefiks subnet /32 pada Child Queue hanya dapat digunakan apabila Parent Queue menggunakan target berupa nama antarmuka fisik",
      "b": "Alamat IP Target pada Child Queue (192.168.20.5) berada di luar cakupan subnet Target milik Parent Queue-nya (192.168.10.0/24)",
      "c": "Parent Queue dan Child Queue tidak boleh memiliki nilai alamat IP target yang berbeda pada jaringan yang menggunakan NAT masquerade",
      "d": "Parameter Target pada Parent Queue harus selalu dikosongkan menjadi 0.0.0.0/0 agar dapat menaungi seluruh antrean anak di bawahnya",
      "e": "Alokasi bandwidth untuk jaringan 192.168.20.0/24 secara bawaan hanya dapat dikelola melalui menu Queue Tree dan bukan Simple Queue"
    },
    "jawaban": "b",
    "pembahasan": "Dalam hierarki Simple Queue, paket terlebih dahulu dicocokkan dengan `Target` milik Parent Queue. Karena `192.168.20.5` tidak termasuk dalam `192.168.10.0/24`, trafik tersebut tidak pernah masuk ke Parent."
  },
  {
    "id": 22,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Saat melakukan inspeksi lalu lintas pada router gateway yang menangani 300 klien aktif, teknisi mengamati bahwa aturan pemblokiran HTTPS berbasis `Layer 7 Protocols` (regex) menyebabkan penggunaan CPU melonjak hingga 100%, sedangkan aturan serupa yang ditulis menggunakan parameter `tls-host` hanya membebani CPU sebesar 12%. Perbedaan mendasar cara kerja kedua mekanisme di dalam RouterOS yang menyebabkan selisih beban CPU ekstrem tersebut adalah...",
    "pilihan": {
      "a": "Layer 7 Protocols mengumpulkan dan memindai puluhan paket awal dari setiap aliran koneksi dengan ekspresi reguler yang berat, sedangkan tls-host hanya memeriksa satu paket spesifik saat proses TLS Client Hello",
      "b": "Layer 7 Protocols melakukan proses dekripsi sertifikat SSL secara perangkat lunak pada prosesor, sedangkan tls-host menggunakan akselerasi perangkat keras pada chip switch",
      "c": "Layer 7 Protocols memeriksa lalu lintas dua arah (unggah dan unduh) secara terus-menerus selama sesi berlangsung, sedangkan tls-host hanya memeriksa paket ICMP",
      "d": "Layer 7 Protocols memaksa router menonaktifkan fitur FastTrack pada seluruh antarmuka jaringan, sedangkan tls-host berjalan secara paralel di luar tabel firewall",
      "e": "Layer 7 Protocols menyimpan seluruh log paket ke dalam penyimpanan NAND secara real-time, sedangkan tls-host hanya memproses data di dalam cache L1 prosesor"
    },
    "jawaban": "a",
    "pembahasan": "L7 Protocol melakukan buffering beberapa paket pertama per koneksi dan menjalankan pencocokan regex yang sangat mahal secara komputasi, sedangkan `tls-host` hanya membaca field SNI pada paket Client Hello."
  },
  {
    "id": 23,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Perbedaan mendasar antara layanan SOCKS5 Proxy dengan HTTP Web Proxy standar pada model referensi jaringan OSI adalah...",
    "pilihan": {
      "a": "SOCKS5 hanya dapat digunakan untuk meneruskan paket data yang berasal dari protokol ICMP dan ARP",
      "b": "SOCKS5 memiliki kapasitas penyimpanan tembolok (Cache on Disk) yang jauh lebih besar dibandingkan HTTP Web Proxy",
      "c": "SOCKS5 secara otomatis membelokkan seluruh lalu lintas HTTP tanpa perlu pengaturan pada aplikasi klien (Transparent Mode)",
      "d": "SOCKS5 bekerja pada lapisan fisik (Physical Layer) untuk memperkuat sinyal nirkabel antarkomputer",
      "e": "SOCKS5 bekerja pada lapisan yang lebih rendah (Session Layer) sehingga mampu meneruskan berbagai jenis lalu lintas aplikasi baik TCP maupun UDP, bukan sekadar lalu lintas web"
    },
    "jawaban": "e",
    "pembahasan": "SOCKS5 beroperasi pada Session Layer (Layer 5 OSI), bersifat agnostik terhadap protokol aplikasi, mendukung TCP maupun UDP, serta mendukung autentikasi, namun tidak melakukan caching."
  },
  {
    "id": 24,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Parameter Action pada aturan IP > Firewall > NAT yang berfungsi membelokkan paket data tujuan klien agar masuk ke porta layanan internal milik router MikroTik itu sendiri (seperti porta 8080) adalah...",
    "pilihan": {
      "a": "redirect",
      "b": "passthrough",
      "c": "drop",
      "d": "accept",
      "e": "masquerade"
    },
    "jawaban": "a",
    "pembahasan": "Action=redirect pada chain dstnat secara khusus mengalihkan paket tujuan ke alamat IP lokal router sendiri pada port yang ditentukan di kolom To Ports."
  },
  {
    "id": 25,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi membandingkan penggunaan parameter `Content` dengan parameter `TLS Host` pada menu IP > Firewall > Filter untuk memblokir situs HTTPS. Mengapa parameter `TLS Host` jauh lebih unggul dan direkomendasikan dibandingkan `Content` pada lalu lintas porta 443?",
    "pilihan": {
      "a": "Parameter Content memerlukan aktivasi fitur Cache on Disk terlebih dahulu sedangkan TLS Host bekerja tanpa memori RAM",
      "b": "Parameter TLS Host mampu mendekripsi muatan paket HTTPS secara penuh sehingga dapat menyaring kata kunci di dalam artikel",
      "c": "TLS Host hanya memeriksa paket jabat tangan awal (Client Hello) sehingga jauh lebih ringan bagi prosesor dan akurat mencocokkan nama domain, sedangkan Content memeriksa seluruh isi paket dan berisiko salah blokir",
      "d": "Parameter TLS Host secara otomatis menampilkan halaman kustom error.html milik Web Proxy pada peramban klien yang diblokir",
      "e": "Parameter Content hanya dapat digunakan untuk protokol UDP sedangkan TLS Host mendukung seluruh protokol jaringan termasuk ICMP"
    },
    "jawaban": "c",
    "pembahasan": "Matcher `Content` memindai payload string pada setiap paket (boros CPU dan rawan false positive), sedangkan `TLS Host` khusus memvalidasi ekstensi SNI pada TLS handshake."
  },
  {
    "id": 26,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Pada teknologi enkripsi TLS (Transport Layer Security) yang digunakan oleh HTTPS, bagian informasi mana yang masih dapat dilihat oleh router di tengah jalan saat sesi koneksi baru dimulai?",
    "pilihan": {
      "a": "Kuki sesi (session cookies) yang tersimpan di dalam memori peramban klien",
      "b": "Server Name Indication (SNI) di dalam paket Client Hello",
      "c": "Alamat URL lengkap beserta path direktori dan parameter kueri halaman",
      "d": "Isi berkas gambar, dokumen PDF, maupun video yang sedang diunduh",
      "e": "Nama pengguna dan kata sandi yang dikirimkan melalui formulir login web"
    },
    "jawaban": "b",
    "pembahasan": "Sebelum terowongan enkripsi terbentuk penuh, klien mengirimkan nama domain tujuan pada ekstensi SNI dalam paket TLS Client Hello agar server tahu sertifikat mana yang harus disajikan."
  },
  {
    "id": 27,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan memiliki router MikroTik utama dengan ether1 (WAN: 203.0.113.10), ether2 (LAN Staf: 192.168.10.1/24), dan ether3 (DMZ Server: 172.16.5.1/24). Administrator mengaktifkan SOCKS5 pada porta 1080 dengan aturan IP > Socks > Access: `Src. Address=203.0.113.50 (IP Rumah Admin) Action=allow`. Saat admin di rumah menghubungkan klien SSH-nya melalui SOCKS5 router menuju peladen Linux di DMZ (`172.16.5.20`), log di peladen Linux mencatat ada paket TCP SYN masuk dari `172.16.5.1`, namun koneksi tetap gagal (timeout). Setelah diaudit, ternyata administrator memasang aturan Firewall Filter di MikroTik: `chain=output out-interface=ether3 protocol=tcp action=drop`. Evaluasi mengapa aturan chain=output tersebut memutus komunikasi SOCKS5 ke DMZ adalah...",
    "pilihan": {
      "a": "Protokol SSH tidak dapat melewati terowongan SOCKS5 apabila tabel Connection Tracking mencatat adanya aturan drop pada antarmuka DMZ",
      "b": "Layanan SOCKS5 berjalan sebagai proses internal di dalam router MikroTik sehingga koneksi yang diteruskannya menuju peladen DMZ keluar melalui rantai output (chain=output), bukan chain=forward",
      "c": "Layanan SOCKS5 membutuhkan akses ke porta UDP 53 pada antarmuka ether3 sebelum dapat membuka sesi TCP ke peladen tujuan",
      "d": "Paket data dari klien rumah yang masuk melalui SOCKS5 mengalami translasi alamat sumber di chain=forward sebelum diteruskan ke antarmuka ether3",
      "e": "Aturan chain=output memblokir paket balasan SYN-ACK yang dikirimkan oleh peladen Linux menuju alamat IP publik 203.0.113.10"
    },
    "jawaban": "b",
    "pembahasan": "Berbeda dengan trafik forwarding biasa, layanan proxy internal (Web Proxy & SOCKS) mengakhiri sesi klien di `chain=input` dan membuka sesi baru dari router ke server tujuan melalui `chain=output`."
  },
  {
    "id": 28,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah rumah sakit menggunakan dual-ISP dengan Failover otomatis: ISP 1 (100 Mbps, Distance=1) dan ISP 2 (50 Mbps, Distance=2) menggunakan Recursive Routing ke `1.1.1.1`. Pada saat operasional klinik berjalan, terjadi gangguan singkat pada ISP 1 selama 15 detik yang memicu Failover ke ISP 2, lalu 15 detik kemudian ISP 1 pulih kembali. Staf administrasi mengeluhkan bahwa setelah ISP 1 pulih, koneksi telepon IP (VoIP/SIP) yang terhubung ke peladen PBX cloud tetap tidak mengeluarkan suara (one-way audio / putus) meskipun internet normal, sementara penjelajahan web berjalan lancar. Analisis teknis paling mendalam atas kegagalan pemulihan VoIP tersebut adalah...",
    "pilihan": {
      "a": "Kapasitas bandwidth ISP 2 yang hanya 50 Mbps menyebabkan antrean Simple Queue membuang seluruh paket suara dan mengunci porta SIP pada keadaan tertutup",
      "b": "Layanan Transparent Web Proxy pada router secara otomatis memblokir seluruh paket suara berprotokol UDP setiap kali terjadi perubahan status rute pada tabel perutean utama",
      "c": "Tabel ARP pada antarmuka WAN masih menyimpan alamat MAC modem ISP 2 sebagai gerbang utama sehingga paket balasan suara dari peladen PBX selalu ditolak oleh router",
      "d": "Protokol SIP dan RTP pada telepon IP secara arsitektural tidak mendukung perubahan nilai metrik Distance pada tabel perutean tanpa melakukan restart pada perangkat keras telepon",
      "e": "Entri pelacakan koneksi UDP untuk registrasi SIP masih bertahan di tabel Connection Tracking dengan translasi IP publik ISP 2 yang kini tidak lagi menjadi rute aktif keluar, sehingga terjadi ketidaksesuaian jalur (asymmetric state) hingga entri UDP tersebut dihapus atau kedaluwarsa"
    },
    "jawaban": "e",
    "pembahasan": "Sesi UDP registrasi SIP mengirim keep-alive secara berkala, menjaga entri Connection Tracking lama tetap hidup (belum timeout) dengan state NAT ISP 2 meskipun rute utama sudah kembali ke ISP 1 (ISP 1 kembali aktif -> paket SIP terganggu oleh state NAT lama hingga connection tracking di-flush atau timeout)."
  },
  {
    "id": 29,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang siswa mengubah ekstensi berkas templat halaman galat dari `error.html` menjadi `error.htm` setelah mengeditnya di Notepad, lalu mengunggahnya ke dalam folder `webproxy`. Saat diuji, halaman blokir yang muncul tetap tampilan lama bawaan MikroTik. Penyebab teknis masalah tersebut adalah...",
    "pilihan": {
      "a": "Sistem berkas pada partisi NAND MikroTik hanya mendukung penamaan berkas dengan empat huruf ekstensi",
      "b": "Layanan Web Proxy MikroTik dikodekan secara tetap (hardcoded) untuk hanya membaca berkas bernama persis error.html sehingga berkas error.htm diabaikan",
      "c": "Siswa tersebut belum menekan tombol Clear Cache setelah mengunggah berkas dengan nama baru",
      "d": "Ekstensi .htm hanya dapat dibaca oleh peramban Internet Explorer lama dan ditolak oleh peramban modern",
      "e": "Berkas dengan ekstensi .htm secara otomatis dianggap sebagai berkas sistem tersembunyi oleh Winbox"
    },
    "jawaban": "b",
    "pembahasan": "Daemon Web Proxy mencari nama file eksak `error.html`. Perubahan nama atau ekstensi (seperti `.htm` atau `Error.html` huruf kapital) menyebabkan file baru tidak terbaca."
  },
  {
    "id": 30,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Parameter Dst. Port yang harus diisi pada aturan Firewall NAT Redirect agar lalu lintas penjelajahan web standar (HTTP) milik klien dibelokkan ke layanan Web Proxy internal router adalah...",
    "pilihan": {
      "a": "53",
      "b": "21",
      "c": "22",
      "d": "80",
      "e": "110"
    },
    "jawaban": "d",
    "pembahasan": "Lalu lintas web HTTP tidak terenkripsi secara standar berjalan pada TCP port 80, yang kemudian dibelokkan ke port Web Proxy lokal (umumnya 8080 atau 3128)."
  },
  {
    "id": 31,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Dampak langsung yang dialami oleh pengguna yang sedang mengunduh berkas besar (misalnya file ISO 2 GB) melalui jalur ISP 1 tepat pada detik ketika kabel fisik ISP 1 terputus dan sistem melakukan Failover ke ISP 2 adalah...",
    "pilihan": {
      "a": "Peladen tujuan di internet secara otomatis mengenali perpindahan jalur ISP dan mengirimkan sisa paket ke alamat IP baru",
      "b": "Berkas yang sedang diunduh otomatis dipindahkan ke memori Cache on Disk router untuk diselesaikan di latar belakang",
      "c": "Sesi pengunduhan berlanjut dengan mulus tanpa jeda sedikit pun dan kecepatan unduhnya langsung bertambah dua kali lipat",
      "d": "Koneksi unduhan berubah menjadi status tertunda (pause) selama satu jam hingga jalur ISP 1 kembali pulih",
      "e": "Sesi pengunduhan tersebut terputus atau gagal dan harus dimulai ulang karena alamat IP publik sumber klien berubah menjadi milik ISP 2"
    },
    "jawaban": "e",
    "pembahasan": "Server tujuan di internet mengenal sesi TCP berdasarkan IP Publik ISP 1. Saat berpindah ke ISP 2 (NAT masquerade menggunakan IP Publik ISP 2), server tujuan tidak mengenali IP baru tersebut sehingga sesi TCP lama putus."
  },
  {
    "id": 32,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Perangkat lunak dasar yang paling umum dan mudah digunakan oleh teknisi jaringan untuk menyunting kode tampilan berkas `error.html` yang telah diunduh dari router MikroTik adalah...",
    "pilihan": {
      "a": "Utilitas pengujian kecepatan seperti Bandwidth Test atau iPerf",
      "b": "Aplikasi pengolah angka seperti Microsoft Excel atau LibreOffice Calc",
      "c": "Editor teks seperti Notepad, Notepad++, atau Visual Studio Code",
      "d": "Aplikasi pemantau paket seperti Wireshark atau Torch Winbox",
      "e": "Aplikasi pengelola partisi seperti Disk Management atau GParted"
    },
    "jawaban": "c",
    "pembahasan": "Karena `error.html` merupakan berkas teks berformat HTML/CSS standar, penyuntingannya dilakukan dengan text editor seperti Notepad, Notepad++, atau VS Code."
  },
  {
    "id": 33,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi membuat dua aturan Simple Queue: aturan pertama diberi nama `Total-Kantor` dengan Target=`192.168.1.0/24` dan Max-Limit=`20M/20M`; aturan kedua diberi nama `PC-Direktur` dengan Target=`192.168.1.10/32` dan Max-Limit=`10M/10M`. Namun, teknisi tersebut lupa mengatur parameter `Parent` pada aturan `PC-Direktur` (masih terisi `none`). Dampak yang terjadi pada manajemen bandwidth adalah...",
    "pilihan": {
      "a": "Aturan PC-Direktur berdiri sendiri di luar hierarki Total-Kantor sehingga lalu lintasnya tidak dihitung dalam batasan 20 Mbps milik jaringan kantor",
      "b": "Router MikroTik membatasi kecepatan komputer direktur hingga 0 kbps hingga parameter Parent diarahkan ke antarmuka jaringan lokal",
      "c": "Aturan PC-Direktur secara otomatis mewarisi seluruh parameter Limit-At dan Priority dari aturan Total-Kantor karena berada di dalam subnet yang sama",
      "d": "Seluruh lalu lintas dari jaringan 192.168.1.0/24 akan dialihkan masuk ke dalam antrean PC-Direktur dengan kecepatan maksimal 10 Mbps",
      "e": "Komputer direktur mengalami pemutusan koneksi total karena terjadi tumpang tindih alamat IP target antara kedua aturan antrean tersebut"
    },
    "jawaban": "a",
    "pembahasan": "Tanpa menghubungkan properti `Parent=Total-Kantor` pada `PC-Direktur`, keduanya menjadi antrean independen (flat), dan bahkan antrean pertama di atas dapat menangkap trafik lebih dulu."
  },
  {
    "id": 34,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah jaringan sekolah memiliki peladen e-learning internal (IP: 192.168.50.10) yang diakses oleh siswa melalui peramban web menggunakan protokol HTTP. Setelah Transparent Proxy diaktifkan untuk jaringan siswa (192.168.10.0/24), akses ke peladen lokal tersebut terasa melambat karena ikut melewati proses pemeriksaan Web Proxy. Solusi konfigurasi paling tepat pada aturan NAT Redirect agar lalu lintas menuju peladen lokal tidak dibelokkan ke proxy adalah...",
    "pilihan": {
      "a": "Menonaktifkan aturan masquerade pada jaringan siswa sehingga lalu lintas lokal tidak perlu diterjemahkan oleh router",
      "b": "Mengubah parameter To Ports pada aturan NAT Redirect dari 8080 menjadi 80 agar paket langsung menuju peladen e-learning",
      "c": "Memindahkan aturan NAT Redirect ke urutan paling bawah di bawah aturan drop pada menu IP > Firewall > Filter",
      "d": "Mengubah protokol pada aturan NAT Redirect dari TCP menjadi UDP khusus untuk alamat IP peladen e-learning",
      "e": "Menambahkan pengecualian tujuan dengan mengisi parameter Dst. Address = !192.168.50.10 pada aturan NAT Redirect"
    },
    "jawaban": "e",
    "pembahasan": "Tanda seru (!) berarti 'selain/kecuali' (negasi). Mengisi Dst. Address = !192.168.50.10 membuat trafik menuju server lokal melewati (bypass) aturan redirect ke proxy."
  },
  {
    "id": 35,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator jaringan menemukan bahwa meskipun sudah memasang aturan `chain=dstnat in-interface=ether2 protocol=tcp dst-port=80 action=redirect to-ports=8080`, sebagian kecil perangkat klien yang secara manual menyetel alamat IP router (192.168.1.1) dan porta 8080 pada pengaturan proxy perambannya tetap bisa menggunakan Web Proxy, namun administrator ingin memaksa semua klien hanya boleh menggunakan mode Transparent dan menolak koneksi proxy eksplisit langsung ke porta 8080. Kombinasi aturan Firewall yang paling tepat untuk mencapai tujuan tersebut adalah...",
    "pilihan": {
      "a": "Menambahkan aturan pada chain=forward dengan parameter protocol=tcp dst-port=8080 dan action=drop untuk seluruh alamat IP sumber lokal",
      "b": "Mengubah parameter To Ports pada aturan NAT Redirect menjadi 80 dan mematikan layanan Web Proxy pada menu IP > Web Proxy > Settings",
      "c": "Mengaktifkan fitur Anonymous Proxy dan mengubah parameter Max. Client Connections menjadi angka nol pada jendela pengaturan proksi",
      "d": "Menghapus seluruh daftar alamat IP pada menu IP > Web Proxy > Access dan menggantinya dengan aturan Action=deny untuk porta 80",
      "e": "Menandai paket yang masuk melalui aturan NAT Redirect menggunakan Mangle (packet-mark) atau menolaknya di chain=input jika tidak melalui proses dstnat"
    },
    "jawaban": "e",
    "pembahasan": "Koneksi langsung ke IP_Router:8080 melewati chain=input tanpa status `connection-nat-state=dstnat`. Dengan memblokir paket ke port 8080 di chain=input yang bukan berstatus `dstnat`, hanya trafik hasil redirect transparan yang diizinkan."
  },
  {
    "id": 36,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi menerapkan Transparent Proxy pada jaringan dengan dua antarmuka: ether1 terhubung ke modem ISP (WAN) dan ether2 terhubung ke switch jaringan lokal (LAN). Namun, saat diuji dari komputer klien, halaman web tidak terbuka dan muncul pesan 'Connection Refused'. Setelah diperiksa, aturan NAT Redirect sudah mengarah ke to-ports=8080, tetapi layanan Web Proxy belum dicentang pada kotak 'Enabled'. Penyebab teknis munculnya pesan 'Connection Refused' tersebut adalah...",
    "pilihan": {
      "a": "Tabel routing router kehilangan rute default menuju gerbang ISP akibat aktifnya aturan dstnat pada antarmuka ether2",
      "b": "Komputer klien tidak menerima informasi DNS dari DHCP Server sehingga gagal menerjemahkan nama domain situs",
      "c": "Modem ISP menolak paket yang berasal dari porta 8080 karena dianggap sebagai lalu lintas berbahaya dari jaringan lokal",
      "d": "Peramban klien secara otomatis memblokir koneksi ke porta 8080 apabila tidak dilengkapi dengan sertifikat SSL",
      "e": "Paket HTTP klien berhasil dibelokkan ke porta 8080 milik router, namun tidak ada proses layanan yang mendengarkan (listening) pada porta tersebut"
    },
    "jawaban": "e",
    "pembahasan": "NAT Redirect tetap membelokkan paket ke TCP port 8080 router. Karena service Web Proxy berstatus disabled (port 8080 tertutup), kernel router membalas dengan paket TCP RST (Connection Refused)."
  },
  {
    "id": 37,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Metode jenis antrean (Queue Type) pada MikroTik RouterOS yang dirancang untuk membagi lebar pita secara otomatis, adil, dan merata kepada banyak pengguna dinamis hanya dengan menggunakan satu aturan antrean adalah...",
    "pilihan": {
      "a": "BFIFO (Byte First In First Out)",
      "b": "SFQ (Stochastic Fairness Queuing)",
      "c": "FIFO (First In First Out)",
      "d": "PCQ (Per Connection Queue)",
      "e": "RED (Random Early Detection)"
    },
    "jawaban": "d",
    "pembahasan": "PCQ (Per Connection Queue) secara otomatis mengelompokkan aliran trafik berdasarkan classifier dan membagi total bandwidth secara adil ke setiap sub-stream aktif."
  },
  {
    "id": 38,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Apabila seorang administrator menetapkan `Max-Limit = 10 Mbps` pada Parent Queue, lalu pada satu-satunya Child Queue di bawahnya ia mengatur `Limit-At = 4 Mbps` dan `Max-Limit = 6 Mbps`. Berapa kecepatan maksimal yang dapat diperoleh klien Child tersebut meskipun seluruh kapasitas Parent 10 Mbps sedang tidak digunakan oleh siapa pun?",
    "pilihan": {
      "a": "16 Mbps",
      "b": "8 Mbps",
      "c": "10 Mbps",
      "d": "4 Mbps",
      "e": "6 Mbps"
    },
    "jawaban": "e",
    "pembahasan": "Meskipun Parent punya sisa hingga 10 Mbps, Child dibatasi oleh langit-langit `Max-Limit` miliknya sendiri sebesar 6 Mbps."
  },
  {
    "id": 39,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Pada konfigurasi rute default di menu `IP > Routes`, opsi parameter `Check Gateway` yang digunakan agar router secara berkala mengirimkan paket uji ke alamat gerbang ISP untuk memastikan jalur benar-benar aktif adalah...",
    "pilihan": {
      "a": "telnet",
      "b": "dhcp",
      "c": "traceroute",
      "d": "none",
      "e": "ping"
    },
    "jawaban": "e",
    "pembahasan": "Mengatur `Check Gateway = ping` membuat router mengirimkan ICMP echo request setiap 10 detik ke gateway; jika gagal berturut-turut, rute dinonaktifkan otomatis (unreachable) sehingga failover berjalan."
  },
  {
    "id": 40,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Dalam menyunting berkas `error.html` agar tampilan halaman peringatan blokir terlihat rapi saat dibuka melalui perangkat ponsel pintar (smartphone) maupun layar komputer desktop, penambahan baris kode HTML standar yang paling tepat diletakkan di dalam bagian `<head>` adalah...",
    "pilihan": {
      "a": "<link rel=\"cache-control\" href=\"no-cache\">",
      "b": "<meta http-equiv=\"refresh\" content=\"0;url=127.0.0.1\">",
      "c": "<script type=\"text/socks5\" src=\"port1080.js\"></script>",
      "d": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "e": "<base target=\"_transparent_proxy\">"
    },
    "jawaban": "d",
    "pembahasan": "Tag meta `viewport` mengatur skala tampilan halaman web agar responsif menyesuaikan lebar layar perangkat mobile maupun desktop."
  },
  {
    "id": 41,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Sebuah perusahaan menerapkan dua lapis kontrol akses untuk layanan SOCKS5: pertama pada IP > Firewall > Filter (chain=input), dan kedua pada IP > Socks > Access. Jika administrator mengizinkan subnet `192.168.1.0/24` pada Firewall Filter porta 1080, lalu di dalam IP > Socks > Access ia membuat aturan:\n`Src. Address=192.168.1.10 Dst. Address=10.0.0.0/8 Action=allow`\n`Src. Address=192.168.1.0/24 Action=deny`\nApa yang terjadi ketika host `192.168.1.10` mencoba mengakses situs web publik di internet (`8.8.4.4`) melalui SOCKS5 tersebut?",
    "pilihan": {
      "a": "Jabat tangan awal (handshake) TCP ke porta 1080 router berhasil melewati Firewall Filter, namun permintaan penerusan ke tujuan 8.8.4.4 ditolak oleh aturan kedua pada IP > Socks > Access",
      "b": "Router akan mengalihkan permintaan ke 8.8.4.4 menuju layanan Web Proxy pada porta 8080 sebagai jalur cadangan tanpa autentikasi",
      "c": "Permintaan ke 8.8.4.4 berhasil diteruskan karena subnet 10.0.0.0/8 secara otomatis mencakup seluruh alamat IP publik yang tidak terdaftar",
      "d": "Layanan SOCKS5 mengalami crash sementara karena adanya konflik antara aturan izin spesifik dan aturan penolakan subnet pada tabel yang sama",
      "e": "Koneksi langsung ditolak pada tingkat Firewall Filter sebelum paket TCP SYN mencapai layanan SOCKS5 di dalam sistem operasi router"
    },
    "jawaban": "a",
    "pembahasan": "Firewall Filter hanya memeriksa paket menuju router (TCP 1080 -> lolos), lalu daemon SOCKS5 memeriksa tujuan request (`8.8.4.4`). Karena tidak cocok dengan aturan #0 (`10.0.0.0/8`), request jatuh ke aturan #1 (`deny`)."
  },
  {
    "id": 42,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam perhitungan kapasitas memori RAM yang dibutuhkan oleh sebuah instance PCQ pada router MikroTik dengan spesifikasi RAM terbatas (misalnya 64 MB), seorang administrator menetapkan `Limit = 50 KiB` dan `Total Limit = 100000 KiB`. Jika jaringan mengalami serangan DDoS berbasis UDP flood dengan jutaan alamat IP sumber acak (spoofed IP) yang melewati antrean PCQ tersebut, dampak paling kritis terhadap perangkat keras router adalah...",
    "pilihan": {
      "a": "Layanan DHCP Server akan membagikan seluruh sisa alamat IP publik ke perangkat penyerang di luar jaringan lokal",
      "b": "PCQ akan berusaha menciptakan jutaan sub-stream baru hingga menghabiskan seluruh alokasi Total Limit (~100 MB), menyebabkan router kehabisan memori RAM (Out of Memory) dan melakukan reboot paksa",
      "c": "Tabel perutean utama router akan terhapus secara permanen sehingga administrator harus melakukan instalasi ulang sistem operasi melalui Netinstall",
      "d": "Algoritma PCQ akan mengubah seluruh lalu lintas serangan menjadi Cache HIT dan menyimpannya ke dalam memori flash internal router",
      "e": "Antarmuka Ethernet router akan menurunkan kecepatan tautannya secara otomatis dari 1 Gbps menjadi 10 Mbps untuk menahan banjir paket"
    },
    "jawaban": "b",
    "pembahasan": "Setiap IP unik menciptakan sub-stream baru di memori hingga batas `Total Limit` (100.000 KiB ≈ 97,6 MB). Pada router ber-RAM 64 MB, alokasi buffer penuh akibat spoofed IP flood memicu OOM (Out of Memory) crash/reboot."
  },
  {
    "id": 43,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Alasan teknis mendasar mengapa antrean anak (Child Queue) tidak pernah diizinkan mengunduh data melampaui nilai `Max-Limit` yang ditetapkan pada antrean induknya (Parent Queue) adalah...",
    "pilihan": {
      "a": "Layanan Web Proxy pada MikroTik membuang seluruh paket data yang melebihi kapasitas antrean induk sebelum masuk ke jaringan lokal",
      "b": "Kartu jaringan Ethernet pada router menurunkan frekuensi sinyal listrik kabel UTP sesuai angka Max-Limit Parent Queue",
      "c": "Sistem operasi Windows dan Linux pada komputer klien secara otomatis membatasi paket masuk sesuai nilai Parent Queue",
      "d": "Parent Queue bertindak sebagai pipa utama penyedia token bandwidth sehingga kapasitas maksimalnya menjadi langit-langit absolut bagi seluruh antrean di bawahnya",
      "e": "Tabel perutean Mangle secara otomatis mengubah rute paket yang melebihi batas Parent menuju antarmuka loopback"
    },
    "jawaban": "d",
    "pembahasan": "Secara arsitektural di HTB, Child Queue meminjam/mengambil token bandwidth dari Parent Queue. Karena Parent hanya menghasilkan token maksimal sesuai `Max-Limit`-nya, Child mustahil melebihinya."
  },
  {
    "id": 44,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Keunggulan utama penerapan Transparent Web Proxy dibandingkan dengan Regular (Manual) Web Proxy pada jaringan komputer sekolah dengan ratusan klien adalah...",
    "pilihan": {
      "a": "Seluruh lalu lintas HTTPS pada porta 443 otomatis terdekripsi tanpa memerlukan sertifikat keamanan",
      "b": "Klien tidak perlu mengatur alamat IP dan porta proksi secara manual pada setiap peramban web mereka",
      "c": "Setiap komputer klien mendapatkan alamat IP publik statis secara otomatis dari fitur Web Proxy",
      "d": "Kabel jaringan lokal tidak lagi memerlukan perangkat switch karena paket langsung dialihkan oleh proxy",
      "e": "Kecepatan internet dari penyedia layanan (ISP) otomatis meningkat dua kali lipat tanpa biaya tambahan"
    },
    "jawaban": "b",
    "pembahasan": "Transparent Proxy membelokkan trafik HTTP secara otomatis di tingkat router menggunakan Firewall NAT, sehingga pengguna tidak perlu melakukan konfigurasi proxy di browser."
  },
  {
    "id": 45,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Untuk mengosongkan seluruh berkas tembolok yang sudah menumpuk di dalam penyimpanan Web Proxy MikroTik agar sistem kembali membangun cache dari awal, administrator dapat menekan tombol...",
    "pilihan": {
      "a": "Clear Cache yang tersedia di dalam jendela Web Proxy Settings",
      "b": "Reset Counters yang mengenolkan perhitungan paket pada aturan Firewall",
      "c": "Flush DNS yang menghapus daftar terjemahan domain di cache DNS",
      "d": "Disable Proxy yang menghentikan sementara layanan proksi pada porta 8080",
      "e": "Reset HTML yang mengembalikan tampilan halaman galat ke pengaturan pabrik"
    },
    "jawaban": "a",
    "pembahasan": "Tombol Clear Cache berfungsi menghapus seluruh data objek web yang tersimpan di dalam cache disk/RAM router untuk membersihkan ruang penyimpanan."
  },
  {
    "id": 46,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah instansi memiliki koneksi simetris 40 Mbps yang diatur dalam hierarki Queue Tree dengan Root Parent `Max-Limit = 40M`. Di bawahnya terdapat dua cabang utama:\n- Cabang Akademik: `Limit-At = 25M`, `Max-Limit = 35M`, `Priority = 2`\n- Cabang Administrasi: `Limit-At = 15M`, `Max-Limit = 30M`, `Priority = 4`\nDi dalam Cabang Akademik terdapat dua leaf queue: `Lab-Komputer` (`Limit-At=15M, Max-Limit=35M, Priority=4`) dan `Perpustakaan` (`Limit-At=10M, Max-Limit=20M, Priority=1`). Apabila sekarang `Administrasi` mendadak mengunduh cadangan database secara penuh (maksimal), sementara `Perpustakaan` dan `Lab-Komputer` juga tetap mengunduh penuh secara bersamaan, berapakah pembagian kecepatan aktual untuk `Administrasi`, `Perpustakaan`, dan `Lab-Komputer`?",
    "pilihan": {
      "a": "Administrasi = 10 Mbps, Perpustakaan = 15 Mbps, dan Lab-Komputer = 15 Mbps",
      "b": "Administrasi = 20 Mbps, Perpustakaan = 10 Mbps, dan Lab-Komputer = 10 Mbps",
      "c": "Administrasi = 15 Mbps, Perpustakaan = 20 Mbps, dan Lab-Komputer = 5 Mbps",
      "d": "Administrasi = 15 Mbps, Perpustakaan = 10 Mbps, dan Lab-Komputer = 15 Mbps",
      "e": "Administrasi = 15 Mbps, Perpustakaan = 15 Mbps, dan Lab-Komputer = 10 Mbps"
    },
    "jawaban": "d",
    "pembahasan": "Semua aktif penuh: Root Parent 40M memenuhi garansi Cabang Akademik (25M) dan Cabang Administrasi (15M) -> 25 + 15 = 40M (sisa 0M). Di dalam Akademik (25M), garansi Perpustakaan (10M) + Lab (15M) = 25M (sisa 0M). Semua mendapat tepat nilai Limit-At masing-masing."
  },
  {
    "id": 47,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Metode lain untuk memblokir situs HTTPS adalah menggunakan teknik 'DNS Sinkhole' atau 'Static DNS' pada MikroTik, yaitu dengan mengarahkan nama domain terlarang (misal `*.instagram.com`) ke alamat IP lokal yang tidak aktif (seperti `127.0.0.1` atau `0.0.0.0`) di menu IP > DNS > Static. Agar metode ini tidak dapat dipintas dengan mudah oleh siswa yang mengganti pengaturan DNS di komputernya menjadi `8.8.8.8`, konfigurasi pendukung apa yang wajib ditambahkan pada Firewall NAT?",
    "pilihan": {
      "a": "Membuat aturan dstnat untuk membelokkan seluruh lalu lintas UDP dan TCP porta 53 dari jaringan lokal menuju layanan DNS internal router (action=redirect to-ports=53)",
      "b": "Membuat aturan srcnat masquerade khusus untuk alamat IP 8.8.8.8 pada antarmuka jaringan lokal agar paket DNS ditolak",
      "c": "Mengaktifkan fitur Transparent Web Proxy pada porta 53 dan mengarahkannya ke direktori penyimpanan cache lokal",
      "d": "Menambahkan aturan pada chain=input untuk memblokir seluruh paket ICMP yang berasal dari peladen DNS publik",
      "e": "Mengubah parameter Allow Remote Requests pada menu IP > DNS menjadi tidak aktif agar klien tidak bisa bertanya ke router"
    },
    "jawaban": "a",
    "pembahasan": "Transparent DNS (NAT redirect TCP/UDP port 53 ke router) memaksa semua kueri DNS klien tetap dijawab oleh DNS MikroTik meskipun user menyetel DNS manual (8.8.8.8/1.1.1.1) di perangkatnya."
  },
  {
    "id": 48,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Nama jenis antrean bawaan (default queue type) di MikroTik RouterOS yang sudah dikonfigurasi siap pakai untuk membagi bandwidth unduhan secara merata menggunakan PCQ adalah...",
    "pilihan": {
      "a": "default-small",
      "b": "only-hardware-queue",
      "c": "multi-queue-ethernet-default",
      "d": "wireless-default",
      "e": "pcq-download-default"
    },
    "jawaban": "e",
    "pembahasan": "MikroTik menyediakan dua profil bawaan siap pakai pada Queue Types: `pcq-download-default` (classifier `dst-address`, rate 0) dan `pcq-upload-default` (classifier `src-address`, rate 0)."
  },
  {
    "id": 49,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Mengapa dalam praktik perancangan QoS (Quality of Service) pada router gateway yang terhubung ke modem ISP berkecepatan 50 Mbps, administrator sangat disarankan mengatur nilai `Max-Limit` pada Parent Queue sedikit di bawah kecepatan langganan ISP (misalnya `45 Mbps` atau `47 Mbps`)?",
    "pilihan": {
      "a": "Karena algoritma Hierarchical Token Bucket memiliki galat perhitungan sekitar 10 persen yang menyebabkan kecepatan aktual selalu melampaui batas",
      "b": "Agar titik antrean (bottleneck) dan penjadwalan prioritas paket sepenuhnya dikendalikan oleh router MikroTik sendiri, bukan oleh antrean FIFO standar milik modem ISP yang mengabaikan prioritas",
      "c": "Agar sisa bandwidth sebesar 3 hingga 5 Mbps dapat disimpan oleh fitur Web Proxy ke dalam penyimpanan Cache on Disk untuk keperluan cadangan",
      "d": "Karena modem ISP secara otomatis memutus koneksi internet apabila antarmuka router mengirimkan paket data tepat pada angka 50 Mbps",
      "e": "Untuk mencegah terjadinya kenaikan suhu berlebih pada chip switch router akibat pembacaan tabel perutean yang terlalu cepat"
    },
    "jawaban": "b",
    "pembahasan": "Jika Parent disetel >= 50 Mbps, antrean penuh terjadi di buffer modem ISP (yang memakai FIFO buta tanpa QoS), sehingga prioritas HTB di MikroTik menjadi tidak efektif. Menyetel Parent sedikit di bawah kecepatan real ISP menjaga kontrol bottleneck tetap di MikroTik."
  },
  {
    "id": 50,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Administrator jaringan memiliki koneksi internet 40 Mbps dan ingin menerapkan PCQ untuk 20 karyawan dengan ketentuan: tidak ada karyawan yang boleh mengunduh lebih cepat dari 5 Mbps meskipun kantor sedang sepi, tetapi jika semua karyawan aktif bersamaan maka bandwidth dibagi rata. Konfigurasi PCQ yang paling tepat untuk memenuhi syarat tersebut adalah...",
    "pilihan": {
      "a": "Mengatur Limit-At pada Simple Queue sebesar 40 Mbps dan mengatur parameter Rate pada PCQ Queue Type sebesar 0",
      "b": "Mengatur Max-Limit pada Simple Queue sebesar 40 Mbps dan mengatur parameter Rate pada PCQ Queue Type sebesar 5M",
      "c": "Mengatur Max-Limit pada Simple Queue sebesar 5 Mbps dan mengatur parameter Rate pada PCQ Queue Type sebesar 40M",
      "d": "Mengatur Max-Limit pada Simple Queue sebesar 40 Mbps dan mengatur parameter Burst-Threshold pada PCQ sebesar 5M",
      "e": "Mengatur Limit-At pada Simple Queue sebesar 5 Mbps dan mencentang seluruh parameter classifier pada Queue Types"
    },
    "jawaban": "b",
    "pembahasan": "`Max-Limit=40M` membatasi pipa keseluruhan kantor, dan `PCQ Rate=5M` membatasi setiap individu maksimal 5 Mbps saat sepi (misal 2 orang aktif -> masing-masing 5M, sisa 30M idle), namun saat 20 orang aktif -> 40M / 20 = 2M per orang."
  },
  {
    "id": 51,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Seorang karyawan sedang melakukan rapat daring menggunakan aplikasi Zoom/Google Meet (berbasis UDP real-time) saat jalur ISP 1 tiba-tiba putus dan sistem melakukan Failover ke ISP 2. Selama 5 hingga 10 detik pertama setelah ISP 1 putus, suara dan gambar rapat sempat membeku (freeze) sebelum akhirnya tersambung kembali dengan normal melalui ISP 2. Penyebab jeda waktu pemulihan tersebut adalah...",
    "pilihan": {
      "a": "Waktu yang dibutuhkan oleh Web Proxy untuk memindahkan seluruh berkas Cache on Disk dari partisi ISP 1 menuju partisi ISP 2",
      "b": "Waktu yang dibutuhkan oleh kabel UTP untuk melakukan negosiasi ulang kecepatan dari mode Gigabit menjadi Fast Ethernet",
      "c": "Waktu yang dibutuhkan oleh komputer karyawan untuk meminta pembaruan sewa alamat IP baru dari layanan DHCP Server",
      "d": "Waktu yang dibutuhkan oleh tabel Simple Queue untuk menghapus seluruh antrean lama dan menghitung ulang nilai Limit-At",
      "e": "Waktu yang dibutuhkan oleh Check Gateway untuk mendeteksi kegagalan ping berturut-turut serta waktu bagi aplikasi rapat untuk membangun sesi UDP baru melalui alamat IP publik ISP 2"
    },
    "jawaban": "e",
    "pembahasan": "`Check Gateway = ping` mengirimkan ping tiap 10 detik dan butuh 2x timeout untuk menonaktifkan rute (~20 detik), ditambah waktu klien/aplikasi me-reconnect stream UDP ke IP publik baru ISP 2."
  },
  {
    "id": 52,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Mengapa pada skenario Failover, administrator sering menambahkan skrip pembersih tabel koneksi (`/ip firewall connection remove [find]`) pada bagian `up-script` atau `down-script` alat pemantau `Netwatch` saat terjadi perpindahan jalur dari ISP 1 ke ISP 2?",
    "pilihan": {
      "a": "Untuk mengosongkan seluruh isi memori penyimpanan Cache on Disk agar ruang diska kembali bersih setelah terjadi gangguan jaringan",
      "b": "Untuk mereset seluruh aturan pembatasan kecepatan pada Simple Queue agar klien mendapatkan kecepatan penuh saat jalur cadangan aktif",
      "c": "Untuk mematikan layanan Transparent Web Proxy secara otomatis apabila kecepatan jalur ISP cadangan lebih lambat daripada ISP utama",
      "d": "Untuk menghapus daftar alamat IP klien pada DHCP Server Leases sehingga setiap komputer mendapatkan alamat IP privat yang baru",
      "e": "Untuk menghapus entri koneksi lama (terutama sesi UDP/VoIP/SIP yang terus mengirim paket) yang masih terikat pada IP publik ISP 1 mati di tabel NAT agar segera dipaksa membuat sesi baru melalui ISP 2"
    },
    "jawaban": "e",
    "pembahasan": "Untuk aliran UDP terus-menerus (seperti telepon VoIP/SIP atau tunnel WireGuard), aplikasi terus mengirim paket setiap detik sehingga entry Connection Tracking lama tetap hidup (tidak timeout) dan terus memakai IP NAT ISP 1 yang sudah mati. Menghapus connection tracking memaksa sesi terbentuk ulang via ISP 2."
  },
  {
    "id": 53,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Fitur pada MikroTik Firewall yang bertugas mencatat dan melacak status setiap sesi aliran paket data (seperti New, Established, Related) agar router tahu ke mana harus meneruskan paket balasan disebut...",
    "pilihan": {
      "a": "Connection Tracking",
      "b": "Traffic Flow",
      "c": "Address List",
      "d": "Layer 7 Protocols",
      "e": "Neighbor Discovery"
    },
    "jawaban": "a",
    "pembahasan": "Connection Tracking memantau siklus hidup koneksi di memori router (menyimpan pasangan IP/port sumber-tujuan dan status translasi NAT) untuk memproses paket secara stateful."
  },
  {
    "id": 54,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Ketika melakukan kustomisasi `error.html` yang menyertakan tautan menuju formulir pengajuan pembukaan blokir situs pada peladen intranet internal (`http://helpdesk.kantor.local`), administrator mendapati bahwa klik pada tautan tersebut justru memunculkan kembali halaman `error.html` yang sama. Setelah diperiksa, susunan aturan pada IP > Web Proxy > Access adalah:\nBaris #0: `Dst. Host=*youtube* Action=deny`\nBaris #1: `Dst. Path=*video* Action=deny`\nBaris #2: `Dst. Host=helpdesk.kantor.local Action=allow`\nTernyata URL lengkap formulir pengajuan tersebut adalah `http://helpdesk.kantor.local/form-akses-video.html`. Mengapa tautan tersebut tetap terblokir meskipun sudah ada Baris #2?",
    "pilihan": {
      "a": "Aturan Action=allow pada menu Web Proxy Access hanya berfungsi apabila ditempatkan pada Baris #0 di atas seluruh aturan pemblokiran",
      "b": "Tanda hubung (-) pada nama berkas form-akses-video.html tidak dikenali oleh pengurai sintaksis URL pada layanan Web Proxy MikroTik",
      "c": "Parameter Dst. Host tidak mendukung nama domain lokal yang menggunakan akhiran .local tanpa didaftarkan terlebih dahulu pada peladen DNS publik",
      "d": "URL formulir mengandung kata 'video' pada bagian path-nya sehingga tertangkap dan diblokir oleh aturan pada Baris #1 sebelum evaluasi mencapai aturan izin di Baris #2",
      "e": "Peramban klien mengirimkan permintaan tautan tersebut menggunakan protokol HTTPS yang secara otomatis ditolak oleh aturan Baris #1"
    },
    "jawaban": "d",
    "pembahasan": "Evaluasi berurutan Top-Down: URL `http://helpdesk.kantor.local/form-akses-video.html` cocok dengan `Dst. Path=*video*` pada Baris #1 (`deny`), sehingga langsung diblokir sebelum mencapai Baris #2."
  },
  {
    "id": 55,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Seorang administrator jaringan merancang sistem Failover berlapis (Multi-Host Recursive Routing) untuk memastikan tidak terjadi *false positive* (salah deteksi mati) apabila satu peladen publik uji (misalnya `8.8.8.8`) mengalami gangguan atau memblokir paket ping. Ia mengonfigurasi rute default `0.0.0.0/0` ke `ISP 1` agar bergantung pada dua target uji sekaligus: `8.8.8.8` dan `1.1.1.1` (menggunakan dua rute default dengan `Distance=1` dan `Distance=2` yang masing-masing merujuk ke target uji berbeda melalui ISP 1, sedangkan ISP 2 diletakkan pada `Distance=3`). Keunggulan utama arsitektur Multi-Host Recursive Routing ini dibandingkan bergantung pada satu target IP tunggal adalah...",
    "pilihan": {
      "a": "Memungkinkan komputer klien di jaringan lokal melakukan ping ke internet meskipun kedua jalur koneksi ISP sedang mengalami pemutusan fisik secara bersamaan",
      "b": "Jalur ISP 1 hanya akan dinyatakan mati dan dialihkan ke ISP 2 apabila kedua peladen publik global (8.8.8.8 dan 1.1.1.1) gagal dijangkau secara bersamaan, sehingga mencegah perpindahan rute yang tidak perlu akibat gangguan satu peladen uji",
      "c": "Router dapat menggabungkan kecepatan unduh dari kedua peladen publik tersebut sehingga kapasitas bandwidth jalur ISP 1 meningkat dua kali lipat secara otomatis",
      "d": "Waktu deteksi kegagalan jaringan berkurang dari 20 detik menjadi 1 milidetik karena paket ping dikirimkan secara paralel melalui protokol UDP",
      "e": "Tabel Connection Tracking tidak perlu lagi mencatat sesi koneksi yang menuju peladen DNS karena kedua alamat IP tersebut sudah terdaftar di tabel perutean"
    },
    "jawaban": "b",
    "pembahasan": "Jika hanya mengecek satu host (misal `8.8.8.8`) dan server Google mengalami gangguan sesaat, router akan salah mengira ISP 1 mati. Mengecek 2 host global berbeda (`8.8.8.8` dan `1.1.1.1`) dengan distance bertingkat memastikan failover hanya aktif jika internet ISP 1 benar-benar putus total."
  },
  {
    "id": 56,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Ketika seorang pengguna meminta sebuah halaman web dan berkas tersebut sudah tersedia di dalam penyimpanan lokal router sehingga tidak perlu diunduh ulang dari internet, status transaksi ini disebut...",
    "pilihan": {
      "a": "Cache HIT yang menghemat konsumsi bandwidth pada jalur WAN",
      "b": "Connection Timeout akibat kegagalan resolusi nama domain pada DNS",
      "c": "Packet Drop yang disebabkan oleh penuhnya antrean Simple Queue klien",
      "d": "Cache MISS yang memaksa router membuka koneksi TCP baru ke peladen luar",
      "e": "Transparent Redirect yang mengalihkan porta 443 menuju porta 8080"
    },
    "jawaban": "a",
    "pembahasan": "Cache HIT terjadi apabila objek yang diminta klien ditemukan di penyimpanan proxy lokal, sehingga dikirim langsung lewat jaringan LAN tanpa membebani jalur WAN."
  },
  {
    "id": 57,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Dalam perancangan manajemen bandwidth menggunakan `Queue Tree` berbasis tanda paket (Packet Mark) dari Firewall Mangle, seorang teknisi membuat Parent Queue untuk unduhan dengan `Parent=ether2-LAN` dan `Max-Limit=50M`. Di bawahnya terdapat dua Child Queue: `Child-Game` (Limit-At=10M, Max-Limit=30M, Priority=1) dan `Child-Download` (Limit-At=45M, Max-Limit=50M, Priority=8). Ketika lalu lintas game dan unduhan sama-sama padat, trafik game mengalami lag parah dan kehilangan garansi 10 Mbps-nya. Mengapa kondisi ini terjadi?",
    "pilihan": {
      "a": "Nilai Max-Limit pada Child-Download tidak boleh disetel sama persis dengan nilai Max-Limit pada Parent Queue-nya",
      "b": "Total Limit-At kedua Child (10M + 45M = 55M) melebihi kapasitas Max-Limit Parent (50M) sehingga terjadi oversubscription yang merusak jaminan CIR dan prioritas HTB",
      "c": "Parameter Limit-At pada Child-Game harus disetel lebih besar daripada Child-Download agar nilai Priority 1 dapat dieksekusi oleh sistem",
      "d": "Lalu lintas permainan daring menggunakan protokol UDP yang tidak dapat ditandai oleh aturan Firewall Mangle pada rantai prerouting",
      "e": "Queue Tree tidak mendukung penggunaan parameter Priority apabila Parent Queue diarahkan langsung ke nama antarmuka Ethernet fisik"
    },
    "jawaban": "b",
    "pembahasan": "Aturan mutlak HTB: `Sum(Child Limit-At) <= Parent Max-Limit`. Karena 10M + 45M = 55M > 50M, router berusaha menjamin 55M pada pipa 50M sehingga fase pemenuhan CIR menguras seluruh pipa dan mengabaikan Priority."
  },
  {
    "id": 58,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Selain menggunakan fitur TLS Host pada Firewall Filter, metode lain yang umum digunakan administrator jaringan untuk memblokir domain situs HTTPS dengan memanfaatkan daftar IP dinamis adalah...",
    "pilihan": {
      "a": "Mengosongkan kolom Dst. Host pada menu IP > Web Proxy > Access dengan Action=allow",
      "b": "Menggunakan kombinasi Address List dan DNS Static atau fitur Content/Layer 7 pada Firewall",
      "c": "Mengubah porta Web Proxy dari 8080 menjadi 443 pada jendela Web Proxy Settings",
      "d": "Menambahkan parameter action=redirect pada aturan NAT untuk semua lalu lintas UDP",
      "e": "Mengaktifkan fitur SOCKS5 Proxy tanpa autentikasi pada antarmuka jaringan publik"
    },
    "jawaban": "b",
    "pembahasan": "Address List yang diisi melalui DNS lookup atau Firewall Filter efektif memblokir koneksi ke IP server tujuan situs HTTPS pada port 443."
  },
  {
    "id": 59,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Pada jendela konfigurasi Queue Types untuk PCQ, apabila administrator mengisi parameter `Rate` dengan angka spesifik misalnya `2M` (2 Mbps), dampak yang terjadi pada setiap pengguna aktif adalah...",
    "pilihan": {
      "a": "Total kecepatan seluruh jaringan tidak boleh melebihi 2 Mbps walaupun jumlah pengguna hanya satu orang",
      "b": "Kecepatan 2 Mbps hanya diberikan kepada pengguna yang mengakses situs web melalui protokol HTTP",
      "c": "Setiap pengguna mendapatkan jaminan kecepatan minimal 2 Mbps dan boleh melampauinya saat jaringan sepi",
      "d": "Router akan memutus koneksi pengguna secara otomatis setelah total unduhannya mencapai 2 Megabita",
      "e": "Setiap pengguna dibatasi kecepatan maksimalnya masing-masing sebesar 2 Mbps meskipun kondisi jaringan sedang lengang"
    },
    "jawaban": "e",
    "pembahasan": "Jika `Rate` diisi nilai non-nol (misal `2M`), nilai tersebut menjadi batas maksimal tetap (ceiling) untuk setiap sub-stream/klien individual."
  },
  {
    "id": 60,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Nomor porta bawaan (default) yang digunakan oleh layanan SOCKS Proxy pada MikroTik RouterOS saat diaktifkan pada menu IP > Socks adalah...",
    "pilihan": {
      "a": "1080",
      "b": "22",
      "c": "8291",
      "d": "3128",
      "e": "8080"
    },
    "jawaban": "a",
    "pembahasan": "Secara standar internasional (RFC 1928) maupun bawaan MikroTik RouterOS, layanan SOCKS berjalan pada TCP/UDP port 1080."
  },
  {
    "id": 61,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah Parent Queue memiliki total lebar pita (Max-Limit) sebesar 12 Mbps. Di bawahnya terdapat tiga Child Queue: Child A (Limit-At=4 Mbps, Max-Limit=10 Mbps, Priority=1), Child B (Limit-At=4 Mbps, Max-Limit=10 Mbps, Priority=4), dan Child C (Limit-At=4 Mbps, Max-Limit=10 Mbps, Priority=8). Apabila ketiga klien tersebut melakukan pengunduhan berkas besar secara bersamaan sehingga jaringan berada pada kondisi beban penuh 100%, berapa kecepatan aktual yang didapatkan oleh masing-masing klien?",
    "pilihan": {
      "a": "Child A mendapatkan 6 Mbps, Child B mendapatkan 4 Mbps, dan Child C mendapatkan sisa bandwidth sebesar 2 Mbps sesuai urutan prioritas",
      "b": "Child A mendapatkan 10 Mbps, Child B mendapatkan 2 Mbps, sedangkan Child C tidak mendapatkan alokasi bandwidth sama sekali (0 Mbps)",
      "c": "Child A dan Child B masing-masing mendapatkan 6 Mbps secara merata, sementara Child C ditahan antreannya hingga salah satu selesai",
      "d": "Ketiga klien masing-masing mendapatkan kecepatan penuh sebesar 10 Mbps karena nilai Max-Limit setiap Child disetel pada angka tersebut",
      "e": "Masing-masing klien mendapatkan tepat 4 Mbps sesuai jaminan Limit-At mereka karena total kapasitas Parent 12 Mbps habis terbagi untuk memenuhi garansi ketiga Child"
    },
    "jawaban": "e",
    "pembahasan": "Tahap 1 HTB adalah memenuhi garansi `Limit-At` semua Child: 4 + 4 + 4 = 12 Mbps. Karena kapasitas Parent adalah 12 Mbps, sisa bandwidth = 0 Mbps sehingga Priority tidak terpakai dan tiap klien mendapat 4 Mbps."
  },
  {
    "id": 62,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Fungsi tombol Reset HTML apabila ditekan kembali setelah administrator melakukan kesalahan pengodean pada berkas `error.html` yang mengakibatkan tampilan halaman blokir berantakan adalah...",
    "pilihan": {
      "a": "Mengosongkan seluruh ruang penyimpanan cache yang ada di dalam diska atau RAM",
      "b": "Menghapus seluruh aturan pemblokiran situs pada menu IP > Web Proxy > Access",
      "c": "Mereset nama pengguna dan kata sandi administrator router menjadi admin tanpa sandi",
      "d": "Mengembalikan isi berkas error.html ke struktur kode bawaan pabrik router yang normal",
      "e": "Menonaktifkan layanan Transparent Proxy pada tabel IP > Firewall > NAT"
    },
    "jawaban": "d",
    "pembahasan": "Reset HTML menimpa berkas `error.html` yang rusak dengan templat bawaan asli dari sistem operasi RouterOS."
  },
  {
    "id": 63,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Pada sistem jaringan yang menggabungkan Load Balancing PCC (ISP 1 dan ISP 2) sekaligus Failover, administrator membuat empat aturan rute di menu `IP > Routes`: dua rute dengan `Routing Mark` (`to-ISP1` dan `to-ISP2`) serta dua rute utama tanpa `Routing Mark` (`Distance=1` untuk ISP 1 dan `Distance=2` untuk ISP 2). Apabila kabel jaringan ISP 2 terputus (`to-ISP2` menjadi unreachable), bagaimana mekanisme MikroTik menyelamatkan paket-paket yang terlanjur diberi tanda `Routing Mark = to-ISP2` oleh tabel Mangle?",
    "pilihan": {
      "a": "Layanan DHCP Server memberikan alamat IP gerbang baru kepada seluruh komputer klien agar paket tidak lagi melewati aturan PCC",
      "b": "Tabel Mangle secara otomatis mengubah nilai tanda rute to-ISP2 menjadi to-ISP1 sebelum paket masuk ke tahap keputusan perutean",
      "c": "Router akan membuang seluruh paket bertanda to-ISP2 hingga administrator menghapus aturan penandaan koneksi ISP 2 pada tabel Firewall Mangle",
      "d": "Karena rute dengan tanda to-ISP2 tidak aktif, router secara otomatis melakukan fallback mencari rute aktif pada tabel perutean utama (main) dan meneruskan paket tersebut melalui ISP 1",
      "e": "Router mengaktifkan layanan SOCKS5 Proxy pada porta 1080 untuk menampung paket bertanda to-ISP2 di dalam memori RAM sementara"
    },
    "jawaban": "d",
    "pembahasan": "Dalam RouterOS (v6/v7 standar tanpa rule drop routing), jika tidak ada rute aktif yang cocok dengan `routing-mark` tertentu, router otomatis melakukan lookup ke tabel `main` (di mana rute ISP 1 aktif)."
  },
  {
    "id": 64,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah kantor memiliki kapasitas internet total 20 Mbps yang diatur dalam satu Parent Queue (Limit-At=20M, Max-Limit=20M). Di bawahnya terdapat empat Child Queue:\n- Child 1 (Server): Limit-At=6M, Max-Limit=12M, Priority=1\n- Child 2 (Manajer): Limit-At=4M, Max-Limit=10M, Priority=2\n- Child 3 (Staf A): Limit-At=3M, Max-Limit=10M, Priority=5\n- Child 4 (Staf B): Limit-At=3M, Max-Limit=10M, Priority=5\nApabila pada saat yang bersamaan keempat bagian tersebut (termasuk Server) melakukan pengunduhan maksimal secara serentak, berapakah kecepatan aktual yang diterima oleh masing-masing bagian secara berurutan (Server, Manajer, Staf A, Staf B)?",
    "pilihan": {
      "a": "Server = 10 Mbps, Manajer = 4 Mbps, Staf A = 3 Mbps, dan Staf B = 3 Mbps",
      "b": "Server = 6 Mbps, Manajer = 8 Mbps, Staf A = 3 Mbps, dan Staf B = 3 Mbps",
      "c": "Server = 12 Mbps, Manajer = 4 Mbps, Staf A = 2 Mbps, dan Staf B = 2 Mbps",
      "d": "Server = 8 Mbps, Manajer = 6 Mbps, Staf A = 3 Mbps, dan Staf B = 3 Mbps",
      "e": "Server = 6 Mbps, Manajer = 4 Mbps, Staf A = 5 Mbps, dan Staf B = 5 Mbps"
    },
    "jawaban": "a",
    "pembahasan": "Tahap 1: Penuhi semua Limit-At -> 6 + 4 + 3 + 3 = 16 Mbps. Sisa bandwidth Parent = 20 - 16 = 4 Mbps. Tahap 2: Sisa 4 Mbps diberikan ke prioritas tertinggi yaitu Server (Priority 1), sehingga Server menjadi 6 + 4 = 10 Mbps (belum menyentuh Max-Limit 12M). Lainnya tetap pada Limit-At masing-masing."
  },
  {
    "id": 65,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam arsitektur jaringan skala menengah, seorang teknisi menerapkan hierarki 'Parent Proxy' dengan menghubungkan MikroTik RouterOS (sebagai Child Proxy) ke sebuah peladen Squid Proxy khusus di jaringan DMZ yang memiliki kapasitas penyimpanan RAID 2 TB. Jika klien di jaringan lokal meminta sebuah gambar HTTP yang tidak ada di cache MikroTik (Local Cache MISS) namun tersedia di dalam cache peladen Squid (Parent Cache HIT), alur aliran data dan dampaknya terhadap bandwidth WAN adalah...",
    "pilihan": {
      "a": "MikroTik memblokir koneksi klien sementara waktu hingga peladen Squid selesai menyinkronkan seluruh basis data temboloknya ke memori RAM router",
      "b": "Peladen Squid mengunduh ulang gambar tersebut dari internet untuk memverifikasi keaslian hash berkas sebelum mengirimkannya kembali ke MikroTik",
      "c": "Lalu lintas data melewati jalur WAN dua kali karena MikroTik harus melakukan translasi alamat NAT terlebih dahulu sebelum berkomunikasi dengan peladen Squid",
      "d": "MikroTik mengabaikan peladen Squid dan langsung membuka koneksi ke peladen asal di internet karena status pada router lokal tercatat sebagai Cache MISS",
      "e": "MikroTik meneruskan permintaan ke peladen Squid melalui jaringan lokal/DMZ dan menerima gambar langsung dari Squid tanpa mengonsumsi bandwidth internet pada jalur WAN"
    },
    "jawaban": "e",
    "pembahasan": "Dengan Parent Proxy, Cache MISS di MikroTik diteruskan ke Squid di DMZ. Karena Squid mengalami Cache HIT, file dikirim lewat jaringan lokal/DMZ tanpa menyentuh jalur internet WAN."
  },
  {
    "id": 66,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi jaringan membuat aturan Firewall Filter untuk memblokir situs sosial media berbasis HTTPS menggunakan kombinasi: `chain=forward protocol=tcp dst-port=443 tls-host=*instagram.com action=add-dst-to-address-list address-list=BLOCKED_IP address-list-timeout=1h`, diikuti oleh aturan kedua: `chain=forward dst-address-list=BLOCKED_IP action=drop`. Keunggulan arsitektural dari teknik kombinasi dua aturan tersebut dibandingkan hanya menggunakan satu aturan `tls-host` dengan `action=drop` adalah...",
    "pilihan": {
      "a": "Mencegah klien melakukan koneksi ulang ke alamat IP peladen tujuan melalui protokol atau porta lain (seperti QUIC/UDP) selama satu jam penuh tanpa membebani CPU untuk memeriksa TLS handshake berulang kali",
      "b": "Mendekripsi lalu lintas HTTPS pada paket pertama sehingga aturan ketiga dapat menyaring kata kunci spesifik di dalam isi halaman web tersebut",
      "c": "Menghapus entri pelacakan koneksi (Connection Tracking) secara otomatis sehingga kapasitas memori RAM router tetap kosong meskipun trafik padat",
      "d": "Memungkinkan Web Proxy MikroTik menyimpan salinan halaman situs HTTPS tersebut ke dalam penyimpanan Cache on Disk selama durasi waktu satu jam",
      "e": "Mengubah alamat IP tujuan menjadi alamat IP lokal router sehingga klien otomatis diarahkan ke halaman login Hotspot tanpa pesan kesalahan"
    },
    "jawaban": "a",
    "pembahasan": "Dengan menangkap IP tujuan ke dalam Address List saat TLS handshake pertama terjadi, seluruh trafik berikutnya ke IP tersebut (termasuk UDP/QUIC) langsung diblokir di layer IP tanpa inspeksi L7/TLS berulang."
  },
  {
    "id": 67,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Mekanisme pengalihan jalur koneksi internet secara otomatis dari jalur utama (ISP 1) ke jalur cadangan (ISP 2) ketika jalur utama mengalami gangguan atau terputus disebut...",
    "pilihan": {
      "a": "Failover",
      "b": "Bandwidth Throttling",
      "c": "Transparent Proxy",
      "d": "Load Balancing",
      "e": "Port Forwarding"
    },
    "jawaban": "a",
    "pembahasan": "Failover adalah mekanisme redundansi jaringan yang memindahkan trafik secara otomatis ke jalur cadangan ketika jalur primer terdeteksi mati (down)."
  },
  {
    "id": 68,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator mengamati bahwa rasio Cache HIT pada jaringan kantornya sangat rendah (di bawah 5%) meskipun parameter Cache on Disk aktif dan ukuran Max. Cache Size sangat besar. Setelah diperiksa menggunakan Packet Sniffer, mayoritas lalu lintas web karyawan mengakses portal berita dan layanan awan yang mengirimkan header HTTP 'Cache-Control: no-store, private' serta menggunakan protokol HTTPS. Mengapa Web Proxy tidak melakukan caching pada objek-objek tersebut?",
    "pilihan": {
      "a": "Header Cache-Control melarang penyimpanan salinan publik demi keamanan data dinamis, dan muatan HTTPS terenkripsi sehingga proxy tidak dapat membaca maupun menyimpan isi objeknya",
      "b": "Protokol HTTP dengan header no-store secara otomatis mengalihkan porta komunikasi dari TCP 80 ke UDP 53 yang tidak dikenali oleh modul Web Proxy",
      "c": "Penyimpanan disk pada MikroTik memerlukan sertifikat digital SSL terpisah untuk setiap domain sebelum dapat menuliskan blok data ke dalam sektor penyimpanan",
      "d": "Header Cache-Control memicu fitur Serialize Connections yang memaksa router menghapus setiap berkas segera setelah paket ACK diterima oleh klien",
      "e": "Web Proxy MikroTik hanya mengizinkan penyimpanan objek yang berasal dari alamat IP statis kelas A dan menolak konten dari jaringan CDN global"
    },
    "jawaban": "a",
    "pembahasan": "Web Proxy mematuhi standar HTTP Cache-Control (no-store/private tidak boleh di-cache) dan tidak bisa meng-cache trafik HTTPS terenkripsi tanpa metode SSL Bump/MITM."
  },
  {
    "id": 69,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Pada fitur SOCKS Proxy MikroTik, menu khusus yang digunakan oleh administrator untuk mendaftarkan nama pengguna (username) dan kata sandi (password) bagi klien yang diizinkan mengakses layanan proksi adalah...",
    "pilihan": {
      "a": "IP > Web Proxy > Access",
      "b": "IP > Hotspot > Users",
      "c": "IP > Socks > Access",
      "d": "IP > Socks > Users",
      "e": "System > Users > Groups"
    },
    "jawaban": "d",
    "pembahasan": "Kredensial autentikasi pengguna SOCKS5 dikonfigurasi pada sub-menu IP > Socks > Users, sedangkan penyaringan alamat IP diatur di IP > Socks > Access."
  },
  {
    "id": 70,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan memiliki bandwidth 50 Mbps dan ingin menerapkan keadilan bertingkat: membagi bandwidth secara merata antar-divisi terlebih dahulu, lalu di dalam masing-masing divisi membagi lagi bandwidth tersebut secara merata kepada setiap komputer karyawannya menggunakan PCQ. Bagaimana perancangan arsitektur antrean di MikroTik yang paling akurat untuk mewujudkan pembagian merata dua tingkat (hierarkis) tersebut?",
    "pilihan": {
      "a": "Membuat satu aturan Simple Queue tunggal dengan mencentang parameter Src. Address dan Dst. Address secara bersamaan pada pengaturan PCQ Queue Type",
      "b": "Mengatur nilai parameter Rate pada PCQ menjadi angka negatif agar sistem melakukan pembagian bertingkat dari subnet terbesar ke alamat IP terkecil",
      "c": "Mengaktifkan fitur Serialize Connections pada Web Proxy lalu menghubungkannya dengan parameter Parent Proxy pada setiap komputer karyawan",
      "d": "Membuat dua aturan PCQ berurutan pada tabel Firewall Mangle dengan rantai prerouting untuk divisi dan rantai postrouting untuk karyawan",
      "e": "Membuat struktur HTB (Simple Queue bertingkat atau Queue Tree) dengan Parent 50 Mbps, sub-queue untuk setiap divisi dengan Limit-At/Max-Limit proporsional, dan menetapkan Queue Type PCQ pada masing-masing antrean divisi"
    },
    "jawaban": "e",
    "pembahasan": "Setiap leaf queue dalam struktur HTB memiliki instance PCQ-nya sendiri. Dengan menempatkan antrean tiap divisi di bawah Parent HTB 50 Mbps dan memasang PCQ pada tiap divisi, keadilan tercapai baik antar-divisi (HTB) maupun antar-user di dalam divisi (PCQ)."
  },
  {
    "id": 71,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah instansi pendidikan memiliki topologi jaringan dengan ether1 sebagai jalur WAN (IP Publik), ether2 untuk jaringan staf (172.16.10.0/24), dan ether3 untuk jaringan hotspot siswa (10.5.50.0/24). Administrator ingin menerapkan Transparent Web Proxy hanya untuk jaringan hotspot siswa, sementara jaringan staf harus melewati internet secara langsung tanpa melalui proxy. Namun, setelah konfigurasi diterapkan, staf mengeluhkan akses web mereka ikut terblokir oleh aturan Web Proxy Access. Setelah diaudit, ditemukan dua aturan NAT berikut:\nRule 0: `chain=dstnat protocol=tcp dst-port=80 in-interface=!ether1 action=redirect to-ports=8080`\nRule 1: `chain=srcnat out-interface=ether1 action=masquerade`\nAnalisis kesalahan logika pada Rule 0 dan perbaikan paling presisi adalah...",
    "pilihan": {
      "a": "Action=redirect pada Rule 0 secara bawaan berlaku global untuk seluruh tabel perutean router tanpa mempedulikan parameter antarmuka masuk yang ditetapkan",
      "b": "Aturan masquerade pada Rule 1 menyebabkan alamat IP jaringan staf berubah menjadi alamat IP jaringan hotspot siswa saat melewati antarmuka bridge",
      "c": "Parameter protocol=tcp pada Rule 0 seharusnya diubah menjadi protocol=all agar paket DNS dan HTTP dari jaringan staf dapat dipisahkan secara otomatis",
      "d": "Urutan Rule 0 dan Rule 1 terbalik sehingga paket dari jaringan staf mengalami translasi sumber terlebih dahulu sebelum diperiksa oleh tabel dstnat",
      "e": "Parameter in-interface=!ether1 mencakup seluruh antarmuka selain WAN termasuk ether2 milik staf; seharusnya diubah menjadi in-interface=ether3 atau src-address=10.5.50.0/24"
    },
    "jawaban": "e",
    "pembahasan": "Negasi `!ether1` berarti 'semua interface kecuali ether1', sehingga mencakup ether2 (staf) dan ether3 (siswa). Menggantinya menjadi `in-interface=ether3` mengisolasi proxy khusus untuk siswa."
  },
  {
    "id": 72,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Dalam konfigurasi *Recursive Routing* untuk Failover, administrator membuat rute khusus menuju `8.8.8.8/32` melalui gateway modem ISP 1 dengan parameter `Scope = 10` dan `Target Scope = 10`, lalu membuat rute default `0.0.0.0/0` dengan `Gateway = 8.8.8.8` dan `Check Gateway = ping`. Parameter `Target Scope` pada rute default `0.0.0.0/0` wajib diisi dengan nilai minimal...",
    "pilihan": {
      "a": "255, karena alamat IP publik kelas A memerlukan ruang cakupan maksimal agar dapat dibaca oleh tabel Mangle",
      "b": "0, karena gerbang 8.8.8.8 berada di luar jaringan lokal sehingga tidak memerlukan batas lompatan cakupan",
      "c": "1, karena nilai Target Scope harus selalu sama dengan nilai metrik Distance rute utama pada tabel perutean",
      "d": "10 (atau lebih besar, misalnya 11 atau 30) agar rute default diizinkan menyelesaikan pencarian lompatan berikutnya melalui rute 8.8.8.8/32 yang memiliki Scope 10",
      "e": "5, karena nilai Target Scope harus selalu diatur setengah dari nilai parameter Scope milik rute perantara"
    },
    "jawaban": "d",
    "pembahasan": "Aturan resolusi nexthop di MikroTik: sebuah rute hanya bisa menggunakan rute lain sebagai gateway rekursif jika `Target Scope` rute pertama `>= Scope` rute tujuan perantara (`Target Scope >= 10`)."
  },
  {
    "id": 73,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Dalam kondisi di mana administrator mengaktifkan opsi Cache on Disk pada router yang menggunakan media penyimpanan eksternal (USB Flashdisk/MicroSD), terjadi pemadaman listrik mendadak tanpa adanya perangkat UPS. Setelah listrik menyala dan router selesai booting, kondisi data tembolok (cache) yang sebelumnya telah terkumpul adalah...",
    "pilihan": {
      "a": "Router mengunduh ulang seluruh daftar situs dari riwayat DNS untuk membangun kembali isi cache di latar belakang",
      "b": "Data cache tetap tersimpan di dalam media penyimpanan dan dapat digunakan kembali karena sifatnya non-volatil",
      "c": "Seluruh direktori cache terhapus otomatis karena RouterOS melakukan format ulang partisi setiap kali booting",
      "d": "Data cache berubah menjadi korup sehingga router memblokir seluruh akses HTTP sampai tombol Clear Cache ditekan",
      "e": "Opsi Cache on Disk dinonaktifkan secara otomatis oleh sistem demi mencegah kerusakan sektor pada perangkat keras"
    },
    "jawaban": "b",
    "pembahasan": "Karena disimpan pada media non-volatil (Flashdisk/MicroSD/NAND), data cache tetap bertahan meskipun perangkat kehilangan daya listrik."
  },
  {
    "id": 74,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Pada perangkat lunak pembangun jaringan skala enterprise atau peladen proxy eksternal seperti Squid, istilah teknis untuk mekanisme mendekripsi lalu lintas HTTPS di tengah jalan guna melakukan inspeksi konten dan caching objek terenkripsi disebut...",
    "pilihan": {
      "a": "Hierarchical Token Bucket yang menjamin alokasi lebar pita minimal untuk setiap sesi komunikasi HTTPS",
      "b": "Port Knocking yang membuka akses terowongan enkripsi setelah klien mengirimkan urutan paket ke porta tertentu",
      "c": "SSL Bump (HTTPS Inspection / Man-in-the-Middle Proxy) yang mengharuskan pemasangan sertifikat Root CA pada setiap perangkat klien",
      "d": "Recursive Routing yang memeriksa ketersediaan gerbang ISP melalui peladen publik di luar jaringan lokal",
      "e": "Per Connection Classifier yang membagi sesi koneksi terenkripsi berdasarkan sisa bagi dari alamat IP sumber"
    },
    "jawaban": "c",
    "pembahasan": "Untuk benar-benar membaca/men-cache isi HTTPS, dibutuhkan metode SSL Bump/HTTPS Inspection di proxy eksternal (seperti Squid) dengan menginstal sertifikat CA lokal ke seluruh komputer klien."
  },
  {
    "id": 75,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Parameter pada menu IP > Web Proxy > Settings yang digunakan oleh administrator untuk menentukan batas maksimal ukuran sebuah berkas tunggal agar boleh disimpan ke dalam cache adalah...",
    "pilihan": {
      "a": "Serialize Connections yang menggabungkan beberapa permintaan HTTP",
      "b": "Max. Cache Object Size yang diukur dalam satuan KiB",
      "c": "Parent Proxy Port yang menentukan jalur penerusan ke proksi induk",
      "d": "Cache Administrator yang berisi alamat surel pengelola jaringan",
      "e": "Max. Client Connections yang membatasi jumlah sesi pengguna aktif"
    },
    "jawaban": "b",
    "pembahasan": "Max. Cache Object Size mengatur ukuran maksimum tiap objek (misalnya 2048 KiB atau 4096 KiB) yang diizinkan masuk ke penyimpanan cache agar satu file besar tidak menghabiskan seluruh ruang disk."
  },
  {
    "id": 76,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Skenario jaringan manakah yang paling tepat dan efisien ditangani menggunakan algoritma PCQ dibandingkan membuat aturan Simple Queue statis satu per satu?",
    "pilihan": {
      "a": "Jaringan Hotspot publik atau laboratorium komputer dengan ratusan pengguna DHCP yang jumlah aktifnya terus berubah setiap saat",
      "b": "Jaringan lokal terisolasi yang tidak terhubung ke internet dan hanya melayani pencetakan dokumen bersama",
      "c": "Jaringan titik-ke-titik (point-to-point) antar dua gedung yang menggunakan protokol perutean dinamis BGP",
      "d": "Jaringan kecil yang hanya memiliki dua unit peladen dengan alamat IP statis dan kebutuhan prioritas berbeda",
      "e": "Jaringan pengujian laboratorium yang membutuhkan pemblokiran situs HTTP berdasarkan kata kunci URL"
    },
    "jawaban": "a",
    "pembahasan": "PCQ sangat efisien untuk jaringan berskala besar dengan user dinamis (DHCP/Hotspot) karena tidak perlu membuat ratusan queue manual untuk setiap IP."
  },
  {
    "id": 77,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah sekolah memiliki total bandwidth internet 30 Mbps yang dikelola menggunakan satu aturan Simple Queue berbasis PCQ (`Rate = 0`). Pada jam pelajaran pertama, hanya terdapat 3 komputer yang aktif melakukan pengunduhan besar secara bersamaan. Pada jam pelajaran kedua, jumlah komputer yang mengunduh bersamaan bertambah menjadi 15 komputer. Perbandingan kecepatan yang diterima per komputer pada jam pertama dan jam kedua adalah...",
    "pilihan": {
      "a": "Pada jam pertama setiap komputer mendapatkan 30 Mbps penuh secara bergantian, sedangkan pada jam kedua seluruh komputer dibatasi 1 Mbps",
      "b": "Baik pada jam pertama maupun jam kedua setiap komputer tetap mendapatkan kecepatan statis sebesar 2 Mbps karena nilai Rate diatur ke angka nol",
      "c": "Pada jam pertama setiap komputer mendapatkan 10 Mbps, sedangkan pada jam kedua hanya 3 komputer pertama yang dilayani dan sisanya masuk antrean tunggu",
      "d": "Pada jam pertama router menyimpan sisa 20 Mbps ke dalam cache lokal, sedangkan pada jam kedua router memblokir 5 komputer terakhir yang terhubung",
      "e": "Pada jam pertama setiap komputer mendapatkan 10 Mbps, sedangkan pada jam kedua kecepatan otomatis menyesuaikan turun menjadi 2 Mbps per komputer"
    },
    "jawaban": "e",
    "pembahasan": "Dengan PCQ `Rate = 0`, pembagian bersifat dinamis: 30 Mbps / 3 klien = 10 Mbps/klien; saat menjadi 15 klien, 30 Mbps / 15 klien = 2 Mbps/klien."
  },
  {
    "id": 78,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Salah satu fitur pada menu IP > Firewall > Filter di MikroTik RouterOS yang dapat digunakan untuk mendeteksi nama domain pada lalu lintas HTTPS terenkripsi tanpa perlu mendekripsi seluruh paket adalah...",
    "pilihan": {
      "a": "Parameter Cache Administrator pada Web Proxy",
      "b": "Parameter TLS Host pada tab Advanced",
      "c": "Parameter Max. Cache Object Size pada Proxy Settings",
      "d": "Parameter PCQ Classifier pada Queue Types",
      "e": "Parameter Check Gateway pada menu IP Routes"
    },
    "jawaban": "b",
    "pembahasan": "TLS Host mencocokkan nama domain (SNI - Server Name Indication) yang masih dikirim dalam bentuk teks jelas saat proses jabat tangan awal (TLS Client Hello) di port 443."
  },
  {
    "id": 79,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Parameter penciri (`Classifier`) pada konfigurasi PCQ Queue Types yang wajib dicentang oleh administrator apabila ingin membagi kecepatan unduhan (`Download`) secara merata untuk setiap alamat IP komputer klien adalah...",
    "pilihan": {
      "a": "Src. Address",
      "b": "Src. Port",
      "c": "Dst. Address",
      "d": "Both Ports",
      "e": "Dst. Port"
    },
    "jawaban": "c",
    "pembahasan": "Untuk lalu lintas Download, paket bergerak dari internet menuju masing-masing komputer klien, sehingga identitas tiap klien dibedakan berdasarkan alamat IP tujuan (`Dst. Address`)."
  },
  {
    "id": 80,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah kampus memiliki dua jalur ISP dengan kapasitas asimetris namun tidak identik: ISP 1 berkecepatan 40 Mbps dan ISP 2 berkecepatan 60 Mbps. Untuk mendistribusikan beban koneksi secara proporsional menggunakan algoritma PCC dengan jumlah aturan mangle paling ringkas dan efisien, kombinasi `Denominator` dan `Remainder` yang tepat adalah...",
    "pilihan": {
      "a": "Denominator = 5; ISP 1 menggunakan 2 aturan (5/0, 5/1) dan ISP 2 menggunakan 3 aturan (5/2, 5/3, 5/4)",
      "b": "Denominator = 5; ISP 1 menggunakan 1 aturan (5/0) dan ISP 2 menggunakan 4 aturan (5/1, 5/2, 5/3, 5/4)",
      "c": "Denominator = 2; ISP 1 menggunakan 1 aturan (2/0) dan ISP 2 menggunakan 1 aturan (2/1)",
      "d": "Denominator = 100; ISP 1 menggunakan aturan (100/40) dan ISP 2 menggunakan aturan (100/60)",
      "e": "Denominator = 6; ISP 1 menggunakan 2 aturan (6/0, 6/1) dan ISP 2 menggunakan 4 aturan (6/2, 6/3, 6/4, 6/5)"
    },
    "jawaban": "a",
    "pembahasan": "Rasio 40 Mbps : 60 Mbps disederhanakan dengan membagi 20 menjadi 2 : 3. Total bagian = 2 + 3 = 5 (`Denominator = 5`). ISP 1 mendapat 2 bagian (`5/0, 5/1`) dan ISP 2 mendapat 3 bagian (`5/2, 5/3, 5/4`)."
  },
  {
    "id": 81,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah perusahaan berlangganan dua koneksi internet berbeda kapasitas: ISP A memiliki kecepatan 10 Mbps dan ISP B memiliki kecepatan 30 Mbps. Administrator ingin menerapkan Load Balancing PCC agar beban lalu lintas terbagi secara proporsional sesuai kapasitas kedua ISP tersebut (rasio 1 : 3). Berapa jumlah aturan PCC yang harus dibuat beserta pasangan nilai `Denominator/Remainder` masing-masing ISP?",
    "pilihan": {
      "a": "Total 4 aturan dengan Denominator 4: ISP A mendapatkan 1 aturan (4/0), sedangkan ISP B mendapatkan 3 aturan (4/1, 4/2, dan 4/3)",
      "b": "Total 40 aturan dengan Denominator 40: ISP A mendapatkan 10 aturan (40/10), sedangkan ISP B mendapatkan 30 aturan (40/30)",
      "c": "Total 2 aturan dengan Denominator 4: ISP A mendapatkan 1 aturan (4/1), sedangkan ISP B mendapatkan 1 aturan (4/3)",
      "d": "Total 4 aturan dengan Denominator 10: ISP A mendapatkan 1 aturan (10/0), sedangkan ISP B mendapatkan 3 aturan (10/1, 10/2, dan 10/3)",
      "e": "Total 3 aturan dengan Denominator 3: ISP A mendapatkan 1 aturan (3/0), sedangkan ISP B mendapatkan 2 aturan (3/1 dan 3/2)"
    },
    "jawaban": "a",
    "pembahasan": "Kecepatan 10 Mbps : 30 Mbps disederhanakan menjadi rasio 1 : 3. Total bagian = 1 + 3 = 4 (`Denominator = 4`). ISP A (1 bagian) = `4/0`; ISP B (3 bagian) = `4/1`, `4/2`, `4/3`."
  },
  {
    "id": 82,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam skenario penggunaan SOCKS5 Proxy pada aplikasi peramban web, sering terjadi fenomena 'DNS Leak' di mana permintaan web dilewatkan melalui terowongan SOCKS5 ke router, namun kueri resolusi nama domain (DNS) masih dikirimkan langsung oleh komputer klien ke peladen DNS lokal/ISP. Konsekuensi teknis yang timbul apabila komputer klien tidak mengaktifkan opsi 'Proxy DNS when using SOCKS v5' adalah...",
    "pilihan": {
      "a": "Router MikroTik akan menolak seluruh paket data dari klien karena alamat IP tujuan tidak cocok dengan tabel Cache on Disk",
      "b": "Klien gagal mengakses domain internal yang hanya dikenal oleh DNS router atau membocorkan riwayat domain yang dikunjungi ke ISP meskipun isi komunikasinya melewati proxy",
      "c": "Koneksi klien akan dialihkan secara paksa ke layanan Web Proxy pada porta 8080 sehingga menyebabkan galat sertifikat SSL",
      "d": "Layanan SOCKS5 pada router akan menurunkan kecepatan transfer data secara otomatis karena tidak menerima header Host dari klien",
      "e": "Tabel Connection Tracking router akan mengalami kehabisan memori akibat penumpukan sesi DNS yang tidak terikat dengan sesi TCP"
    },
    "jawaban": "b",
    "pembahasan": "Tanpa 'Remote DNS / Proxy DNS', klien me-resolve domain secara lokal (bocor ke DNS ISP dan gagal me-resolve domain privat internal) sebelum mengirim IP tujuan ke SOCKS proxy."
  },
  {
    "id": 83,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Seorang administrator jaringan di sebuah sekolah kejuruan menerapkan kebijakan pemblokiran situs web dewasa dan permainan daring. Untuk lalu lintas HTTP (porta 80), ia menggunakan Transparent Web Proxy dengan halaman blokir kustom `error.html`. Untuk lalu lintas HTTPS (porta 443), ia menggunakan aturan Firewall Filter dengan parameter `tls-host`. Saat dilakukan pengujian, akses ke `https://store.steampowered.com` berhasil diblokir (halaman tidak terbuka), namun siswa mengeluh tidak muncul halaman informasi blokir `error.html` seperti saat membuka situs HTTP. Analisis teknis paling akurat untuk menjelaskan fenomena tersebut kepada pihak manajemen sekolah adalah...",
    "pilihan": {
      "a": "Aturan Firewall Filter memiliki nilai prioritas yang lebih rendah dibandingkan tabel NAT sehingga paket balasan dari Web Proxy dibuang oleh antarmuka WAN sebelum mencapai klien",
      "b": "Pemblokiran HTTPS melalui Firewall Filter memutus koneksi pada lapisan transport (TCP/TLS) sebelum terowongan enkripsi terbentuk, sehingga server proxy tidak dapat menyisipkan halaman HTML galat tanpa memicu peringatan sertifikat palsu pada peramban",
      "c": "Berkas error.html di dalam direktori webproxy hanya ditulis menggunakan sintaksis HTML versi 4 yang tidak kompatibel dengan standar protokol keamanan TLS versi 1.3",
      "d": "Peramban modern secara otomatis menonaktifkan dukungan JavaScript dan CSS setiap kali mendeteksi adanya paket TCP RST yang dikirimkan oleh aturan Firewall Filter",
      "e": "Kapasitas memori penyimpanan pada router tidak mencukupi untuk merender halaman error.html secara bersamaan ketika puluhan siswa mengakses situs HTTPS dalam waktu singkat"
    },
    "jawaban": "b",
    "pembahasan": "Pada HTTPS, jika proxy di tengah jalan menyuntikkan halaman HTML blokir tanpa sertifikat valid untuk domain tujuan, browser akan menampilkan peringatan keamanan 'Your connection is not private' (MITM warning), bukan halaman blokir yang mulus."
  },
  {
    "id": 84,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi mengaktifkan fitur autentikasi pada layanan SOCKS5 MikroTik dengan menambahkan pengguna di menu IP > Socks > Users. Namun, saat klien menggunakan aplikasi peramban lama yang hanya mendukung protokol SOCKS versi 4 (SOCKS4), klien tersebut selalu gagal terhubung meskipun alamat IP-nya sudah diizinkan di IP > Socks > Access. Penyebab teknis kegagalan tersebut adalah...",
    "pilihan": {
      "a": "Protokol SOCKS versi 4 tidak memiliki dukungan mekanisme autentikasi nama pengguna dan kata sandi seperti yang dimiliki oleh SOCKS versi 5",
      "b": "Protokol SOCKS versi 4 mewajibkan penggunaan enkripsi TLS 1.3 yang tidak didukung oleh modul autentikasi lokal router",
      "c": "Protokol SOCKS versi 4 hanya dapat berjalan di atas jaringan IPv6 dan tidak kompatibel dengan pengalamatan IPv4",
      "d": "MikroTik RouterOS telah menghapus seluruh dukungan terhadap protokol SOCKS versi 4 sejak rilis sistem operasi versi 6",
      "e": "Protokol SOCKS versi 4 bekerja pada porta 8080 sedangkan MikroTik hanya membuka layanan SOCKS pada porta 1080"
    },
    "jawaban": "a",
    "pembahasan": "Autentikasi berbasis username/password merupakan fitur standar SOCKS5 (RFC 1928/1929), sedangkan SOCKS4 tidak mendukung autentikasi kredensial."
  },
  {
    "id": 85,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam lingkungan jaringan perusahaan yang menerapkan kepatuhan audit (compliance), administrator ingin agar setiap kali `error.html` ditampilkan kepada karyawan yang melanggar kebijakan akses web, halaman tersebut juga menampilkan alamat IP lokal komputer karyawan yang bersangkutan sebagai bukti peringatan. Variabel bawaan MikroTik Web Proxy mana yang harus disisipkan ke dalam kode `error.html` untuk memunculkan alamat IP klien tersebut?",
    "pilihan": {
      "a": "$(uptime) yang menghitung durasi waktu aktif router sejak terakhir kali dinyalakan ulang",
      "b": "$(ip) atau memanfaatkan variabel lingkungan yang didukung pada templat galat proksi untuk menampilkan alamat sumber permintaan",
      "c": "$(gateway) yang membaca alamat rute default aktif pada tabel perutean utama",
      "d": "$(identity) yang mengambil nama perangkat router dari menu System > Identity",
      "e": "$(mac-address) yang menarik data langsung dari tabel ARP antarmuka jembatan lokal"
    },
    "jawaban": "b",
    "pembahasan": "Pada templat halaman galat Web Proxy MikroTik, variabel seperti `$(url)`, `$(error)`, `$(admin)`, dan informasi identitas permintaan klien dapat dirender oleh mesin templat internal proxy."
  },
  {
    "id": 86,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Dalam memblokir situs web berskala besar yang menggunakan jaringan distribusi konten (CDN) seperti Facebook atau Instagram, penggunaan metode `Address List` yang diisi secara manual dengan satu atau dua alamat IP sering kali mengalami kegagalan. Penyebab utama kegagalan pemblokiran berbasis IP statis tersebut adalah...",
    "pilihan": {
      "a": "Tabel Address List pada MikroTik hanya mampu menampung maksimal lima alamat IP dalam satu nama daftar",
      "b": "Alamat IP publik milik layanan media sosial secara otomatis berubah menjadi alamat IP privat saat melewati proses NAT masquerade",
      "c": "Firewall Filter pada MikroTik tidak mendukung pemblokiran terhadap blok jaringan yang menggunakan prefiks CIDR /24",
      "d": "Layanan modern menggunakan ribuan alamat IP dinamis yang tersebar di banyak peladen global (Anycast/CDN) sehingga alamat IP tujuan klien terus berubah",
      "e": "Protokol HTTPS mengenkripsi bagian header IP sumber dan IP tujuan sehingga router tidak dapat membaca alamat IP peladen"
    },
    "jawaban": "d",
    "pembahasan": "Infrastruktur CDN/Cloud besar memiliki ratusan hingga ribuan rentang IP dinamis yang berubah-ubah, sehingga memblokir satu dua IP statis tidak akan memblokir seluruh layanannya."
  },
  {
    "id": 87,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam merancang struktur HTB pada Simple Queue, administrator harus mematuhi aturan matematis terkait penentuan nilai `Limit-At` antara antrean induk dan antrean anak agar sistem garansi berjalan valid. Aturan matematis tersebut adalah...",
    "pilihan": {
      "a": "Nilai Priority pada Parent Queue harus selalu diisi dengan angka 1 sementara seluruh Child Queue diisi dengan angka yang lebih besar",
      "b": "Jumlah total nilai Max-Limit dari seluruh Child Queue wajib sama persis dengan nilai Limit-At yang dikonfigurasikan pada Parent Queue",
      "c": "Nilai Limit-At pada setiap Child Queue harus disetel ke angka nol apabila parameter Burst-Limit pada Parent Queue diaktifkan",
      "d": "Nilai Limit-At pada Parent Queue harus selalu disetel lebih kecil dibandingkan nilai Limit-At milik salah satu Child Queue berprioritas tertinggi",
      "e": "Jumlah total seluruh nilai Limit-At dari semua Child Queue tidak boleh melebihi nilai Limit-At (atau Max-Limit) milik Parent Queue-nya"
    },
    "jawaban": "e",
    "pembahasan": "Jika jumlah `Limit-At` seluruh Child melebihi kapasitas `Limit-At`/`Max-Limit` Parent (oversubscribed CIR), router tidak bisa menjamin bandwidth minimum saat semua klien aktif bersamaan."
  },
  {
    "id": 88,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Pada pemantauan statistik Web Proxy MikroTik, kondisi di mana berkas yang diminta oleh klien belum pernah tersimpan di memori cache router sehingga harus diambil langsung dari peladen asal di internet dikenal sebagai...",
    "pilihan": {
      "a": "Cache HIT yang mengirimkan berkas secara instan melalui jaringan lokal",
      "b": "Queue Burst yang memberikan lonjakan kecepatan pada detik-detik awal",
      "c": "Loopback Routing yang mengembalikan paket data ke alamat IP pengirim",
      "d": "Cache MISS yang menggunakan kapasitas bandwidth pada antarmuka internet",
      "e": "Failover Trigger yang memindahkan gerbang utama ke ISP cadangan"
    },
    "jawaban": "d",
    "pembahasan": "Cache MISS berarti berkas tidak ada di cache lokal, sehingga proxy wajib mengambilnya dari server tujuan di internet menggunakan bandwidth WAN dan menyimpannya untuk permintaan berikutnya."
  },
  {
    "id": 89,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Dalam upaya menegakkan kebijakan keamanan jaringan tanpa harus melakukan SSL Bump pada ratusan komputer yang bukan milik perusahaan (jaringan BYOD/tamu), seorang arsitek jaringan mengintegrasikan layanan DNS Filtering eksternal (seperti NextDNS/Cloudflare Gateway) dengan MikroTik. Agar perangkat tamu yang menggunakan protokol DNS-over-TLS (DoT pada TCP porta 853) tidak dapat memintas kebijakan pemblokiran HTTPS tersebut, tindakan konfigurasi yang paling tepat pada router MikroTik adalah...",
    "pilihan": {
      "a": "Mengaktifkan fitur SOCKS5 Proxy pada porta 853 dan mewajibkan seluruh perangkat tamu melakukan autentikasi nama pengguna",
      "b": "Memblokir lalu lintas keluar menuju TCP porta 853 pada chain=forward sekaligus memblokir daftar alamat IP peladen DoH publik yang dikenal",
      "c": "Menurunkan nilai parameter Max. Cache Object Size menjadi 0 KiB agar router tidak menyimpan sertifikat keamanan dari perangkat tamu",
      "d": "Membelokkan lalu lintas TCP porta 853 menuju layanan Web Proxy internal pada porta 8080 menggunakan aturan Firewall NAT Redirect",
      "e": "Mengubah parameter Check Gateway menjadi ARP ping pada rute utama agar permintaan DNS terenkripsi dialihkan ke jalur ISP cadangan"
    },
    "jawaban": "b",
    "pembahasan": "DoT menggunakan TCP port 853 secara khusus sehingga mudah diblokir di Firewall Filter, sementara DoH menggunakan port 443 yang sama dengan web biasa sehingga harus diblokir berdasarkan daftar IP penyedia DoH publik."
  },
  {
    "id": 90,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi telah selesai mengedit berkas `error.html` untuk menambahkan logo sekolah menggunakan tag `<img src=\"logo.png\">` dan mengunggah berkas `error.html` ke dalam direktori `webproxy`. Namun, saat halaman blokir muncul di peramban klien, ikon gambar rusak (broken image) tampil menggantikan logo sekolah. Penyebab utama masalah tersebut adalah...",
    "pilihan": {
      "a": "Peramban klien memblokir gambar karena aturan Transparent Proxy hanya meneruskan paket teks tanpa muatan biner",
      "b": "Teknisi lupa menekan tombol Reset HTML setelah mengunggah berkas error.html yang sudah dimodifikasi",
      "c": "Ukuran berkas error.html melebihi batas parameter Max. Cache Object Size yang ditetapkan pada pengaturan proksi",
      "d": "Berkas gambar logo.png belum ikut diunggah ke direktori yang sesuai atau alamat sumber gambar tidak dapat diakses oleh peramban klien",
      "e": "Web Proxy MikroTik secara arsitektural tidak mengizinkan penggunaan tag HTML gambar di dalam berkas error.html"
    },
    "jawaban": "d",
    "pembahasan": "Web Proxy MikroTik tidak bertindak sebagai web server umum untuk menyajikan aset gambar eksternal dari folder `webproxy` tanpa URL server eksternal atau teknik Data URI (Base64)."
  },
  {
    "id": 91,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang arsitek jaringan merancang topologi pusat data kecil menggunakan dua router MikroTik (Router A dan Router B) dengan protokol VRRP (Virtual Router Redundancy Protocol) untuk redundansi perangkat keras, yang masing-masing terhubung ke dua ISP dengan Failover. Apabila Router A (Master) mengalami kerusakan catu daya listrik total sehingga Router B (Backup) mengambil alih alamat IP Virtual gateway lokal dalam 3 detik, bagaimana nasib sesi koneksi internet (seperti SSH atau pengunduhan) yang sedang aktif saat perpindahan dari Router A ke Router B terjadi?",
    "pilihan": {
      "a": "Sesi pengunduhan TCP akan beralih sementara menjadi paket ICMP hingga Router A kembali menyala dan mengambil alih peran Master VRRP",
      "b": "Sesi koneksi aktif tetap berjalan mulus tanpa gangguan sedikit pun karena protokol VRRP secara otomatis menyalin seluruh isi tabel Connection Tracking dan NAT antar-router",
      "c": "Klien tidak akan merasakan pemutusan koneksi karena peladen tujuan di internet menyimpan salinan tabel pelacakan koneksi milik kedua router secara bersamaan",
      "d": "Router B akan mengambil alih sesi melalui layanan Web Proxy Cache on Disk yang terhubung secara nirkabel ke penyimpanan internal Router A",
      "e": "Sesi koneksi aktif tersebut akan terputus dan harus dimulai ulang oleh klien karena tabel Connection Tracking dan state NAT tersimpan di memori RAM lokal Router A dan tidak tersinkronisasi secara otomatis ke Router B"
    },
    "jawaban": "e",
    "pembahasan": "Pada MikroTik RouterOS, VRRP hanya memindahkan kepemilikan IP Virtual dan MAC Virtual (Layer 2/3 redundancy), tetapi tidak memiliki fitur *stateful connection tracking sync* antar-router. Sehingga saat Router A mati, state NAT di RAM-nya hilang dan koneksi aktif terputus (klien harus reconnect via Router B)."
  },
  {
    "id": 92,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Pada router dengan banyak segmen VLAN (VLAN 10 hingga VLAN 50) yang seluruhnya dikelola dalam sebuah antarmuka bridge bernama `bridge-lan`, administrator ingin mengaktifkan Transparent Proxy untuk semua VLAN kecuali VLAN 50 (ruang server). Jika administrator memasang aturan NAT Redirect dengan parameter `in-interface=bridge-lan` tanpa mengaktifkan opsi `Use IP Firewall` pada pengaturan Bridge, apa yang akan terjadi pada lalu lintas HTTP dari VLAN 10 menuju internet?",
    "pilihan": {
      "a": "Transparent Proxy tetap berfungsi normal karena lalu lintas dari VLAN 10 menuju internet harus melewati proses routing Layer 3 antara antarmuka vlan10 dan antarmuka WAN",
      "b": "Paket HTTP dari VLAN 10 akan terjebak dalam antrean bridge dan dibuang (drop) akibat ketidakcocokan nilai MTU antara VLAN dan Web Proxy",
      "c": "Router akan mengalami kernel panic karena paket ber-tag IEEE 802.1Q tidak dapat dibaca header TCP-nya oleh modul dstnat MikroTik",
      "d": "Lalu lintas dari VLAN 50 (ruang server) juga ikut terbelokkan ke Web Proxy karena seluruh anggota bridge berbagi tabel pelacakan koneksi yang sama",
      "e": "Transparent Proxy gagal total karena seluruh paket data dari antarmuka VLAN tidak pernah melewati tabel IP Firewall NAT tanpa fitur Use IP Firewall"
    },
    "jawaban": "a",
    "pembahasan": "Opsi `Use IP Firewall` pada Bridge hanya diperlukan untuk trafik Layer 2 antar-port di dalam bridge yang sama. Trafik dari VLAN menuju internet (WAN) melewati proses routing Layer 3 sehingga tetap melewati IP Firewall NAT."
  },
  {
    "id": 93,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan mengaktifkan fitur Encrypted Client Hello (ECH) dan DNS-over-HTTPS (DoH) pada seluruh peramban karyawan untuk meningkatkan privasi komunikasi eksternal. Namun, administrator jaringan mendapati bahwa aturan pemblokiran situs pada MikroTik yang selama ini mengandalkan `tls-host` dan `Transparent DNS (port 53)` tiba-tiba tidak lagi efektif memblokir akses ke situs-situs yang masuk daftar hitam. Evaluasi penyebab kegagalan kedua mekanisme pertahanan tersebut adalah...",
    "pilihan": {
      "a": "Kombinasi DoH dan ECH menyebabkan ukuran header paket melebihi 1500 byte sehingga paket terfragmentasi dan diabaikan oleh modul inspeksi firewall",
      "b": "Peramban yang menggunakan ECH mengirimkan paket data langsung ke satelit penyedia internet tanpa melewati gerbang default yang ditetapkan oleh DHCP Server",
      "c": "Fitur ECH mengubah seluruh protokol komunikasi web dari TCP menjadi ICMP sehingga melewati rantai pemeriksaan forward pada tabel Firewall Filter",
      "d": "Pengaktifan DoH memaksa router MikroTik menghapus seluruh entri pada tabel DNS Static dan menonaktifkan fitur Connection Tracking secara otomatis",
      "e": "DoH mengenkripsi permintaan DNS ke dalam lalu lintas HTTPS (porta 443) sehingga lolos dari pengalihan porta 53, sementara ECH mengenkripsi ekstensi SNI sehingga parameter tls-host tidak lagi dapat membaca nama domain tujuan"
    },
    "jawaban": "e",
    "pembahasan": "DoH menyembunyikan kueri DNS di dalam trafik HTTPS port 443 (melewati redirect DNS port 53), dan ECH menyembunyikan nama domain SNI dalam paket TLS Client Hello (membuat `tls-host` buta terhadap domain tujuan)."
  },
  {
    "id": 94,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Mengapa dalam perancangan keamanan jaringan modern, penggunaan SOCKS5 Proxy murni (tanpa enkripsi tambahan seperti SSH Tunneling atau VPN) tidak disarankan untuk mengirimkan data sensitif melintasi jaringan publik yang tidak terpercaya?",
    "pilihan": {
      "a": "Protokol SOCKS5 secara otomatis menyiarkan alamat IP dan kata sandi pengguna melalui paket broadcast ARP ke seluruh segmen jaringan",
      "b": "Setiap paket yang melewati SOCKS5 mengalami penghapusan header checksum sehingga sangat mudah dimodifikasi oleh peladen DNS eksternal",
      "c": "Protokol SOCKS5 standar tidak menyediakan enkripsi muatan data maupun perlindungan integritas saluran, sehingga seluruh lalu lintas dan kredensial autentikasi dasar rentan disadap (sniffing)",
      "d": "SOCKS5 memaksa seluruh aplikasi klien menurunkan tingkat keamanan TLS mereka menjadi SSL versi 2.0 agar dapat melewati porta 1080",
      "e": "Layanan SOCKS5 pada MikroTik menyimpan seluruh riwayat paket data dalam format teks terbuka di dalam direktori publik yang dapat diunduh siapa saja"
    },
    "jawaban": "c",
    "pembahasan": "SOCKS5 hanya merupakan protokol proxy/relay di Session Layer tanpa enkripsi transport bawaan (berbeda dengan HTTPS proxy atau VPN/SSH tunnel), sehingga trafik plaintext di dalamnya dapat di-sniff."
  },
  {
    "id": 95,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Parameter pada menu IP > Socks > Access yang digunakan untuk membatasi tujuan alamat IP peladen eksternal mana saja yang boleh atau dilarang diakses oleh klien melalui layanan SOCKS Proxy adalah...",
    "pilihan": {
      "a": "Limit-At dan Max-Limit",
      "b": "In. Interface dan Out. Interface",
      "c": "Cache Administrator dan Parent Proxy",
      "d": "Dst. Address dan Dst. Port",
      "e": "Denominator dan Remainder"
    },
    "jawaban": "d",
    "pembahasan": "`Src. Address`/`Src. Port` mengatur identitas klien peminta, sedangkan `Dst. Address`/`Dst. Port` mengatur alamat server tujuan yang boleh/dilarang diakses melalui SOCKS."
  },
  {
    "id": 96,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi menerapkan manajemen bandwidth PCQ menggunakan `Simple Queue` dengan aturan NAT masquerade pada router. Jika ia membuat aturan Simple Queue dengan `Target = 192.168.88.0/24` dan memilih `Queue Type` untuk `Target Download` menggunakan `pcq-download-default`, mengapa ia TIDAK boleh menggunakan `pcq-download-default` pada kolom `Target Upload`?",
    "pilihan": {
      "a": "Karena penggunaan pcq-download-default pada jalur unggah akan membalik arah aturan Firewall NAT masquerade menuju antarmuka lokal",
      "b": "Karena RouterOS akan menolak penyimpanan konfigurasi apabila jenis antrean yang sama dipilih pada kolom Target Upload dan Target Download sekaligus",
      "c": "Karena pcq-download-default menggunakan classifier Dst. Address; jika dipakai untuk Upload maka seluruh lalu lintas unggah akan dikelompokkan berdasarkan IP server tujuan di internet bukan per IP klien lokal",
      "d": "Karena lalu lintas unggahan menggunakan protokol UDP yang tidak dapat dibaca oleh parameter classifier milik pcq-download-default",
      "e": "Karena pcq-download-default hanya mampu memproses paket data yang berukuran lebih besar dari 512 byte sehingga paket ACK unggahan akan terbuang"
    },
    "jawaban": "c",
    "pembahasan": "Pada arah Upload, paket keluar dari klien (Src. Address = IP klien) menuju server internet (Dst. Address = IP server). Memakai classifier `Dst. Address` untuk upload akan mengelompokkan trafik per server tujuan, bukan per klien."
  },
  {
    "id": 97,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Seorang guru pengampu praktikum jaringan meminta siswa mendesain halaman `error.html` kustom yang menampilkan logo resmi sekolah tanpa mengandalkan peladen web eksternal, karena jaringan intranet sekolah sering beroperasi dalam mode luring (offline). Siswa mencoba menyimpan berkas `logo.png` ke dalam direktori `webproxy` di router MikroTik dan memanggilnya dengan `<img src=\"logo.png\">`, tetapi gambar selalu gagal dimuat oleh peramban klien. Solusi teknis paling cerdas dan mandiri agar gambar logo tetap tampil sempurna tanpa perlu menyewa hosting eksternal maupun membuat aturan pengecualian tambahan adalah...",
    "pilihan": {
      "a": "Mengubah ekstensi berkas logo.png menjadi logo.html lalu menyisipkannya menggunakan tag <iframe> di dalam berkas error.html",
      "b": "Menambahkan aturan pada IP > Web Proxy > Access dengan parameter Path=*logo.png dan Action=allow di baris paling atas",
      "c": "Mengaktifkan fitur SOCKS5 Proxy pada porta 8080 agar klien dapat mengunduh berkas gambar langsung dari direktori Files router",
      "d": "Mengonversi berkas gambar logo sekolah menjadi string Data URI (Base64) dan menyematkannya langsung di dalam atribut src pada tag <img> di berkas error.html",
      "e": "Memindahkan berkas logo.png ke direktori hotspot dan memanggilnya menggunakan variabel skrip $(logo) pada Web Proxy Settings"
    },
    "jawaban": "d",
    "pembahasan": "Karena Web Proxy MikroTik tidak melayani request file statis dari folder `webproxy`, menyematkan gambar dalam bentuk Base64 Data URI (`data:image/png;base64,...`) langsung di dalam `error.html` membuat file tersebut 100% mandiri."
  },
  {
    "id": 98,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Pada konfigurasi Firewall NAT untuk membangun Transparent Web Proxy di MikroTik, nilai parameter Chain dan Protocol yang wajib dipilih agar router dapat mencegat permintaan web dari klien adalah...",
    "pilihan": {
      "a": "Chain = srcnat dan Protocol = 17 (udp)",
      "b": "Chain = input dan Protocol = 47 (gre)",
      "c": "Chain = forward dan Protocol = 1 (icmp)",
      "d": "Chain = dstnat dan Protocol = 6 (tcp)",
      "e": "Chain = output dan Protocol = 50 (esp)"
    },
    "jawaban": "d",
    "pembahasan": "Permintaan web menggunakan protokol TCP (6) yang ditujukan ke server luar, sehingga harus dicegat pada chain dstnat sebelum keputusan routing diambil."
  },
  {
    "id": 99,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi jaringan mengonfigurasi PCQ pada router yang menggunakan skema IPv6 dengan prefiks `/64` untuk setiap komputer klien di jaringan lokal (SLAAC). Saat PCQ dijalankan menggunakan parameter bawaan `Dst. Address Netmask = 32` (pada tab IPv4) dan `Src/Dst Address6 Netmask = 128`, ia mendapati bahwa satu komputer Windows yang menggunakan fitur *IPv6 Privacy Extensions* (memiliki beberapa alamat IPv6 sementara dalam satu subnet `/64`) mendapatkan jatah bandwidth berkali-kali lipat lebih besar dibandingkan komputer lain. Penyesuaian parameter PCQ paling tepat untuk mengatasi masalah tersebut adalah...",
    "pilihan": {
      "a": "Menonaktifkan dukungan IPv6 pada tabel Firewall Mangle dan memaksa seluruh paket data melewati aturan NAT masquerade IPv4",
      "b": "Menambahkan parameter Dst. Port pada PCQ Classifier agar router mengenali identitas kartu jaringan berdasarkan nomor porta aplikasi",
      "c": "Mengubah parameter PCQ Dst. Address6 Netmask dari 128 menjadi 64 agar seluruh alamat IPv6 milik satu komputer dalam prefiks /64 yang sama dikelompokkan sebagai satu sub-stream tunggal",
      "d": "Mengatur parameter Total Limit menjadi 64 KiB agar setiap komputer hanya diizinkan mendaftarkan satu alamat IPv6 pada tabel ARP",
      "e": "Mengubah parameter PCQ Rate dari 0 menjadi 128M agar router membatasi setiap alamat IPv6 sementara secara individual"
    },
    "jawaban": "c",
    "pembahasan": "Pada IPv6, setiap perangkat/host umumnya diberi satu blok `/64` (dan bisa membuat banyak alamat IPv6 acak `/128` di dalamnya). Mengatur PCQ IPv6 Netmask menjadi `64` mengelompokkan semua alamat `/128` milik host tersebut ke dalam satu sub-stream PCQ."
  },
  {
    "id": 100,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Ketika mengimplementasikan PCQ menggunakan `Queue Tree` pada router yang memiliki NAT masquerade, mengapa aturan penandaan paket (Mangle `mark-packet`) untuk trafik unduhan klien sebaiknya dipasang pada rantai `prerouting` dengan `in-interface=WAN` atau `forward` dengan `out-interface=LAN`?",
    "pilihan": {
      "a": "Agar proses penandaan paket terjadi sebelum tabel perutean membaca alamat IP publik router sehingga beban prosesor berkurang drastis",
      "b": "Karena rantai postrouting pada Firewall Mangle tidak mendukung pencocokan alamat IP jaringan lokal yang menggunakan prefiks CIDR",
      "c": "Karena fitur Queue Tree hanya dapat membaca tanda paket yang dibuat pada antarmuka fisik yang terhubung langsung ke modem ISP",
      "d": "Agar penandaan paket untuk unduhan terjadi setelah proses dekapsulasi NAT tujuan selesai sehingga alamat IP tujuan (Dst. Address) sudah kembali menjadi alamat IP privat masing-masing klien lokal",
      "e": "Agar paket data dari peladen DNS eksternal tidak ikut terhitung dalam kuota pembagian lebar pita merata algoritma PCQ"
    },
    "jawaban": "d",
    "pembahasan": "Pada jalur pulang (internet -> klien), sebelum `dst-nat` (un-masquerade) di `prerouting`, `Dst. Address` paket adalah IP Publik router! Setelah `prerouting` selesai (di `forward` / `postrouting` ke arah LAN), `Dst. Address` sudah berubah menjadi IP privat klien sehingga `pcq-download` (classifier `dst-address`) bisa membedakan tiap klien."
  },
  {
    "id": 101,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Jika sebuah Parent Queue dikonfigurasi dengan `Max-Limit` sebesar `8 Mbps`, dan satu-satunya Child Queue di bawahnya dikonfigurasi dengan `Max-Limit` sebesar `15 Mbps`, berapa kecepatan maksimal sesungguhnya yang dapat dicapai oleh klien Child Queue tersebut saat kondisi jaringan sangat lengang?",
    "pilihan": {
      "a": "15 Mbps",
      "b": "8 Mbps",
      "c": "23 Mbps",
      "d": "7 Mbps",
      "e": "0 Mbps"
    },
    "jawaban": "b",
    "pembahasan": "Dalam hierarki HTB, kecepatan sebuah Child Queue tidak akan pernah bisa melampaui batas maksimal (`Max-Limit`) milik Parent Queue-nya (8 Mbps)."
  },
  {
    "id": 102,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Pada jendela monitoring IP > Web Proxy > Status, seorang teknisi melihat angka 'Hits' terus bertambah pesat setiap kali siswa membuka portal ujian berbasis HTTP lokal, sementara parameter 'Total RAM Used' tetap stabil di bawah batas yang ditentukan. Kesimpulan yang dapat diambil dari data pemantauan tersebut adalah...",
    "pilihan": {
      "a": "Mekanisme penyimpanan cache berjalan optimal sehingga permintaan berulang dilayani langsung dari memori router",
      "b": "Aturan Firewall NAT Redirect tidak berfungsi sehingga lalu lintas web langsung melewati gateway tanpa diperiksa",
      "c": "Layanan Web Proxy berjalan dalam mode pasif yang hanya mencatat log akses tanpa menyimpan objek web",
      "d": "Kapasitas penyimpanan disk sudah penuh sehingga router mengabaikan seluruh permintaan caching dari klien",
      "e": "Seluruh permintaan HTTP siswa mengalami kegagalan resolusi DNS sehingga dialihkan ke halaman galat lokal"
    },
    "jawaban": "a",
    "pembahasan": "Peningkatan nilai Hits menandakan objek berhasil ditemukan dan dilayani dari cache (Cache HIT) dengan penggunaan memori yang terkendali."
  },
  {
    "id": 103,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Pada sistem antrean HTB MikroTik, rentang nilai angka pada parameter `Priority` beserta urutan tingkat prioritas yang benar adalah...",
    "pilihan": {
      "a": "Angka 1 sampai 8, di mana angka 1 merupakan prioritas tertinggi dan angka 8 merupakan prioritas terendah",
      "b": "Angka 0 sampai 10, di mana angka 0 merupakan prioritas terendah dan angka 10 merupakan prioritas tertinggi",
      "c": "Angka 1 sampai 5, di mana angka 5 secara otomatis mengabaikan batas nilai Max-Limit yang ditetapkan",
      "d": "Angka 1 sampai 8, di mana angka 8 merupakan prioritas tertinggi dan angka 1 merupakan prioritas terendah",
      "e": "Angka 1 sampai 100, di mana angka 100 mendapatkan jaminan kecepatan dua kali lipat dari angka 1"
    },
    "jawaban": "a",
    "pembahasan": "Di MikroTik RouterOS, nilai Priority berkisar dari 1 hingga 8; semakin kecil angkanya (1), semakin tinggi prioritasnya dalam memperebutkan sisa bandwidth."
  },
  {
    "id": 104,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Di dalam kode sumber bawaan berkas `error.html` milik MikroTik Web Proxy, terdapat variabel skrip `$(admin)`. Jika administrator ingin menampilkan alamat surel atau nama pengelola jaringan menggantikan variabel tersebut tanpa mengedit kode HTML secara manual, kolom parameter yang harus diisi pada Web Proxy Settings adalah...",
    "pilihan": {
      "a": "Max. Client Connections",
      "b": "Cache Administrator",
      "c": "Serialize Connections",
      "d": "Src. Address",
      "e": "Parent Proxy"
    },
    "jawaban": "b",
    "pembahasan": "Nilai yang diisikan pada kolom `Cache Administrator` di Web Proxy Settings akan otomatis menggantikan variabel `$(admin)` saat `error.html` dirender ke klien."
  },
  {
    "id": 105,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Jika administrator jaringan mematikan opsi Cache on Disk pada pengaturan Web Proxy MikroTik, di manakah seluruh data tembolok (cache) akan disimpan sementara selama router beroperasi?",
    "pilihan": {
      "a": "Di dalam peladen DNS eksternal milik Penyedia Layanan Internet (ISP)",
      "b": "Di dalam chip BIOS motherboard komputer klien yang terhubung ke LAN",
      "c": "Di dalam direktori cadangan awan (MikroTik Cloud) secara otomatis",
      "d": "Di dalam tabel pelacakan koneksi (Connection Tracking) pada Firewall",
      "e": "Di dalam memori utama router (RAM) yang bersifat sementara"
    },
    "jawaban": "e",
    "pembahasan": "Tanpa mencentang Cache on Disk, MikroTik hanya menggunakan alokasi memori RAM untuk menampung cache sehingga data akan terhapus setiap kali router reboot atau mati listrik."
  },
  {
    "id": 106,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam konfigurasi Simple Queue bertingkat, administrator menetapkan `Parent Queue` dengan `Target = 192.168.5.0/24` dan `Max-Limit = 20 Mbps`. Kemudian ia membuat `Child 1` dengan `Target = 192.168.5.10/32` dan `Max-Limit = 15 Mbps`, serta lupa membuat antrean anak untuk komputer lainnya (`192.168.5.11` sampai `192.168.5.254`). Apabila komputer `192.168.5.20` (yang tidak memiliki Child Queue khusus) mengunduh berkas besar saat jaringan sepi, kecepatan maksimal yang dapat diperolehnya adalah...",
    "pilihan": {
      "a": "15 Mbps, karena sistem MikroTik menyamakan batas kecepatan maksimal seluruh klien dengan aturan Child Queue pertama yang ditemukan",
      "b": "Tidak terbatas (menembus 20 Mbps), karena alamat IP yang tidak terdaftar di Child Queue otomatis melewati proses pembatasan Parent",
      "c": "20 Mbps, karena lalu lintasnya tetap tertangkap langsung oleh aturan Parent Queue yang menaungi seluruh subnet 192.168.5.0/24",
      "d": "0 Mbps (terblokir), karena setiap alamat IP di dalam jaringan lokal wajib memiliki aturan Child Queue spesifik agar dapat melewati router",
      "e": "5 Mbps saja, karena router secara otomatis mencadangkan 15 Mbps dari kapasitas Parent khusus untuk komputer 192.168.5.10"
    },
    "jawaban": "c",
    "pembahasan": "Trafik dari `192.168.5.20` cocok dengan `Target = 192.168.5.0/24` milik Parent Queue, dan karena tidak cocok dengan Child 1, trafik tersebut langsung diproses oleh Parent Queue dengan batas Max-Limit 20 Mbps."
  },
  {
    "id": 107,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah kantor memiliki kapasitas internet total 20 Mbps yang diatur dalam satu Parent Queue (Limit-At=20M, Max-Limit=20M). Di bawahnya terdapat empat Child Queue:\n- Child 1 (Server): Limit-At=6M, Max-Limit=12M, Priority=1\n- Child 2 (Manajer): Limit-At=4M, Max-Limit=10M, Priority=2\n- Child 3 (Staf A): Limit-At=3M, Max-Limit=10M, Priority=5\n- Child 4 (Staf B): Limit-At=3M, Max-Limit=10M, Priority=5\nPada suatu siang, komputer Server sedang tidak melakukan transfer data (0 Mbps), sementara Manajer, Staf A, dan Staf B secara bersamaan mengunduh berkas berukuran sangat besar sehingga memperebutkan seluruh bandwidth yang tersedia. Hitunglah pembagian kecepatan aktual yang diterima oleh Manajer, Staf A, dan Staf B!",
    "pilihan": {
      "a": "Manajer mendapatkan 10 Mbps (mentok Max-Limit), sedangkan Staf A dan Staf B masing-masing mendapatkan 5 Mbps secara merata",
      "b": "Manajer mendapatkan 4 Mbps, sedangkan Staf A dan Staf B masing-masing mendapatkan 8 Mbps karena jumlah pengguna di divisi staf lebih banyak",
      "c": "Manajer mendapatkan 12 Mbps, sedangkan Staf A dan Staf B masing-masing mendapatkan 4 Mbps sesuai pembagian sisa rata",
      "d": "Manajer mendapatkan 10 Mbps, Staf A mendapatkan 7 Mbps, dan Staf B hanya mendapatkan jaminan dasar sebesar 3 Mbps",
      "e": "Manajer, Staf A, dan Staf B masing-masing mendapatkan kecepatan yang sama persis yaitu 6,67 Mbps karena Server sedang tidak aktif"
    },
    "jawaban": "a",
    "pembahasan": "Server menganggur (0 Mbps). Garansi aktif dipenuhi: Manajer 4M, Staf A 3M, Staf B 3M (total terpakai 10M, sisa 10M). Manajer (Priority 2) mengambil 6M dari sisa hingga mentok Max-Limit 10M. Sisa 4M dibagi rata ke Staf A dan Staf B (sama-sama Priority 5): masing-masing 3M + 2M = 5M."
  },
  {
    "id": 108,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Dalam konfigurasi Simple Queue yang menerapkan batasan asimetris (unggah 5 Mbps / unduh 20 Mbps), seorang administrator jaringan memantau hasil pengujian Speedtest dari salah satu komputer klien dan mendapati kecepatan unduhnya hanya mencapai 5 Mbps sementara kecepatan unggahnya mencapai 20 Mbps (terbalik). Setelah diperiksa, administrator mengisi parameter `Target` dengan alamat IP peladen luar dan `Dst.` dengan alamat IP lokal klien. Mengapa konfigurasi tersebut membalik arah pembatasan kecepatan?",
    "pilihan": {
      "a": "Aturan Firewall NAT masquerade pada antarmuka WAN membalik header alamat sumber dan tujuan sebelum paket masuk ke modul antrean",
      "b": "Pada Simple Queue, arah Upload didefinisikan sebagai lalu lintas yang keluar dari alamat Target menuju Dst., sedangkan Download adalah lalu lintas dari Dst. kembali ke Target",
      "c": "Peramban klien mengirimkan permintaan Speedtest melalui protokol SOCKS5 yang membalik arah aliran data pada lapisan sesi",
      "d": "Kabel jaringan UTP yang menghubungkan router dengan switch terpasang menggunakan susunan kabel cross-over sehingga jalur TX dan RX tertukar",
      "e": "RouterOS secara otomatis menukar nilai Upload dan Download apabila parameter Limit-At tidak diisi dengan angka yang identik"
    },
    "jawaban": "b",
    "pembahasan": "Dalam perspektif Simple Queue MikroTik, `Target` adalah klien lokal yang ingin dibatasi: trafik dari `Target` = Upload, trafik menuju `Target` = Download. Menukar posisi IP lokal ke `Dst.` membalik arah limitasinya."
  },
  {
    "id": 109,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi memodifikasi berkas `error.html` menggunakan editor teks di sistem operasi Windows dan menyimpannya dengan ukuran berkas mencapai 1,2 MB karena menyisipkan banyak skrip animasi dan gambar resolusi tinggi. Setelah berkas diunggah ke router MikroTik RB941-2nD (yang memiliki total penyimpanan NAND 16 MB), router mengalami kegagalan penyimpanan konfigurasi dan indikator Web Proxy tidak mau aktif. Evaluasi akar permasalahan dan tindakan korektif yang paling tepat adalah...",
    "pilihan": {
      "a": "MikroTik RouterOS membatasi ukuran maksimal berkas HTML secara mutlak sebesar 4096 byte dan akan memformat partisi NAND jika batas tersebut dilampaui",
      "b": "Berkas error.html yang berukuran besar harus ditempatkan di dalam direktori hotspot agar dapat dibaca menggunakan alokasi memori RAM sementara",
      "c": "Editor teks di Windows menyisipkan karakter penutup baris CRLF yang tidak dapat dibaca oleh kernel Linux RouterOS; solusinya mengonversi berkas ke format biner",
      "d": "Skrip animasi di dalam error.html memicu aturan perlindungan serangan DDoS pada Firewall Filter sehingga layanan Web Proxy dinonaktifkan otomatis",
      "e": "Ukuran berkas error.html terlalu besar sehingga menghabiskan sisa ruang bebas pada partisi penyimpanan flash router yang sangat terbatas; solusinya menekan Reset HTML dan mengoptimalkan ukuran berkas HTML di bawah puluhan kilobita"
    },
    "jawaban": "e",
    "pembahasan": "Router entry-level seperti RB941-2nD hanya memiliki storage flash 16 MB (sebagian besar dipakai sistem RouterOS). Menyisakan ruang kosong minimal 1-2 MB sangat krusial agar router tidak gagal menulis konfigurasi."
  },
  {
    "id": 110,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Tipe pengklasifikasi (`Classifier`) pada parameter PCC yang paling direkomendasikan oleh teknisi jaringan agar sesi transaksi perbankan atau situs HTTPS klien tetap stabil melewati satu jalur ISP yang sama tanpa terputus adalah...",
    "pilihan": {
      "a": "both-addresses",
      "b": "src-address-and-port",
      "c": "dst-port",
      "d": "src-port",
      "e": "both-ports"
    },
    "jawaban": "a",
    "pembahasan": "`both-addresses` (gabungan IP sumber klien dan IP tujuan server) memastikan setiap komunikasi antara satu klien ke satu server tujuan selalu menghasilkan nilai hash yang sama sehingga melewati ISP yang sama."
  },
  {
    "id": 111,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah sekolah memiliki bandwidth internet sebesar 20 Mbps. Saat jam istirahat, siswa pertama mengunduh pembaruan aplikasi berprotokol HTTP berukuran 18 MB dengan kecepatan rata-rata 2,4 MB/s (sekitar 20 Mbps). Tiga menit kemudian, siswa kedua mengunduh berkas yang sama persis dan mendapatkan kecepatan unduh 11,2 MB/s (sekitar 90 Mbps). Perbedaan kecepatan ekstrem ini terjadi karena...",
    "pilihan": {
      "a": "Kabel jaringan pada komputer siswa pertama mengalami interferensi elektromagnetik yang menurunkan negosiasi link",
      "b": "Siswa pertama terkena pembatasan Simple Queue Priority 8, sedangkan siswa kedua mendapatkan prioritas tertinggi",
      "c": "Peramban siswa kedua memanfaatkan kompresi protokol SOCKS5 sehingga ukuran berkas menyusut lima kali lipat",
      "d": "Siswa pertama mengalami Cache MISS dari jalur WAN 20 Mbps, sedangkan siswa kedua mengalami Cache HIT dari jalur LAN 100 Mbps",
      "e": "Siswa pertama menggunakan koneksi melalui ISP cadangan, sedangkan siswa kedua menggunakan jalur ISP utama"
    },
    "jawaban": "d",
    "pembahasan": "Siswa pertama menarik file dari internet (WAN 20 Mbps -> Cache MISS), lalu file tersimpan di router sehingga siswa kedua mengunduhnya via LAN (100 Mbps -> Cache HIT)."
  },
  {
    "id": 112,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Sebuah laboratorium sekolah memiliki koneksi internet 20 Mbps dan menerapkan PCQ (`Rate = 0`) untuk 20 PC siswa. Administrator ingin menambahkan aturan pengecualian khusus: PC Guru (`192.168.10.2`) harus selalu mendapatkan jaminan kecepatan minimal 5 Mbps dan maksimal 15 Mbps, sementara sisa bandwidth yang tidak terpakai oleh PC Guru dibagi secara merata menggunakan PCQ kepada 20 PC siswa (`192.168.10.10-192.168.10.30`). Susunan hierarki Simple Queue yang paling tepat untuk skenario tersebut adalah...",
    "pilihan": {
      "a": "Membuat dua aturan Simple Queue terpisah tanpa Parent: aturan atas untuk Siswa menggunakan PCQ 20M dan aturan bawah untuk PC Guru sebesar 15M",
      "b": "Parent Queue (Target=0.0.0.0/0, Max-Limit=20M); Child 1 untuk Siswa (Priority=1, Queue Type=PCQ); Child 2 untuk PC Guru (Limit-At=15M, Priority=8)",
      "c": "Parent Queue (Target=192.168.10.0/24, Max-Limit=20M); Child 1 untuk PC Guru (Limit-At=5M, Max-Limit=15M, Priority=1); Child 2 untuk Siswa (Target=192.168.10.10-192.168.10.30, Limit-At=15M, Max-Limit=20M, Priority=8, Queue Type=PCQ)",
      "d": "Parent Queue (Target=192.168.10.2/32, Max-Limit=20M); Child 1 untuk Siswa (Target=192.168.10.0/24, Limit-At=5M, Max-Limit=15M, Queue Type=PCQ)",
      "e": "Membuat satu aturan Simple Queue tunggal dengan Target=192.168.10.0/24 dan mengatur parameter PCQ Rate=5M agar PC Guru mendapatkan prioritas utama"
    },
    "jawaban": "c",
    "pembahasan": "Struktur HTB membagi pipa 20M antara Guru (garansi 5M, Priority 1) dan kelompok Siswa (garansi 15M, Priority 8). Di dalam antrean kelompok Siswa, dipasang Queue Type PCQ agar jatah kelompok Siswa terbagi merata ke 20 PC."
  },
  {
    "id": 113,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Agar parameter `Priority` pada beberapa antrean anak (Child Queue) dapat berfungsi secara efektif dalam memperebutkan sisa lebar pita, syarat struktur antrean yang wajib dipenuhi adalah...",
    "pilihan": {
      "a": "Seluruh Child Queue tersebut harus berada di bawah satu antrean induk (Parent Queue) yang sama",
      "b": "Seluruh Child Queue harus memiliki nilai parameter Limit-At yang disetel ke angka nol",
      "c": "Seluruh Child Queue harus menggunakan jenis antrean pcq-upload-default secara bersamaan",
      "d": "Seluruh Child Queue harus memiliki alamat IP tujuan yang mengarah ke peladen DNS eksternal",
      "e": "Seluruh Child Queue harus ditempatkan pada antarmuka jaringan nirkabel tanpa jembatan (bridge)"
    },
    "jawaban": "a",
    "pembahasan": "Parameter Priority hanya bekerja pada antrean anak (leaf/child queue) yang bernaung di bawah Parent Queue yang sama. Priority pada Parent Queue tidak berpengaruh apa-apa."
  },
  {
    "id": 114,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah kampus mengelola jaringan asrama mahasiswa dengan kapasitas total 100 Mbps untuk 400 penghuni aktif. Administrator membuat profil PCQ kustom bernama `pcq-asrama-dl` dengan classifier `Dst. Address`, `Rate = 0`, `Limit = 50 KiB`, dan `Total Limit = 25000 KiB`. Namun, setelah dijalankan beberapa hari, administrator mendapati bahwa ketika 100 mahasiswa sedang mengunduh bersamaan, beberapa mahasiswa yang membuka streaming video 4K mengalami buffering berat sementara mahasiswa lain yang mengunduh menggunakan 20 koneksi paralel terasa jauh lebih lancar, padahal kecepatan total tiap IP sudah sama-sama 1 Mbps. Evaluasi penyebab fenomena tersebut adalah...",
    "pilihan": {
      "a": "Parameter Rate = 0 secara otomatis memberikan prioritas lebih tinggi kepada paket dengan ukuran MTU kecil dibandingkan paket streaming video berukuran besar",
      "b": "Perhitungan pembagian bandwidth PCQ hanya berlaku untuk 64 sub-stream pertama dan membiarkan sisa pengguna bertarung tanpa aturan antrean",
      "c": "Classifier Dst. Address tidak dapat membedakan lalu lintas streaming video berbasis UDP sehingga seluruh paket video dialihkan ke jalur antrean terendah",
      "d": "Meskipun total jatah bandwidth per IP sudah sama (1 Mbps), PCQ memperlakukan semua paket milik satu IP dalam satu antrean FIFO tunggal sehingga aplikasi dengan banyak koneksi paralel mendominasi slot paket di dalam buffer 50 KiB dibandingkan aliran video tunggal",
      "e": "Nilai Total Limit 25000 KiB terlalu besar untuk 100 pengguna aktif sehingga router menahan paket video di memori terlalu lama sebelum dikirimkan ke klien"
    },
    "jawaban": "d",
    "pembahasan": "PCQ dengan classifier `Dst. Address` mengumpulkan semua aliran milik 1 IP ke dalam satu sub-stream antrean FIFO. Jika 1 IP membuka 20 koneksi download sekaligus, paket-paket download tersebut membanjiri antrean 50 KiB milik IP itu sendiri dan mendesak paket streaming video milik IP yang sama."
  },
  {
    "id": 115,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Selain mengamankan aturan NAT Redirect dengan parameter in-interface, lapisan pertahanan tambahan yang sangat dianjurkan pada menu IP > Firewall > Filter untuk memastikan tidak ada pihak luar dari internet yang dapat mengakses porta Web Proxy (8080) router secara langsung adalah...",
    "pilihan": {
      "a": "Membuat aturan pada chain=forward dengan in-interface=ether1 (WAN), protocol=icmp, dan action=tarpit",
      "b": "Membuat aturan pada chain=forward dengan out-interface=ether2 (LAN), protocol=udp, dst-port=8080, dan action=accept",
      "c": "Membuat aturan pada chain=input dengan in-interface=ether1 (WAN), protocol=tcp, dst-port=8080, dan action=drop",
      "d": "Membuat aturan pada chain=input dengan in-interface=ether2 (LAN), protocol=tcp, dst-port=8080, dan action=drop",
      "e": "Membuat aturan pada chain=output dengan src-address=0.0.0.0/0, protocol=tcp, dst-port=80, dan action=reject"
    },
    "jawaban": "c",
    "pembahasan": "Memblokir TCP port 8080 dari arah WAN (in-interface=ether1) pada chain=input mencegah siapa pun di internet mengakses service proxy router secara langsung."
  },
  {
    "id": 116,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Administrator jaringan memblokir situs YouTube menggunakan aturan Firewall Filter dengan parameter `tls-host=*.youtube.com` pada protokol TCP porta 443. Namun, saat diuji menggunakan aplikasi YouTube di ponsel pintar atau peramban Google Chrome terbaru, video masih tetap dapat diputar. Analisis penyebab teknis yang paling tepat adalah...",
    "pilihan": {
      "a": "Router MikroTik tidak mampu membaca paket TLS Client Hello apabila ukuran MTU pada antarmuka nirkabel bernilai 1500 byte",
      "b": "Situs YouTube mengubah nomor porta komunikasinya secara dinamis menjadi porta 8080 setiap kali mendeteksi pemblokiran TLS Host",
      "c": "Parameter tls-host hanya berfungsi pada komputer berbasis sistem operasi Windows dan diabaikan pada perangkat berbasis Android atau iOS",
      "d": "Aplikasi ponsel pintar secara otomatis menggunakan layanan SOCKS5 Proxy pada porta 1080 untuk memintas aturan Firewall Filter",
      "e": "Peramban modern dan aplikasi mobile menggunakan protokol QUIC (HTTP/3) yang berjalan di atas protokol UDP porta 443 sehingga lolos dari aturan filter yang hanya memblokir TCP"
    },
    "jawaban": "e",
    "pembahasan": "Google/YouTube dan banyak layanan modern memakai QUIC (UDP port 443). Jika hanya memblokir TCP port 443, klien akan fallback/tetap berjalan lewat UDP port 443."
  },
  {
    "id": 117,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Kepanjangan dari metode penyeimbang beban jaringan `PCC` yang sangat populer digunakan pada router MikroTik RouterOS untuk membagi trafik ke beberapa jalur ISP adalah...",
    "pilihan": {
      "a": "Per Client Connection",
      "b": "Parallel Connection Channel",
      "c": "Per Connection Classifier",
      "d": "Packet Control Classifier",
      "e": "Protocol Checksum Calculator"
    },
    "jawaban": "c",
    "pembahasan": "PCC adalah singkatan dari *Per Connection Classifier*, fitur firewall mangle MikroTik yang mengklasifikasikan aliran koneksi secara konsisten menggunakan fungsi hash dan operasi modulo."
  },
  {
    "id": 118,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Dalam pengaturan IP > Socks > Access, administrator ingin mengizinkan pengguna dari jaringan `10.10.10.0/24` untuk mengakses semua layanan melalui SOCKS5 kecuali akses menuju subnet manajemen `10.10.99.0/24`. Urutan dan konfigurasi aturan yang paling tepat pada IP > Socks > Access adalah...",
    "pilihan": {
      "a": "Baris #0: Src. Address=10.10.10.0/24 Action=allow; Baris #1: Src. Address=10.10.10.0/24 Dst. Address=10.10.99.0/24 Action=deny",
      "b": "Baris #0: Src. Address=10.10.10.0/24 Dst. Address=10.10.99.0/24 Action=deny; Baris #1: Src. Address=10.10.10.0/24 Action=allow",
      "c": "Baris #0: Dst. Address=10.10.99.0/24 Action=allow; Baris #1: Src. Address=10.10.10.0/24 Action=deny",
      "d": "Baris #0: Src. Address=0.0.0.0/0 Action=allow; Baris #1: Dst. Address=10.10.99.0/24 Action=deny",
      "e": "Baris #0: Src. Address=10.10.99.0/24 Action=deny; Baris #1: Dst. Address=10.10.10.0/24 Action=allow"
    },
    "jawaban": "b",
    "pembahasan": "Aturan spesifik (blokir tujuan 10.10.99.0/24) harus diletakkan lebih atas (Baris #0) daripada aturan umum (izinkan 10.10.10.0/24 di Baris #1) agar pengecualian dieksekusi terlebih dahulu."
  },
  {
    "id": 119,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Pada skenario jaringan perusahaan yang menggunakan protokol IPv4 sekaligus IPv6 (Dual-Stack), administrator membuat sebuah Parent Queue dengan `Target = 192.168.10.0/24` dan `Max-Limit = 30 Mbps`. Setelah beberapa bulan, trafik total antarmuka WAN tercatat mencapai 55 Mbps padahal Parent Queue tersebut terlihat penuh di angka 30 Mbps. Evaluasi penyebab lolosnya tambahan trafik 25 Mbps tersebut adalah...",
    "pilihan": {
      "a": "Aturan Firewall NAT masquerade menggandakan setiap paket TCP yang keluar melalui antarmuka WAN sehingga terbaca dua kali lipat pada grafik",
      "b": "Simple Queue pada MikroTik hanya membatasi kecepatan unduh (Download) dan membiarkan kecepatan unggah (Upload) berjalan tanpa batas",
      "c": "Protokol UDP pada aplikasi panggilan video secara bawaan melewati pemeriksaan Simple Queue apabila ukuran paketnya di bawah 512 byte",
      "d": "Lalu lintas protokol IPv6 milik karyawan tidak tercakup oleh Target alamat IPv4 (192.168.10.0/24) pada Simple Queue sehingga berjalan bebas tanpa melewati pembatasan Parent Queue",
      "e": "Penyimpanan Cache on Disk pada Web Proxy mengirimkan data ke jaringan lokal melalui jalur pintas yang tidak terhubung dengan antrean HTB"
    },
    "jawaban": "d",
    "pembahasan": "Simple Queue dengan target subnet IPv4 (`192.168.10.0/24`) hanya menangkap paket IPv4. Trafik IPv6 memiliki header/alamat IPv6 sehingga tidak tertangkap oleh queue IPv4 tersebut dan berjalan tanpa limitasi."
  },
  {
    "id": 120,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Selain aturan `prerouting` untuk klien lokal, dalam konfigurasi PCC yang lengkap administrator juga sering menambahkan aturan pada rantai `input` dan `output` untuk setiap antarmuka WAN (`in-interface=ether1-ISP1` -> `mark-connection=ISP1_conn`, dan `connection-mark=ISP1_conn` pada `chain=output` -> `mark-routing=to-ISP1`). Fungsi spesifik dari pasangan aturan `input` dan `output` tersebut adalah...",
    "pilihan": {
      "a": "Memblokir seluruh serangan pemindaian porta (port scanning) yang datang dari alamat IP publik yang tidak terdaftar pada daftar akses",
      "b": "Memastikan bahwa permintaan dari internet yang masuk melalui IP publik ISP 1 (seperti akses Winbox, VPN, atau ping) selalu dibalas keluar melalui antarmuka ISP 1 yang sama (tidak salah gerbang)",
      "c": "Mengaktifkan fitur Check Gateway secara otomatis pada tabel perutean tanpa perlu mengatur parameter metrik Distance",
      "d": "Membagi beban lalu lintas unduhan milik layanan Web Proxy internal router secara merata ke kedua jalur ISP dengan rasio satu banding satu",
      "e": "Mencegah terjadinya perulangan paket (routing loop) ketika salah satu modem ISP mengalami gangguan sinyal optik di luar jaringan"
    },
    "jawaban": "b",
    "pembahasan": "Tanpa aturan `input`/`output` mangle, trafik dari internet yang masuk lewat ISP 2 bisa dibalas oleh router keluar lewat rute utama ISP 1 (asymmetric routing), yang akan di-drop oleh ISP 1 karena IP sumbernya milik ISP 2."
  },
  {
    "id": 121,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Pada menu IP > Socks > Access, administrator jaringan menambahkan aturan dengan parameter `Src. Address = 192.168.20.0/24` dan `Action = allow`. Fungsi dari parameter tersebut adalah...",
    "pilihan": {
      "a": "Mengizinkan komputer klien yang berasal dari segmen jaringan 192.168.20.0/24 untuk terhubung dan menggunakan layanan SOCKS Proxy",
      "b": "Membagi kecepatan unduh secara merata kepada seluruh pengguna di jaringan 192.168.20.0/24",
      "c": "Menyimpan salinan halaman web yang diakses oleh jaringan 192.168.20.0/24 ke dalam memori lokal router",
      "d": "Mengalihkan gerbang default jaringan 192.168.20.0/24 menuju jalur koneksi ISP cadangan",
      "e": "Memblokir seluruh paket data yang dikirimkan menuju peladen web di jaringan 192.168.20.0/24"
    },
    "jawaban": "a",
    "pembahasan": "Dalam IP > Socks > Access, `Src. Address` mendefinisikan alamat IP sumber klien yang mengajukan permintaan koneksi ke layanan SOCKS router."
  },
  {
    "id": 122,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah kantor cabang berlangganan internet 30 Mbps. Administrator membuat Parent Queue dengan `Max-Limit = 30 Mbps`. Di bawahnya terdapat tiga Child Queue: Divisi Keuangan (`Limit-At=10M, Max-Limit=25M, Priority=1`), Divisi Pemasaran (`Limit-At=10M, Max-Limit=20M, Priority=4`), dan Divisi Umum (`Limit-At=10M, Max-Limit=15M, Priority=8`). Pada pukul 12.30 siang, Divisi Pemasaran dan Divisi Umum sedang istirahat (0 Mbps), sementara staf Divisi Keuangan mengunduh laporan video besar. Kecepatan maksimal yang akan dicapai oleh Divisi Keuangan adalah...",
    "pilihan": {
      "a": "10 Mbps saja karena nilai Limit-At mengunci kecepatan maksimal divisi tersebut apabila tidak ada lalu lintas dari divisi lain",
      "b": "30 Mbps penuh karena Divisi Keuangan memiliki Priority 1 dan seluruh kapasitas Parent Queue sedang dalam keadaan kosong",
      "c": "25 Mbps karena terbatasi oleh nilai Max-Limit milik Divisi Keuangan sendiri meskipun Parent Queue masih memiliki sisa 5 Mbps",
      "d": "15 Mbps karena router mengambil nilai rata-rata dari ketiga parameter Max-Limit yang dikonfigurasikan pada antrean anak",
      "e": "20 Mbps karena sistem HTB secara otomatis menyisakan 10 Mbps sebagai cadangan apabila sewaktu-waktu divisi lain aktif kembali"
    },
    "jawaban": "c",
    "pembahasan": "Kecepatan aktual dibatasi oleh nilai terkecil antara kapasitas tersedia di Parent (30 Mbps) dan `Max-Limit` milik Child itu sendiri (25 Mbps). Jadi maksimal 25 Mbps."
  },
  {
    "id": 123,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Sebuah Parent Queue memiliki kapasitas `Max-Limit = 20 Mbps`. Di bawahnya terdapat dua Child Queue yang masing-masing memiliki `Max-Limit = 20 Mbps` dan `Limit-At = 5 Mbps`. Jika salah satu komputer klien Child sedang dalam keadaan mati (offline), berapakah kecepatan maksimal yang mampu diraih oleh klien Child yang aktif?",
    "pilihan": {
      "a": "10 Mbps",
      "b": "5 Mbps",
      "c": "40 Mbps",
      "d": "20 Mbps",
      "e": "15 Mbps"
    },
    "jawaban": "d",
    "pembahasan": "Saat klien lain mati, seluruh kapasitas Parent 20 Mbps tersedia dan dapat digunakan sepenuhnya oleh satu klien yang aktif hingga menyentuh Max-Limit-nya (20 Mbps)."
  },
  {
    "id": 124,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam pengaturan jendela Queue Types untuk PCQ, terdapat dua parameter ukuran penyangga paket yaitu `Limit` (default 50 KiB) dan `Total Limit` (default 2000 KiB). Perbedaan fungsi antara kedua parameter tersebut adalah...",
    "pilihan": {
      "a": "Limit menentukan kapasitas antrean paket maksimal untuk setiap satu sub-stream (klien individual), sedangkan Total Limit adalah kapasitas penyangga gabungan untuk seluruh sub-stream yang aktif",
      "b": "Limit menentukan durasi waktu tunggu paket sebelum dibuang, sedangkan Total Limit menentukan jumlah paket yang diperbolehkan melakukan burst",
      "c": "Limit digunakan ketika nilai Rate diisi angka nol, sedangkan Total Limit hanya aktif apabila parameter Rate diisi dengan nilai kecepatan spesifik",
      "d": "Limit berlaku untuk lalu lintas yang menggunakan protokol TCP, sedangkan Total Limit berlaku khusus untuk lalu lintas yang menggunakan protokol UDP",
      "e": "Limit mengatur batas kecepatan unduh minimal per klien, sedangkan Total Limit mengatur batas kecepatan unggah maksimal seluruh jaringan"
    },
    "jawaban": "a",
    "pembahasan": "`Limit` adalah ukuran antrean (buffer) per sub-stream (per klien), sedangkan `Total Limit` adalah total kapasitas buffer seluruh sub-stream dalam instance PCQ tersebut."
  },
  {
    "id": 125,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah Parent Queue memiliki `Max-Limit = 10 Mbps`. Di bawahnya terdapat Sub-Parent A (`Max-Limit = 8 Mbps`) dan Sub-Parent B (`Max-Limit = 8 Mbps`). Di dalam Sub-Parent A terdapat Child A1 (`Max-Limit = 6 Mbps`) dan Child A2 (`Max-Limit = 6 Mbps`). Apabila hanya Child A1 dan Child A2 yang aktif mengunduh secara maksimal sementara Sub-Parent B benar-benar menganggur, berapakah total kecepatan gabungan maksimal yang dapat dicapai oleh Child A1 dan Child A2?",
    "pilihan": {
      "a": "16 Mbps, karena router menjumlahkan kapasitas Sub-Parent A dan Sub-Parent B ketika salah satu cabang tidak memiliki lalu lintas aktif",
      "b": "8 Mbps (masing-masing 4 Mbps jika prioritas dan garansinya sama), karena keduanya terbatasi oleh langit-langit Max-Limit milik Sub-Parent A yang menaungi mereka",
      "c": "6 Mbps (masing-masing 3 Mbps), karena nilai Max-Limit tertinggi di tingkat paling bawah menjadi pembatas bagi seluruh cabang di atasnya",
      "d": "10 Mbps (masing-masing 5 Mbps), karena Sub-Parent B sedang menganggur sehingga sisa 2 Mbps pada Root Parent dapat ditarik masuk ke Sub-Parent A",
      "e": "12 Mbps (masing-masing 6 Mbps), karena penjumlahan nilai Max-Limit kedua antrean anak bernilai dua belas megabit per detik"
    },
    "jawaban": "b",
    "pembahasan": "Hierarki berlaku ketat di setiap level: meskipun Root Parent punya 10 Mbps, Child A1 dan A2 berada di bawah Sub-Parent A yang `Max-Limit`-nya 8 Mbps. Jadi gabungan A1 + A2 maksimal hanya 8 Mbps."
  },
  {
    "id": 126,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Mengapa layanan SOCKS5 Proxy pada MikroTik sering dipilih oleh administrator jaringan untuk menjembatani aplikasi manajemen jarak jauh (seperti SSH, Winbox, atau RDP) menuju peladen di segmen jaringan terisolasi dibandingkan menggunakan Web Proxy?",
    "pilihan": {
      "a": "SOCKS5 memiliki fitur perutean dinamis OSPF bawaan yang dapat menemukan jalur tercepat menuju segmen jaringan terisolasi",
      "b": "SOCKS5 meneruskan aliran paket TCP mentah pada lapisan sesi tanpa memodifikasi header aplikasi, sedangkan Web Proxy hanya memahami protokol HTTP/HTTPS",
      "c": "Web Proxy secara bawaan memblokir seluruh porta tujuan selain porta 80 dan tidak dapat dikonfigurasi untuk porta lain",
      "d": "Web Proxy memerlukan pemasangan agen perangkat lunak khusus pada setiap peladen tujuan agar dapat meneruskan sesi SSH",
      "e": "SOCKS5 menyediakan fitur kompresi data secara otomatis sehingga tampilan antarmuka grafis RDP berjalan jauh lebih mulus"
    },
    "jawaban": "b",
    "pembahasan": "Karena bekerja di Session Layer, SOCKS5 bertindak sebagai relay TCP/UDP murni untuk protokol apa pun (SSH, RDP, database, dll.), sedangkan Web Proxy terikat pada semantik protokol HTTP."
  },
  {
    "id": 127,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator menulis aturan pemblokiran situs pada Firewall Filter sebagai berikut:\n`chain=forward protocol=tcp dst-port=443 tls-host=*.facebook.com action=reject reject-with=tcp-reset`\nMengapa administrator memilih `action=reject reject-with=tcp-reset` dibandingkan `action=drop` untuk pemblokiran akses situs web HTTPS?",
    "pilihan": {
      "a": "Paket TCP Reset mengenkripsi ulang permintaan klien dan mengembalikannya ke peladen DNS agar nama domain tersebut dihapus dari cache lokal",
      "b": "Action=reject menggunakan sumber daya prosesor lebih kecil dibandingkan action=drop karena tidak perlu mengirimkan paket balasan ke pengirim",
      "c": "Paket TCP Reset memberi tahu peramban klien secara instan bahwa koneksi ditolak sehingga peramban langsung berhenti memuat tanpa menunggu waktu habis (timeout) yang memperlambat pengalaman pengguna",
      "d": "Action=drop tidak mampu menghentikan paket data yang sudah berstatus Established pada tabel Connection Tracking sedangkan action=reject menghapusnya",
      "e": "Action=reject secara otomatis mengarahkan peramban klien menuju halaman error.html milik Web Proxy tanpa memunculkan peringatan sertifikat"
    },
    "jawaban": "c",
    "pembahasan": "`action=drop` membuang paket secara diam-diam sehingga browser klien terus menunggu (loading berputar lama hingga timeout). `reject-with=tcp-reset` langsung memutus sesi TCP secara bersih dan instan."
  },
  {
    "id": 128,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Ketika jalur ISP 1 yang sempat mati kembali menyala normal, klien yang baru saja membuka halaman web langsung diarahkan kembali menggunakan jalur ISP 1, sedangkan seorang siswa yang sedang melakukan panggilan video (Video Call UDP) tetap bertahan di jalur ISP 2 tanpa terputus. Mengapa sesi panggilan video tersebut tetap bertahan di ISP 2?",
    "pilihan": {
      "a": "Karena kapasitas kecepatan ISP 2 lebih besar daripada ISP 1 sehingga router menolak memindahkan lalu lintas multimedia",
      "b": "Karena protokol UDP tidak memiliki nomor urut paket sehingga tabel perutean tidak dapat mendeteksi pemulihan jalur ISP 1",
      "c": "Karena sesi koneksi yang sudah berlangsung (Established) tetap dipertahankan jalurnya oleh tabel Connection Tracking, sedangkan rute ISP 1 baru diterapkan pada koneksi baru (New)",
      "d": "Karena aplikasi panggilan video menggunakan protokol SOCKS5 yang tidak tunduk pada aturan perubahan metrik Distance",
      "e": "Karena paket data panggilan video disimpan sementara di dalam Cache on Disk hingga proses peralihan rute selesai"
    },
    "jawaban": "c",
    "pembahasan": "Entri NAT dan Connection Tracking yang sudah terbentuk (`Established`) tetap terikat pada IP publik dan interface saat sesi dimulai. Rute baru hanya dipakai oleh koneksi baru (`New`)."
  },
  {
    "id": 129,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Keuntungan utama penggunaan mekanisme caching pada Web Proxy di lingkungan laboratorium komputer sekolah yang memiliki puluhan unit PC adalah...",
    "pilihan": {
      "a": "Menambah kapasitas kecepatan fisik kabel UTP dari 100 Mbps menjadi 1 Gbps",
      "b": "Menghilangkan kebutuhan terhadap perangkat modem atau ONT dari pihak ISP",
      "c": "Mempercepat waktu muat konten berulang sekaligus menghemat kuota/lebar pita WAN",
      "d": "Menggantikan fungsi DHCP Server dalam membagikan alamat IP dinamis",
      "e": "Mengenkripsi seluruh lalu lintas HTTP menjadi protokol HTTPS secara otomatis"
    },
    "jawaban": "c",
    "pembahasan": "Saat puluhan siswa mengakses materi atau file yang sama, cache lokal menyajikannya dengan kecepatan LAN (100/1000 Mbps) tanpa menarik data berkali-kali dari internet (WAN)."
  },
  {
    "id": 130,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Rantai (`Chain`) pada menu IP > Firewall > Mangle yang selalu digunakan saat membuat aturan penandaan koneksi dan penandaan rute Load Balancing PCC untuk lalu lintas yang berasal dari jaringan lokal klien menuju internet adalah...",
    "pilihan": {
      "a": "prerouting",
      "b": "postrouting",
      "c": "input",
      "d": "output",
      "e": "forward"
    },
    "jawaban": "a",
    "pembahasan": "Penandaan `routing-mark` pada paket dari klien lokal wajib dilakukan pada `chain=prerouting` karena keputusan pemilihan gerbang (routing decision) terjadi tepat setelah tahap `prerouting`."
  },
  {
    "id": 131,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Ketika mengonfigurasi layanan SOCKS5 agar dapat diakses oleh cabang kantor melalui jaringan internet (WAN), tindakan pengamanan paling kritikal yang harus dilakukan administrator di samping mengatur IP > Socks > Access adalah...",
    "pilihan": {
      "a": "Mengatur parameter Max. Connections pada menu IP > Socks menjadi angka satu agar hanya satu paket data yang diproses per detik",
      "b": "Membatasi akses porta TCP 1080 pada Firewall Filter chain=input hanya untuk alamat IP publik kantor cabang serta mewajibkan autentikasi pada IP > Socks > Users",
      "c": "Mengaktifkan fitur Cache on Disk agar seluruh lalu lintas yang melewati terowongan SOCKS5 tercatat di dalam penyimpanan lokal router",
      "d": "Mengubah aturan NAT masquerade menjadi action=redirect untuk mengarahkan seluruh lalu lintas masuk dari WAN ke porta 1080",
      "e": "Menonaktifkan tabel pelacakan koneksi (Connection Tracking) pada router agar alamat IP kantor cabang tidak terlihat oleh peladen luar"
    },
    "jawaban": "b",
    "pembahasan": "Membuka SOCKS5 ke publik tanpa filter IP sumber dan autentikasi akan menjadikan router sebagai Open SOCKS Proxy yang mudah disalahgunakan oleh penyerang untuk menyamarkan serangan siber."
  },
  {
    "id": 132,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Mengapa dalam konfigurasi Load Balancing PCC yang menggunakan tipe classifier `both-addresses-and-ports`, pengguna sering mengalami masalah gagal login atau otomatis keluar (logout) saat mengakses aplikasi perbankan daring (internet banking) atau situs e-commerce?",
    "pilihan": {
      "a": "Karena algoritma PCC tidak mendukung enkripsi sertifikat keamanan TLS apabila nomor porta sumber dan tujuan dimasukkan ke dalam perhitungan hash",
      "b": "Karena peladen perbankan secara otomatis memblokir seluruh paket data yang memiliki nilai Remainder lebih besar daripada nilai Denominator",
      "c": "Karena lalu lintas situs perbankan menggunakan protokol UDP yang tidak dapat diklasifikasikan menggunakan kombinasi alamat dan porta",
      "d": "Karena halaman web modern membuka banyak sesi paralel ke porta atau sub-peladen berbeda sehingga perubahan nomor porta sumber membuat PCC mengarahkan paket ke jalur ISP lain dengan alamat IP publik berbeda, memicu sistem keamanan peladen memutus sesi",
      "e": "Karena penggunaan parameter porta pada PCC menyebabkan tabel Firewall NAT masquerade gagal menerjemahkan alamat IP privat klien"
    },
    "jawaban": "d",
    "pembahasan": "Dengan `both-addresses-and-ports`, tiap tab/koneksi baru dari browser memakai `src-port` acak baru sehingga hash PCC berubah dan paket bisa dilempar ke ISP 2 (IP publik berubah di tengah sesi login), membuat server bank memutus sesi demi keamanan."
  },
  {
    "id": 133,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Apa yang dimaksud dengan kondisi jaringan 'lengang' (idle/uncongested) dalam evaluasi pembagian lebar pita hierarkis pada MikroTik?",
    "pilihan": {
      "a": "Kondisi di mana seluruh aturan pembatasan antrean dinonaktifkan secara otomatis oleh fitur FastTrack pada Firewall",
      "b": "Kondisi di mana penyimpanan Cache on Disk pada Web Proxy masih kosong 100% dan belum menyimpan berkas apa pun",
      "c": "Kondisi di mana total permintaan lalu lintas data seluruh klien aktif masih berada di bawah kapasitas Max-Limit Parent Queue sehingga klien dapat meminjam sisa bandwidth hingga batas Max-Limit masing-masing",
      "d": "Kondisi di mana komputer klien tidak melakukan permintaan DNS sehingga tabel perutean berada dalam status statis",
      "e": "Kondisi di mana kabel optik dari penyedia layanan internet terputus sehingga router mengalihkan jalur ke antarmuka cadangan"
    },
    "jawaban": "c",
    "pembahasan": "Saat jaringan lengang (sebagian user idle), user yang sedang aktif dapat menyerap sisa kapasitas Parent Queue hingga menyentuh batas `Max-Limit` pribadinya."
  },
  {
    "id": 134,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Pada konfigurasi Simple Queue di MikroTik, parameter yang berfungsi menjamin alokasi lebar pita minimal (Committed Information Rate / CIR) yang pasti akan diterima oleh klien meskipun kondisi jaringan sedang sangat padat adalah...",
    "pilihan": {
      "a": "Bucket-Size",
      "b": "Burst-Time",
      "c": "Burst-Limit",
      "d": "Max-Limit",
      "e": "Limit-At"
    },
    "jawaban": "e",
    "pembahasan": "`Limit-At` (CIR) adalah jaminan bandwidth minimum yang dipenuhi terlebih dahulu oleh sistem HTB sebelum sisa bandwidth dibagikan ke klien lain."
  },
  {
    "id": 135,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Saat melakukan audit kinerja router RB750Gr3 yang difungsikan sebagai gateway sekaligus Transparent Web Proxy dengan opsi Cache on Disk aktif pada memori internal, teknisi menemukan nilai 'CPU Load' sering menyentuh 95% dan 'Write Sect Since Reboot' melonjak sangat tinggi setiap kali jam sibuk. Langkah optimasi arsitektural paling tepat untuk menurunkan beban CPU dan memperpanjang usia memori NAND router tanpa mematikan fungsi proxy adalah...",
    "pilihan": {
      "a": "Menaikkan nilai Max. Cache Object Size menjadi 50000 KiB agar router lebih jarang melakukan operasi penulisan berkas kecil ke dalam blok memori NAND",
      "b": "Menurunkan nilai Max. Client Connections menjadi 10 sesi agar antrean paket HTTP ditahan di dalam kartu jaringan komputer klien masing-masing",
      "c": "Mengaktifkan fitur Always From Cache pada pengaturan Web Proxy agar router berhenti memeriksa pembaruan konten ke peladen tujuan di internet",
      "d": "Mengubah parameter Chain pada aturan Firewall NAT Redirect dari dstnat menjadi srcnat agar proses inspeksi paket dilakukan setelah keluar dari antarmuka WAN",
      "e": "Menonaktifkan Cache on Disk pada NAND internal dan mengalihkan fungsi penyimpanan cache ke RAM secukupnya atau ke peladen proksi eksternal terdedikasi"
    },
    "jawaban": "e",
    "pembahasan": "Menulis cache terus-menerus ke NAND internal membebani CPU (I/O wait) dan memperpendek umur chip flash. Memindahkannya ke RAM kecil atau server proxy eksternal (seperti Squid) menyelesaikan masalah I/O dan keausan NAND."
  },
  {
    "id": 136,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan memiliki router MikroTik utama dengan ether1 (WAN: 203.0.113.10), ether2 (LAN Staf: 192.168.10.1/24), dan ether3 (DMZ Server: 172.16.5.1/24). Administrator telah menghapus aturan blokir di chain=output dan kini koneksi SOCKS5 menuju peladen DMZ (`172.16.5.20`) berjalan lancar. Selanjutnya, administrator menambahkan aturan di IP > Socks > Access:\nBaris #0: `Src. Address=203.0.113.50 Dst. Address=172.16.5.20 Dst. Port=22 Action=allow`\nBaris #1: `Src. Address=203.0.113.50 Action=deny`\nKetika admin di rumah mencoba menjalankan utilitas `ping` (ICMP) maupun kueri DNS (UDP 53) ke peladen `172.16.5.20` melalui SOCKS5, kedua permintaan tersebut gagal. Mengapa gagal dan bagaimana perbaikannya?",
    "pilihan": {
      "a": "Parameter Dst. Port pada menu IP > Socks > Access hanya berlaku untuk protokol UDP sehingga lalu lintas SSH (TCP 22) ikut terblokir oleh Baris #1",
      "b": "Alamat IP rumah admin harus didaftarkan terlebih dahulu pada menu IP > Web Proxy > Access sebelum diizinkan mengirimkan paket ICMP",
      "c": "Kueri DNS dan paket ICMP memerlukan pengaktifan fitur Transparent Proxy pada antarmuka ether1 sebelum dapat diproses oleh layanan SOCKS5",
      "d": "Urutan Baris #0 dan Baris #1 terbalik sehingga aturan deny menimpa seluruh konfigurasi porta tujuan yang telah ditetapkan sebelumnya",
      "e": "Baris #0 hanya mengizinkan porta tujuan TCP/UDP 22 sehingga kueri DNS (porta 53) jatuh ke Baris #1 (deny), dan protokol SOCKS5 sendiri memang tidak mendukung penerusan paket ICMP (ping)"
    },
    "jawaban": "e",
    "pembahasan": "Dua penyebab teknis: (1) Aturan #0 membatasi hanya port 22, sehingga DNS (port 53) terkena rule #1 (`deny`); (2) SOCKS5 (RFC 1928) hanya mendukung TCP dan UDP, tidak mendukung ICMP (ping)."
  },
  {
    "id": 137,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator jaringan mengaktifkan fitur `FastTrack Connection` pada menu IP > Firewall > Filter untuk meringankan beban CPU router. Namun, setelah FastTrack aktif, ia menyadari bahwa seluruh aturan pembatasan kecepatan (Limit-At dan Max-Limit) pada Simple Queue tidak lagi berfungsi dan semua klien mendapatkan kecepatan penuh tanpa batas. Analisis hubungan teknis antara FastTrack dan Simple Queue yang menyebabkan hal tersebut adalah...",
    "pilihan": {
      "a": "FastTrack secara otomatis mengubah nilai parameter Max-Limit pada seluruh Simple Queue menjadi tidak terbatas (unlimited)",
      "b": "Paket data yang berstatus FastTrack melompati (bypass) pemrosesan jalur lambat kernel termasuk pemeriksaan Simple Queue, Firewall Filter, dan Mangle",
      "c": "FastTrack menghapus penandaan paket (packet-mark) pada tabel Connection Tracking sehingga Simple Queue kehilangan target IP klien",
      "d": "FastTrack mengalihkan seluruh lalu lintas jaringan lokal menuju antarmuka loopback sebelum sempat dibaca oleh Simple Queue",
      "e": "FastTrack menonaktifkan modul Hierarchical Token Bucket dan menggantinya dengan antrean FIFO bawaan kartu jaringan"
    },
    "jawaban": "b",
    "pembahasan": "Paket yang masuk jalur FastTrack memotong banyak tahapan pemrosesan packet flow RouterOS, termasuk Simple Queue (meskipun masih bisa terbaca oleh Queue Tree yang terpasang langsung di antarmuka fisik/HTB interface)."
  },
  {
    "id": 138,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Seorang administrator telah menyusun aturan PCC proporsional 1 : 2 untuk ISP A (20 Mbps) dan ISP B (40 Mbps) menggunakan `Denominator = 3` (`3/0` untuk ISP A; `3/1` dan `3/2` untuk ISP B) dengan classifier `both-addresses`. Namun, setelah seminggu beroperasi, ia mengamati grafik trafik ISP A selalu penuh 20 Mbps sementara ISP B hanya terpakai sekitar 15 Mbps. Setelah diaudit, ternyata administrator juga mengaktifkan Transparent Web Proxy di dalam router MikroTik tersebut, dan 70% trafik siswa adalah lalu lintas HTTP (porta 80). Mengapa aktivasi Transparent Web Proxy internal mengacaukan keseimbangan rasio PCC pada kasus ini?",
    "pilihan": {
      "a": "Lalu lintas HTTP klien dihentikan di router oleh NAT Redirect (chain=input) lalu Web Proxy internal membuka koneksi baru ke internet melalui chain=output yang tidak tercakup oleh aturan PCC di chain=prerouting sehingga seluruhnya keluar lewat rute utama (ISP A)",
      "b": "Protokol HTTP tidak kompatibel dengan tipe classifier both-addresses dan mewajibkan penggunaan classifier src-port agar dapat dibagi ke ISP B",
      "c": "Cache on Disk pada Web Proxy hanya dapat menyimpan berkas yang diunduh melalui antarmuka ISP A dan menolak paket dari ISP B",
      "d": "Aturan NAT Redirect memiliki nilai prioritas lebih rendah daripada aturan Mangle sehingga paket HTTP kehilangan tanda koneksinya sebelum di-routing",
      "e": "Layanan Web Proxy mengubah seluruh nomor porta sumber klien menjadi porta 8080 sehingga fungsi hash PCC selalu menghasilkan sisa bagi nol"
    },
    "jawaban": "a",
    "pembahasan": "Transparent Proxy memutus koneksi klien di router dan membuat koneksi baru dari router sendiri ke web server (`chain=output`). Karena PCC umumnya hanya dipasang di `chain=prerouting` (untuk LAN), trafik keluar dari proxy internal tidak kena PCC dan semuanya lewat main routing table (ISP A)."
  },
  {
    "id": 139,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Dalam pengujian penetrasi keamanan jaringan internal, seorang auditor mencoba mengakses antarmuka konfigurasi Webfig milik router (berjalan pada porta 80) dari jaringan lokal, namun perambannya justru menampilkan halaman galat milik Web Proxy. Mengapa hal ini bisa terjadi dan bagaimana cara mencegahnya secara tepat pada aturan NAT Redirect?",
    "pilihan": {
      "a": "Layanan Webfig dan Web Proxy berbagi proses daemon yang sama di dalam kernel Linux MikroTik; pencegahannya adalah memindahkan porta Webfig ke 443",
      "b": "Tabel routing mengarahkan alamat IP lokal router ke antarmuka WAN sebelum diperiksa oleh modul input; pencegahannya adalah menambahkan rute statis loopback",
      "c": "Permintaan HTTP ke IP router sendiri (192.168.1.1:80) ikut tertangkap oleh aturan dstnat port 80; pencegahannya adalah menambahkan parameter dst-address-type=!local pada aturan NAT Redirect",
      "d": "Aturan masquerade mengubah alamat tujuan paket lokal menjadi alamat IP publik router; pencegahannya adalah menonaktifkan fitur fasttrack pada firewall",
      "e": "Peramban klien secara otomatis menambahkan header proxy pada setiap permintaan yang ditujukan ke alamat gateway; pencegahannya adalah mengaktifkan fitur DNS static"
    },
    "jawaban": "c",
    "pembahasan": "Aturan dstnat port 80 tanpa filter tujuan akan menangkap trafik menuju IP router itu sendiri (`local`). Menambahkan `dst-address-type=!local` memastikan hanya trafik menuju IP eksternal (internet) yang dibelokkan ke proxy."
  },
  {
    "id": 140,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi mengonfigurasi Load Balancing PCC untuk dua ISP (ISP 1 = 50 Mbps, ISP 2 = 50 Mbps) dan menguji hasilnya menggunakan aplikasi *Speedtest* dari satu unit komputer dengan mode *Single Connection* (koneksi tunggal). Teknisi terkejut karena hasil pengujian hanya menunjukkan kecepatan maksimal 50 Mbps, bukan 100 Mbps. Penjelasan yang tepat atas hasil pengujian tersebut adalah...",
    "pilihan": {
      "a": "Load Balancing PCC mendistribusikan beban per sesi koneksi (per-connection) bukan menggabungkan lebar pita fisik (bonding), sehingga satu koneksi tunggal hanya akan melewati satu jalur ISP maksimal 50 Mbps",
      "b": "Aturan Firewall NAT masquerade pada antarmuka ISP 2 belum diaktifkan sehingga seluruh paket balasan dibuang oleh modem ISP",
      "c": "Antarmuka Ethernet yang menghubungkan komputer teknisi ke switch mengalami batasan negosiasi kecepatan pada mode half-duplex",
      "d": "Aplikasi Speedtest secara otomatis memblokir pengujian kecepatan apabila mendeteksi adanya dua alamat IP publik berbeda pada satu jaringan",
      "e": "Terdapat kesalahan pada penulisan nilai Denominator dan Remainder sehingga lalu lintas dari komputer teknisi hanya diarahkan ke ISP 1 saja"
    },
    "jawaban": "a",
    "pembahasan": "PCC adalah *per-connection load balancing*, bukan *link aggregation/bonding* per-packet. Satu koneksi tunggal selalu terikat ke satu ISP (maks 50 Mbps), sedangkan akumulasi 100 Mbps tercapai saat banyak koneksi paralel dijalankan bersamaan."
  },
  {
    "id": 141,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Perhatikan susunan aturan pada menu IP > Socks > Access berikut:\nBaris #0: `Src. Address=0.0.0.0/0 Action=deny`\nBaris #1: `Src. Address=192.168.10.50 Action=allow`\nKetika pengguna dengan alamat IP `192.168.10.50` mencoba mengakses layanan SOCKS5 router, koneksi tetap gagal dan ditolak. Analisis penyebab kegagalan tersebut adalah...",
    "pilihan": {
      "a": "Aturan pada Baris #0 mencocokkan seluruh alamat IP (0.0.0.0/0) dan langsung menghentikan evaluasi sebelum sistem sempat membaca aturan izin pada Baris #1",
      "b": "Pengguna dengan alamat IP 192.168.10.50 belum didaftarkan pada menu IP > Hotspot > Users sebagai pengguna terautentikasi",
      "c": "Aturan Action=deny selalu memiliki bobot prioritas lebih tinggi daripada aturan Action=allow tanpa mempedulikan urutan barisnya",
      "d": "Alamat IP tunggal tanpa prefiks CIDR /32 tidak dapat dikenali oleh modul evaluasi akses pada layanan SOCKS5 MikroTik",
      "e": "Layanan SOCKS5 mewajibkan kolom Dst. Address diisi dengan alamat IP peladen DNS sebelum aturan Src. Address dapat dieksekusi"
    },
    "jawaban": "a",
    "pembahasan": "Karena evaluasi bersifat Top-Down (berhenti pada kecocokan pertama), aturan `0.0.0.0/0 deny` di baris #0 menangkap semua paket termasuk dari `192.168.10.50`, sehingga baris #1 tidak pernah tercapai."
  },
  {
    "id": 142,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Untuk menonaktifkan sementara fungsi Transparent Proxy tanpa menghapus aturan konfigurasi Web Proxy Settings maupun daftar blokir situs yang sudah dibuat, langkah paling praktis yang dilakukan administrator adalah...",
    "pilihan": {
      "a": "Menonaktifkan (disable) aturan Firewall NAT Redirect yang mengarah ke porta Web Proxy",
      "b": "Melakukan reset konfigurasi sistem ke pengaturan bawaan pabrik melalui terminal",
      "c": "Mengganti alamat IP gateway pada komputer klien menjadi alamat IP loopback 127.0.0.1",
      "d": "Menghapus seluruh isi direktori webproxy melalui jendela File List di Winbox",
      "e": "Menghapus konfigurasi DNS Server pada menu IP > DNS agar peramban tidak memuat situs"
    },
    "jawaban": "a",
    "pembahasan": "Dengan menonaktifkan (disable) rule NAT Redirect, paket HTTP klien tidak lagi dibelokkan ke proxy dan langsung diteruskan ke internet, sementara setting proxy tetap tersimpan utuh."
  },
  {
    "id": 143,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator jaringan menemukan anomali pada grafik lalu lintas antarmuka: sebuah Parent Queue pada `Simple Queue` disetel dengan `Max-Limit = 20 Mbps`, namun pada tab `Traffic` di Winbox terbaca kecepatan aktual melewati antrean tersebut sesaat menyentuh `23 Mbps`. Kondisi konfigurasi mana yang secara sah memungkinkan kecepatan sesaat melampaui nilai `Max-Limit` pada antrean HTB?",
    "pilihan": {
      "a": "Kabel jaringan lokal menggunakan standar Gigabit Ethernet sehingga kelebihan paket sebesar 3 Mbps dikirimkan melalui jalur cadangan tanpa antrean",
      "b": "Fitur Transparent Web Proxy mengalami Cache MISS sehingga paket data yang diunduh dari internet dihitung dua kali oleh penghitung lalu lintas antrean",
      "c": "Parameter Priority pada Child Queue disetel ke angka 1 sehingga sistem mengabaikan batas Max-Limit Parent saat paket TCP SYN diterima",
      "d": "Nilai parameter Limit-At pada Parent Queue diisi lebih besar daripada nilai Max-Limit pada antrean anak yang berada tepat di bawahnya",
      "e": "Parameter Burst-Limit pada Parent Queue (atau Child Queue jika Parent juga mengizinkan burst) diaktifkan dengan nilai di atas 20 Mbps dan kondisi rata-rata lalu lintas sebelumnya berada di bawah Burst-Threshold"
    },
    "jawaban": "e",
    "pembahasan": "Satu-satunya mekanisme dalam HTB yang mengizinkan trafik melampaui `Max-Limit` secara terkendali adalah fitur `Burst` (`Burst-Limit > Max-Limit`), selama rata-rata konsumsi berada di bawah `Burst-Threshold`."
  },
  {
    "id": 144,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Dalam pengaturan jendela Queue Types untuk algoritma PCQ, apabila administrator mengisi nilai parameter `Rate` dengan angka `0` (nol), makna fungsional dari pengaturan tersebut adalah...",
    "pilihan": {
      "a": "Router memblokir seluruh lalu lintas data klien sehingga kecepatan akses internet menjadi 0 kbps",
      "b": "Router mengalihkan seluruh paket data klien menuju penyimpanan lokal Web Proxy pada porta 8080",
      "c": "Router mengalami galat sistem karena nilai angka nol tidak diizinkan pada parameter jenis antrean",
      "d": "Router memberikan kecepatan maksimal tak terbatas kepada klien pertama yang terhubung ke jaringan",
      "e": "Router membagi total lebar pita yang tersedia secara dinamis dan merata sesuai jumlah klien yang sedang aktif tanpa batas kecepatan tetap per klien"
    },
    "jawaban": "e",
    "pembahasan": "Pada PCQ, `Rate = 0` berarti kecepatan per sub-stream (per klien) bersifat dinamis: `Total Bandwidth / Jumlah Klien Aktif`."
  },
  {
    "id": 145,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang siswa praktikum ingin mengubah tampilan halaman blokir Web Proxy. Ia membuka menu Files di Winbox, namun tidak menemukan direktori `webproxy` maupun berkas `error.html` di dalamnya. Langkah sistematis pertama yang harus dilakukan siswa tersebut agar direktori sistem tersebut muncul adalah...",
    "pilihan": {
      "a": "Mengaktifkan opsi Cache on Disk dan melakukan restart pada perangkat router",
      "b": "Menambahkan aturan Action=deny pada menu IP > Web Proxy > Access terlebih dahulu",
      "c": "Membuka menu IP > Web Proxy > Settings lalu menekan tombol Reset HTML",
      "d": "Menekan tombol Clear Cache pada menu IP > Web Proxy > Settings sebanyak dua kali",
      "e": "Membuat folder baru secara manual dengan nama webproxy melalui jendela New Terminal"
    },
    "jawaban": "c",
    "pembahasan": "Pada router yang baru dikonfigurasi, folder `webproxy` belum diekstrak ke File List. Menekan tombol `Reset HTML` akan membangkitkan folder tersebut beserta `error.html`."
  },
  {
    "id": 146,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Dalam merancang aturan Simple Queue hierarkis antara Parent dan Child, ketentuan yang benar mengenai nilai `Max-Limit` pada Child Queue dibandingkan dengan Parent Queue adalah...",
    "pilihan": {
      "a": "Nilai Max-Limit pada Child Queue wajib disetel ke angka nol apabila Parent Queue sudah memiliki nilai Limit-At",
      "b": "Nilai Max-Limit pada Child Queue tidak boleh diatur lebih besar daripada nilai Max-Limit milik Parent Queue-nya",
      "c": "Nilai Max-Limit pada Child Queue harus selalu diisi dua kali lipat lebih besar daripada nilai Max-Limit Parent Queue",
      "d": "Nilai Max-Limit pada Child Queue hanya berlaku untuk lalu lintas unggah sedangkan Parent mengatur lalu lintas unduh",
      "e": "Nilai Max-Limit pada Parent Queue harus selalu lebih kecil daripada penjumlahan nilai Limit-At seluruh Child Queue"
    },
    "jawaban": "b",
    "pembahasan": "Konfigurasi yang sehat mensyaratkan `Child Max-Limit <= Parent Max-Limit` (dan `Sum(Child Limit-At) <= Parent Max-Limit`)."
  },
  {
    "id": 147,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Dalam menguji keberhasilan konfigurasi Failover antara ISP 1 (`Distance=1`) dan ISP 2 (`Distance=2`), cara pengujian yang paling valid dan merepresentasikan kondisi gangguan nyata di lapangan adalah...",
    "pilihan": {
      "a": "Menekan tombol Clear Cache pada pengaturan Web Proxy lalu mengukur kecepatan unduh berkas lokal melalui protokol HTTP menggunakan peramban",
      "b": "Mengubah nilai metrik Distance pada ISP 1 menjadi angka nol dan memastikan indikator warna ikon pada Simple Queue berubah dari hijau menjadi merah",
      "c": "Memutus sambungan kabel optik dari sisi masukan modem ISP 1 (atau memblokir akses ke IP publik uji rekursif) sambil memantau perubahan status flag rute di IP > Routes serta melakukan ping berkelanjutan ke internet dari klien",
      "d": "Menonaktifkan antarmuka jaringan lokal (ether2-LAN) pada router MikroTik lalu memeriksa apakah komputer klien masih dapat membuka halaman pengaturan Winbox",
      "e": "Mencabut kabel listrik router MikroTik secara mendadak lalu mengukur berapa detik waktu yang dibutuhkan router untuk kembali menyala"
    },
    "jawaban": "c",
    "pembahasan": "Mencabut kabel antara router dan modem hanya menguji link fisik lokal; memutus sisi WAN/optik modem (atau memblokir IP target ping rekursif) menguji apakah logika deteksi internet-down dan failover benar-benar bekerja."
  },
  {
    "id": 148,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang administrator jaringan menemukan bahwa setelah ia mengunggah berkas `error.html` baru yang telah didesain ulang, sebagian komputer klien di laboratorium masih melihat tampilan halaman blokir versi lama ketika mencoba membuka situs terlarang yang sama, sedangkan ketika membuka situs terlarang lain yang baru, tampilan halaman blokir versi baru sudah muncul. Mengapa perilaku inkonsisten ini terjadi?",
    "pilihan": {
      "a": "Protokol HTTP mengirimkan status kode 200 OK pada halaman galat sehingga router menganggap halaman tersebut sebagai konten situs asli yang harus di-cache",
      "b": "Aturan Firewall NAT Redirect membagi lalu lintas secara bergantian antara berkas error.html versi lama di RAM dan versi baru di penyimpanan flash",
      "c": "Router MikroTik menyimpan salinan berkas error.html versi lama di dalam ruang penyimpanan Cache on Disk yang hanya diperbarui setiap 24 jam sekali",
      "d": "Peramban web pada komputer klien menyimpan salinan halaman galat lama di dalam cache lokal peramban masing-masing (browser cache) sehingga perlu dilakukan penyegaran paksa (Ctrl+F5) atau pembersihan cache peramban",
      "e": "Layanan DNS Cache pada komputer klien masih mengarahkan nama domain situs terlarang lama ke alamat IP peladen proksi sebelum pembaruan dilakukan"
    },
    "jawaban": "d",
    "pembahasan": "Browser klien sering men-cache respons halaman web berdasarkan URL. Untuk URL terlarang yang pernah dibuka sebelumnya, browser memuat cache lokalnya sendiri sampai dilakukan hard refresh (Ctrl+F5)."
  },
  {
    "id": 149,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi memantau grafik antarmuka pada Winbox saat 35 siswa mengunduh berkas ISO sistem operasi berukuran 50 MB secara bersamaan dari peladen lokal HTTP. Grafik antarmuka ether2 (LAN) menunjukkan lalu lintas keluar sebesar 95 Mbps, sedangkan grafik antarmuka ether1 (WAN) hanya bergerak di kisaran 150 Kbps. Analisis teknis yang paling tepat atas fenomena tersebut adalah...",
    "pilihan": {
      "a": "Aturan Simple Queue pada jaringan lokal mengalami kegagalan sistem sehingga memblokir seluruh lalu lintas yang menuju internet",
      "b": "Kabel fisik yang menghubungkan router dengan modem ISP mengalami putus sebagian sehingga hanya paket kontrol yang dapat lewat",
      "c": "Terjadi Cache MISS beruntun yang menyebabkan paket data dari ISP terkompresi hingga 99 persen di dalam antarmuka ether1",
      "d": "Terjadi Cache HIT massal sehingga router melayani unduhan langsung dari penyimpanan lokal tanpa membebani jalur internet WAN",
      "e": "Protokol SOCKS5 mengambil alih distribusi berkas dengan cara memecah paket data melalui jaringan peer-to-peer antarkomputer siswa"
    },
    "jawaban": "d",
    "pembahasan": "Trafik tinggi di ether2 (LAN) disertai trafik sangat rendah di ether1 (WAN) membuktikan berkas sudah ter-cache (Cache HIT) dan dikirim langsung dari storage router ke klien."
  },
  {
    "id": 150,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Perhatikan potongan perintah konfigurasi berikut:\n`/ip firewall nat add chain=dstnat in-interface=ether2 protocol=tcp dst-port=80 action=redirect to-ports=8080`\nJika pada router tersebut terdapat beberapa segmen jaringan lokal yang terhubung melalui VLAN10 (interface vlan10-guru), VLAN20 (interface vlan20-siswa), dan ether3 (lab-komputer), bagaimana cara paling efisien dan aman agar seluruh jaringan lokal tersebut tercakup dalam satu aturan Transparent Proxy tanpa membuka celah dari arah WAN?",
    "pilihan": {
      "a": "Mengubah parameter chain dari dstnat menjadi forward dan menetapkan action=masquerade untuk seluruh alamat IP tujuan",
      "b": "Menghapus parameter in-interface dan menggantinya dengan parameter out-interface=ether1 agar semua paket keluar dibelokkan ke proxy",
      "c": "Mengaktifkan fitur Anonymous Proxy pada menu Web Proxy Settings agar router secara otomatis mengenali mana antarmuka lokal dan publik",
      "d": "Mengelompokkan seluruh antarmuka lokal ke dalam satu Interface List (misal LAN_LIST) lalu menggunakan parameter in-interface-list=LAN_LIST pada aturan NAT Redirect",
      "e": "Menambahkan parameter dst-address=0.0.0.0/0 pada aturan NAT tanpa menentukan batasan antarmuka masuk maupun alamat sumber"
    },
    "jawaban": "d",
    "pembahasan": "Menggunakan Interface List (in-interface-list=LAN_LIST) atau Address List lokal adalah praktik terbaik (best practice) yang bersih, skalabel, dan menutup akses dari antarmuka WAN."
  },
  {
    "id": 151,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah warnet menetapkan parameter antrean klien sebagai berikut: `Max-Limit = 2M/2M`, `Burst-Limit = 4M/4M`, `Burst-Threshold = 1500k/1500k`, dan `Burst-Time = 16s/16s`. Jika seorang pelanggan mulai mengunduh berkas besar secara terus-menerus dari kondisi diam (0 bps), berapa lama kira-kira pelanggan tersebut akan menikmati kecepatan puncak 4 Mbps sebelum kecepatan turun kembali menjadi 2 Mbps?",
    "pilihan": {
      "a": "Selama 32 detik, karena perhitungan rata-rata burst dimulai setelah pelanggan mencapai kecepatan batas maksimal normal terlebih dahulu",
      "b": "Tidak terjadi lonjakan kecepatan sama sekali karena nilai Burst-Threshold lebih kecil daripada nilai Max-Limit yang ditetapkan",
      "c": "Sekitar 6 detik, karena setelah 6 detik rata-rata penggunaan selama 16 detik terakhir mencapai 1500 kbps (4 Mbps x 6s / 16s = 1,5 Mbps) yang menyentuh nilai Burst-Threshold",
      "d": "Selama 16 detik penuh sesuai dengan angka waktu yang diisikan pada parameter Burst-Time di jendela konfigurasi antrean",
      "e": "Selama 8 detik, karena kecepatan burst akan selalu dipotong setengah dari durasi Burst-Time apabila klien mengunduh berkas besar"
    },
    "jawaban": "c",
    "pembahasan": "Rumus durasi burst dari kondisi idle: `(Burst-Threshold / Burst-Limit) x Burst-Time` = `(1500 / 4000) x 16` = `0,375 x 16` = `6 detik`."
  },
  {
    "id": 152,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi mengonfigurasi PCQ untuk manajemen lalu lintas unduhan pada jaringan hotspot yang memiliki 500 klien aktif secara bersamaan, namun ia membiarkan parameter `Total Limit` pada nilai bawaannya yaitu `2000 KiB` (dan `Limit` = 50 KiB). Ketika seluruh klien aktif berselancar secara serentak, banyak klien mengeluhkan koneksi terputus-putus dan angka *Packet Loss* melonjak tinggi. Penyebab teknis masalah tersebut adalah...",
    "pilihan": {
      "a": "Algoritma PCQ secara arsitektural hanya mampu menangani maksimal 254 alamat IP klien dalam satu segmen jaringan kelas C",
      "b": "Kapasitas penyangga keseluruhan (Total Limit 2000 KiB) tidak mencukupi untuk menampung antrean paket dari 500 sub-stream aktif sekaligus sehingga paket baru langsung dibuang (drop)",
      "c": "Parameter Rate=0 tidak kompatibel dengan jumlah pengguna di atas 100 perangkat dan harus diubah menjadi angka negatif",
      "d": "Nilai Limit 50 KiB membatasi ukuran maksimal halaman web yang boleh diunduh oleh setiap klien menjadi lima puluh kilobita",
      "e": "Router mengalami kehabisan alokasi alamat IP pada DHCP Server sehingga paket balasan dari internet tidak menemukan komputer tujuan"
    },
    "jawaban": "b",
    "pembahasan": "Setiap sub-stream membutuhkan ruang buffer (`Limit`, default 50 KiB). Untuk 500 user aktif (500 x 50 KiB = 25.000 KiB), `Total Limit` default 2000 KiB jauh terlalu kecil sehingga antrean meluap dan membuang paket."
  },
  {
    "id": 153,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang administrator jaringan mengaktifkan Web Proxy dan membuat aturan Firewall NAT: chain=dstnat protocol=tcp dst-port=80 action=redirect to-ports=8080 tanpa mengisi parameter In. Interface maupun Src. Address. Risiko keamanan serius yang muncul akibat kelalaian konfigurasi tersebut adalah...",
    "pilihan": {
      "a": "Penggunaan memori RAM pada router akan turun hingga nol persen karena tabel pelacakan koneksi dinonaktifkan oleh sistem",
      "b": "Layanan DHCP Server pada antarmuka lokal akan berhenti mendistribusikan alamat IP karena bentrok dengan porta 8080",
      "c": "Router akan otomatis meneruskan seluruh paket data dari jaringan lokal menuju peladen DNS eksternal tanpa melalui proses NAT",
      "d": "Seluruh lalu lintas antar-komputer di dalam jaringan lokal (LAN) akan mengalami perulangan paket (routing loop) hingga switch hang",
      "e": "Router berpotensi menjadi Open Proxy sehingga pengguna liar dari internet luar (WAN) dapat memanfaatkan IP publik sekolah untuk berselancar"
    },
    "jawaban": "e",
    "pembahasan": "Tanpa membatasi In. Interface (misal ether2-LAN) atau Src. Address (subnet lokal), permintaan HTTP dari luar (WAN) ke IP publik router juga ikut di-redirect ke proxy (Open Proxy vulnerability)."
  },
  {
    "id": 154,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Dalam membangun Transparent Proxy secara massal untuk jaringan kampus, seorang teknisi membandingkan penggunaan action=redirect dengan action=dst-nat pada aturan Firewall NAT. Mengapa action=redirect lebih disarankan ketika layanan Web Proxy berjalan di dalam router MikroTik itu sendiri?",
    "pilihan": {
      "a": "Action=redirect mampu membaca isi paket terenkripsi HTTPS pada porta 443 sedangkan action=dst-nat hanya bekerja pada porta 80",
      "b": "Action=redirect secara otomatis mengarahkan paket ke alamat IP antarmuka tempat paket masuk tanpa perlu menentukan alamat IP tujuan router secara manual",
      "c": "Action=redirect tidak memerlukan pencatatan di dalam tabel Connection Tracking sehingga menghemat penggunaan prosesor router",
      "d": "Action=dst-nat hanya dapat digunakan untuk protokol UDP sedangkan action=redirect mendukung protokol TCP dan ICMP sekaligus",
      "e": "Action=redirect secara otomatis menambahkan aturan blokir pada Firewall Filter untuk mencegah serangan ping flood dari luar"
    },
    "jawaban": "b",
    "pembahasan": "Action=redirect adalah bentuk khusus dari dst-nat yang otomatis menetapkan tujuan ke IP lokal router itu sendiri, sehingga tetap valid meskipun IP interface router berubah."
  },
  {
    "id": 155,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi membuat aturan Simple Queue dengan `Max-Limit = 10M/10M`, namun ia ingin memastikan bahwa pengguna tetap dapat menikmati kecepatan maksimal 10 Mbps saat jaringan lengang, sementara saat jaringan padat setiap pengguna hanya dijamin 1 Mbps. Ternyata pada kolom konfigurasi ia mengisi `Limit-At = 10M/10M` dan `Max-Limit = 10M/10M` untuk kesepuluh aturan Child Queue di bawah Parent `10M/10M`. Apa dampak buruk yang terjadi ketika kesepuluh pengguna mengunduh secara bersamaan?",
    "pilihan": {
      "a": "Router MikroTik secara otomatis menonaktifkan kesembilan aturan Child Queue terbawah dan hanya mengizinkan Child Queue pertama untuk mengakses internet",
      "b": "Router akan mengalihkan kelebihan beban lalu lintas sebesar 90 Mbps menuju gerbang ISP cadangan melalui mekanisme Failover rekursif",
      "c": "Sistem HTB mengalami kelebihan komitmen (oversubscribed 100 Mbps pada pipa 10 Mbps) sehingga parameter Priority menjadi tidak berguna dan antrean berubah menjadi pembagian acak dengan latensi tinggi",
      "d": "Fitur Cache on Disk pada Web Proxy akan aktif secara otomatis untuk menampung kelebihan permintaan paket sebesar 90 Mbps di dalam memori RAM",
      "e": "Kecepatan internet seluruh pengguna akan turun menjadi 0 kbps karena sistem menolak pembagian token bandwidth apabila nilai Limit-At sama dengan Max-Limit"
    },
    "jawaban": "c",
    "pembahasan": "Menyetel `Limit-At = Max-Limit` (10M) pada 10 Child di bawah Parent 10M menciptakan total garansi 100M. Pada tahap pemenuhan CIR, HTB membagi pipa 10M secara paksa tanpa pernah masuk ke tahap distribusi sisa berbasis Priority."
  },
  {
    "id": 156,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Mengapa pada konfigurasi Web Proxy MikroTik sangat tidak disarankan mengatur parameter Max. Cache Size hingga menghabiskan 100% sisa kapasitas penyimpanan internal (NAND) router?",
    "pilihan": {
      "a": "Dapat menyebabkan antarmuka Ethernet menurunkan kecepatan tautannya secara otomatis dari 1 Gbps ke 10 Mbps",
      "b": "Dapat menyebabkan router kehabisan ruang sistem untuk menyimpan konfigurasi, log, atau pembaruan paket RouterOS hingga sistem gagal booting",
      "c": "Dapat memicu peningkatan suhu prosesor secara drastis karena pembacaan blok memori dilakukan secara paralel",
      "d": "Dapat mengubah seluruh aturan Firewall Filter menjadi tidak aktif karena bentrok alokasi memori dengan tabel NAT",
      "e": "Dapat mengakibatkan alamat IP publik router terblokir oleh peladen DNS global akibat pengiriman paket cache"
    },
    "jawaban": "b",
    "pembahasan": "Sisakan selalu ruang kosong pada NAND internal router (sebaiknya gunakan disk eksternal untuk cache besar) agar sistem operasi RouterOS memiliki ruang untuk database konfigurasi dan operasionalnya."
  },
  {
    "id": 157,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang analis jaringan menemukan bahwa pada sebuah kantor yang hanya memiliki satu peladen ERP internal terpusat (`192.168.10.5`) yang menjadi sumber seluruh permintaan sinkronisasi data ke satu peladen pusat di awan (`203.0.113.100`), penggunaan Load Balancing PCC dengan classifier `both-addresses` gagal membagi beban ke dua ISP dan seluruh trafik selalu menumpuk di ISP 1. Mengapa hal ini terjadi dan classifier PCC mana yang harus dipilih agar sinkronisasi tersebut terbagi ke dua ISP?",
    "pilihan": {
      "a": "Karena peladen pusat di awan menolak koneksi yang datang dari dua alamat IP publik berbeda secara bersamaan; solusinya menggunakan dst-address",
      "b": "Karena tabel Connection Tracking hanya mengizinkan satu alamat IP sumber memiliki satu tanda rute dalam satu waktu; solusinya menonaktifkan Connection Tracking",
      "c": "Karena lalu lintas sinkronisasi ERP menggunakan protokol HTTPS yang mengenkripsi header IP sehingga fungsi hash PCC tidak dapat membaca alamat tujuan; solusinya menggunakan src-address",
      "d": "Karena nilai Denominator harus disesuaikan dengan jumlah porta TCP yang dibuka oleh aplikasi ERP; solusinya mengubah Denominator menjadi 65535",
      "e": "Karena alamat IP sumber (192.168.10.5) dan alamat IP tujuan (203.0.113.100) selalu konstan sehingga fungsi hash always menghasilkan nilai identik; solusinya menggunakan classifier both-addresses-and-ports"
    },
    "jawaban": "e",
    "pembahasan": "Input hash untuk `both-addresses` adalah `(Src_IP, Dst_IP)`. Jika keduanya tetap (1 server lokal ke 1 server cloud), nilai hash-nya selalu sama persis sehingga 100% masuk ke ISP yang sama. Menambahkan port (`both-addresses-and-ports`) memasukkan `src-port` yang berubah tiap sesi sehingga hash bervariasi."
  },
  {
    "id": 158,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Pada konfigurasi Load Balancing PCC, terdapat dua tahap penandaan di Firewall Mangle: tahap pertama memberi `mark-connection` pada paket baru (`connection-state=new`), dan tahap kedua memberi `mark-routing` berdasarkan `connection-mark` tersebut. Apabila seorang administrator secara tidak sengaja mencentang opsi `Passthrough = yes` pada aturan `mark-routing` dan meletakkan aturan pembagian PCC ISP 2 tepat di bawah aturan `mark-routing` ISP 1 tanpa filter `connection-mark`, dampak fatal yang akan terjadi adalah...",
    "pilihan": {
      "a": "Aturan Firewall NAT masquerade akan gagal mengenali antarmuka keluar sehingga seluruh paket dibuang sebelum meninggalkan router",
      "b": "Router akan mengalami perulangan paket tak berujung (infinite loop) di dalam tabel Mangle hingga penggunaan prosesor mencapai 100 persen",
      "c": "Paket data akan terduplikasi dan dikirimkan ke kedua jalur ISP secara bersamaan sehingga menggandakan konsumsi kuota internet kantor",
      "d": "Tabel perutean utama akan menghapus kedua rute ISP tersebut karena satu paket tidak diperbolehkan memiliki dua catatan tanda koneksi",
      "e": "Seluruh paket data akan melewati aturan mark-routing ISP 1 lalu terus berjalan ke bawah hingga tanda rutenya ditimpa oleh aturan ISP 2, mengakibatkan seluruh trafik menumpuk hanya di ISP 2"
    },
    "jawaban": "e",
    "pembahasan": "Pada Mangle, `action=mark-routing` secara default memiliki `passthrough=yes` (atau jika dibiarkan mengalir tanpa filter `connection-mark` yang tepat), aturan di bawahnya akan menimpa nilai `routing-mark` sebelumnya sehingga semua paket berakhir memakai `routing-mark` terakhir."
  },
  {
    "id": 159,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Ketika kapasitas penyimpanan yang dialokasikan pada parameter Max. Cache Size telah terisi penuh 100%, Web Proxy MikroTik tetap dapat melayani permintaan halaman web baru dari pengguna. Mekanisme pengelolaan memori yang diterapkan RouterOS pada situasi tersebut adalah...",
    "pilihan": {
      "a": "Menghapus berkas cache terlama atau yang paling jarang diakses untuk memberi ruang bagi berkas baru",
      "b": "Memperluas kapasitas partisi NAND router secara otomatis dengan meminjam ruang dari partisi sistem",
      "c": "Mengubah status seluruh paket data menjadi Cache MISS dan meneruskannya ke jalur ISP cadangan",
      "d": "Menolak seluruh koneksi HTTP baru hingga administrator menekan tombol Clear Cache secara manual",
      "e": "Mengalihkan seluruh permintaan pengunduhan berkas ke memori RAM milik komputer klien secara sementara"
    },
    "jawaban": "a",
    "pembahasan": "Web Proxy menggunakan algoritme penggantian cache (seperti FIFO/LRU) untuk menimpa objek lama/jarang diakses ketika ruang Max. Cache Size sudah penuh."
  },
  {
    "id": 160,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah SMK memiliki koneksi internet 30 Mbps pada ether1 (WAN) dan jaringan lokal 1 Gbps pada ether2 (LAN). Administrator mengaktifkan Web Proxy dengan Cache on Disk pada SSD eksternal 64 GB, Max. Cache Size = 32 GiB, dan Max. Cache Object Size = 10240 KiB. Jika administrator kemudian mengubah parameter Max. Cache Object Size menjadi 30720 KiB, namun ternyata ruang SSD eksternal sudah terisi penuh 32 GiB oleh berkas-berkas lama dari bulan lalu, bagaimana perilaku Web Proxy saat seorang siswa baru mengunduh berkas HTTP berukuran 15 MB untuk pertama kalinya?",
    "pilihan": {
      "a": "Router menolak permintaan unduhan siswa karena kapasitas Max. Cache Size telah mencapai batas absolut 32 GiB dan menunggu intervensi manual dari administrator",
      "b": "Router menyimpan berkas 15 MB tersebut ke dalam memori RAM sementara tanpa menghapus isi SSD, yang berakibat pada terjadinya kernel panic saat RAM penuh",
      "c": "Router tetap mengunduh berkas 15 MB dari internet (Cache MISS) dan menyimpannya ke SSD dengan cara menghapus objek-objek lama yang jarang diakses hingga tersedia ruang 15 MB",
      "d": "Router mengabaikan aturan Max. Cache Object Size yang baru diubah dan memperlakukan berkas 15 MB sebagai objek non-cacheable hingga router di-reboot",
      "e": "Router memindahkan objek-objek lama dari SSD ke partisi NAND internal secara otomatis agar berkas 15 MB yang baru dapat menempati sektor utama SSD"
    },
    "jawaban": "c",
    "pembahasan": "15 MB (15360 KiB) kini berada di bawah batas 30720 KiB, sehingga bersifat cacheable. Karena ruang 32 GiB penuh, mekanisme FIFO/LRU menggusur objek lama di SSD untuk menyimpan file baru tersebut."
  },
  {
    "id": 161,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Sebelum paket data dari jaringan lokal dievaluasi oleh aturan pembagian beban PCC di tabel Firewall Mangle, administrator wajib meletakkan aturan pengecualian di baris paling atas (`action=accept`) untuk lalu lintas yang menuju ke seluruh segmen jaringan lokal/antar-VLAN (`dst-address-list=LOCAL_NET`). Jika aturan pengecualian ini tidak dipasang, dampak yang akan terjadi adalah...",
    "pilihan": {
      "a": "Router akan mengalami kelebihan beban memori RAM karena menyimpan seluruh alamat MAC perangkat lokal ke dalam tabel pelacakan koneksi",
      "b": "Algoritma PCC akan membagi kecepatan transfer berkas antar-komputer lokal menjadi setengah dari kecepatan antarmuka Ethernet fisik",
      "c": "Lalu lintas antar-komputer lokal atau antar-VLAN ikut diberi tanda rute (routing-mark) menuju internet sehingga paket dilempar keluar ke gateway ISP dan komunikasi lokal terputus",
      "d": "Aturan Firewall NAT masquerade akan mengubah alamat IP tujuan peladen lokal menjadi alamat IP publik milik penyedia layanan internet",
      "e": "Layanan DHCP Server tidak dapat mendistribusikan alamat IP baru kepada perangkat yang terhubung ke antarmuka nirkabel"
    },
    "jawaban": "c",
    "pembahasan": "Jika trafik lokal-ke-lokal terkena `mark-routing` menuju ISP, router akan memaksa mengirimkan paket tersebut ke gateway ISP alih-alih merutekannya ke interface lokal tujuan, sehingga akses server lokal/antar-VLAN putus."
  },
  {
    "id": 162,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Setelah tombol Reset HTML ditekan pada pengaturan Web Proxy MikroTik, nama direktori sistem yang secara otomatis muncul di dalam menu Files (File List) Winbox adalah...",
    "pilihan": {
      "a": "flash/pcc",
      "b": "skins",
      "c": "webproxy",
      "d": "hotspot",
      "e": "userman"
    },
    "jawaban": "c",
    "pembahasan": "MikroTik membuat direktori bernama `webproxy` (atau `flash/webproxy` pada tipe router tertentu) yang di dalamnya terdapat berkas `error.html`."
  },
  {
    "id": 163,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Sebuah sekolah berlangganan dua jalur koneksi internet dari dua ISP berbeda yang memiliki kapasitas kecepatan identik, yaitu masing-masing 20 Mbps (rasio 1 : 1). Nilai parameter `Denominator` dan `Remainder` pada dua aturan PCC yang harus dibuat administrator secara berurutan adalah...",
    "pilihan": {
      "a": "2/1 untuk ISP pertama dan 2/2 untuk ISP kedua",
      "b": "2/0 untuk ISP pertama dan 2/1 untuk ISP kedua",
      "c": "3/0 untuk ISP pertama dan 3/1 untuk ISP kedua",
      "d": "20/0 untuk ISP pertama dan 20/1 untuk ISP kedua",
      "e": "1/0 untuk ISP pertama dan 1/1 untuk ISP kedua"
    },
    "jawaban": "b",
    "pembahasan": "Rasio 1 : 1 memiliki total bagian 1 + 1 = 2 (`Denominator = 2`). Indeks sisa baginya dimulai dari 0 dan 1, sehingga ditulis `2/0` dan `2/1`."
  },
  {
    "id": 164,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang analis jaringan melakukan pemecahan masalah (troubleshooting) pada konfigurasi SOCKS5 Proxy di sebuah kantor cabang yang terhubung melalui terowongan VPN ke kantor pusat. Klien di cabang berhasil melakukan autentikasi ke peladen SOCKS5 kantor pusat, namun saat mengunduh data besar menggunakan protokol UDP melalui fitur SOCKS5 UDP Associate, aliran paket balik dari peladen pusat ke klien cabang selalu terputus di tengah jalan. Penyebab paling mungkin terkait karakteristik UDP dan Firewall stateful pada kasus ini adalah...",
    "pilihan": {
      "a": "Tabel perutean Mangle pada kantor cabang menganggap paket balasan UDP sebagai lalu lintas tidak valid karena tidak memiliki nomor urut (sequence number)",
      "b": "Router kantor pusat secara otomatis mengubah seluruh paket UDP yang keluar dari layanan SOCKS5 menjadi paket TCP dengan flag RST",
      "c": "Sifat protokol UDP yang connectionless menyebabkan entri pelacakan koneksi (UDP timeout) pada firewall di antara cabang dan pusat kedaluwarsa sebelum paket balasan tiba, atau port dinamis UDP Associate terblokir",
      "d": "Fitur UDP Associate hanya dapat berfungsi apabila antarmuka jaringan lokal memiliki konfigurasi alamat IP publik statis tanpa NAT",
      "e": "Layanan SOCKS5 pada MikroTik RouterOS secara arsitektural membatasi ukuran maksimal datagram UDP sebesar 64 byte per detik"
    },
    "jawaban": "c",
    "pembahasan": "SOCKS5 UDP Associate membuka port UDP ephemeral dinamis untuk relay datagram. Karena UDP bersifat stateless/connectionless, firewall di jalur VPN sering memblokir port dinamis tersebut atau memutusnya saat idle timeout."
  },
  {
    "id": 165,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Setelah selesai memodifikasi berkas `error.html` di komputer lokal, bagaimana cara mengembalikan berkas tersebut ke dalam router MikroTik agar perubahan tampilannya aktif?",
    "pilihan": {
      "a": "Mengubah nama berkas menjadi error_baru.html dan menyimpannya di direktori root komputer",
      "b": "Mengunggah (upload / drag & drop) berkas error.html ke dalam direktori webproxy di menu Files untuk menimpa berkas lama",
      "c": "Menekan tombol Reset HTML sekali lagi agar router menarik pembaruan dari komputer lokal",
      "d": "Menyalin seluruh kode HTML lalu menempelkannya ke dalam jendela New Terminal Winbox",
      "e": "Mengompresi berkas error.html menjadi format arsip .tar.gz lalu melakukan reboot router"
    },
    "jawaban": "b",
    "pembahasan": "Berkas `error.html` yang telah diedit harus diunggah kembali ke dalam folder `webproxy` di menu Files (menimpa file asli) agar langsung digunakan oleh layanan Web Proxy."
  },
  {
    "id": 166,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah sekolah ingin memblokir akses ke situs media sosial TikTok yang sepenuhnya menggunakan protokol HTTPS. Administrator mencoba memblokirnya menggunakan IP > Web Proxy > Access, tetapi selalu gagal. Setelah beralih ke menu IP > Firewall > Filter, konfigurasi aturan paling efisien dan ringan bagi CPU router untuk memblokir domain tersebut adalah...",
    "pilihan": {
      "a": "chain=input protocol=tcp dst-port=443 tls-host=*tiktok.com action=reject",
      "b": "chain=prerouting protocol=tcp dst-port=443 action=redirect to-ports=8080",
      "c": "chain=forward protocol=tcp dst-port=443 tls-host=*tiktok.com action=drop",
      "d": "chain=output protocol=tcp dst-port=443 tls-host=*tiktok.com action=drop",
      "e": "chain=forward protocol=udp dst-port=80 content=tiktok.com action=drop"
    },
    "jawaban": "c",
    "pembahasan": "Untuk lalu lintas klien menuju internet, digunakan chain=forward, protocol=tcp, dst-port=443, parameter tls-host=*tiktok.com, dan action=drop (atau reject)."
  },
  {
    "id": 167,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Seorang analis jaringan membandingkan performa antara penerapan `PCQ` pada `Simple Queue` dengan `PCQ` pada `Queue Tree` pada router multi-core (misal CCR atau RB4011) yang menangani 800 pengguna aktif dengan total trafik 600 Mbps. Mengapa implementasi `PCQ` melalui `Queue Tree` (yang terpasang pada antarmuka fisik/HTB) jauh lebih unggul dalam memanfaatkan arsitektur prosesor multi-core dibandingkan `Simple Queue`?",
    "pilihan": {
      "a": "Queue Tree tidak memerlukan penandaan paket pada Firewall Mangle sedangkan Simple Queue wajib memeriksa seluruh aturan filter dari atas ke bawah",
      "b": "Simple Queue secara arsitektural hanya mendukung kecepatan maksimal sebesar 100 Mbps per aturan tanpa mempedulikan spesifikasi prosesor router",
      "c": "Queue Tree secara otomatis mengaktifkan fitur FastTrack pada seluruh koneksi TCP yang sudah berstatus Established",
      "d": "Queue Tree memproses antrean secara paralel pada antarmuka tujuan sehingga beban distribusi paket dapat tersebar ke banyak inti prosesor, sedangkan Simple Queue diproses secara lebih terpusat pada jalur packet flow",
      "e": "Simple Queue menyimpan seluruh data statistik lalu lintas ke dalam partisi NAND secara terus-menerus sedangkan Queue Tree hanya menggunakan register CPU"
    },
    "jawaban": "d",
    "pembahasan": "Pada MikroTik RouterOS (terutama v6/v7), Queue Tree yang melekat pada interface/global memiliki skalabilitas multi-core dan efisiensi jalur paket jauh lebih tinggi untuk trafik ratusan Mbps dengan ratusan klien dibanding Simple Queue."
  },
  {
    "id": 168,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah instansi memiliki koneksi simetris 40 Mbps yang diatur dalam hierarki Queue Tree dengan Root Parent `Max-Limit = 40M`. Di bawahnya terdapat dua cabang utama:\n- Cabang Akademik: `Limit-At = 25M`, `Max-Limit = 35M`, `Priority = 2`\n- Cabang Administrasi: `Limit-At = 15M`, `Max-Limit = 30M`, `Priority = 4`\nDi dalam Cabang Akademik terdapat dua leaf queue: `Lab-Komputer` (`Limit-At=15M, Max-Limit=35M, Priority=4`) dan `Perpustakaan` (`Limit-At=10M, Max-Limit=20M, Priority=1`). Pada saat ujian daring berlangsung, `Administrasi` hanya menggunakan 5 Mbps, `Perpustakaan` mengunduh penuh, dan `Lab-Komputer` juga mengunduh penuh. Hitunglah kecepatan aktual yang diterima oleh `Perpustakaan` dan `Lab-Komputer`!",
    "pilihan": {
      "a": "Perpustakaan mendapatkan 20 Mbps dan Lab-Komputer mendapatkan 20 Mbps sehingga menghabiskan seluruh kapasitas Root Parent sebesar 40 Mbps",
      "b": "Perpustakaan mendapatkan 17,5 Mbps dan Lab-Komputer mendapatkan 17,5 Mbps karena keduanya membagi dua batas maksimum Cabang Akademik secara merata",
      "c": "Perpustakaan mendapatkan 20 Mbps (mentok Max-Limit-nya karena Priority 1), sedangkan Lab-Komputer mendapatkan 15 Mbps sesuai jaminan Limit-At-nya (total Cabang Akademik mencapai batas 35 Mbps)",
      "d": "Perpustakaan mendapatkan 10 Mbps dan Lab-Komputer mendapatkan 25 Mbps karena kapasitas unduh laboratorium jauh lebih besar daripada perpustakaan",
      "e": "Perpustakaan mendapatkan 15 Mbps dan Lab-Komputer mendapatkan 20 Mbps karena nilai Limit-At Lab-Komputer lebih besar daripada Perpustakaan"
    },
    "jawaban": "c",
    "pembahasan": "Administrasi memakai 5M, menyisakan 35M di Root Parent untuk Akademik (pas dengan Max-Limit Akademik = 35M). Di dalam Akademik (35M): garansi Perpustakaan (10M) + Lab (15M) = 25M, sisa 10M. Perpustakaan (Priority 1) mengambil semua sisa 10M -> menjadi 20M (pas Max-Limit 20M). Lab tetap 15M."
  },
  {
    "id": 169,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Dalam implementasi Load Balancing PCC dengan rasio 1 : 3 menggunakan `Denominator = 4` (`4/0` untuk ISP 1; `4/1`, `4/2`, `4/3` untuk ISP 2), seorang teknisi ingin menyederhanakan jumlah aturan Mangle untuk ISP 2 menjadi hanya SATU aturan saja tanpa mengubah proporsi rasio 1 : 3. Trik konfigurasi paling cerdas pada kolom `Per Connection Classifier` dan operator negasi yang dapat dilakukan teknisi tersebut adalah...",
    "pilihan": {
      "a": "Menetapkan nilai metrik Distance=3 pada rute ISP 2 sehingga router secara otomatis mengalihkan tiga kali lipat paket ke gerbang ISP 2",
      "b": "Mengubah parameter Denominator pada aturan kedua menjadi angka 1 dengan Remainder 0 agar menangkap sisa tiga perempat lalu lintas",
      "c": "Membuat aturan pertama dengan PCC = both-addresses:4/0 untuk menandai koneksi ISP 1, lalu membuat aturan kedua tanpa parameter PCC (cukup connection-mark=no-mark) untuk menandai seluruh sisa koneksi menjadi ISP 2",
      "d": "Mengisi kolom Per Connection Classifier pada aturan kedua dengan format rentang angka both-addresses:4/1-3 untuk mencakup tiga sisa bagi sekaligus",
      "e": "Menggunakan operator tanda seru (!) pada parameter PCC menjadi !both-addresses:4/0 di dalam satu aturan Mangle yang sama"
    },
    "jawaban": "c",
    "pembahasan": "Jika aturan #1 menandai 1/4 koneksi (`4/0` -> `ISP1_conn`), maka 3/4 koneksi sisanya belum memiliki tanda koneksi (`connection-mark=no-mark`). Aturan #2 cukup menangkap `connection-mark=no-mark` dan menandainya ke `ISP2_conn`—hanya butuh 2 rule untuk rasio berapa pun (1:3, 1:4, 1:9)!"
  },
  {
    "id": 170,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Dalam skenario pengujian Failover pada router MikroTik yang memiliki `FastTrack Connection` aktif di tabel Firewall Filter, teknisi mendapati bahwa setelah jalur utama ISP 1 pulih dari gangguan, sebagian lalu lintas unduhan baru tetap bertahan melewati ISP 2 selama beberapa menit sebelum akhirnya kembali seimbang. Evaluasi penyebab keterlambatan penyeimbangan ulang setelah pemulihan tersebut adalah...",
    "pilihan": {
      "a": "Tabel perutean Mangle memerlukan sinkronisasi waktu dengan peladen NTP eksternal sebelum dapat menghapus tanda rute ISP cadangan",
      "b": "Protokol ARP pada modem ISP 1 membutuhkan waktu lima menit untuk menyegarkan kembali daftar alamat MAC perangkat router yang terhubung",
      "c": "Fitur FastTrack menonaktifkan pembacaan parameter Distance pada tabel perutean utama selama sepuluh menit setelah terjadi perubahan status antarmuka",
      "d": "Web Proxy menyimpan catatan gerbang ISP di dalam berkas error.html sehingga klien harus membersihkan riwayat peramban sebelum berpindah rute",
      "e": "Koneksi yang menggunakan HTTP/2 atau HTTP/3 (QUIC) mempertahankan satu terowongan koneksi tunggal yang terus aktif (connection reuse / keep-alive) untuk banyak permintaan halaman baru ke peladen yang sama sehingga tetap terdaftar sebagai Established pada Connection Tracking"
    },
    "jawaban": "e",
    "pembahasan": "Browser modern memakai HTTP/2 & HTTP/3 connection multiplexing/keep-alive: membuka tab/halaman baru di domain/CDN yang sama (misal Google/YouTube/Cloudflare) memakai ulang koneksi lama yang masih `Established` di jalur ISP 2."
  },
  {
    "id": 171,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi mengonfigurasi struktur HTB dengan Parent Queue `Max-Limit = 16 Mbps`. Di bawahnya terdapat dua Child Queue: Child X (`Limit-At=4M, Max-Limit=12M, Priority=2`) dan Child Y (`Limit-At=4M, Max-Limit=12M, Priority=5`). Jika Child X hanya membutuhkan kecepatan 6 Mbps untuk melakukan panggilan konferensi video, sementara Child Y sedang mengunduh berkas ISO besar secara maksimal, berapakah kecepatan aktual yang didapatkan oleh Child Y?",
    "pilihan": {
      "a": "8 Mbps, karena sisa bandwidth yang tidak terpakai oleh Child X harus dibagi dua secara adil antara antrean induk dan antrean anak",
      "b": "4 Mbps saja, karena Child Y memiliki angka prioritas yang lebih rendah daripada Child X sehingga tidak boleh meminjam sisa bandwidth",
      "c": "6 Mbps, karena algoritma HTB menyamakan kecepatan kedua antrean anak apabila total permintaan tidak melampaui kapasitas induk",
      "d": "12 Mbps penuh, karena Child Y berhak mengambil jatah Max-Limit maksimalnya dan memaksa kecepatan Child X turun menjadi 4 Mbps",
      "e": "10 Mbps, karena sisa bandwidth Parent sebesar 10 Mbps (16 Mbps dikurangi 6 Mbps yang dipakai Child X) sepenuhnya dapat diserap oleh Child Y hingga di bawah Max-Limit 12 Mbps-nya"
    },
    "jawaban": "e",
    "pembahasan": "Total kapasitas Parent = 16 Mbps. Child X hanya menggunakan 6 Mbps (tidak butuh sisanya). Maka sisa 10 Mbps (16 - 6) seluruhnya bisa dipakai Child Y karena masih di bawah Max-Limit Child Y (12 Mbps)."
  },
  {
    "id": 172,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi mengonfigurasi Failover menggunakan `DHCP Client` pada `ether1-ISP1` (dengan `Add Default Route = yes`, `Default Route Distance = 1`) dan rute statis ke `ether2-ISP2` (`Distance = 2`). Namun, ketika ia mencoba mengaktifkan `Check Gateway = ping` pada rute dinamis yang dibuat oleh DHCP Client tersebut, kotak pengaturannya berwarna abu-abu (read-only) dan tidak dapat diubah langsung di menu `IP > Routes`. Cara paling bersih di RouterOS untuk tetap dapat menerapkan `Check Gateway = ping` (atau Recursive Routing) pada jalur ISP yang menggunakan DHCP Client adalah...",
    "pilihan": {
      "a": "Mengatur Add Default Route = no pada pengaturan DHCP Client ether1-ISP1 lalu membuat aturan rute default secara manual di IP > Routes yang dilengkapi parameter Check Gateway = ping (atau menggunakan skrip lease DHCP Client)",
      "b": "Membuat aturan Firewall NAT Redirect untuk membelokkan seluruh paket ping dari router menuju alamat gerbang dinamis milik ISP 1",
      "c": "Mengaktifkan fitur Proxy-ARP pada antarmuka ether1-ISP1 sehingga tabel perutean mengubah rute dinamis menjadi rute statis secara otomatis",
      "d": "Menonaktifkan layanan DHCP Client dan menggantinya dengan layanan PPPoE Client agar parameter Check Gateway dapat disunting secara bebas",
      "e": "Mengubah alamat IP pada antarmuka ether1-ISP1 menjadi alamat IP publik statis tanpa persetujuan pihak Penyedia Layanan Internet"
    },
    "jawaban": "a",
    "pembahasan": "Rute dinamis (`DAS`) hasil DHCP Client tidak bisa diedit properti `check-gateway`-nya secara langsung di Winbox. Dengan menyetel `Add Default Route=no` di DHCP Client, admin bisa membuat rute statis (`AS`) sendiri dengan `check-gateway=ping` (atau memakai script DHCP client saat IP gateway dinamis berubah)."
  },
  {
    "id": 173,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Ketika administrator membuat aturan blokir pada IP > Web Proxy > Access dengan Dst. Host = *facebook.com* dan Action = deny, situs http://www.facebook.com berhasil terblokir dengan tampilan halaman galat proxy, namun saat pengguna mengetikkan https://www.facebook.com halaman tetap terbuka. Hal ini terjadi karena...",
    "pilihan": {
      "a": "Situs Facebook menggunakan protokol ICMP untuk memuat halaman utamanya sehingga lolos dari pemeriksaan proxy",
      "b": "Penulisan tanda bintang (wildcard) pada kolom Dst. Host hanya berlaku untuk nama domain yang memiliki ekstensi .id",
      "c": "Permintaan HTTPS tidak pernah dibelokkan ke porta Web Proxy melainkan langsung diteruskan melalui jalur NAT masquerade pada porta 443",
      "d": "Memori RAM pada router sudah penuh oleh berkas tembolok sehingga aturan akses proxy tidak lagi dievaluasi",
      "e": "Aturan NAT Redirect secara otomatis menonaktifkan dirinya sendiri setiap kali mendeteksi sertifikat digital"
    },
    "jawaban": "c",
    "pembahasan": "Aturan NAT Redirect hanya menangkap TCP port 80. Trafik HTTPS ke port 443 langsung melewati chain=forward dan keluar lewat NAT masquerade tanpa menyentuh Web Proxy."
  },
  {
    "id": 174,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Pada beberapa tipe router MikroTik yang memiliki partisi penyimpanan khusus bernama `flash` (seperti RB941-2nD / hAP lite), direktori `webproxy` hasil tombol Reset HTML akan muncul di dalam jalur `flash/webproxy`. Apabila seorang siswa secara keliru mengunggah berkas `error.html` hasil editannya ke direktori root (di luar folder `flash/webproxy`), dampak yang akan terjadi adalah...",
    "pilihan": {
      "a": "Layanan Web Proxy berhenti bekerja secara otomatis dan menolak seluruh koneksi HTTP dari jaringan lokal",
      "b": "Router mengalami kegagalan sistem (bootloop) karena berkas HTML menimpa partisi sistem operasi utama",
      "c": "Berkas error.html di direktori root secara otomatis dihapus oleh sistem setiap kali router melakukan sinkronisasi waktu",
      "d": "Peramban klien menampilkan kode sumber mentah HTML tanpa dirender sebagai halaman web yang utuh",
      "e": "Tampilan halaman blokir pada peramban klien tidak berubah dan tetap menggunakan templat asli yang tersimpan di dalam flash/webproxy"
    },
    "jawaban": "e",
    "pembahasan": "Layanan Web Proxy membaca berkas spesifik dari path `flash/webproxy/error.html` (atau `webproxy/error.html`). Meletakkannya di root folder membuat file tersebut diabaikan."
  },
  {
    "id": 175,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Seorang teknisi menerapkan Load Balancing PCC pada jaringan perusahaan dengan dua ISP. Setelah mengaktifkan aturan `mark-routing`, ia lupa menambahkan aturan `action=masquerade` untuk antarmuka `ether2-ISP2` pada tabel `IP > Firewall > NAT` (aturan masquerade hanya ada untuk `ether1-ISP1`). Ketika pengujian dilakukan oleh klien, fenomena apa yang akan diamati pada jaringan tersebut?",
    "pilihan": {
      "a": "Seluruh koneksi klien tetap berjalan normal karena aturan masquerade pada ISP 1 secara otomatis berlaku untuk seluruh antarmuka WAN aktif",
      "b": "Koneksi klien akan melambat hingga setengah kecepatan normal karena paket balasan dari ISP 2 harus melewati proses perutean rekursif",
      "c": "Router akan langsung mendeteksi ketiadaan NAT pada ISP 2 dan mengalihkan seluruh beban lalu lintas kembali ke ISP 1 melalui fitur Failover",
      "d": "Sekitar separuh permintaan koneksi klien berhasil terhubung dengan lancar (yang melewati ISP 1), sedangkan separuh lainnya mengalami RTO / gagal memuat halaman (yang diarahkan ke ISP 2 tanpa NAT)",
      "e": "Modem ISP 2 akan menerjemahkan alamat IP privat klien menjadi alamat IP publik secara otomatis menggunakan fitur UPnP bawaan"
    },
    "jawaban": "d",
    "pembahasan": "Paket yang di-routing PCC ke ISP 2 keluar membawa IP sumber privat klien (`192.168.x.x`) karena tidak ada `src-nat/masquerade` di `ether2-ISP2`. Router ISP 2 membuang paket ber-IP privat tersebut sehingga 50% sesi gagal total."
  },
  {
    "id": 176,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Seorang analis jaringan membandingkan konsumsi bandwidth harian pada antarmuka WAN sebelum dan sesudah penerapan Web Proxy dengan Cache on Disk. Sebelum penerapan, total unduhan harian tercatat 45 GB. Setelah penerapan, total trafik yang diterima klien di antarmuka LAN tetap 45 GB, namun trafik masuk pada antarmuka WAN turun menjadi 31,5 GB. Berapakah persentase efisiensi penghematan bandwidth WAN (Byte Hit Ratio) yang dicapai oleh sistem Web Proxy tersebut?",
    "pilihan": {
      "a": "45% karena seluruh permintaan halaman web statis maupun dinamis dibagi rata antara jalur penyimpanan lokal dan jalur WAN",
      "b": "15% karena setengah dari penghematan bandwidth digunakan kembali oleh router untuk melakukan sinkronisasi dengan peladen DNS",
      "c": "30% karena sebesar 13,5 GB data berhasil dilayani langsung dari penyimpanan cache lokal tanpa melewati antarmuka WAN",
      "d": "13,5% karena selisih kapasitas unduhan langsung dikonversi menjadi rasio penggunaan memori pada tabel pelacakan koneksi",
      "e": "70% karena proporsi lalu lintas yang masih harus melewati gerbang utama ISP mencapai tiga puluh satu koma lima gigabita"
    },
    "jawaban": "c",
    "pembahasan": "Penghematan WAN = 45 GB - 31,5 GB = 13,5 GB. Persentase efisiensi (Byte Hit Ratio) = (13,5 / 45) x 100% = 30%."
  },
  {
    "id": 177,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "sulit",
    "pertanyaan": "Dalam konfigurasi `Simple Queue`, administrator membuat urutan aturan sebagai berikut:\nUrutan #0: `Name=Child-VIP, Target=192.168.1.5, Max-Limit=10M/10M, Parent=Parent-LAN`\nUrutan #1: `Name=Parent-LAN, Target=192.168.1.0/24, Max-Limit=10M/10M, Parent=none`\nJika administrator memindahkan posisi `Parent-LAN` menjadi di atas `Child-VIP` (Urutan #0), apakah perilaku pembatasan bandwidth berubah dibandingkan saat `Parent-LAN` berada di bawah `Child-VIP`?",
    "pilihan": {
      "a": "Berubah menjadi error (ikon merah permanen) karena dalam Simple Queue aturan induk wajib diletakkan di baris paling bawah setelah seluruh aturan anak",
      "b": "Berubah total karena apabila Parent-LAN berada di Urutan #0 maka seluruh paket milik 192.168.1.5 akan ditelan oleh Parent sebelum sempat masuk ke Child-VIP",
      "c": "Tidak berubah sama sekali karena selama properti Parent pada Child-VIP menunjuk ke Parent-LAN, sistem HTB mengevaluasi pohon hierarki berdasarkan relasi induk-anak bukan berdasarkan nomor urut tampilan daftar",
      "d": "Berubah menjadi pembagian merata PCQ secara otomatis karena penempatan Parent di atas Child memicu pengaktifan classifier alamat tujuan",
      "e": "Berubah menjadi mode Burst permanen sehingga komputer 192.168.1.5 dapat mengunduh data melampaui batas 10 Mbps yang ditetapkan pada induknya"
    },
    "jawaban": "c",
    "pembahasan": "Dalam Simple Queue, ketika relasi `Parent` dikonfigurasikan secara eksplisit, HTB membangun struktur pohon logis (tree) sehingga urutan baris tampilan di Winbox tidak mengubah alur pemrosesan hierarkinya (berbeda dengan dua aturan independen tanpa relasi parent)."
  },
  {
    "id": 178,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Salah satu keterbatasan teknis dari protokol SOCKS5 dibandingkan dengan Web Proxy standar dalam hal efisiensi penggunaan bandwidth jaringan adalah...",
    "pilihan": {
      "a": "SOCKS5 hanya mendukung satu pengguna aktif dalam satu waktu sehingga tidak cocok untuk jaringan kantor",
      "b": "SOCKS5 tidak mendukung sistem autentikasi nama pengguna dan kata sandi pada lapisan sesi",
      "c": "SOCKS5 tidak dapat meneruskan lalu lintas penjelajahan situs web yang menggunakan protokol HTTPS",
      "d": "SOCKS5 tidak dapat berjalan berdampingan dengan aturan Firewall NAT masquerade pada router yang sama",
      "e": "SOCKS5 tidak memiliki mekanisme penyimpanan sementara (caching) untuk objek-objek web yang sering diakses"
    },
    "jawaban": "e",
    "pembahasan": "SOCKS5 bertindak murni sebagai penerus paket/sesi (relay) di lapisan sesi tanpa memahami struktur HTTP, sehingga tidak bisa melakukan caching konten."
  },
  {
    "id": 179,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Algoritme antrean hierarkis pada MikroTik RouterOS yang mengatur pembagian lebar pita (bandwidth) secara bertingkat antara antrean induk (Parent) dan antrean anak (Child) disebut...",
    "pilihan": {
      "a": "DHCP (Dynamic Host Configuration Protocol)",
      "b": "ECMP (Equal Cost Multi Path)",
      "c": "PCC (Per Connection Classifier)",
      "d": "HTB (Hierarchical Token Bucket)",
      "e": "OSPF (Open Shortest Path First)"
    },
    "jawaban": "d",
    "pembahasan": "HTB (Hierarchical Token Bucket) adalah algoritma QoS utama di MikroTik yang memungkinkan pembagian bandwidth terstruktur dengan jaminan CIR (Limit-At) dan batas maksimal MIR (Max-Limit)."
  },
  {
    "id": 180,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah SMK memiliki koneksi internet 30 Mbps pada ether1 (WAN) dan jaringan lokal 1 Gbps pada ether2 (LAN). Administrator mengaktifkan Web Proxy dengan Cache on Disk pada SSD eksternal 64 GB, Max. Cache Size = 32 GiB, dan Max. Cache Object Size = 10240 KiB. Pada pagi hari, 40 siswa di Lab A mengakses modul praktikum HTTP (berukuran 8 MB per modul) dari peladen sekolah di luar jaringan. Pada waktu bersamaan, 20 guru mengunduh video pelatihan HTTP berukuran 25 MB dari situs yang sama. Evaluasi distribusi beban trafik WAN dan LAN yang paling akurat berdasarkan skenario tersebut adalah...",
    "pilihan": {
      "a": "Modul praktikum 8 MB gagal disimpan ke SSD karena ukuran total 40 unduhan melebihi batas Max. Cache Size, sedangkan video 25 MB terkompresi otomatis agar masuk ke dalam batas objek",
      "b": "Video pelatihan 25 MB diblokir oleh Web Proxy dengan kode galat 413 Payload Too Large, sedangkan modul 8 MB dialihkan ke antarmuka loopback agar tidak membebani prosesor router",
      "c": "Modul praktikum 8 MB hanya membebani WAN 30 Mbps sekali pada pengunduh pertama lalu dilayani via LAN 1 Gbps (Cache HIT), sedangkan video 25 MB selalu membebani WAN untuk ke-20 guru karena melebihi Max. Cache Object Size",
      "d": "Baik modul praktikum 8 MB maupun video pelatihan 25 MB akan tersimpan di SSD eksternal sehingga seluruh 60 pengguna mendapatkan kecepatan penuh 1 Gbps melalui mekanisme Cache HIT",
      "e": "Seluruh 60 pengguna mengalami Cache MISS secara bersamaan karena penyimpanan SSD eksternal membutuhkan sinkronisasi ulang setiap kali ada perubahan alamat IP sumber pada tabel NAT"
    },
    "jawaban": "c",
    "pembahasan": "8 MB (8192 KiB) < 10240 KiB sehingga masuk cache (1x WAN, 39x LAN Cache HIT). Sebaliknya, 25 MB (25600 KiB) > 10240 KiB sehingga tidak pernah di-cache dan ke-20 guru menariknya dari WAN (Cache MISS)."
  },
  {
    "id": 181,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang administrator jaringan mengaktifkan layanan SOCKS5 pada MikroTik tanpa menambahkan satu pun aturan di dalam menu IP > Socks > Access maupun IP > Socks > Users. Ketika seorang teknisi dari jaringan lokal mencoba menghubungkan aplikasinya ke SOCKS Proxy router pada porta 1080, koneksi tersebut ditolak. Penyebab utama penolakan koneksi tersebut adalah...",
    "pilihan": {
      "a": "Protokol SOCKS5 hanya dapat berfungsi apabila parameter Cache on Disk pada menu Web Proxy telah diaktifkan sebelumnya",
      "b": "Porta 1080 secara otomatis diblokir oleh tabel Firewall NAT bawaan hingga administrator mengaktifkan fitur Transparent Proxy",
      "c": "Router MikroTik membatasi penggunaan layanan SOCKS5 hanya untuk koneksi yang berasal dari antarmuka loopback internal",
      "d": "Secara bawaan (default policy), apabila daftar aturan pada IP > Socks > Access kosong, router menolak seluruh permintaan koneksi yang masuk ke layanan SOCKS",
      "e": "Layanan SOCKS5 memerlukan sertifikat keamanan SSL yang harus dibuat terlebih dahulu pada menu System > Certificates"
    },
    "jawaban": "d",
    "pembahasan": "Pada IP > Socks > Access, kebijakan implisit di bagian paling bawah adalah deny-all. Jika tidak ada aturan `allow` yang ditambahkan, semua koneksi akan ditolak."
  },
  {
    "id": 182,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Fitur pada MikroTik Web Proxy yang berfungsi menyimpan salinan objek situs web secara permanen di media penyimpanan non-volatil (NAND/Harddisk) agar tidak hilang saat router dimatikan adalah...",
    "pilihan": {
      "a": "Menjalankan perintah Reset HTML pada direktori sistem penyimpanan lokal",
      "b": "Mengaktifkan layanan SOCKS5 Proxy pada porta standar 1080 di menu IP",
      "c": "Menambahkan aturan Firewall NAT dengan parameter action=masquerade pada ether1",
      "d": "Mengaktifkan opsi Cache on Disk pada jendela pengaturan Web Proxy Settings",
      "e": "Mengubah nilai parameter Max. Cache Size menjadi angka nol (0 KiB)"
    },
    "jawaban": "d",
    "pembahasan": "Opsi Cache on Disk memerintahkan RouterOS menulis berkas cache ke media penyimpanan fisik (diska/NAND) bukan hanya ke RAM yang bersifat sementara (volatil)."
  },
  {
    "id": 183,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Seorang teknisi telah mengaktifkan `Check Gateway = ping` pada rute utama `ISP 1` (`gateway=192.168.100.1`, yang merupakan IP lokal modem ONT di ruang server). Suatu hari, jaringan serat optik backbone ISP 1 di jalan raya putus, namun modem ONT di ruang server tetap menyala normal dan terus merespons ping ke `192.168.100.1`. Akibatnya, Failover ke ISP 2 tetap tidak berjalan. Solusi konfigurasi perutean yang paling tepat untuk mengatasi jebakan tersebut adalah...",
    "pilihan": {
      "a": "Menurunkan nilai metrik Distance pada rute ISP 2 menjadi sama dengan ISP 1 yaitu angka 1 agar terjadi pembagian beban otomatis",
      "b": "Menerapkan teknik Recursive Routing dengan mengarahkan pemeriksaan ping ke alamat IP peladen publik di internet (seperti 8.8.8.8 atau 1.1.1.1) melalui gerbang modem ISP 1",
      "c": "Mengubah parameter Check Gateway pada rute ISP 1 dari ping menjadi arp agar router memeriksa alamat MAC modem secara langsung",
      "d": "Menghapus aturan Firewall NAT masquerade pada antarmuka ISP 1 setiap kali terjadi penurunan kecepatan akses internet",
      "e": "Mengaktifkan fitur Transparent Web Proxy pada porta 8080 agar permintaan halaman web dialihkan secara paksa ke ISP 2"
    },
    "jawaban": "b",
    "pembahasan": "`Check Gateway = ping` hanya menge-ping IP gateway langsung (`192.168.100.1` yaitu modem lokal). Dengan *Recursive Routing*, router mengecek reachability IP internet (misal `8.8.8.8`) melalui modem ISP 1; jika backbone ISP putus, ping ke `8.8.8.8` gagal dan rute otomatis mati."
  },
  {
    "id": 184,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Pada tampilan daftar Simple Queue di Winbox, indikator warna ikon antrean yang menandakan bahwa penggunaan lalu lintas data klien telah mencapai puncak batas maksimalnya (mendekati atau menyentuh nilai Max-Limit) adalah...",
    "pilihan": {
      "a": "Biru",
      "b": "Hijau",
      "c": "Putih",
      "d": "Hitam",
      "e": "Merah"
    },
    "jawaban": "e",
    "pembahasan": "Indikator warna ikon Simple Queue: Hijau (penggunaan 0% - 50% dari Max-Limit), Kuning (51% - 75%), dan Merah (76% - 100%, sudah mentok/penuh)."
  },
  {
    "id": 185,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Sebuah laboratorium sekolah memiliki bandwidth 25 Mbps yang diatur pada Parent Queue (`Max-Limit = 25 Mbps`). Di bawahnya terdapat 5 komputer dengan masing-masing Child Queue disetel `Limit-At = 5 Mbps` dan `Max-Limit = 25 Mbps`. Pada saat ujian berlangsung, kelima komputer tersebut mengunduh soal video secara serentak, lalu 2 menit kemudian 3 komputer selesai mengunduh dan diam (idle), sementara 2 komputer sisanya masih mengunduh. Perubahan kecepatan aktual yang dialami oleh 2 komputer yang masih mengunduh adalah...",
    "pilihan": {
      "a": "Tetap bertahan di angka 5 Mbps per komputer karena parameter Limit-At mengunci alokasi kecepatan hingga seluruh sesi TCP ditutup",
      "b": "Menurun menjadi 2,5 Mbps per komputer karena router melakukan kalibrasi ulang tabel pelacakan koneksi setelah terjadi penurunan beban",
      "c": "Meningkat menjadi 25 Mbps per komputer secara bersamaan karena tiga komputer lainnya telah melepaskan token bandwidth mereka",
      "d": "Meningkat secara otomatis dari 5 Mbps per komputer menjadi 12,5 Mbps per komputer karena mereka membagi rata sisa lebar pita yang ditinggalkan oleh 3 komputer lainnya",
      "e": "Berubah secara bergantian antara 20 Mbps dan 5 Mbps setiap detik mengikuti siklus waktu parameter Burst-Time bawaan"
    },
    "jawaban": "d",
    "pembahasan": "Saat 5 PC aktif: 25 / 5 = 5 Mbps/PC. Saat 3 PC selesai, sisa 2 PC aktif (dengan garansi dan prioritas sama) berbagi total pipa Parent 25 Mbps secara merata: 25 / 2 = 12,5 Mbps/PC."
  },
  {
    "id": 186,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Dalam format penulisan parameter PCC `X/Y` (misalnya `2/0` dan `2/1`), makna dari angka pertama (`X` atau *Denominator*) dan angka kedua (`Y` atau *Remainder*) secara berurutan adalah...",
    "pilihan": {
      "a": "Denominator adalah kecepatan maksimal ISP dalam satuan Mbps, sedangkan Remainder adalah nomor antarmuka Ethernet yang terhubung ke modem",
      "b": "Denominator adalah jumlah total bagian pembagi beban keseluruhan, sedangkan Remainder adalah indeks sisa bagi penunjuk masing-masing jalur rute",
      "c": "Denominator adalah jumlah maksimal klien yang diperbolehkan terhubung, sedangkan Remainder adalah nomor porta Web Proxy yang digunakan",
      "d": "Denominator adalah alamat IP jaringan lokal, sedangkan Remainder adalah prefiks subnet mask yang digunakan pada tabel translasi alamat",
      "e": "Denominator adalah nilai metrik Distance pada tabel routing, sedangkan Remainder adalah waktu jeda pengecekan ping ke gerbang ISP"
    },
    "jawaban": "b",
    "pembahasan": "PCC bekerja dengan menghitung nilai hash dari header paket lalu membaginya dengan `Denominator` (pembagi); hasil sisa bagi (`Remainder`, mulai dari `0` sampai `Denominator - 1`) menentukan jalur rute."
  },
  {
    "id": 187,
    "topic": "Load Balancing & Failover",
    "tingkat": "menengah",
    "pertanyaan": "Bagaimana solusi yang paling efektif untuk mengatasi celah protokol QUIC (UDP porta 443) agar aturan pemblokiran berbasis `TLS Host` (TCP porta 443) dapat bekerja secara konsisten pada seluruh peramban modern?",
    "pilihan": {
      "a": "Menonaktifkan layanan DNS Cache pada router dan memaksa seluruh klien menggunakan alamat IP statis tanpa gerbang default",
      "b": "Mengubah parameter Action pada aturan TLS Host dari drop menjadi tarpit agar koneksi UDP tertahan di memori router",
      "c": "Menurunkan nilai batas kecepatan maksimal pada Simple Queue menjadi 64 kbps khusus untuk paket yang menggunakan protokol UDP",
      "d": "Menambahkan aturan Firewall Filter pada chain=forward untuk memblokir (drop) lalu lintas protokol UDP pada porta tujuan 443 sehingga peramban terpaksa kembali menggunakan protokol TCP/TLS standar",
      "e": "Mengaktifkan fitur Transparent Proxy pada porta UDP 443 dan membelokkannya ke layanan Web Proxy internal pada porta 8080"
    },
    "jawaban": "d",
    "pembahasan": "Dengan memblokir UDP port 443 (QUIC), browser otomatis melakukan fallback ke HTTPS standar berbasis TCP port 443, sehingga aturan `tls-host` dapat menangkap dan memblokirnya."
  },
  {
    "id": 188,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Tombol yang harus ditekan oleh administrator pada jendela pengaturan IP > Web Proxy > Settings untuk membangkitkan (generate) direktori dan berkas halaman galat bawaan (`error.html`) ke dalam penyimpanan router adalah...",
    "pilihan": {
      "a": "Flush DNS",
      "b": "Clear Cache",
      "c": "Reset HTML",
      "d": "Reset Counters",
      "e": "Check Status"
    },
    "jawaban": "c",
    "pembahasan": "Tombol Reset HTML membuat folder `webproxy` beserta file templat `error.html` di menu Files agar dapat diunduh dan dimodifikasi oleh administrator."
  },
  {
    "id": 189,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam konfigurasi PCQ, seorang administrator secara keliru mencentang keempat kotak classifier sekaligus (`Src. Address`, `Dst. Address`, `Src. Port`, dan `Dst. Port`) pada antrean unduhan klien. Akibatnya, seorang siswa yang membuka aplikasi *Download Manager* (yang membuat 16 koneksi paralel ke berbagai porta) mendapatkan kecepatan jauh lebih besar dibandingkan siswa lain yang hanya membuka satu tab peramban. Mengapa hal ini terjadi?",
    "pilihan": {
      "a": "Aplikasi Download Manager menggunakan protokol UDP yang secara otomatis melewati seluruh aturan antrean yang mencentang parameter porta",
      "b": "Kombinasi keempat classifier menyebabkan tabel pelacakan koneksi router membagi total bandwidth berdasarkan alamat MAC kartu jaringan",
      "c": "Router MikroTik memberikan prioritas lebih tinggi kepada komputer yang mengirimkan jumlah paket SYN lebih banyak dalam satu detik",
      "d": "Pencentangan keempat classifier sekaligus menonaktifkan fungsi pembagian bandwidth PCQ dan mengembalikannya ke mode FIFO standar",
      "e": "Pencentangan Src. Port dan Dst. Port membuat PCQ mengelompokkan sub-stream berdasarkan setiap sesi koneksi/porta, bukan per alamat IP komputer klien"
    },
    "jawaban": "e",
    "pembahasan": "Jika port ikut dicentang sebagai classifier, 1 PC yang membuka 16 koneksi paralel dianggap sebagai 16 sub-stream berbeda sehingga mendapat jatah 16x lipat dibanding PC yang hanya membuka 1 koneksi."
  },
  {
    "id": 190,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Di dalam templat bawaan `error.html` MikroTik Web Proxy, terdapat variabel internal `$(url)` dan `$(error)`. Fungsi dari kedua variabel tersebut ketika halaman galat ditampilkan kepada pengguna adalah...",
    "pilihan": {
      "a": "Menampilkan alamat IP publik router serta kecepatan unduh rata-rata yang sedang digunakan oleh klien",
      "b": "Menampilkan nama pengguna dan kata sandi yang harus dimasukkan klien untuk membuka blokir sementara",
      "c": "Menampilkan secara dinamis alamat URL lengkap yang sedang diakses pengguna serta jenis pesan kesalahan atau alasan pemblokiran dari sistem proksi",
      "d": "Menampilkan sisa kapasitas penyimpanan Cache on Disk serta persentase beban prosesor router saat ini",
      "e": "Menampilkan daftar seluruh situs web yang diizinkan pada menu Web Proxy Access beserta porta tujuannya"
    },
    "jawaban": "c",
    "pembahasan": "`$(url)` otomatis diganti dengan URL yang diminta user, sedangkan `$(error)` diganti dengan status/pesan error HTTP (misal `Access Denied`)."
  },
  {
    "id": 191,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "menengah",
    "pertanyaan": "Seorang administrator ingin mengganti tampilan halaman blokir bawaan yang kaku menjadi pengalihan otomatis ke halaman pengumuman kebijakan IT di portal intranet sekolah (`http://intranet.sekolah.local/kebijakan.html`) setiap kali pengguna mengakses situs terlarang. Cara konfigurasi paling tepat pada menu IP > Web Proxy > Access untuk mewujudkan hal tersebut tanpa mengedit `error.html` adalah...",
    "pilihan": {
      "a": "Mengubah parameter Action menjadi allow dan mengisi kolom Dst. Host dengan alamat intranet.sekolah.local",
      "b": "Mengubah parameter Action menjadi redirect dan mengisi kolom Path dengan alamat kebijakan.html",
      "c": "Mengubah parameter Cache Administrator menjadi http://intranet.sekolah.local/kebijakan.html",
      "d": "Mengaktifkan fitur Parent Proxy dan memasukkan alamat IP intranet.sekolah.local pada kolom port",
      "e": "Mengubah parameter Action menjadi deny dan mengisi kolom Redirect To dengan alamat intranet.sekolah.local/kebijakan.html"
    },
    "jawaban": "e",
    "pembahasan": "Pada MikroTik Web Proxy Access, ketika `Action=deny` dipilih dan kolom `Redirect To` diisi URL tujuan, proxy akan mengirimkan HTTP 302 Redirect ke URL tersebut alih-alih menampilkan `error.html`."
  },
  {
    "id": 192,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Pada menu `IP > Routes` di MikroTik RouterOS, parameter numerik yang menentukan rute mana yang diprioritaskan menjadi jalur utama (primer) ketika terdapat dua rute tujuan yang sama (`0.0.0.0/0`) adalah...",
    "pilihan": {
      "a": "Routing Mark (tanda perutean yang dibuat pada tabel Firewall Filter)",
      "b": "Target Scope (batas maksimal lompatan router yang diizinkan)",
      "c": "Distance (nilai Distance yang lebih kecil memiliki prioritas lebih tinggi)",
      "d": "Pref. Source (alamat IP sumber yang paling akhir dikonfigurasi)",
      "e": "Scope (nilai Scope yang lebih besar memiliki prioritas lebih tinggi)"
    },
    "jawaban": "c",
    "pembahasan": "Parameter `Distance` (Administrative Distance) menentukan prioritas rute: rute aktif dengan nilai `Distance` terkecil (misal `1` dibanding `2`) akan dipilih sebagai jalur utama."
  },
  {
    "id": 193,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "mudah",
    "pertanyaan": "Dalam istilah manajemen lebar pita (bandwidth management), singkatan CIR dan MIR pada konsep Hierarchical Token Bucket berturut-turut merujuk pada parameter...",
    "pilihan": {
      "a": "Limit-At (Committed Information Rate) dan Max-Limit (Maximum Information Rate)",
      "b": "Burst-Threshold (Committed Information Rate) dan Limit-At (Maximum Information Rate)",
      "c": "Target-Upload (Committed Information Rate) dan Dst-Limit (Maximum Information Rate)",
      "d": "Priority (Committed Information Rate) dan Queue-Type (Maximum Information Rate)",
      "e": "Max-Limit (Committed Information Rate) dan Burst-Limit (Maximum Information Rate)"
    },
    "jawaban": "a",
    "pembahasan": "CIR (Committed Information Rate) dipetakan ke parameter `Limit-At`, sedangkan MIR (Maximum Information Rate) dipetakan ke parameter `Max-Limit`."
  },
  {
    "id": 194,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Dalam mekanisme Transparent Proxy, apabila seorang siswa mengubah pengaturan koneksi di peramban Google Chrome miliknya menjadi 'No Proxy' (tanpa proksi), apa yang akan terjadi saat ia mengakses situs web HTTP yang diblokir sekolah?",
    "pilihan": {
      "a": "Komputer siswa terputus dari jaringan lokal karena DHCP Server mencabut sewa alamat IP-nya",
      "b": "Situs tersebut berhasil terbuka karena peramban tidak lagi mengirimkan paket ke porta 8080",
      "c": "Peramban siswa menampilkan peringatan sertifikat tidak valid dan meminta kata sandi Winbox",
      "d": "Router mengalihkan koneksi siswa ke layanan SOCKS5 Proxy pada porta 1080 secara otomatis",
      "e": "Situs tersebut tetap terblokir karena pembelokan paket dilakukan secara paksa oleh router pada lapisan jaringan"
    },
    "jawaban": "e",
    "pembahasan": "Karena intersepsi dilakukan di level router (NAT dstnat port 80) sebelum paket keluar ke internet, pengaturan proxy di sisi browser klien tidak berpengaruh."
  },
  {
    "id": 195,
    "topic": "Load Balancing & Failover",
    "tingkat": "mudah",
    "pertanyaan": "Apabila nilai `Denominator` pada konfigurasi PCC ditetapkan sebesar angka `4`, maka daftar seluruh nilai `Remainder` (sisa bagi) yang valid dan dapat digunakan adalah...",
    "pilihan": {
      "a": "0, 2, 4, dan 6",
      "b": "0, 1, 2, dan 3",
      "c": "2, 4, 6, dan 8",
      "d": "0, 1, 2, 3, dan 4",
      "e": "1, 2, 3, dan 4"
    },
    "jawaban": "b",
    "pembahasan": "Dalam operasi modulo N, sisa pembagian bulat oleh angka `4` selalu menghasilkan kemungkinan angka `0, 1, 2, atau 3` (sebanyak 4 kemungkinan)."
  },
  {
    "id": 196,
    "topic": "Manajemen Bandwidth (HTB & PCQ)",
    "tingkat": "menengah",
    "pertanyaan": "Dalam struktur pohon antrean HTB (Queue Tree maupun Simple Queue bertingkat), apabila terdapat tiga tingkatan: Root Parent (20 Mbps), Sub-Parent Divisi (10 Mbps), dan Leaf/Child Pengguna (5 Mbps). Pada tingkat antrean manakah mekanisme penjadwalan paket (packet queuing) yang sesungguhnya terjadi?",
    "pilihan": {
      "a": "Pada seluruh tingkatan antrean secara berurutan sehingga setiap paket data harus melewati tiga kali proses penundaan antrean",
      "b": "Hanya pada tingkat paling atas (Root Parent), sedangkan antrean di bawahnya hanya berfungsi sebagai penanda alamat IP tujuan",
      "c": "Hanya pada tingkat paling bawah (Leaf / Child Queue), sedangkan Parent dan Sub-Parent hanya bertugas menghitung dan mendistribusikan token kapasitas lebar pita",
      "d": "Hanya pada Sub-Parent Divisi yang memiliki nilai parameter Priority paling kecil di antara seluruh cabang antrean yang aktif",
      "e": "Pada tabel Firewall Mangle sebelum paket data masuk ke dalam struktur pohon antrean Hierarchical Token Bucket"
    },
    "jawaban": "c",
    "pembahasan": "Dalam arsitektur HTB MikroTik, hanya leaf queue (antrean terbawah yang tidak punya child) yang benar-benar menampung antrean paket; parent queue hanya berfungsi sebagai distributor token bandwidth."
  },
  {
    "id": 197,
    "topic": "Load Balancing & Failover",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan berlangganan tiga jalur koneksi internet dari tiga penyedia berbeda dengan spesifikasi kapasitas yang tidak sama: ISP 1 berkecepatan 15 Mbps, ISP 2 berkecepatan 30 Mbps, dan ISP 3 berkecepatan 45 Mbps. Administrator jaringan ditugaskan merancang skema Load Balancing PCC pada MikroTik RouterOS agar distribusi sesi koneksi sebanding lurus dengan kapasitas masing-masing jalur. Hitunglah nilai `Denominator` terkecil yang tepat serta distribusi nilai `Remainder` untuk masing-masing ISP!",
    "pilihan": {
      "a": "Denominator = 9; ISP 1 menggunakan 9/0 dan 9/1 (2 bagian), ISP 2 menggunakan 9/2 sampai 9/4 (3 bagian), serta ISP 3 menggunakan 9/5 sampai 9/8 (4 bagian)",
      "b": "Denominator = 90; ISP 1 menggunakan 90/15, ISP 2 menggunakan 90/30, serta ISP 3 menggunakan 90/45",
      "c": "Denominator = 6; ISP 1 menggunakan 6/1 (1 bagian), ISP 2 menggunakan 6/2 dan 6/3 (2 bagian), serta ISP 3 menggunakan 6/4, 6/5, dan 6/6 (3 bagian)",
      "d": "Denominator = 6; ISP 1 menggunakan 6/0 (1 bagian), ISP 2 menggunakan 6/1 dan 6/2 (2 bagian), serta ISP 3 menggunakan 6/3, 6/4, dan 6/5 (3 bagian)",
      "e": "Denominator = 3; ISP 1 menggunakan 3/0 (1 bagian), ISP 2 menggunakan 3/1 (1 bagian), serta ISP 3 menggunakan 3/2 (1 bagian)"
    },
    "jawaban": "d",
    "pembahasan": "Kecepatan 15 : 30 : 45 memiliki FPB = 15. Disederhanakan menjadi rasio 1 : 2 : 3. Total bagian = 1 + 2 + 3 = 6 (`Denominator = 6`). Indeks Remainder 0..5 dibagi sesuai rasio: ISP 1 (1 bagian: 0), ISP 2 (2 bagian: 1, 2), ISP 3 (3 bagian: 3, 4, 5)."
  },
  {
    "id": 198,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "sulit",
    "pertanyaan": "Narasi Studi Kasus: Sebuah perusahaan menggunakan peladen proxy eksternal (Squid di IP 192.168.100.2:3128) yang berada di segmen jaringan yang sama dengan komputer klien (192.168.100.0/24 pada ether2). Administrator membuat aturan NAT: `chain=dstnat in-interface=ether2 src-address=192.168.100.0/24 protocol=tcp dst-port=80 action=dst-nat to-addresses=192.168.100.2 to-ports=3128`. Akibatnya, seluruh akses web mati total karena terjadi perulangan (looping) lalu lintas. Mengapa hal ini terjadi dan bagaimana kombinasi parameter Firewall NAT yang benar untuk menyelesaikannya?",
    "pilihan": {
      "a": "Protokol TCP porta 80 tidak dapat diterjemahkan ke porta 3128 dalam satu subnet yang sama tanpa melalui antarmuka loopback; solusinya mengubah chain menjadi postrouting",
      "b": "Aturan dst-nat memblokir balasan paket SYN-ACK dari internet menuju komputer klien; solusinya menambahkan aturan accept pada chain=input untuk porta 3128",
      "c": "Peladen Squid menolak paket yang memiliki alamat IP sumber dari kelas C privat; solusinya mengganti action=dst-nat menjadi action=netmap pada antarmuka WAN",
      "d": "Permintaan keluar dari peladen Squid sendiri menuju internet (port 80) ikut dibelokkan kembali ke dirinya sendiri; solusinya menambahkan pengecualian src-address=!192.168.100.2 pada aturan dst-nat serta aturan src-nat masquerade menuju Squid",
      "e": "Router mengalami tabrakan tabel ARP karena alamat MAC peladen Squid tercatat ganda pada tabel routing; solusinya mengaktifkan fitur Proxy-ARP pada ether1"
    },
    "jawaban": "d",
    "pembahasan": "Karena Squid berada di subnet yang sama (192.168.100.2), trafik HTTP keluar dari Squid juga tertangkap rule dst-nat dan diputar balik ke Squid. Mengecualikan `!192.168.100.2` dan menambah hairpin masquerade mencegah loop."
  },
  {
    "id": 199,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Bagaimana urutan evaluasi aturan akses (Access Rule) yang diterapkan oleh MikroTik RouterOS pada daftar aturan di dalam menu IP > Socks > Access?",
    "pilihan": {
      "a": "Dievaluasi secara paralel bersamaan dengan prioritas tertinggi diberikan pada koneksi yang menggunakan protokol UDP",
      "b": "Dievaluasi berdasarkan nilai prefiks subnet mask terkecil menuju ke prefiks subnet mask terbesar",
      "c": "Dievaluasi dari baris paling bawah menuju ke atas (Bottom-Up) dengan memprioritaskan aturan Action=allow",
      "d": "Dievaluasi secara sekuensial dari baris paling atas menuju ke bawah (Top-Down) dan berhenti pada aturan pertama yang cocok",
      "e": "Dievaluasi secara acak berdasarkan tingkat kepadatan lalu lintas pada masing-masing antarmuka"
    },
    "jawaban": "d",
    "pembahasan": "Sama seperti Firewall dan Web Proxy Access, aturan pada IP > Socks > Access diproses secara berurutan dari atas ke bawah (first match wins)."
  },
  {
    "id": 200,
    "topic": "Web Proxy & SOCKS5",
    "tingkat": "mudah",
    "pertanyaan": "Mengapa aturan pemblokiran situs web pada Transparent Web Proxy MikroTik standar tidak dapat memblokir akses ke situs yang menggunakan alamat berawalan https://?",
    "pilihan": {
      "a": "Lalu lintas HTTPS secara otomatis melewati aturan Firewall Filter tanpa melewati tabel perutean router",
      "b": "Web Proxy MikroTik hanya dirancang untuk memproses paket data yang berasal dari sistem operasi Linux",
      "c": "Lalu lintas HTTPS berjalan pada porta 443 dan muatan datanya terenkripsi sehingga isi URL tidak dapat dibaca oleh proxy transparan",
      "d": "Situs web HTTPS memiliki kecepatan transfer data yang melampaui batas pemrosesan antarmuka Ethernet",
      "e": "Protokol HTTPS menggunakan jalur komunikasi UDP yang tidak didukung oleh fitur Web Proxy MikroTik"
    },
    "jawaban": "c",
    "pembahasan": "Transparent Web Proxy MikroTik hanya mencegat TCP port 80 (HTTP) yang berbasis teks polos. Trafik HTTPS (port 443) dienkripsi menggunakan TLS/SSL sehingga header HTTP/path-nya tersembunyi."
  }
];

export const FULL_BANK_TKJ_RBJ = bankSoalRBJ;
export { FULL_BANK_TKJ_RBJ as bankSoalTKJ_RBJ, FULL_BANK_TKJ_RBJ as bankSoalRBJ };
export default FULL_BANK_TKJ_RBJ;

if (typeof window !== "undefined") {
  window.bankSoalRBJ = FULL_BANK_TKJ_RBJ;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = FULL_BANK_TKJ_RBJ;
}

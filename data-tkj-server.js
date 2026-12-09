/**
 * Bank Soal PSAJ Administrasi Server 2026
 * Total: 200 Soal (70 Mudah, 70 Menengah, 60 Sulit)
 * Mencakup 10 Indikator Kompetensi Lengkap (20 Soal per Indikator: 7 Mudah, 7 Menengah, 6 Sulit)
 * Distribusi Kunci Jawaban Seimbang (A: 40, B: 40, C: 40, D: 40, E: 40)
 * Siap untuk index_v2.6_alpha_tkj.html (ES Module & Global Binding)
 */

const bankSoalAdministrasiServer = [
  {
    "id": 1,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah komunitas literasi ingin membuat blog sederhana untuk memublikasikan artikel kegiatan mingguan dengan anggaran terbatas dan tanpa memiliki tim teknis yang mengerti konfigurasi sistem operasi server. Jenis layanan hosting yang paling tepat dipilih adalah...",
    "opsi": {
      "A": "Dedicated Server karena seluruh kapasitas perangkat keras dapat dikelola secara eksklusif tanpa gangguan pengguna lain",
      "B": "Colocation Server karena perangkat keras fisik dapat ditempatkan di pusat data dengan jaminan pasokan listrik cadangan",
      "C": "Shared Hosting karena biayanya ekonomis serta seluruh pemeliharaan sistem dan server ditangani langsung oleh penyedia layanan",
      "D": "Bare Metal Cloud karena memberikan akses penuh tingkat kernel untuk melakukan kompilasi ulang modul jaringan secara mandiri",
      "E": "Virtual Private Server (VPS) karena menyediakan alokasi inti prosesor terdedikasi dengan akses root penuh melalui protokol SSH"
    },
    "jawaban": "C",
    "pembahasan": "Shared Hosting merupakan pilihan paling efisien bagi pemula atau blog dengan trafik rendah dan anggaran minim karena satu server fisik dibagi bersama pengguna lain dan seluruh manajemen teknis dikelola penuh oleh provider."
  },
  {
    "id": 2,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Karakteristik utama yang membedakan layanan Virtual Private Server (VPS) dengan Shared Hosting dari sisi pembagian sumber daya komputasi adalah...",
    "opsi": {
      "A": "Penggunaan satu alamat IP publik yang sama untuk seluruh akun tanpa adanya isolasi sistem berkas di tingkat sistem operasi",
      "B": "Adanya jaminan alokasi resource spesifik seperti CPU dan RAM yang terisolasi secara virtual untuk setiap pengguna",
      "C": "Ketergantungan penuh performa aplikasi terhadap lonjakan trafik pengunjung yang dialami oleh penyewa lain dalam satu server fisik",
      "D": "Kewajiban penyewa untuk membeli perangkat keras server fisik sendiri dan mengirimkannya ke gedung pusat data penyedia",
      "E": "Pembatasan akses hanya melalui antarmuka panel web grafis tanpa diperbolehkan memasang paket perangkat lunak tambahan"
    },
    "jawaban": "B",
    "pembahasan": "Pada VPS, sebuah server fisik dibagi menggunakan teknologi hypervisor menjadi beberapa mesin virtual yang masing-masing memiliki jaminan (dedicated) alokasi CPU, RAM, dan ruang penyimpanan sendiri."
  },
  {
    "id": 3,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah perusahaan perbankan nasional membutuhkan infrastruktur server untuk menjalankan aplikasi inti transaksi keuangan yang menuntut performa perangkat keras maksimal, kepatuhan keamanan tingkat tinggi, dan tanpa berbagi sumber daya fisik dengan pihak luar. Layanan yang paling sesuai adalah...",
    "opsi": {
      "A": "Shared Hosting paket bisnis dengan fitur sertifikat SSL gratis dan domain tambahan",
      "B": "Cloud Hosting skala mikro dengan penagihan berbasis jumlah permintaan HTTP per detik",
      "C": "Dedicated Server karena seluruh sumber daya satu mesin fisik digunakan secara eksklusif oleh satu penyewa",
      "D": "Managed WordPress Hosting yang sudah dilengkapi sistem caching otomatis di tingkat aplikasi",
      "E": "Free Web Hosting berbasis subdomain yang menyediakan ruang penyimpanan terbatas untuk uji coba"
    },
    "jawaban": "C",
    "pembahasan": "Dedicated Server menyewakan satu unit server fisik secara utuh kepada satu klien saja, sehingga menghasilkan performa maksimal, kendali penuh, serta isolasi fisik total untuk kebutuhan perusahaan besar."
  },
  {
    "id": 4,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Keunggulan utama layanan Cloud Hosting dibandingkan server tunggal konvensional ketika sebuah situs e-commerce mengadakan promosi besar-besaran (flash sale) yang menyebabkan lonjakan pengunjung secara tiba-tiba adalah...",
    "opsi": {
      "A": "Skalabilitas sumber daya yang fleksibel menggunakan cluster beberapa server sehingga kapasitas dapat ditingkatkan secara cepat",
      "B": "Harga berlangganan tetap yang paling murah dibandingkan seluruh jenis layanan hosting lainnya di pasaran",
      "C": "Tidak diperlukannya pengaturan DNS maupun nama domain karena situs langsung diakses melalui alamat MAC fisik",
      "D": "Ketiadaan sistem replikasi data sehingga proses penulisan ke basis data berjalan tanpa mekanisme sinkronisasi",
      "E": "Seluruh pemrosesan halaman dinamis dipindahkan sepenuhnya ke sisi peramban pengguna tanpa melibatkan server"
    },
    "jawaban": "A",
    "pembahasan": "Cloud Hosting memanfaatkan klaster (cluster) dari banyak server yang saling terhubung sehingga mendukung high availability dan skalabilitas tinggi saat terjadi fluktuasi trafik yang ekstrem."
  },
  {
    "id": 5,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Hak akses tertinggi pada sistem operasi berbasis Linux di dalam layanan VPS yang memungkinkan administrator memasang layanan khusus seperti Nginx, Docker, atau WireGuard secara bebas dikenal dengan istilah...",
    "opsi": {
      "A": "Guest Privilege",
      "B": "Root Access",
      "C": "Anonymous FTP",
      "D": "Public View",
      "E": "Read-Only Access"
    },
    "jawaban": "B",
    "pembahasan": "Root access adalah hak akses superuser pada sistem operasi Linux/Unix yang memberikan kendali penuh atas seluruh konfigurasi sistem, instalasi paket, maupun manajemen jaringan pada VPS."
  },
  {
    "id": 6,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Kekurangan paling mendasar yang sering terjadi pada pengguna layanan Shared Hosting apabila salah satu situs web di dalam server yang sama mengalami serangan trafik tinggi atau skrip yang membebani prosesor adalah...",
    "opsi": {
      "A": "Kinerja dan kecepatan akses situs web lain dalam server fisik tersebut ikut melambat karena berebut resource yang sama",
      "B": "Seluruh data basis data pengguna lain akan terhapus secara permanen oleh sistem operasi induk",
      "C": "Nama domain seluruh pengguna di server tersebut otomatis berubah mengikuti domain situs yang paling sibuk",
      "D": "Penyedia layanan akan langsung mematikan pasokan listrik seluruh gedung pusat data selama beberapa hari",
      "E": "Sertifikat keamanan SSL pada semua akun akan kedaluwarsa secara bersamaan dan tidak dapat diperbarui"
    },
    "jawaban": "A",
    "pembahasan": "Dalam Shared Hosting, sumber daya CPU, RAM, dan I/O disk digunakan bersama-sama (shared), sehingga beban berat dari satu akun dapat berdampak langsung pada penurunan performa akun lainnya (efek noisy neighbor)."
  },
  {
    "id": 7,
    "level": "Mudah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Kemampuan infrastruktur layanan hosting untuk tetap beroperasi dan menjaga situs web tetap dapat diakses meskipun salah satu node server fisik di dalam sistem mengalami gangguan perangkat keras disebut...",
    "opsi": {
      "A": "High Availability",
      "B": "Manual Cold Backup",
      "C": "Single Point of Failure",
      "D": "Bandwidth Throttling",
      "E": "Local Loopback"
    },
    "jawaban": "A",
    "pembahasan": "High Availability (ketersediaan tinggi) adalah rancangan arsitektur sistem—yang umum diterapkan pada Cloud Hosting—untuk meminimalkan waktu henti (downtime) melalui redundansi node server."
  },
  {
    "id": 8,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Salah satu risiko utama apabila menjadikan komputer pribadi (PC rumahan) sebagai server produksi yang harus online 24 jam penuh dibandingkan menyewa layanan web hosting profesional adalah...",
    "opsi": {
      "A": "Keterbatasan sistem cadangan daya listrik (UPS/genset) dan kestabilan koneksi internet rumahan yang rentan terputus",
      "B": "Komputer pribadi tidak mendukung pemasangan sistem operasi server berbasis open source seperti Debian atau Ubuntu",
      "C": "Pengguna tidak memiliki kendali administratif untuk mengubah konfigurasi firewall maupun port layanan lokal",
      "D": "Perangkat lunak web server seperti Apache dan Nginx hanya berlisensi resmi untuk perangkat keras di dalam datacenter",
      "E": "Alamat IP lokal pada komputer pribadi tidak dapat dihubungkan dengan perangkat router di dalam jaringan rumah"
    },
    "jawaban": "A",
    "pembahasan": "Infrastruktur rumahan umumnya tidak dilengkapi sistem kelistrikan redundan (UPS ganda dan generator) serta jalur internet simetris berkecepatan tinggi sebagaimana standar pusat data (datacenter) profesional."
  },
  {
    "id": 9,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Jaminan tingkat keandalan layanan yang diberikan oleh penyedia web hosting profesional mengenai persentase waktu aktif (uptime) server dalam kurun waktu tertentu dituangkan dalam dokumen kesepakatan yang disebut...",
    "opsi": {
      "A": "Service Level Agreement (SLA)",
      "B": "End User License Agreement (EULA)",
      "C": "Request for Comments (RFC)",
      "D": "Standard Operating Procedure (SOP)",
      "E": "Non-Disclosure Agreement (NDA)"
    },
    "jawaban": "A",
    "pembahasan": "Service Level Agreement (SLA) adalah kontrak komitmen resmi antara penyedia layanan dan pelanggan yang menjamin standar kualitas layanan, termasuk persentase uptime (misalnya 99,9%)."
  },
  {
    "id": 10,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Keunggulan koneksi internet yang dimiliki oleh pusat data (datacenter) pada layanan web hosting profesional dibandingkan koneksi internet rumahan biasa terletak pada...",
    "opsi": {
      "A": "Penggunaan jaringan tulang punggung (backbone) berkecepatan tinggi dengan jalur multi-provider dan bandwidth simetris",
      "B": "Penerapan pembatasan kuota harian (FUP) yang menurunkan kecepatan unggah secara otomatis setelah melewati batas tertentu",
      "C": "Penggunaan alamat IP dinamis yang selalu berubah setiap kali modem mengalami proses mulai ulang otomatis",
      "D": "Ketergantungan penuh pada sinyal nirkabel seluler untuk mengirimkan paket data HTTP ke seluruh penjuru dunia",
      "E": "Pemblokiran permanen terhadap seluruh lalu lintas data pada port standar web seperti port 80 dan port 443"
    },
    "jawaban": "A",
    "pembahasan": "Datacenter terhubung langsung ke jaringan backbone internet menggunakan banyak penyedia jalur (multi-homed) dengan kecepatan unggah dan unduh simetris serta latensi sangat rendah."
  },
  {
    "id": 11,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dari aspek biaya operasional jangka panjang, penggunaan komputer pribadi sebagai server mandiri tetap memerlukan pengeluaran rutin selain investasi pembelian perangkat keras di awal, yaitu...",
    "opsi": {
      "A": "Biaya sewa ruang rak tahunan kepada penyedia layanan cloud publik internasional",
      "B": "Retribusi sertifikat perangkat keras bulanan agar kartu jaringan tetap dapat menerima paket TCP/IP",
      "C": "Pembayaran royalti per pengunjung yang mengakses berkas HTML statis melalui jaringan lokal",
      "D": "Biaya lisensi wajib untuk setiap penggunaan perintah dasar terminal pada sistem operasi Debian",
      "E": "Konsumsi daya listrik harian yang menyala terus-menerus serta biaya langganan internet dengan IP publik statis"
    },
    "jawaban": "E",
    "pembahasan": "Meskipun perangkat keras dibeli sekali di awal, menjalankan server mandiri di rumah membutuhkan biaya listrik nonstop (termasuk pendingin ruangan) dan biaya berlangganan internet ber-IP statis."
  },
  {
    "id": 12,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Faktor lingkungan fisik yang dijaga secara ketat di dalam ruang server penyedia hosting profesional untuk mencegah kerusakan komponen akibat panas berlebih (overheating) dan kelembapan adalah...",
    "opsi": {
      "A": "Pemadaman seluruh unit pendingin ruangan setiap malam hari untuk menghemat konsumsi daya listrik cadangan",
      "B": "Pencahayaan ruangan berbasis sinar ultraviolet guna mempercepat aliran elektron pada prosesor server",
      "C": "Penempatan unit server di ruang terbuka tanpa sekat agar sirkulasi angin alami langsung mengenai motherboard",
      "D": "Sistem pengaturan suhu dan kelembapan presisi (HVAC/Cooling System) serta deteksi kebakaran otomatis",
      "E": "Penyiraman air berkala pada bagian luar rak besi server untuk menurunkan suhu panas yang dihasilkan hard disk"
    },
    "jawaban": "D",
    "pembahasan": "Datacenter profesional dilengkapi sistem pendingin presisi (HVAC), pengendali kelembapan, serta pemadam kebakaran berbasis gas non-konduktif untuk menjaga perangkat keras bekerja pada suhu optimal."
  },
  {
    "id": 13,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Jika terjadi kerusakan komponen fisik seperti kegagalan media penyimpanan (hard disk/SSD) pada pukul 02.00 dini hari, keuntungan menggunakan layanan web hosting profesional dibandingkan mengelola server pribadi di rumah adalah...",
    "opsi": {
      "A": "Tersedianya tim teknisi dukungan (technical support) 24/7 yang siap mengganti perangkat keras cadangan di lokasi",
      "B": "Data yang rusak akan otomatis tertulis ulang dengan sendirinya tanpa memerlukan perangkat penyimpanan pengganti",
      "C": "Pengguna dapat meminta penyedia layanan untuk memperbaiki komputer pribadi milik pengguna yang berada di rumah",
      "D": "Sistem operasi secara otomatis memindahkan seluruh beban komputasi ke perangkat ponsel pintar milik administrator",
      "E": "Seluruh trafik pengunjung internet akan ditahan sementara di router ISP selama berminggu-minggu hingga diperbaiki"
    },
    "jawaban": "A",
    "pembahasan": "Layanan hosting profesional menyediakan dukungan teknis 24 jam sehari, 7 hari seminggu (24/7) beserta stok suku cadang perangkat keras di datacenter untuk penanganan darurat yang cepat."
  },
  {
    "id": 14,
    "level": "Mudah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dari sudut pandang tingkat kendali perangkat lunak, persamaan utama antara mengelola server mandiri di komputer pribadi dengan menyewa layanan Dedicated Server adalah...",
    "opsi": {
      "A": "Keduanya sama-sama tidak memerlukan pengetahuan administrasi sistem jaringan sama sekali",
      "B": "Keduanya mewajibkan penggunaan koneksi internet rumahan dengan kecepatan unggah asimetris yang rendah",
      "C": "Keduanya memiliki risiko pemadaman listrik mendadak akibat ketiadaan sistem UPS di lingkungan operasional",
      "D": "Keduanya membatasi jumlah basis data maksimal hanya sebanyak dua buah untuk setiap proyek aplikasi",
      "E": "Keduanya memberikan kendali penuh kepada administrator untuk menentukan konfigurasi sistem operasi dan layanan"
    },
    "jawaban": "E",
    "pembahasan": "Baik server pribadi maupun Dedicated Server sama-sama memberikan kendali penuh (full control) atas konfigurasi perangkat lunak dan sistem operasi, namun Dedicated Server unggul pada infrastruktur datacenter-nya."
  },
  {
    "id": 15,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Perintah pada antarmuka baris perintah (CLI) Proxmox VE yang berfungsi untuk mengonfigurasi perangkat keras serial console pada Virtual Machine dengan ID 100 adalah...",
    "opsi": {
      "A": "qm create 100 --net0 virtio,bridge=vmbr0",
      "B": "qm destroy 100 --purge true",
      "C": "qm set 100 --serial0 socket --vga serial0",
      "D": "qm migrate 100 node2 --online",
      "E": "qm snapshot 100 backup_awal"
    },
    "jawaban": "C",
    "pembahasan": "Perintah 'qm set 100 --serial0 socket --vga serial0' menambahkan antarmuka port serial virtual (serial0) dan mengarahkan output tampilan konsol ke serial tersebut."
  },
  {
    "id": 16,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Setelah antarmuka serial console berhasil dikonfigurasi pada VM Debian dengan ID 100 di Proxmox, perintah yang digunakan administrator melalui shell host Proxmox untuk masuk ke konsol VM tersebut adalah...",
    "opsi": {
      "A": "qm config 100",
      "B": "qm clone 100 101",
      "C": "qm unlock 100",
      "D": "qm list 100",
      "E": "qm terminal 100"
    },
    "jawaban": "E",
    "pembahasan": "Perintah 'qm terminal <VMID>' digunakan untuk terhubung langsung ke konsol serial milik Virtual Machine melalui terminal shell node Proxmox."
  },
  {
    "id": 17,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Alasan utama mengapa konfigurasi serial console sangat bermanfaat saat mengelola VM Debian di Proxmox adalah...",
    "opsi": {
      "A": "Mempercepat proses rendering grafis 3D pada aplikasi desktop yang berjalan di dalam sistem operasi tamu",
      "B": "Menghapus kebutuhan penggunaan nama pengguna dan kata sandi saat melakukan login ke sistem operasi Linux",
      "C": "Menambah kapasitas memori RAM virtual secara otomatis setiap kali terjadi lonjakan proses kompilasi program",
      "D": "Menggantikan fungsi kartu jaringan virtual (virtio) agar VM dapat terhubung ke internet tanpa alamat IP",
      "E": "Memungkinkan akses darurat ke terminal VM meskipun konfigurasi jaringan VM bermasalah atau koneksi SSH terputus"
    },
    "jawaban": "E",
    "pembahasan": "Karena serial console berkomunikasi langsung melalui jalur virtualisasi hypervisor tanpa bergantung pada antarmuka jaringan TCP/IP VM, fitur ini menjadi jalur penyelamat utama saat jaringan VM mati atau salah konfigurasi."
  },
  {
    "id": 18,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Dalam proses pembuatan template VM berbasis cloud-init di Proxmox, perintah yang digunakan untuk mengimpor berkas disk image berformat qcow2 ke dalam penyimpanan local-lvm milik VM ID 100 adalah...",
    "opsi": {
      "A": "qm importdisk 100 debian-12-generic-amd64.qcow2 local-lvm",
      "B": "qemu-img convert -f raw -O qcow2 disk.img local-lvm",
      "C": "qm disk move 100 scsi0 local-lvm --delete",
      "D": "apt install cloud-initramfs-growroot local-lvm",
      "E": "pct push 100 debian-12-generic-amd64.qcow2 /var/lib/vz"
    },
    "jawaban": "A",
    "pembahasan": "Perintah 'qm importdisk <vmid> <source> <storage>' berfungsi mengimpor berkas image disk eksternal (seperti .qcow2) ke storage target milik VM yang ditentukan."
  },
  {
    "id": 19,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Perintah pada host Proxmox yang berfungsi memperbesar ukuran kapasitas berkas image disk debian-12-generic-amd64.qcow2 menjadi 30 Gigabyte sebelum digunakan oleh VM adalah...",
    "opsi": {
      "A": "fdisk -l debian-12-generic-amd64.qcow2 30G",
      "B": "qemu-img resize debian-12-generic-amd64.qcow2 30G",
      "C": "df -h debian-12-generic-amd64.qcow2 30G",
      "D": "lsblk --size 30G debian-12-generic-amd64.qcow2",
      "E": "mkfs.ext4 -L 30G debian-12-generic-amd64.qcow2"
    },
    "jawaban": "B",
    "pembahasan": "Utilitas 'qemu-img resize' digunakan untuk mengubah kapasitas ukuran virtual dari berkas image disk QEMU/KVM seperti format qcow2 maupun raw."
  },
  {
    "id": 20,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Saat menggunakan 'qm terminal 100' di shell Proxmox untuk mengakses serial console VM Debian, kombinasi tombol papan ketik standar yang digunakan untuk keluar dari sesi terminal serial tersebut adalah...",
    "opsi": {
      "A": "Ctrl + Alt + Del",
      "B": "Ctrl + C secara berulang",
      "C": "Ctrl + O diikuti tombol Enter",
      "D": "Alt + F4 secara bersamaan",
      "E": "Ctrl + Z lalu ketik exit"
    },
    "jawaban": "C",
    "pembahasan": "Pada antarmuka konsol serial Proxmox ('qm terminal'), pengguna dapat keluar kembali ke shell host Proxmox dengan menekan kombinasi tombol Ctrl+O."
  },
  {
    "id": 21,
    "level": "Mudah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Perangkat lunak agen pendukung pada VM tamu (guest) di Proxmox yang direkomendasikan untuk diaktifkan pada tab System agar host Proxmox dapat membaca informasi IP VM dan melakukan shutdown secara bersih adalah...",
    "opsi": {
      "A": "Ceph Storage Monitor",
      "B": "Spice USB Redirector",
      "C": "OpenVSwitch Bridge",
      "D": "QEMU Guest Agent",
      "E": "Corosync Cluster Engine"
    },
    "jawaban": "D",
    "pembahasan": "QEMU Guest Agent adalah daemon yang berjalan di dalam VM tamu untuk memfasilitasi pertukaran informasi (seperti alamat IP) dan eksekusi perintah seperti freeze filesystem atau shutdown dari host Proxmox."
  },
  {
    "id": 22,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah organisasi hanya memiliki satu alamat IP publik, tetapi ingin menghosting tiga situs web berbeda (www.vm1.net, www.vm2.net, dan www.vm3.net) yang masing-masing berjalan di mesin virtual terpisah pada port 80. Teknologi yang paling tepat diterapkan adalah...",
    "opsi": {
      "A": "DHCP Relay Agent dengan pembagian subnet mask statis",
      "B": "Spanning Tree Protocol (STP) pada lapisan data link",
      "C": "Network File System (NFS) dengan pembagian direktori baca-saja",
      "D": "Simple Network Management Protocol (SNMP) versi 3",
      "E": "Reverse Proxy berbasis nama domain (Name-based Virtual Hosting)"
    },
    "jawaban": "E",
    "pembahasan": "Reverse Proxy memungkinkan satu pintu masuk (satu IP publik) menerima seluruh permintaan HTTP/HTTPS lalu meneruskannya ke masing-masing VM backend berdasarkan header nama domain (Host) yang diminta klien."
  },
  {
    "id": 23,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Perangkat lunak web server populer yang sering difungsikan sebagai Reverse Proxy di depan beberapa server aplikasi backend karena efisiensinya dalam menangani koneksi konkuren adalah...",
    "opsi": {
      "A": "Bind9",
      "B": "Nginx",
      "C": "Postfix",
      "D": "Samba",
      "E": "MariaDB"
    },
    "jawaban": "B",
    "pembahasan": "Nginx (Engine-X) merupakan web server berarsitektur event-driven yang sangat andal dan luas digunakan sebagai reverse proxy, load balancer, maupun HTTP cache."
  },
  {
    "id": 24,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur jaringan yang menggunakan Reverse Proxy, pihak yang berkomunikasi secara langsung dengan peramban (browser) klien dari jaringan internet adalah...",
    "opsi": {
      "A": "Server basis data internal yang menyimpan seluruh tabel transaksi pengguna",
      "B": "Antarmuka konsol serial yang terhubung pada hipervisor jaringan lokal",
      "C": "Seluruh mesin virtual backend secara bersamaan dalam satu sesi TCP tunggal",
      "D": "Server Reverse Proxy yang meneruskan permintaan ke server backend terkait",
      "E": "Layanan DNS lokal yang berada di balik firewall tanpa akses keluar"
    },
    "jawaban": "D",
    "pembahasan": "Klien hanya berkomunikasi langsung dengan server Reverse Proxy. Server backend tetap tersembunyi di jaringan internal dan hanya menerima lalu lintas yang diteruskan oleh Reverse Proxy."
  },
  {
    "id": 25,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Pada konfigurasi server block di Nginx, direktif yang digunakan untuk menentukan nama domain mana yang akan dilayani oleh blok konfigurasi tersebut adalah...",
    "opsi": {
      "A": "proxy_pass",
      "B": "listen_port",
      "C": "root_directory",
      "D": "server_name",
      "E": "client_max_body"
    },
    "jawaban": "D",
    "pembahasan": "Direktif 'server_name' di dalam blok 'server { ... }' pada Nginx berfungsi mencocokkan nilai header HTTP 'Host' dari permintaan klien dengan domain yang ditentukan."
  },
  {
    "id": 26,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Selain meneruskan lalu lintas berdasarkan nama domain, fungsi lain dari Reverse Proxy yang bertugas memusatkan pengelolaan sertifikat enkripsi HTTPS agar server backend cukup berkomunikasi menggunakan HTTP biasa disebut...",
    "opsi": {
      "A": "ARP Poisoning",
      "B": "MAC Address Spoofing",
      "C": "Packet Fragmentation",
      "D": "SSL/TLS Termination",
      "E": "VLAN Trunking"
    },
    "jawaban": "D",
    "pembahasan": "SSL/TLS Termination adalah proses mendekripsi lalu lintas HTTPS yang masuk di sisi Reverse Proxy sehingga beban pemrosesan kriptografi terpusat di proxy dan server backend menerima permintaan HTTP biasa."
  },
  {
    "id": 27,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Fungsi Reverse Proxy yang mendistribusikan beban permintaan masuk dari banyak pengguna secara merata ke beberapa server backend yang identik guna mencegah kelebihan beban pada satu server disebut...",
    "opsi": {
      "A": "Port Knocking",
      "B": "Load Balancing",
      "C": "Disk Mirroring",
      "D": "DNS Poisoning",
      "E": "Subnetting"
    },
    "jawaban": "B",
    "pembahasan": "Load Balancing adalah mekanisme pembagian beban lalu lintas jaringan ke sekumpulan server backend untuk meningkatkan responsivitas dan mencegah satu server mengalami overload."
  },
  {
    "id": 28,
    "level": "Mudah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Informasi di dalam protokol HTTP yang dibaca oleh Nginx Reverse Proxy untuk membedakan apakah permintaan klien ditujukan untuk domain www.vm1.net atau www.vm2.net pada alamat IP publik yang sama adalah...",
    "opsi": {
      "A": "Header Cache-Control",
      "B": "Header User-Agent",
      "C": "Header Accept-Language",
      "D": "Header Content-Encoding",
      "E": "Header HTTP Host"
    },
    "jawaban": "E",
    "pembahasan": "Ketika klien mengakses situs melalui nama domain, browser menyertakan nama domain tujuan di dalam HTTP Request Header 'Host', yang kemudian dibaca oleh Reverse Proxy untuk menentukan tujuan backend."
  },
  {
    "id": 29,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Mekanisme pada jaringan komputer yang memungkinkan beberapa mesin virtual dengan alamat IP privat di jaringan lokal dapat diakses dari internet melalui satu alamat IP publik berdasarkan nomor port tertentu disebut...",
    "opsi": {
      "A": "Border Gateway Protocol (BGP)",
      "B": "Dynamic Host Configuration Protocol (DHCP)",
      "C": "Port Forwarding (Destination NAT / DNAT)",
      "D": "Simple Mail Transfer Protocol (SMTP)",
      "E": "Network Time Protocol (NTP)"
    },
    "jawaban": "C",
    "pembahasan": "Port Forwarding atau Destination NAT (DNAT) menerjemahkan alamat IP tujuan dan nomor port pada paket data yang datang menuju IP publik ke alamat IP privat dan port server tujuan di jaringan internal."
  },
  {
    "id": 30,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Pada utilitas firewall Linux iptables, nama tabel (table) dan rantai (chain) yang digunakan untuk membuat aturan pembelokan lalu lintas masuk (Port Forwarding) sebelum paket diproses oleh tabel routing adalah...",
    "opsi": {
      "A": "Tabel nat pada chain PREROUTING",
      "B": "Tabel filter pada chain OUTPUT",
      "C": "Tabel mangle pada chain POSTROUTING",
      "D": "Tabel raw pada chain INPUT",
      "E": "Tabel security pada chain FORWARD"
    },
    "jawaban": "A",
    "pembahasan": "Aturan DNAT untuk port forwarding ditempatkan pada tabel 'nat' (-t nat) di rantai 'PREROUTING' (-A PREROUTING) agar alamat tujuan paket diubah segera setelah paket tiba di antarmuka jaringan."
  },
  {
    "id": 31,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Perhatikan perintah iptables berikut: `iptables -t nat -A PREROUTING -p tcp -d 203.0.113.10 --dport 80 -j DNAT --to 10.10.10.11:80`. Fungsi dari parameter `--dport 80` pada perintah tersebut adalah...",
    "opsi": {
      "A": "Menentukan nomor port sumber asal pada komputer klien yang mengirimkan paket",
      "B": "Menentukan nomor port tujuan pada alamat IP publik tempat paket pertama kali masuk",
      "C": "Membatasi jumlah maksimal koneksi bersamaan sebanyak 80 sesi dalam satu menit",
      "D": "Menolak seluruh paket data yang menggunakan protokol UDP pada saluran nomor 80",
      "E": "Mengubah protokol transport dari TCP menjadi ICMP sebelum diteruskan ke jaringan lokal"
    },
    "jawaban": "B",
    "pembahasan": "Parameter '--dport 80' (destination port) mencocokkan paket TCP yang ditujukan ke port 80 pada alamat tujuan (-d 203.0.113.10) sebelum dilakukan translasi alamat tujuan."
  },
  {
    "id": 32,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Dalam skenario terdapat 3 VM internal (VM-A sebagai web server port 80, VM-B sebagai mail server SMTP port 25, dan VM-C sebagai database server internal), VM manakah yang sebaiknya tidak dibuatkan aturan port forwarding ke internet demi keamanan?",
    "opsi": {
      "A": "VM-A karena layanan HTTP tidak dapat berjalan di balik aturan translasi alamat",
      "B": "VM-B karena pengiriman surat elektronik hanya dapat dilakukan melalui jaringan lokal",
      "C": "VM-C (database) karena basis data cukup diakses secara internal oleh VM aplikasi tanpa terekspos langsung ke publik",
      "D": "Seluruh VM wajib dibuka port-nya ke internet agar sistem operasi dapat memperbarui jam sistem",
      "E": "VM-A dan VM-B karena keduanya menggunakan protokol transport berbasis koneksi TCP"
    },
    "jawaban": "C",
    "pembahasan": "Server basis data (database) menyimpan data sensitif dan hanya perlu berkomunikasi dengan server aplikasi di jaringan privat; membukanya ke publik lewat port forwarding meningkatkan risiko serangan secara drastis."
  },
  {
    "id": 33,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Perintah pada sistem operasi Debian/Ubuntu yang digunakan untuk menyimpan aturan iptables yang sedang aktif di memori ke dalam berkas konfigurasi agar tidak hilang ketika server di-reboot adalah...",
    "opsi": {
      "A": "iptables -L -n -v",
      "B": "iptables -F && iptables -X",
      "C": "ip route flush cache",
      "D": "systemctl stop networking.service",
      "E": "iptables-save > /etc/iptables/rules.v4"
    },
    "jawaban": "E",
    "pembahasan": "Aturan iptables secara default tersimpan di memori volatil dan akan hilang saat restart; perintah 'iptables-save > /etc/iptables/rules.v4' menyimpannya secara permanen untuk paket iptables-persistent."
  },
  {
    "id": 34,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Arti dari target aksi `-j DNAT --to 10.10.10.12:25` pada konfigurasi firewall Linux adalah...",
    "opsi": {
      "A": "Membuang paket secara diam-diam tanpa mengirimkan pesan balasan kesalahan ke pengirim",
      "B": "Memblokir seluruh lalu lintas keluar dari alamat 10.10.10.12 pada port 25",
      "C": "Mencatat seluruh isi muatan paket ke dalam berkas log sistem sebelum diteruskan",
      "D": "Mengganti alamat IP sumber pengirim menjadi 10.10.10.12 agar terlihat berasal dari lokal",
      "E": "Mengubah alamat IP tujuan paket menjadi 10.10.10.12 dengan nomor port tujuan 25"
    },
    "jawaban": "E",
    "pembahasan": "Target '-j DNAT' (Destination NAT) dengan opsi '--to 10.10.10.12:25' mengarahkan ulang paket agar menuju ke host internal 10.10.10.12 pada port 25."
  },
  {
    "id": 35,
    "level": "Mudah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Jenis NAT yang bertugas mengubah alamat IP sumber (source IP) milik mesin-mesin virtual di jaringan privat menjadi alamat IP publik milik host Proxmox saat VM tersebut mengakses internet keluar disebut...",
    "opsi": {
      "A": "Source NAT (SNAT) / MASQUERADE",
      "B": "Destination NAT (DNAT)",
      "C": "Reverse DNS Lookup",
      "D": "Port Mirroring (SPAN)",
      "E": "Static ARP Binding"
    },
    "jawaban": "A",
    "pembahasan": "Source NAT (SNAT) atau target MASQUERADE pada rantai POSTROUTING mengubah alamat IP asal (privat) paket keluar menjadi alamat IP antarmuka publik agar balasan dari internet dapat kembali ke pengirim."
  },
  {
    "id": 36,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Pada konfigurasi reverse proxy di Nginx, apabila administrator menuliskan direktif `proxy_pass http://10.10.10.11;` tanpa mencantumkan nomor port secara eksplisit, nomor port tujuan default yang akan dihubungi oleh Nginx adalah...",
    "opsi": {
      "A": "Port 22",
      "B": "Port 80",
      "C": "Port 443",
      "D": "Port 8080",
      "E": "Port 3306"
    },
    "jawaban": "B",
    "pembahasan": "Ketika protokol yang digunakan pada direktif 'proxy_pass' adalah 'http://' tanpa nomor port khusus, Nginx secara otomatis menggunakan nomor port standar protokol HTTP yaitu port 80."
  },
  {
    "id": 37,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Jika dalam blok location Nginx tertulis `proxy_pass https://10.10.10.11;` tanpa menyebutkan angka port setelah alamat IP backend, maka koneksi dari Nginx ke server backend tersebut akan diarahkan ke port...",
    "opsi": {
      "A": "Port 443",
      "B": "Port 53",
      "C": "Port 80",
      "D": "Port 21",
      "E": "Port 8443"
    },
    "jawaban": "A",
    "pembahasan": "Skema protokol 'https://' memiliki nomor port default standar 443, sehingga 'proxy_pass https://10.10.10.11;' setara dengan 'proxy_pass https://10.10.10.11:443;'."
  },
  {
    "id": 38,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Fungsi dari baris konfigurasi `proxy_set_header Host $host;` di dalam blok location pada Nginx Reverse Proxy adalah...",
    "opsi": {
      "A": "Mengganti nama domain tujuan menjadi alamat IP lokal milik server reverse proxy",
      "B": "Meneruskan informasi nama domain (hostname) asli yang diminta klien ke server backend",
      "C": "Menyembunyikan identitas peramban web yang digunakan oleh pengunjung dari catatan log",
      "D": "Menolak permintaan HTTP yang tidak memiliki sertifikat klien dari otoritas sertifikat",
      "E": "Mengompresi seluruh berkas gambar berformat PNG menjadi format WebP secara otomatis"
    },
    "jawaban": "B",
    "pembahasan": "Secara default Nginx dapat mengubah header Host menjadi nama host pada proxy_pass; penambahan 'proxy_set_header Host $host;' memastikan header Host asli dari klien tetap diteruskan ke backend."
  },
  {
    "id": 39,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Agar server aplikasi backend dapat mengetahui alamat IP asli dari klien yang mengakses situs melalui Reverse Proxy (bukan alamat IP server proxy-nya), administrator perlu menambahkan direktif...",
    "opsi": {
      "A": "proxy_hide_header X-Powered-By;",
      "B": "proxy_set_header X-Real-IP $remote_addr;",
      "C": "proxy_buffering off;",
      "D": "proxy_connect_timeout 60s;",
      "E": "proxy_redirect default;"
    },
    "jawaban": "B",
    "pembahasan": "Direktif 'proxy_set_header X-Real-IP $remote_addr;' menyisipkan alamat IP asli klien ($remote_addr) ke dalam header HTTP 'X-Real-IP' saat permintaan diteruskan ke server backend."
  },
  {
    "id": 40,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perintah pada sistem operasi Linux yang digunakan untuk menguji kebenaran sintaks berkas konfigurasi Nginx sebelum layanan dimuat ulang (reload) adalah...",
    "opsi": {
      "A": "nginx -v",
      "B": "nginx -t",
      "C": "nginx -s stop",
      "D": "nginx -g daemon",
      "E": "nginx -c status"
    },
    "jawaban": "B",
    "pembahasan": "Perintah 'nginx -t' (test configuration) memeriksa validitas sintaks seluruh berkas konfigurasi Nginx beserta berkas yang di-include sebelum perubahan diterapkan ke layanan aktif."
  },
  {
    "id": 41,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Direktif `listen 80;` di dalam blok `server { ... }` pada berkas konfigurasi Nginx memiliki arti bahwa...",
    "opsi": {
      "A": "Virtual host tersebut menerima permintaan jaringan yang masuk melalui port TCP 80",
      "B": "Server hanya mengizinkan maksimal 80 koneksi aktif dalam satu waktu bersamaan",
      "C": "Server akan menunggu selama 80 detik sebelum memutus koneksi klien yang diam",
      "D": "Ukuran maksimal berkas yang dapat diunggah pengguna dibatasi sebesar 80 Megabyte",
      "E": "Layanan Nginx akan otomatis melakukan restart setiap 80 menit sekali"
    },
    "jawaban": "A",
    "pembahasan": "Direktif 'listen 80;' menginstruksikan Nginx untuk mendengarkan (bind) koneksi masuk pada port 80 (port standar HTTP) untuk blok server tersebut."
  },
  {
    "id": 42,
    "level": "Mudah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Pada struktur direktori standar instalasi Nginx di Debian/Ubuntu, direktori tempat menyimpan berkas konfigurasi virtual host aktif melalui tautan simbolik (symbolic link) adalah...",
    "opsi": {
      "A": "/usr/share/nginx/modules/",
      "B": "/var/log/nginx/access/",
      "C": "/etc/nginx/sites-enabled/",
      "D": "/tmp/nginx/cache/",
      "E": "/home/nginx/public_html/"
    },
    "jawaban": "C",
    "pembahasan": "Di Debian/Ubuntu, konfigurasi virtual host disimpan di '/etc/nginx/sites-available/' dan diaktifkan dengan membuat symbolic link ke direktori '/etc/nginx/sites-enabled/'."
  },
  {
    "id": 43,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perangkat lunak ringan yang sering dipasang pada host Proxmox untuk berfungsi sebagai server DNS lokal (DNS forwarder) sekaligus DHCP server bagi mesin-mesin virtual di jaringan internal adalah...",
    "opsi": {
      "A": "dnsmasq",
      "B": "vsftpd",
      "C": "rsyslog",
      "D": "fail2ban",
      "E": "haproxy"
    },
    "jawaban": "A",
    "pembahasan": "dnsmasq adalah layanan ringan yang menyediakan fitur DNS caching/forwarder, DHCP, dan TFTP, sehingga sangat praktis digunakan sebagai resolver DNS lokal pada lingkungan virtualisasi Proxmox."
  },
  {
    "id": 44,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perhatikan baris konfigurasi pada berkas `/etc/dnsmasq.d/domain.conf` berikut: `address=/www.cepot.net/192.168.252.153`. Fungsi dari baris konfigurasi tersebut adalah...",
    "opsi": {
      "A": "Mengarahkan setiap permintaan resolusi nama domain www.cepot.net di jaringan lokal agar dijawab dengan IP 192.168.252.153",
      "B": "Memblokir seluruh akses keluar dari alamat IP 192.168.252.153 menuju internet",
      "C": "Mendaftarkan nama domain www.cepot.net secara resmi ke registrar domain internasional ICANN",
      "D": "Mengubah alamat IP perangkat antarmuka jaringan host Proxmox menjadi 192.168.252.153 secara permanen",
      "E": "Meneruskan seluruh kueri DNS lokal menuju server DNS publik milik penyedia internet"
    },
    "jawaban": "A",
    "pembahasan": "Sintaks 'address=/domain/ip' pada dnsmasq memerintahkan server DNS lokal untuk langsung mengembalikan alamat IP tersebut setiap kali ada klien lokal yang menanyakan domain bersangkutan."
  },
  {
    "id": 45,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Baris perintah `server=8.8.8.8` di dalam konfigurasi `dnsmasq` bertujuan untuk...",
    "opsi": {
      "A": "Menetapkan alamat IP host Proxmox sendiri menjadi 8.8.8.8 pada jaringan jembatan lokal",
      "B": "Menghapus seluruh catatan cache DNS lokal setiap 8 detik sekali secara otomatis",
      "C": "Membatasi jumlah klien DHCP yang boleh terhubung ke jaringan lokal maksimal sebanyak 8 perangkat",
      "D": "Meneruskan kueri DNS untuk nama domain yang tidak terdaftar di konfigurasi lokal ke server DNS publik Google (8.8.8.8)",
      "E": "Mengalihkan seluruh lalu lintas HTTP dari situs lokal menuju halaman pencarian Google"
    },
    "jawaban": "D",
    "pembahasan": "Direktif 'server=8.8.8.8' menetapkan upstream DNS server; jika domain tidak ditemukan pada daftar lokal dnsmasq, kueri akan diteruskan (forwarded) ke 8.8.8.8."
  },
  {
    "id": 46,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Apa yang akan terjadi apabila seorang pengguna dari jaringan internet luar mencoba mengakses domain `www.cepot.net` yang hanya dikonfigurasi di dalam `dnsmasq` lokal pada server Proxmox?",
    "opsi": {
      "A": "Pengguna internet tetap dapat membuka situs tersebut karena dnsmasq otomatis menyiarkan data ke seluruh dunia",
      "B": "Peramban pengguna akan otomatis terhubung ke jaringan VPN lokal milik Proxmox tanpa konfigurasi apa pun",
      "C": "Akses akan gagal (NXDOMAIN / server tidak ditemukan) karena server DNS publik di internet tidak memiliki catatan domain lokal tersebut",
      "D": "Server DNS Google akan menyalin konfigurasi dnsmasq lokal milik Proxmox dalam hitungan detik",
      "E": "Koneksi pengguna akan langsung dialihkan menuju halaman login panel administrasi Proxmox"
    },
    "jawaban": "C",
    "pembahasan": "Pengaturan di dalam dnsmasq lokal hanya diketahui oleh klien yang menggunakan server dnsmasq tersebut sebagai resolver DNS-nya; resolver DNS internet tidak mengetahui catatan lokal tersebut."
  },
  {
    "id": 47,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Jenis catatan (record) pada sistem DNS publik maupun lokal yang berfungsi memetakan sebuah nama domain secara langsung ke alamat IPv4 (seperti `192.168.252.153`) adalah...",
    "opsi": {
      "A": "NS Record",
      "B": "MX Record",
      "C": "TXT Record",
      "D": "PTR Record",
      "E": "A Record"
    },
    "jawaban": "E",
    "pembahasan": "A Record (Address Record) adalah jenis record DNS standar yang memetakan nama host atau domain ke alamat IP versi 4 (IPv4) 32-bit."
  },
  {
    "id": 48,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Berkas konfigurasi sistem pada sistem operasi Linux (seperti VM Debian) yang menentukan alamat IP server DNS resolver mana yang akan dihubungi oleh sistem tersebut saat menerjemahkan nama domain adalah...",
    "opsi": {
      "A": "/etc/shadow",
      "B": "/etc/fstab",
      "C": "/etc/resolv.conf",
      "D": "/etc/hostname",
      "E": "/etc/motd"
    },
    "jawaban": "C",
    "pembahasan": "Berkas '/etc/resolv.conf' berisi daftar 'nameserver <IP_DNS>' yang digunakan oleh pustaka resolver sistem operasi Linux untuk melakukan kueri DNS."
  },
  {
    "id": 49,
    "level": "Mudah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Salah satu manfaat utama penggunaan DNS lokal seperti `dnsmasq` pada tahap pengembangan aplikasi web di lingkungan laboratorium atau internal perusahaan adalah...",
    "opsi": {
      "A": "Menggantikan fungsi sertifikat SSL/TLS sehingga komunikasi HTTP biasa otomatis terenkripsi secara end-to-end",
      "B": "Memungkinkan pengujian akses domain dan virtual host secara realistis tanpa harus membeli dan mendaftarkan domain publik terlebih dahulu",
      "C": "Meningkatkan kecepatan unduh berkas dari server luar negeri hingga sepuluh kali lipat dari batas bandwidth ISP",
      "D": "Menghapus kebutuhan konfigurasi alamat IP pada setiap mesin virtual yang dibuat di dalam Proxmox",
      "E": "Menyembunyikan seluruh lalu lintas jaringan dari pemantauan administrator utama pada host Proxmox"
    },
    "jawaban": "B",
    "pembahasan": "DNS lokal memungkinkan administrator dan pengembang melakukan simulasi dan pengujian konfigurasi domain, subdomain, serta reverse proxy di jaringan internal sebelum domain resmi dipublikasikan."
  },
  {
    "id": 50,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Agar beberapa layanan web yang berjalan pada VM berbeda dapat diakses dari internet menggunakan nama domain masing-masing melalui port standar HTTP (80) dan HTTPS (443), catatan A Record pada DNS publik harus diarahkan ke...",
    "opsi": {
      "A": "Alamat IP privat masing-masing VM backend secara langsung (misalnya 10.10.10.11 dan 10.10.10.12)",
      "B": "Alamat IP loopback 127.0.0.1 agar setiap komputer klien mencarinya di mesin masing-masing",
      "C": "Alamat IP publik yang terpasang pada gateway/host Proxmox tempat aturan port forwarding dikonfigurasi",
      "D": "Alamat broadcast jaringan lokal (misalnya 10.10.10.255) agar diterima semua VM secara serentak",
      "E": "Alamat IP server DNS publik seperti 8.8.8.8 atau 1.1.1.1 sebagai tujuan akhir lalu lintas HTTP"
    },
    "jawaban": "C",
    "pembahasan": "Klien di internet hanya dapat menjangkau alamat IP publik yang dapat dirutekan secara global; oleh karena itu DNS publik harus mengarahkan domain ke IP publik gateway/host."
  },
  {
    "id": 51,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur terintegrasi antara DNS publik, Port Forwarding, dan Reverse Proxy, setelah paket permintaan HTTP (port 80) dari internet tiba di IP publik host Proxmox, langkah selanjutnya pada host Proxmox adalah...",
    "opsi": {
      "A": "Memblokir paket tersebut karena port 80 hanya diperbolehkan untuk lalu lintas keluar dari VM",
      "B": "Mengubah paket HTTP menjadi paket ICMP ping sebelum dikirimkan ke seluruh mesin virtual",
      "C": "Meneruskan paket melalui aturan Port Forwarding (DNAT) menuju alamat IP privat dan port VM Reverse Proxy",
      "D": "Menyimpan halaman HTML statis di dalam tabel NAT kernel Linux tanpa melibatkan web server",
      "E": "Mengembalikan paket langsung ke server DNS publik untuk divalidasi ulang nama domainnya"
    },
    "jawaban": "C",
    "pembahasan": "Host Proxmox menerima paket di IP publik port 80/443, lalu aturan DNAT (Port Forwarding) meneruskan paket tersebut ke IP privat milik VM Reverse Proxy (misalnya Nginx)."
  },
  {
    "id": 52,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Nomor port standar internasional yang digunakan untuk lalu lintas layanan web terenkripsi menggunakan protokol HTTPS agar pengguna tidak perlu mengetikkan nomor port secara manual di URL browser adalah...",
    "opsi": {
      "A": "Port 25",
      "B": "Port 80",
      "C": "Port 443",
      "D": "Port 51820",
      "E": "Port 8083"
    },
    "jawaban": "C",
    "pembahasan": "Port 443 adalah port standar (well-known port) untuk protokol HTTPS, sedangkan port 80 adalah port standar untuk HTTP."
  },
  {
    "id": 53,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Urutan alur perjalanan permintaan (request) yang tepat ketika klien dari internet membuka alamat `http://www.vm1.net` pada arsitektur Proxmox dengan Reverse Proxy adalah...",
    "opsi": {
      "A": "Klien -> VM Backend -> Reverse Proxy -> Port Forwarding -> DNS Publik",
      "B": "Klien -> DNS Publik -> IP Publik Proxmox -> Port Forwarding -> VM Reverse Proxy -> VM1 Backend",
      "C": "Klien -> DNS Lokal dnsmasq -> VM1 Backend -> Port Forwarding -> IP Publik Proxmox",
      "D": "Klien -> VM Reverse Proxy -> DNS Publik -> IP Publik Proxmox -> VM1 Backend",
      "E": "Klien -> IP Publik Proxmox -> VM1 Backend -> DNS Publik -> VM Reverse Proxy"
    },
    "jawaban": "B",
    "pembahasan": "Alur dimulai dari klien mencari IP di DNS publik, menuju IP publik Proxmox, diteruskan via port forwarding ke VM Reverse Proxy, dan akhirnya diteruskan oleh Nginx ke VM1 Backend sesuai domain."
  },
  {
    "id": 54,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Mengapa penggunaan kombinasi satu aturan Port Forwarding ke Reverse Proxy lebih efisien dibandingkan membuat puluhan aturan Port Forwarding terpisah ke masing-masing VM web server?",
    "opsi": {
      "A": "Karena protokol TCP tidak mengizinkan pembuatan lebih dari dua aturan DNAT di dalam kernel Linux",
      "B": "Karena Reverse Proxy otomatis menghapus seluruh kebutuhan pendaftaran nama domain di registrar publik",
      "C": "Karena Reverse Proxy dapat beroperasi tanpa memerlukan konfigurasi alamat IP maupun gateway jaringan",
      "D": "Karena aturan Port Forwarding tidak mendukung protokol HTTP versi 1.1 maupun HTTP/2",
      "E": "Karena seluruh domain web dapat diakses melalui port standar 80/443 tanpa memaksa pengguna menambahkan nomor port khusus di belakang URL"
    },
    "jawaban": "E",
    "pembahasan": "Satu IP publik hanya memiliki satu port 80 dan satu port 443. Tanpa Reverse Proxy, situs kedua dan seterusnya harus memakai port non-standar (misal :8081, :8082) yang tidak praktis bagi pengguna."
  },
  {
    "id": 55,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perangkat lunak bebas dan terbuka yang umum digunakan pada server Reverse Proxy untuk menerbitkan serta memperbarui sertifikat SSL/TLS gratis dari Let's Encrypt secara otomatis untuk berbagai domain adalah...",
    "opsi": {
      "A": "Certbot",
      "B": "Netcat",
      "C": "Tcpdump",
      "D": "Ethtool",
      "E": "Parted"
    },
    "jawaban": "A",
    "pembahasan": "Certbot adalah klien resmi dari EFF untuk mengotomatisasi penerbitan dan pembaruan sertifikat SSL/TLS gratis dari Let's Encrypt menggunakan protokol ACME."
  },
  {
    "id": 56,
    "level": "Mudah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Apabila aturan port forwarding untuk port 80 pada IP publik sudah diarahkan ke VM Reverse Proxy (`10.10.10.10:80`), tetapi aturan untuk port 443 belum dibuat, dampak yang dialami pengunjung saat mengakses `https://www.vm1.net` adalah...",
    "opsi": {
      "A": "Situs tetap terbuka dengan normal melalui jalur cadangan port 22 tanpa peringatan keamanan",
      "B": "Peramban otomatis menurunkan protokol menjadi FTP untuk mengunduh berkas halaman indeks",
      "C": "Koneksi akan gagal (Connection Refused atau Timed Out) karena port 443 pada IP publik tidak diteruskan ke Reverse Proxy",
      "D": "Server DNS publik akan otomatis mengubah A Record domain menjadi alamat IP privat VM1",
      "E": "Layanan Nginx di dalam VM Reverse Proxy akan otomatis berhenti berjalan (crash)"
    },
    "jawaban": "C",
    "pembahasan": "HTTPS berjalan di atas port 443. Jika port 443 di IP publik tidak diteruskan (forward) ke Reverse Proxy, permintaan koneksi HTTPS akan ditolak atau habis waktu tunggu oleh gateway."
  },
  {
    "id": 57,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Nomor port default berbasis HTTPS yang digunakan untuk mengakses antarmuka administrasi web pada control panel HestiaCP adalah...",
    "opsi": {
      "A": "Port 80",
      "B": "Port 443",
      "C": "Port 3306",
      "D": "Port 51820",
      "E": "Port 8083"
    },
    "jawaban": "E",
    "pembahasan": "Secara default, antarmuka web panel HestiaCP berjalan di atas protokol HTTPS pada port 8083 (https://IP_SERVER:8083)."
  },
  {
    "id": 58,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Pesan galat 'Potential CSRF use detected' sering muncul saat administrator mengakses panel HestiaCP melalui mekanisme port forwarding sederhana karena...",
    "opsi": {
      "A": "Kapasitas memori RAM pada komputer klien tidak mencukupi untuk memuat aset CSS panel",
      "B": "Kata sandi pengguna admin mengandung karakter simbol yang tidak dikenali oleh skrip PHP",
      "C": "Layanan basis data MariaDB di dalam server tidak mendukung penyimpanan sesi pengguna berbasis cookie",
      "D": "Protokol HTTPS pada port 8083 secara permanen melarang akses dari luar jaringan lokal",
      "E": "Ketidakcocokan antara header Host yang dikirim browser (IP_PUBLIK:port) dengan alamat IP privat yang diharapkan oleh backend HestiaCP"
    },
    "jawaban": "E",
    "pembahasan": "Mekanisme proteksi CSRF pada HestiaCP memvalidasi kecocokan header Host, domain cookie, dan token sesi. Saat diakses via port forwarding biasa, browser mengirim IP_PUBLIK:port sementara backend mengharapkan IP_PRIVAT:8083."
  },
  {
    "id": 59,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Metode akses jaringan yang paling direkomendasikan dan aman bagi administrator untuk mengelola panel kontrol server internal (seperti HestiaCP atau Proxmox GUI) tanpa mengekspos port panel ke publik dan bebas dari masalah CSRF adalah...",
    "opsi": {
      "A": "Membuka seluruh rentang port 1-65535 melalui aturan DNAT ke alamat IP privat server",
      "B": "Menonaktifkan fitur validasi token CSRF pada berkas konfigurasi inti panel kontrol",
      "C": "Menggunakan terowongan Virtual Private Network (VPN) seperti WireGuard untuk terhubung langsung ke jaringan privat",
      "D": "Menggunakan protokol Telnet tanpa enkripsi melalui jaringan Wi-Fi publik terbuka",
      "E": "Memindahkan seluruh berkas administrasi panel ke direktori publik web agar dapat diakses tanpa login"
    },
    "jawaban": "C",
    "pembahasan": "Menggunakan VPN (seperti WireGuard) memungkinkan administrator masuk ke jaringan internal secara terenkripsi dan mengakses langsung IP privat panel (misal https://10.10.10.11:8083), sehingga header Host cocok dan port panel tidak terekspos ke internet."
  },
  {
    "id": 60,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Singkatan dari CSRF dalam konteks keamanan aplikasi web yang bertujuan mencegah pengiriman perintah tidak sah dari peramban pengguna yang telah terautentikasi adalah...",
    "opsi": {
      "A": "Cryptographic Session Recovery Format",
      "B": "Central Server Routing Firewall",
      "C": "Client Side Resource Filtering",
      "D": "Cross-Site Request Forgery",
      "E": "Cloud Storage Replication Framework"
    },
    "jawaban": "D",
    "pembahasan": "CSRF adalah singkatan dari Cross-Site Request Forgery, yaitu jenis serangan eksploitasi web di mana peramban korban dipaksa mengirimkan permintaan HTTP terautentikasi tanpa sepengetahuan pengguna."
  },
  {
    "id": 61,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Perangkat lunak VPN modern yang ringan, cepat, dan menggunakan kriptografi mutakhir dengan berkas konfigurasi utama terletak di `/etc/wireguard/wg0.conf` adalah...",
    "opsi": {
      "A": "Bind9",
      "B": "Squid Proxy",
      "C": "ProFTPD",
      "D": "WireGuard",
      "E": "Nagios"
    },
    "jawaban": "D",
    "pembahasan": "WireGuard adalah solusi VPN modern yang berjalan di dalam kernel Linux dengan basis kode yang ringkas, performa tinggi, dan konfigurasi antarmuka seperti /etc/wireguard/wg0.conf."
  },
  {
    "id": 62,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Nomor port UDP default yang umum digunakan oleh layanan server VPN WireGuard pada bagian `[Interface]` (`ListenPort`) adalah...",
    "opsi": {
      "A": "Port 22",
      "B": "Port 80",
      "C": "Port 443",
      "D": "Port 51820",
      "E": "Port 8083"
    },
    "jawaban": "D",
    "pembahasan": "Nomor port UDP standar (default) yang digunakan oleh WireGuard untuk mendengarkan koneksi masuk adalah 51820."
  },
  {
    "id": 63,
    "level": "Mudah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Mengapa opsi menonaktifkan fitur proteksi CSRF pada HestiaCP agar panel bisa diakses lewat port forwarding sangat tidak disarankan dalam praktik administrasi server?",
    "opsi": {
      "A": "Karena akan menyebabkan seluruh layanan web server Nginx otomatis berhenti beroperasi",
      "B": "Karena memaksa server untuk mengubah sistem operasinya dari Debian menjadi Windows Server",
      "C": "Karena akan menghapus seluruh akun email dan basis data pengguna yang tersimpan di dalam server",
      "D": "Karena membuka celah keamanan serius yang memungkinkan penyerang memalsukan permintaan administratif atas nama admin yang sedang login",
      "E": "Karena menyebabkan konsumsi bandwidth internet meningkat hingga penuh seratus persen setiap detik"
    },
    "jawaban": "D",
    "pembahasan": "Menonaktifkan proteksi CSRF menghilangkan lapisan pertahanan terhadap serangan pemalsuan permintaan lintas situs, sehingga sangat berbahaya jika diterapkan pada panel administrasi server."
  },
  {
    "id": 64,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Fungsi utama dari perangkat lunak `cloud-init` dalam lingkungan virtualisasi seperti Proxmox VE maupun platform komputasi awan adalah...",
    "opsi": {
      "A": "Mengompresi cadangan seluruh node cluster ke dalam penyimpanan pita magnetik eksternal",
      "B": "Memantau suhu prosesor fisik secara real-time dan mengatur kecepatan putaran kipas motherboard",
      "C": "Mengotomatiskan konfigurasi awal instans VM saat pertama kali booting, seperti pengaturan alamat IP, hostname, pengguna, dan SSH key",
      "D": "Menyediakan antarmuka web untuk mengelola catatan zona DNS publik pada tingkat registrar",
      "E": "Mengonversi aplikasi berbasis desktop menjadi aplikasi web yang berjalan di dalam peramban"
    },
    "jawaban": "C",
    "pembahasan": "Cloud-init adalah standar industri untuk inisialisasi awal instans cloud/VM secara otomatis saat proses boot pertama kali berdasarkan data konfigurasi (user-data dan network-config)."
  },
  {
    "id": 65,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Seorang administrator telah melakukan cloning VM baru dari template cloud-init di Proxmox dan mengubah alamat IP pada tab Cloud-Init di GUI Proxmox, tetapi setelah VM dinyalakan alamat IP-nya masih sama dengan IP template. Langkah wajib yang terlewatkan adalah...",
    "opsi": {
      "A": "Mematikan kartu jaringan jembatan (vmbr0) pada host utama Proxmox selama 10 menit",
      "B": "Menghapus seluruh partisi sistem operasi di dalam VM dan memasang ulang dari file ISO",
      "C": "Mengubah jenis prosesor VM menjadi mode emulasi perangkat keras lawas i386",
      "D": "Menekan tombol 'Regenerate Image' pada menu Cloud-Init sebelum menyalakan ulang VM",
      "E": "Mengganti nama node host Proxmox agar sama dengan nama hostname VM yang baru"
    },
    "jawaban": "D",
    "pembahasan": "Perubahan parameter pada tab Cloud-Init di Proxmox tidak langsung tertulis ke drive virtual cloud-init sampai administrator mengeklik tombol 'Regenerate Image'."
  },
  {
    "id": 66,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Perintah di dalam terminal VM Linux (Debian/Ubuntu) yang digunakan untuk memeriksa apakah proses inisialisasi `cloud-init` telah selesai berjalan dengan sukses atau mengalami galat adalah...",
    "opsi": {
      "A": "systemctl mask networking",
      "B": "cloud-init status",
      "C": "apt purge cloud-init",
      "D": "usermod -L root",
      "E": "dmesg --clear"
    },
    "jawaban": "B",
    "pembahasan": "Perintah 'cloud-init status' menampilkan status eksekusi cloud-init saat ini (misalnya 'status: done', 'status: running', atau 'status: error')."
  },
  {
    "id": 67,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Berkas catatan (log) utama di dalam sistem operasi tamu Linux yang menyimpan detail proses eksekusi `cloud-init` sehingga sangat berguna untuk melakukan troubleshooting kegagalan konfigurasi adalah...",
    "opsi": {
      "A": "/usr/bin/cloud-init-cfg",
      "B": "/etc/network/interfaces.bak",
      "C": "/boot/grub/grub.cfg",
      "D": "/var/log/cloud-init.log",
      "E": "/var/spool/mail/root"
    },
    "jawaban": "D",
    "pembahasan": "Berkas '/var/log/cloud-init.log' (serta '/var/log/cloud-init-output.log') mencatat seluruh tahapan dan pesan kesalahan selama cloud-init dijalankan saat boot."
  },
  {
    "id": 68,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Pada proses pembuatan VM Template berbasis cloud-init di Proxmox, pengaturan opsi pada tab OS saat awal pembuatan VM baru sebelum mengimpor berkas image disk qcow2 adalah...",
    "opsi": {
      "A": "Memilih file ISO installer lengkap dan melakukan partisi manual secara grafis",
      "B": "Memilih sistem operasi Microsoft Windows 11 agar driver virtio terpasang otomatis",
      "C": "Mengaktifkan booting jaringan PXE dari server TFTP eksternal di internet",
      "D": "Menghubungkan CD-ROM fisik yang terpasang pada server rak di pusat data",
      "E": "Memilih opsi 'Do not use any media' karena sistem operasi akan diimpor langsung dari disk image cloud"
    },
    "jawaban": "E",
    "pembahasan": "Karena cloud image (seperti debian-12-generic-amd64.qcow2) sudah berisi sistem operasi siap pakai, pembuatan VM diawali dengan memilih 'Do not use any media'."
  },
  {
    "id": 69,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Keuntungan utama mengonversi VM yang sudah dikonfigurasi dengan cloud-init menjadi sebuah 'Template' di Proxmox adalah...",
    "opsi": {
      "A": "VM tersebut dapat berjalan langsung melayani trafik pengguna tanpa perlu dilakukan proses cloning",
      "B": "Mengubah format seluruh penyimpanan VM menjadi penyimpanan berbasis pita magnetik",
      "C": "Menggandakan kapasitas RAM fisik yang terpasang pada motherboard server host secara otomatis",
      "D": "Menghapus kebutuhan penggunaan alamat IP pada setiap VM baru yang dibuat dari template tersebut",
      "E": "Mencegah VM induk termodifikasi secara tidak sengaja sekaligus mempercepat proses cloning banyak VM baru yang konsisten"
    },
    "jawaban": "E",
    "pembahasan": "Template bersifat read-only sehingga aman dari perubahan tidak sengaja dan berfungsi sebagai cetakan dasar (golden image) untuk melakukan cloning VM baru dengan cepat dan konsisten."
  },
  {
    "id": 70,
    "level": "Mudah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Jenis antarmuka bus penyimpanan yang direkomendasikan saat melampirkan disk image hasil impor pada pembuatan template VM cloud-init di Proxmox demi performa I/O terbaik adalah...",
    "opsi": {
      "A": "IDE",
      "B": "Floppy",
      "C": "USB 1.1",
      "D": "Parallel Port",
      "E": "SCSI (dengan controller VirtIO SCSI)"
    },
    "jawaban": "E",
    "pembahasan": "Penggunaan bus SCSI dengan controller VirtIO SCSI memberikan performa disk I/O yang jauh lebih cepat serta mendukung fitur modern seperti TRIM/discard dibandingkan IDE atau SATA."
  },
  {
    "id": 71,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "Sebuah startup teknologi finansial sedang mengembangkan platform layanan pembayaran digital yang memiliki dua fase operasional. Pada fase pertama (uji coba publik), jumlah pengguna aktif harian masih berkisar 500 orang dengan beban transaksi ringan, namun tim pengembang membutuhkan akses penuh untuk memasang daemon antrean pesan khusus serta mengonfigurasi firewall tingkat sistem operasi. Pada fase kedua (peluncuran nasional), trafik diprediksi melonjak drastis pada jam-jam makan siang dan akhir bulan, sementara pada malam hari trafik turun hingga 80%.",
    "pertanyaan": "Berdasarkan narasi di atas, jenis layanan hosting yang paling efisien dari sisi biaya sekaligus memenuhi kebutuhan teknis tim pengembang pada fase pertama adalah...",
    "opsi": {
      "A": "Shared Hosting paket pemula karena dilengkapi panel kontrol cPanel yang mempermudah pengelolaan berkas HTML tanpa perlu memahami baris perintah Linux",
      "B": "Managed Static Hosting karena mampu menyajikan aset gambar dan skrip JavaScript melalui jaringan CDN global tanpa memerlukan konfigurasi sistem operasi",
      "C": "Dedicated Server dual-prosesor kelas enterprise karena menjamin isolasi perangkat keras fisik meskipun sebagian besar kapasitas komputasinya belum terpakai",
      "D": "Virtual Private Server (VPS) karena memberikan akses root penuh untuk memasang layanan khusus dengan alokasi sumber daya terjamin dan biaya yang sesuai skala awal",
      "E": "Colocation Server dengan penyewaan satu rak penuh di pusat data agar tim pengembang dapat merakit sendiri arsitektur server fisik dari awal"
    },
    "jawaban": "D",
    "pembahasan": "Pada fase pertama, tim butuh akses root untuk memasang layanan khusus (yang tidak tersedia di Shared Hosting), sementara skalanya masih awal sehingga VPS jauh lebih hemat biaya dibanding Dedicated Server."
  },
  {
    "id": 72,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "Sebuah startup teknologi finansial sedang mengembangkan platform layanan pembayaran digital yang memiliki dua fase operasional. Pada fase pertama (uji coba publik), jumlah pengguna aktif harian masih berkisar 500 orang dengan beban transaksi ringan, namun tim pengembang membutuhkan akses penuh untuk memasang daemon antrean pesan khusus serta mengonfigurasi firewall tingkat sistem operasi. Pada fase kedua (peluncuran nasional), trafik diprediksi melonjak drastis pada jam-jam makan siang dan akhir bulan, sementara pada malam hari trafik turun hingga 80%.",
    "pertanyaan": "Mengacu pada skenario fase kedua dalam narasi di atas, jika tim infrastruktur ingin menghindari pemborosan biaya saat trafik turun di malam hari sekaligus mencegah server tumbang saat lonjakan jam sibuk, strategi migrasi arsitektur yang paling tepat adalah...",
    "opsi": {
      "A": "Mempertahankan satu unit server fisik tunggal dan melakukan penggantian keping RAM secara manual setiap kali menjelang jam makan siang",
      "B": "Beralih ke arsitektur Cloud Hosting dengan fitur auto-scaling berbasis klaster agar kapasitas komputasi bertambah dan menyusut secara dinamis mengikuti beban trafik",
      "C": "Memindahkan seluruh aplikasi pembayaran ke layanan Shared Hosting bersama ribuan situs web lain agar beban pemrosesan dibagi rata secara otomatis",
      "D": "Menonaktifkan pencatatan transaksi basis data pada jam makan siang sehingga beban CPU pada satu mesin virtual tetap berada di bawah ambang batas",
      "E": "Membeli sepuluh unit komputer pribadi untuk diletakkan di kantor startup dan menghubungkannya menggunakan koneksi internet rumahan ber-IP dinamis"
    },
    "jawaban": "B",
    "pembahasan": "Karakteristik trafik yang sangat fluktuatif (lonjakan ekstrem di jam tertentu dan turun drastis di malam hari) paling ideal ditangani oleh Cloud Hosting yang mendukung auto-scaling horizontal/vertikal."
  },
  {
    "id": 73,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Seorang administrator membandingkan dua penawaran layanan hosting untuk aplikasi sistem informasi akademik kampus dengan 15.000 mahasiswa aktif. Paket X menawarkan Shared Hosting 'Unlimited Storage & Bandwidth' seharga Rp150.000/bulan, sedangkan Paket Y menawarkan VPS dengan 4 vCPU, 8 GB RAM, dan NVMe 160 GB seharga Rp600.000/bulan. Analisis teknis yang paling akurat mengapa Paket X berisiko tinggi bagi aplikasi tersebut adalah...",
    "opsi": {
      "A": "Layanan Shared Hosting tidak mengizinkan pemasangan sertifikat keamanan HTTPS sehingga seluruh data login mahasiswa dikirim dalam bentuk teks terbuka",
      "B": "Shared Hosting sama sekali tidak mendukung penggunaan bahasa pemrograman PHP maupun sistem manajemen basis data relasional seperti MySQL atau PostgreSQL",
      "C": "Paket Shared Hosting mewajibkan administrator kampus untuk mengompilasi ulang kernel Linux setiap kali ada mahasiswa baru yang mendaftar",
      "D": "Kapasitas penyimpanan NVMe pada VPS hanya mampu menyimpan berkas teks statis dan tidak dapat digunakan untuk menampung indeks tabel basis data",
      "E": "Istilah 'Unlimited' pada Shared Hosting tetap tunduk pada batasan ketat alokasi CPU, RAM, dan jumlah proses bersamaan (Entry Processes) yang mudah terlampaui saat pengisian KRS serentak"
    },
    "jawaban": "E",
    "pembahasan": "Klaim 'Unlimited' di Shared Hosting hanya merujuk pada ruang penyimpanan/bandwidth secara wajar, tetapi tetap dibatasi ketat oleh LVE/cgroups (CPU, RAM, IOPS, Entry Processes) yang akan kolaps saat diakses ribuan mahasiswa bersamaan."
  },
  {
    "id": 74,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Perbedaan mendasar antara arsitektur Dedicated Server dengan Bare Metal Cloud modern dalam hal penyediaan (provisioning) dan siklus hidup infrastruktur terletak pada...",
    "opsi": {
      "A": "Dedicated Server menggunakan teknologi virtualisasi kontainer ringan, sedangkan Bare Metal Cloud menggunakan sistem operasi tunggal tanpa akses jaringan",
      "B": "Dedicated Server konvensional umumnya membutuhkan waktu penyiapan manual yang lebih lama dan kontrak bulanan, sedangkan Bare Metal Cloud menyediakan server fisik tanpa hypervisor secara otomatis via API dengan skema bayar per jam",
      "C": "Dedicated Server tidak memiliki antarmuka kartu jaringan fisik, sedangkan Bare Metal Cloud hanya dapat diakses menggunakan konsol serial lokal",
      "D": "Bare Metal Cloud mengharuskan penyewa berbagi satu sistem operasi induk dengan penyewa lain, sedangkan Dedicated Server memisahkan sistem operasi menggunakan Docker",
      "E": "Dedicated Server hanya tersedia untuk sistem operasi berbasis Windows, sedangkan Bare Metal Cloud eksklusif mendukung distribusi Linux berbasis Debian"
    },
    "jawaban": "B",
    "pembahasan": "Baik Dedicated Server maupun Bare Metal Cloud sama-sama menyediakan perangkat keras fisik tanpa lapisan hypervisor, namun Bare Metal Cloud mengadopsi otomasi provisioning cepat dan penagihan elastis ala cloud."
  },
  {
    "id": 75,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah agensi digital mengelola 45 situs web profil perusahaan klien dengan trafik rendah hingga menengah. Daripada menyewa 45 akun Shared Hosting terpisah, administrator menyewa satu VPS bertenaga besar dan memasang control panel hosting seperti HestiaCP. Keuntungan utama pendekatan ini adalah...",
    "opsi": {
      "A": "Administrator dapat mengisolasi sumber daya antar situs dalam satu lingkungan terkendali, mengelola seluruh domain secara terpusat, serta menekan biaya operasional per klien",
      "B": "Setiap situs klien otomatis mendapatkan satu unit server fisik terpisah di pusat data tanpa perlu melakukan konfigurasi virtual host sama sekali",
      "C": "Seluruh situs web klien akan memiliki alamat MAC fisik yang identik sehingga tidak memerlukan catatan DNS pada domain masing-masing",
      "D": "Beban pemrosesan basis data seluruh situs klien akan ditanggung sepenuhnya oleh komputer pribadi milik masing-masing pemilik perusahaan",
      "E": "Administrator tidak lagi memerlukan perlindungan keamanan maupun pembaruan sistem operasi karena VPS kebal terhadap serangan siber"
    },
    "jawaban": "A",
    "pembahasan": "Mengonsolidasikan banyak situs ringan ke dalam satu VPS dengan control panel memberikan kendali penuh atas konfigurasi server, isolasi akun yang lebih rapi, dan efisiensi biaya per situs."
  },
  {
    "id": 76,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Dalam konteks pengelolaan server hosting, perbedaan tanggung jawab antara layanan 'Unmanaged VPS' dan 'Managed VPS' yang perlu dipertimbangkan perusahaan sebelum membeli adalah...",
    "opsi": {
      "A": "Pada Unmanaged VPS, penyedia hanya menjamin ketersediaan infrastruktur fisik dan jaringan sementara instalasi, keamanan, serta backup OS ditangani penyewa; pada Managed VPS, tugas administrasi OS dan pemeliharaan rutin turut ditangani tim penyedia",
      "B": "Pada Unmanaged VPS, penyewa tidak diberikan akses root maupun SSH; sedangkan pada Managed VPS, penyewa diwajibkan datang langsung ke pusat data untuk mengganti komponen yang rusak",
      "C": "Unmanaged VPS hanya menyediakan penyimpanan berbasis cakram magnetik HDD, sedangkan Managed VPS secara otomatis mengubah seluruh kode aplikasi menjadi bahasa mesin",
      "D": "Managed VPS melarang pemasangan aplikasi berbasis web di atas port 80 dan 443, sementara Unmanaged VPS membebaskan seluruh penggunaan port tanpa batasan",
      "E": "Pada Unmanaged VPS, alamat IP publik berubah setiap jam secara acak, sedangkan pada Managed VPS alamat IP privat dapat diakses langsung dari internet tanpa aturan NAT"
    },
    "jawaban": "A",
    "pembahasan": "Unmanaged VPS menyerahkan pengelolaan perangkat lunak dan OS sepenuhnya kepada klien (membutuhkan keahlian sysadmin), sedangkan Managed VPS mencakup dukungan teknis pengelolaan OS, patching, dan pemantauan dari provider."
  },
  {
    "id": 77,
    "level": "Menengah",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah portal berita lokal mengalami serangan Distributed Denial of Service (DDoS) ringan dan lonjakan pembaca akibat berita viral. Jika portal tersebut masih menggunakan Shared Hosting murah, tindakan pertama yang paling mungkin dilakukan oleh penyedia hosting terhadap akun tersebut adalah...",
    "opsi": {
      "A": "Melakukan suspensi sementara (account suspension) atau pembatasan lalu lintas pada akun tersebut guna melindungi stabilitas pengguna lain di server fisik yang sama",
      "B": "Menambahkan kapasitas prosesor dan memori secara gratis tanpa batas waktu hingga serangan mereda sepenuhnya",
      "C": "Memindahkan seluruh pelanggan lain di dalam server tersebut ke pusat data negara lain dalam waktu kurang dari satu detik",
      "D": "Mengubah nama domain portal berita tersebut secara sepihak agar tidak lagi dapat ditemukan oleh mesin pencari",
      "E": "Menyerahkan kendali akses root seluruh mesin fisik kepada pemilik portal berita agar dapat memblokir serangan sendiri"
    },
    "jawaban": "A",
    "pembahasan": "Pada lingkungan Shared Hosting, penyedia akan segera melakukan suspensi atau throttling pada akun yang mengalami lonjakan trafik ekstrem atau serangan DDoS demi menyelamatkan ratusan akun lain di server yang sama."
  },
  {
    "id": 78,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "Seorang pengembang aplikasi mandiri memutuskan untuk menghosting sistem ERP internal perusahaannya menggunakan sebuah komputer rakitan (PC) yang diletakkan di ruang kerja kantor. Ia berlangganan paket internet rumahan berkecepatan 100 Mbps dengan skema IP dinamis, menggunakan UPS berkapasitas kecil yang hanya bertahan 15 menit saat listrik padam, serta belum mengonfigurasi sistem pencadangan otomatis ke lokasi luar kantor (off-site backup).",
    "pertanyaan": "Berdasarkan kondisi infrastruktur pada narasi di atas, kendala teknis utama yang akan langsung menyebabkan aplikasi tidak dapat diakses dari luar kantor setelah modem internet mengalami restart otomatis setiap 24 jam adalah...",
    "opsi": {
      "A": "Sistem operasi Linux pada PC rakitan akan menghapus seluruh tabel routing jaringan setiap kali antarmuka kabel LAN kehilangan sinyal",
      "B": "Kapasitas UPS sebesar 15 menit tidak mampu menyuplai tegangan listrik yang dibutuhkan oleh kartu jaringan Gigabit Ethernet",
      "C": "Alamat IP publik yang diberikan oleh ISP berubah (dinamis) sehingga catatan A Record pada DNS publik tidak lagi mengarah ke server kantor tersebut",
      "D": "Kecepatan internet 100 Mbps hanya mendukung protokol pengiriman email SMTP dan memblokir seluruh paket HTTP masuk",
      "E": "Komputer rakitan tidak memiliki modul kriptografi perangkat keras untuk memvalidasi sertifikat SSL/TLS dari peramban klien"
    },
    "jawaban": "C",
    "pembahasan": "Koneksi internet rumahan umumnya menggunakan IP publik dinamis yang berubah saat sesi PPPoE/modem terputus atau restart, menyebabkan domain di DNS menunjuk ke alamat IP lama yang salah."
  },
  {
    "id": 79,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "Seorang pengembang aplikasi mandiri memutuskan untuk menghosting sistem ERP internal perusahaannya menggunakan sebuah komputer rakitan (PC) yang diletakkan di ruang kerja kantor. Ia berlangganan paket internet rumahan berkecepatan 100 Mbps dengan skema IP dinamis, menggunakan UPS berkapasitas kecil yang hanya bertahan 15 menit saat listrik padam, serta belum mengonfigurasi sistem pencadangan otomatis ke lokasi luar kantor (off-site backup).",
    "pertanyaan": "Apabila terjadi pemadaman listrik wilayah selama 3 jam di lokasi kantor pada skenario di atas, kombinasi risiko paling fatal yang mengancam keberlangsungan data sistem ERP tersebut adalah...",
    "opsi": {
      "A": "Sertifikat SSL domain akan otomatis tercabut oleh otoritas sertifikat karena server tidak merespons paket ping selama lebih dari satu jam",
      "B": "Server mati mendadak setelah baterai UPS habis yang berpotensi merusak integritas sistem berkas/basis data tanpa adanya cadangan data di lokasi terpisah",
      "C": "Penyedia layanan internet akan secara permanen memblokir alamat MAC router kantor karena dianggap melakukan aktivitas spam",
      "D": "Kapasitas ruang penyimpanan SSD di dalam komputer rakitan akan menyusut secara fisik akibat penurunan suhu ruangan kerja",
      "E": "Seluruh pengguna aplikasi di internet akan otomatis dialihkan ke halaman konfigurasi router lokal milik kantor tersebut"
    },
    "jawaban": "B",
    "pembahasan": "Ketika UPS habis saat pemadaman 3 jam, komputer akan mati mendadak (hard shutdown) yang berisiko menyebabkan korupsi data (data corruption) pada database, dan ketiadaan off-site backup membuat pemulihan sangat sulit."
  },
  {
    "id": 80,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dalam membandingkan kelayakan antara membangun server mandiri di kantor dengan menyewa layanan di pusat data profesional, konsep 'Tier' (seperti Tier III pada standar Uptime Institute) di datacenter mengacu pada...",
    "opsi": {
      "A": "Klasifikasi tingkat redundansi infrastruktur kelistrikan, sistem pendingin, dan jalur jaringan yang menentukan jaminan waktu aktif (uptime) pusat data",
      "B": "Tingkatan kecepatan pemrosesan aplikasi JavaScript pada sisi klien ketika membuka halaman web dinamis",
      "C": "Jumlah maksimal nama domain tingkat atas (TLD) yang diperbolehkan untuk didaftarkan dalam satu akun pelanggan",
      "D": "Kategori lisensi perangkat lunak open source yang membatasi jumlah pengguna simultan pada web server Nginx",
      "E": "Urutan prioritas pemblokiran alamat IP pada tabel firewall iptables ketika terjadi pemindaian port"
    },
    "jawaban": "A",
    "pembahasan": "Standar Tier datacenter mengukur tingkat redundansi komponen pendukung (daya, pendingin, jalur distribusi) dan kemampuan pemeliharaan tanpa mematikan sistem (concurrently maintainable pada Tier III)."
  },
  {
    "id": 81,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Koneksi internet rumahan dengan label kecepatan '100 Mbps' sering kali mengecoh pemula yang ingin menjadikannya server web karena sifat koneksi tersebut umumnya asimetris, yang berarti...",
    "opsi": {
      "A": "Kecepatan koneksi akan meningkat dua kali lipat secara otomatis apabila komputer server dimatikan pada akhir pekan",
      "B": "Koneksi tersebut hanya dapat digunakan untuk mengunduh berkas pada siang hari dan mengunggah berkas pada malam hari",
      "C": "Paket data yang dikirimkan dari server ke klien tidak menggunakan protokol TCP melainkan dialihkan seluruhnya ke protokol UDP",
      "D": "Setiap perangkat yang terhubung ke jaringan rumah wajib menggunakan alamat IPv6 tanpa dukungan translasi ke IPv4",
      "E": "Kecepatan unggah (upload) jauh lebih kecil dibandingkan kecepatan unduh (download), padahal server lebih banyak mengirimkan data (upload) ke pengunjung"
    },
    "jawaban": "E",
    "pembahasan": "Bagi sebuah server web, mengirim halaman dan aset ke pengunjung adalah lalu lintas unggah (upload) dari sisi jaringan server. Koneksi rumahan asimetris (misal 100 Mbps download / 10 Mbps upload) akan cepat mengalami bottleneck."
  },
  {
    "id": 82,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Jika sebuah penyedia layanan web hosting menjanjikan SLA uptime sebesar 99,9% dalam satu bulan (asumsi 30 hari = 43.200 menit), maka batas toleransi maksimal waktu henti (downtime) yang masih sesuai dengan kesepakatan SLA tersebut adalah sekitar...",
    "opsi": {
      "A": "24 jam dalam sebulan",
      "B": "4,32 jam dalam sebulan",
      "C": "7,2 jam dalam sebulan",
      "D": "43,2 menit dalam sebulan",
      "E": "432 menit dalam sebulan"
    },
    "jawaban": "D",
    "pembahasan": "Downtime yang diizinkan = 0,1% dari 43.200 menit = 0,001 x 43.200 = 43,2 menit dalam satu bulan."
  },
  {
    "id": 83,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dari aspek keamanan fisik, mengapa penempatan server produksi di ruang kerja kantor biasa memiliki tingkat kerentanan lebih tinggi dibandingkan pusat data profesional?",
    "opsi": {
      "A": "Karena ketiadaan kontrol akses biometrik, pengawasan CCTV terpusat 24/7, serta perlindungan terhadap akses fisik tidak sah oleh pihak luar atau staf non-teknis",
      "B": "Karena sistem operasi Linux tidak dapat menjalankan layanan firewall ketika terpasang di dalam ruangan ber-AC standar",
      "C": "Karena kabel jaringan UTP kategori 6 akan mengalami penurunan tegangan listrik jika dipasang di gedung perkantoran bertingkat",
      "D": "Karena alamat IP lokal di jaringan kantor secara otomatis disiarkan ke seluruh mesin pencari publik tanpa persetujuan administrator",
      "E": "Karena perangkat keras server di ruang kantor tidak dapat dipasangi modul memori ECC (Error-Correcting Code)"
    },
    "jawaban": "A",
    "pembahasan": "Datacenter menerapkan keamanan fisik berlapis (akses biometrik, mantrap, penjagaan 24/7, CCTV), sedangkan PC di ruang kantor rentan tersentuh, tercabut kabelnya, atau diakses secara fisik oleh orang yang tidak berwenang."
  },
  {
    "id": 84,
    "level": "Menengah",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Selain alasan infrastruktur listrik dan jaringan, alasan utama penyedia Internet Service Provider (ISP) paket rumahan sering melarang pelanggannya menjalankan server publik (web/mail server) di rumah adalah...",
    "opsi": {
      "A": "Sistem DNS global menolak menjawab permintaan resolusi nama domain yang berasal dari rentang alamat IP residensial",
      "B": "Perangkat router ONT rumahan tidak memiliki tabel ARP untuk menerjemahkan alamat IP menjadi alamat MAC perangkat lokal",
      "C": "Kabel serat optik yang masuk ke rumah pelanggan hanya dirancang untuk mengalirkan data satu arah dari pusat menuju pelanggan",
      "D": "Protokol HTTP/2 hanya dapat dienkripsi apabila melewati perangkat keras firewall buatan penyedia layanan cloud",
      "E": "ISP memblokir port standar layanan (seperti port 80, 443, dan 25) pada paket residensial untuk mencegah penyalahgunaan bandwidth dan pengiriman spam dari IP dinamis"
    },
    "jawaban": "E",
    "pembahasan": "Banyak ISP memblokir port inbound 80, 443, dan 25 pada paket internet rumahan (residensial) sesuai syarat layanan (ToS) guna mencegah server ilegal dan spam email dari rentang IP dinamis."
  },
  {
    "id": 85,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "Seorang administrator jaringan sedang mengelola server virtualisasi Proxmox VE yang menampung sebuah VM Debian 12 dengan ID 105. Ketika melakukan pembaruan konfigurasi antarmuka jaringan di dalam berkas `/etc/network/interfaces` milik VM 105, administrator salah mengetikkan parameter netmask dan gateway lalu menjalankan perintah `systemctl restart networking`. Akibatnya, sesi SSH ke VM 105 langsung terputus dan antarmuka noVNC di web GUI Proxmox gagal menampilkan layar karena layanan grafis tidak diaktifkan.",
    "pertanyaan": "Berdasarkan studi kasus di atas, apabila sebelum kejadian tersebut administrator telah mengeksekusi perintah `qm set 105 --serial0 socket --vga serial0`, langkah pemulihan paling cepat yang dapat dilakukan langsung dari shell node Proxmox adalah...",
    "opsi": {
      "A": "Memasang ulang paket hipervisor `pve-manager` pada host Proxmox agar tabel routing seluruh mesin virtual kembali ke pengaturan awal",
      "B": "Menghapus VM 105 menggunakan perintah `qm destroy 105` kemudian membuat ulang mesin virtual baru dari berkas ISO installer Debian",
      "C": "Mengubah alamat IP fisik jembatan `vmbr0` pada host Proxmox agar sama dengan kesalahan ketik netmask yang dibuat di dalam VM 105",
      "D": "Menjalankan perintah `qm terminal 105`, melakukan login ke konsol serial VM, memperbaiki berkas `/etc/network/interfaces`, lalu memulai ulang layanan jaringan",
      "E": "Menjalankan perintah `qm migrate 105` ke node lain dengan harapan kesalahan sintaks pada berkas konfigurasi VM otomatis diperbaiki saat migrasi"
    },
    "jawaban": "D",
    "pembahasan": "Dengan adanya serial console ('--serial0 socket --vga serial0'), administrator cukup mengetik 'qm terminal 105' di shell host Proxmox untuk mendapatkan akses prompt login VM tanpa memerlukan jaringan maupun tampilan grafis VNC."
  },
  {
    "id": 86,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "Seorang administrator jaringan sedang mengelola server virtualisasi Proxmox VE yang menampung sebuah VM Debian 12 dengan ID 105. Ketika melakukan pembaruan konfigurasi antarmuka jaringan di dalam berkas `/etc/network/interfaces` milik VM 105, administrator salah mengetikkan parameter netmask dan gateway lalu menjalankan perintah `systemctl restart networking`. Akibatnya, sesi SSH ke VM 105 langsung terputus dan antarmuka noVNC di web GUI Proxmox gagal menampilkan layar karena layanan grafis tidak diaktifkan.",
    "pertanyaan": "Jika pada kasus di atas VM 105 belum memiliki konfigurasi serial console sebelumnya dan baru saja ditambahkan perintah `qm set 105 --serial0 socket --vga serial0` saat VM sedang menyala (running), mengapa perintah `qm terminal 105` belum menampilkan output prompt login sebelum VM dilakukan hard reboot/reset?",
    "opsi": {
      "A": "Karena penambahan perangkat keras virtual baru (`--serial0` dan perubahan `--vga`) pada konfigurasi QEMU memerlukan siklus matikan dan nyalakan ulang (cold boot/stop-start) VM agar perangkat dikenali oleh kernel Linux tamu",
      "B": "Karena perintah `qm terminal` hanya dapat dijalankan apabila VM dalam keadaan mati total (stopped) dan seluruh disk dalam kondisi terlepas",
      "C": "Karena sistem operasi Debian 12 secara bawaan memblokir seluruh komunikasi melalui port serial virtual demi alasan keamanan kernel",
      "D": "Karena nomor ID VM 105 tidak diizinkan menggunakan antarmuka serial0 dan harus menggunakan nomor urut serial5",
      "E": "Karena layanan `sshd` di dalam host Proxmox harus dihapus terlebih dahulu sebelum membuka konsol serial mesin virtual"
    },
    "jawaban": "A",
    "pembahasan": "Dalam Proxmox (QEMU/KVM), perubahan perangkat keras virtual seperti tipe VGA atau penambahan port serial0 ditampilkan berwarna oranye sebagai 'pending change' dan baru aktif setelah VM di-stop lalu di-start kembali (bukan sekadar reboot dari dalam OS tamu)."
  },
  {
    "id": 87,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Perbedaan teknis antara opsi `--vga serial0` dengan `--vga std` atau `--vga virtio` pada konfigurasi VM Proxmox terletak pada...",
    "opsi": {
      "A": "Opsi `--vga std` memutus seluruh komunikasi jaringan VM sedangkan `--vga serial0` mengaktifkan jembatan jaringan nirkabel",
      "B": "Opsi `--vga serial0` mengaktifkan akselerasi perangkat keras GPU fisik untuk menjalankan rendering video resolusi 4K di dalam VM",
      "C": "Opsi `--vga serial0` hanya dapat digunakan pada sistem operasi tamu berbasis Windows Server dengan antarmuka Desktop Experience",
      "D": "Opsi `--vga serial0` menonaktifkan emulasi kartu grafis konvensional dan mengarahkan seluruh output konsol teks langsung ke port serial pertama agar ringan dan kompatibel dengan konsol berbasis teks seperti xterm.js atau `qm terminal`",
      "E": "Opsi `--vga serial0` otomatis menghapus partisi swap pada disk virtual setiap kali VM melakukan proses mulai ulang"
    },
    "jawaban": "D",
    "pembahasan": "Pengaturan '--vga serial0' menggantikan kartu grafis emulasi (std/virtio) dengan tampilan konsol serial murni, yang sangat cocok untuk cloud image server dan akses CLI via xterm.js atau qm terminal."
  },
  {
    "id": 88,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Perhatikan rangkaian perintah berikut pada terminal host Proxmox:\n1. `qm create 9000 --name debian12-tpl --memory 2048 --net0 virtio,bridge=vmbr0`\n2. `qm importdisk 9000 debian-12-generic-amd64.qcow2 local-lvm`\n3. `qm set 9000 --scsihw virtio-scsi-pci --scsi0 local-lvm:vm-9000-disk-0`\n4. `qm set 9000 --ide2 local-lvm:cloudinit`\nFungsi spesifik dari perintah baris ke-4 (`--ide2 local-lvm:cloudinit`) adalah...",
    "opsi": {
      "A": "Mengunduh berkas ISO installer Debian 12 terbaru dari repositori cermin resmi ke dalam penyimpanan local-lvm",
      "B": "Memasang drive CD-ROM virtual khusus yang berisi data konfigurasi cloud-init (user-data, meta-data, network-config) agar dapat dibaca oleh VM saat booting",
      "C": "Mengubah seluruh kapasitas ruang penyimpanan local-lvm menjadi partisi swap untuk mempercepat kinerja memori VM",
      "D": "Menghapus seluruh konfigurasi kartu jaringan virtio dan menggantinya dengan antarmuka jaringan berbasis IDE",
      "E": "Melakukan pencadangan penuh mesin virtual ID 9000 ke dalam penyimpanan eksternal berformat qcow2"
    },
    "jawaban": "B",
    "pembahasan": "Cloud-init di Proxmox bekerja dengan melampirkan sebuah drive virtual (biasanya pada bus ide2) yang menyimulasikan media CD-ROM berisi berkas konfigurasi NoCloud datasource."
  },
  {
    "id": 89,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Setelah menjalankan perintah `qm importdisk 100 debian-12-generic-amd64.qcow2 local-lvm`, status disk tersebut di antarmuka perangkat keras VM 100 awalnya muncul sebagai 'Unused Disk 0'. Agar sistem operasi di dalam disk tersebut dapat melakukan booting dengan benar, dua langkah konfigurasi lanjutan yang wajib dilakukan adalah...",
    "opsi": {
      "A": "Menghapus kartu jaringan `net0` dan menonaktifkan opsi QEMU Guest Agent pada tab Options VM",
      "B": "Mengubah format disk kembali menjadi berkas ISO dan mengaktifkan fitur PXE network boot pada urutan pertama",
      "C": "Melampirkan (attach) disk tersebut ke bus penyimpanan (seperti `scsi0`) dan mengatur urutan booting (`boot order`) agar mengutamakan disk tersebut",
      "D": "Menjalankan perintah `qm unlock 100` berulang kali dan mengurangi kapasitas memori RAM menjadi 128 MB",
      "E": "Memindahkan disk ke penyimpanan ISO image lalu menghubungkannya ke port USB virtual milik host Proxmox"
    },
    "jawaban": "C",
    "pembahasan": "Disk yang baru diimpor berstatus 'Unused' dan belum terhubung ke controller VM. Administrator harus memasangnya ke bus disk (misal scsi0) lalu mengaktifkannya di bagian Boot Order."
  },
  {
    "id": 90,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Ketika administrator menjalankan perintah `qm terminal 105` pada Proxmox dan layar terminal hanya tampak kosong (blank) tanpa menampilkan teks login apa pun meskipun VM sudah menyala penuh, tindakan sederhana yang biasanya langsung memunculkan prompt login adalah...",
    "opsi": {
      "A": "Menekan kombinasi tombol Ctrl+Alt+Del untuk memaksa mesin virtual melakukan restart penuh",
      "B": "Menekan tombol Enter satu atau dua kali pada papan ketik untuk memicu pengiriman ulang prompt getty dari konsol serial VM",
      "C": "Mencabut kabel jaringan utama pada server fisik Proxmox agar lalu lintas dialihkan ke port serial",
      "D": "Mengetikkan perintah `reboot -f` secara buta dengan harapan perintah diterima oleh BIOS host Proxmox",
      "E": "Menunggu selama tepat 60 menit hingga sistem operasi tamu otomatis menampilkan layar login grafis"
    },
    "jawaban": "B",
    "pembahasan": "Karena proses boot kernel VM sudah selesai sebelum sesi 'qm terminal' dibuka, prompt login sudah tercetak sebelumnya. Menekan tombol Enter memicu daemon serial-getty mengirimkan prompt login baru ke layar."
  },
  {
    "id": 91,
    "level": "Menengah",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur jaringan virtual Proxmox VE, antarmuka `vmbr0` berperan sebagai Linux Bridge. Fungsi utama jembatan jaringan virtual ini bagi beberapa VM yang terhubung ke dalamnya adalah...",
    "opsi": {
      "A": "Berfungsi sebagai server DNS publik yang menerjemahkan seluruh nama domain internet tanpa memerlukan koneksi ke luar",
      "B": "Berfungsi layaknya switch virtual layer 2 yang menghubungkan antarmuka jaringan virtual masing-masing VM ke kartu jaringan fisik host maupun antar-VM secara internal",
      "C": "Berfungsi sebagai firewall aplikasi web (WAF) yang secara otomatis memblokir serangan injeksi SQL pada setiap VM",
      "D": "Berfungsi sebagai media penyimpanan terdistribusi yang menyinkronkan berkas sistem operasi antar node cluster",
      "E": "Berfungsi sebagai protokol enkripsi terowongan VPN yang menggantikan peran WireGuard maupun OpenVPN"
    },
    "jawaban": "B",
    "pembahasan": "Linux Bridge (vmbr0) bekerja di lapisan data link (Layer 2) sebagai switch virtual yang meneruskan frame Ethernet antar VM yang terhubung ke bridge tersebut serta ke antarmuka fisik yang di-bridge."
  },
  {
    "id": 92,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "Sebuah lembaga pendidikan memiliki satu alamat IP publik statis (`203.0.113.50`) dan mengoperasikan tiga layanan web pada mesin virtual terpisah di jaringan internal: Portal Akademik (`siakad.kampus.ac.id` pada `10.10.10.21`), E-Learning Moodle (`lms.kampus.ac.id` pada `10.10.10.22`), dan Perpustakaan Digital (`lib.kampus.ac.id` pada `10.10.10.23`). Seluruh layanan internal tersebut berjalan menggunakan web server Apache pada port 80, sementara di depan jaringan dipasang satu VM Nginx Reverse Proxy (`10.10.10.10`).",
    "pertanyaan": "Berdasarkan arsitektur pada narasi di atas, apabila ketiga domain (`siakad`, `lms`, dan `lib`) sudah diarahkan ke IP publik `203.0.113.50` di DNS publik, konfigurasi minimum yang harus disiapkan pada VM Nginx Reverse Proxy (`10.10.10.10`) agar setiap domain mengarah ke VM backend yang tepat adalah...",
    "opsi": {
      "A": "Mengubah port layanan Apache pada ketiga VM backend menjadi port 8081, 8082, dan 8083 lalu membuka ketiga port tersebut langsung di firewall router utama",
      "B": "Membuat tiga blok `server { ... }` terpisah pada port 80 dengan nilai `server_name` sesuai masing-masing domain dan `proxy_pass` menuju alamat IP privat VM backend terkait",
      "C": "Memasang tiga buah kartu jaringan fisik tambahan pada VM Nginx dan memberikan satu alamat IP publik berbeda untuk masing-masing kartu jaringan tersebut",
      "D": "Menggabungkan seluruh kode sumber aplikasi SIAKAD, Moodle, dan Perpustakaan Digital ke dalam satu direktori `/var/www/html` di dalam VM Nginx",
      "E": "Mengonfigurasi satu blok `server` tunggal dengan tiga baris `proxy_pass` berurutan di dalam satu blok `location /` tanpa menggunakan direktif `server_name`"
    },
    "jawaban": "B",
    "pembahasan": "Nginx membedakan permintaan berdasarkan nilai 'server_name' yang cocok dengan HTTP Host header. Dengan membuat tiga blok server terpisah untuk masing-masing domain, setiap domain diteruskan ke IP backend yang sesuai."
  },
  {
    "id": 93,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "Sebuah lembaga pendidikan memiliki satu alamat IP publik statis (`203.0.113.50`) dan mengoperasikan tiga layanan web pada mesin virtual terpisah di jaringan internal: Portal Akademik (`siakad.kampus.ac.id` pada `10.10.10.21`), E-Learning Moodle (`lms.kampus.ac.id` pada `10.10.10.22`), dan Perpustakaan Digital (`lib.kampus.ac.id` pada `10.10.10.23`). Seluruh layanan internal tersebut berjalan menggunakan web server Apache pada port 80, sementara di depan jaringan dipasang satu VM Nginx Reverse Proxy (`10.10.10.10`).",
    "pertanyaan": "Pada skenario lembaga pendidikan di atas, sebuah masalah muncul pada aplikasi E-Learning Moodle (`lms.kampus.ac.id`): ketika pengguna berhasil login melalui HTTPS di Nginx Reverse Proxy, aplikasi Moodle malah mengarahkan ulang (redirect) peramban pengguna ke alamat `http://10.10.10.22` yang tidak dapat diakses dari internet. Penyebab paling umum dari perilaku ini adalah...",
    "opsi": {
      "A": "Sertifikat SSL/TLS yang terpasang pada Nginx Reverse Proxy hanya dapat mengenkripsi halaman login dan otomatis mematikan enkripsi setelah login berhasil",
      "B": "Kapasitas ruang penyimpanan pada VM Perpustakaan Digital (`10.10.10.23`) sudah penuh sehingga memengaruhi tabel sesi milik VM Moodle",
      "C": "Protokol DNS tidak mengizinkan penggunaan subdomain dengan panjang lebih dari tiga huruf seperti kata `lms` pada domain akademik",
      "D": "Nginx Reverse Proxy tidak meneruskan header HTTP asli seperti `Host`, `X-Forwarded-Proto`, dan `X-Forwarded-For` sehingga backend mengira akses berasal langsung dari alamat IP privatnya melalui HTTP biasa",
      "E": "Aturan port forwarding pada router utama hanya meneruskan paket data dengan ukuran di bawah 512 byte"
    },
    "jawaban": "D",
    "pembahasan": "Jika Nginx tidak mengirimkan header 'Host' dan 'X-Forwarded-Proto' (https), server aplikasi backend melihat permintaan datang ke IP internalnya (10.10.10.22) via HTTP dan menyusun URL redirect menggunakan alamat internal tersebut."
  },
  {
    "id": 94,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Perbedaan prinsip kerja mendasar antara 'Forward Proxy' (seperti Squid Proxy pada jaringan sekolah/kantor) dengan 'Reverse Proxy' (seperti Nginx di depan web server) terletak pada...",
    "opsi": {
      "A": "Forward Proxy tidak memerlukan konfigurasi alamat IP untuk beroperasi, sedangkan Reverse Proxy memerlukan minimal lima alamat IP publik",
      "B": "Forward Proxy hanya bekerja pada protokol email SMTP dan POP3, sedangkan Reverse Proxy hanya bekerja pada protokol transfer berkas FTP",
      "C": "Forward Proxy selalu mengenkripsi seluruh lalu lintas jaringan menggunakan protokol WireGuard, sedangkan Reverse Proxy tidak mendukung enkripsi SSL/TLS",
      "D": "Forward Proxy hanya dapat dipasang pada sistem operasi Windows Server, sedangkan Reverse Proxy hanya dapat dijalankan pada kernel BSD",
      "E": "Forward Proxy bertindak mewakili sisi klien (pengguna internal) saat mengakses server di internet, sedangkan Reverse Proxy bertindak mewakili sisi server (backend) saat menerima permintaan dari klien di internet"
    },
    "jawaban": "E",
    "pembahasan": "Forward proxy melindungi/mengatur identitas klien keluar ke internet, sementara reverse proxy melindungi/mengatur distribusi permintaan masuk menuju server backend."
  },
  {
    "id": 95,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Dalam pengaturan Virtual Hosting berbasis nama (Name-based Virtual Hosting) pada web server atau reverse proxy, apa yang terjadi apabila seorang pengguna mengetikkan alamat IP publik server secara langsung di kolom URL browser (`http://203.0.113.50`) tanpa menggunakan nama domain?",
    "opsi": {
      "A": "Nginx akan otomatis meneruskan permintaan tersebut ke server DNS Google (`8.8.8.8`) untuk dicarikan nama domain yang paling mirip",
      "B": "Server akan membagi halaman dari seluruh virtual host secara bersamaan dalam bentuk layar terpisah (split screen) di peramban pengguna",
      "C": "Server otomatis melakukan pemindaian DNS balik (PTR lookup) dan menampilkan daftar seluruh nama domain rahasia yang ada di dalam server",
      "D": "Koneksi jaringan pada komputer pengguna akan langsung diputus secara permanen oleh penyedia layanan internet",
      "E": "Server akan melayani permintaan menggunakan blok `server` yang ditandai sebagai `default_server` atau blok `server` pertama yang dimuat pada port tersebut"
    },
    "jawaban": "E",
    "pembahasan": "Ketika header Host berisi alamat IP atau domain yang tidak cocok dengan 'server_name' mana pun, Nginx akan mengarahkannya ke blok server yang memiliki parameter 'default_server' (atau blok server urutan pertama jika tidak ada yang ditandai)."
  },
  {
    "id": 96,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Selain untuk melayani banyak domain pada satu IP publik, penerapan fitur 'HTTP Caching' pada server Reverse Proxy memberikan keuntungan signifikan bagi infrastruktur backend berupa...",
    "opsi": {
      "A": "Menghapus seluruh catatan transaksi pembelian pada basis data backend secara otomatis setiap 24 jam agar kapasitas disk tetap kosong",
      "B": "Menyimpan salinan konten statis (seperti gambar, CSS, dan JS) di memori/disk proxy sehingga permintaan berulang langsung dijawab oleh proxy tanpa membebani server aplikasi dan basis data backend",
      "C": "Mengubah seluruh halaman dinamis berbasis PHP dan Python menjadi dokumen PDF statis sebelum dikirimkan ke peramban pengguna",
      "D": "Menyinkronkan kata sandi seluruh pengguna ke dalam berkas konfigurasi terbuka agar proses autentikasi tidak memerlukan kueri basis data",
      "E": "Memblokir seluruh pengunjung yang menggunakan perangkat ponsel pintar agar beban bandwidth server tetap rendah"
    },
    "jawaban": "B",
    "pembahasan": "Reverse proxy caching menyimpan respons statis atau semi-statis sehingga dapat disajikan langsung kepada klien berikutnya dengan latensi sangat rendah dan mengurangi beban kerja backend."
  },
  {
    "id": 97,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah perusahaan ingin memisahkan layanan aplikasi web utama (`app.perusahaan.id`) dan layanan API (`app.perusahaan.id/api/`) yang berada pada satu domain yang sama namun dikelola oleh dua VM backend berbeda. Pada konfigurasi Nginx Reverse Proxy, pendekatan yang tepat untuk skenario ini adalah...",
    "opsi": {
      "A": "Mengubah seluruh permintaan ke jalur `/api/` menjadi kode status HTTP 404 agar klien mengaksesnya melalui protokol FTP",
      "B": "Mendaftarkan dua nama domain baru yang berbeda karena satu blok `server` pada Nginx hanya diizinkan memiliki satu buah direktif `proxy_pass`",
      "C": "Mengonfigurasi aturan port forwarding pada router agar jalur `/api/` diteruskan melalui protokol UDP sedangkan jalur `/` melalui protokol TCP",
      "D": "Memasang dua instans layanan Nginx yang berbeda pada port 80 secara bersamaan di dalam satu sistem operasi yang sama",
      "E": "Menggunakan dua blok `location` yang berbeda (`location /` dan `location /api/`) di dalam satu blok `server_name app.perusahaan.id;` dengan target `proxy_pass` ke masing-masing VM backend"
    },
    "jawaban": "E",
    "pembahasan": "Path-based routing pada Reverse Proxy dilakukan dengan mendefinisikan beberapa blok 'location' (seperti 'location /' dan 'location /api/') dalam satu blok 'server' yang sama."
  },
  {
    "id": 98,
    "level": "Menengah",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Manfaat dari sisi keamanan siber (security hardening) dengan menyembunyikan server aplikasi backend di balik Reverse Proxy adalah...",
    "opsi": {
      "A": "Seluruh paket jaringan yang melewati Reverse Proxy tidak lagi memerlukan aturan firewall pada host maupun jaringan internal",
      "B": "Aplikasi backend menjadi kebal sepenuhnya terhadap kerentanan injeksi SQL maupun kesalahan logika otorisasi pada kode program",
      "C": "Alamat IP asli dan topologi server backend tidak terekspos langsung ke internet publik, serta serangan berbasis HTTP yang tidak valid dapat disaring terlebih dahulu di lapisan proxy",
      "D": "Server backend dapat dijalankan menggunakan sistem operasi yang sudah kedaluwarsa tanpa pernah memerlukan pembaruan keamanan",
      "E": "Peramban klien tidak dapat melihat isi kode HTML maupun JavaScript yang dikirimkan oleh server aplikasi"
    },
    "jawaban": "C",
    "pembahasan": "Reverse proxy menyembunyikan identitas/IP server backend dari pemindaian langsung di internet dan menjadi titik pusat penerapan WAF, rate limiting, serta pemutusan koneksi tidak sah."
  },
  {
    "id": 99,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "Pada sebuah host Proxmox dengan IP publik `198.51.100.25` (antarmuka `vmbr0`) dan jaringan internal `10.10.10.0/24` (antarmuka `vmbr1`), administrator menjalankan dua layanan berikut:\n- VM Web Proxy (`10.10.10.10`) mendengarkan pada port TCP `80` dan `443`\n- VM Mail Server (`10.10.10.12`) mendengarkan pada port TCP `25` (SMTP) dan `587` (Submission)\nAdministrator telah menambahkan aturan DNAT pada rantai `PREROUTING`, namun pengujian akses dari internet ke port 80 dan 25 masih gagal (timed out).",
    "pertanyaan": "Mengacu pada kasus di atas, apabila aturan `PREROUTING` DNAT sudah benar tetapi paket tetap gagal diteruskan ke VM internal saat melintasi host Proxmox, pengaturan kernel Linux yang paling sering lupa diaktifkan pada host Proxmox adalah...",
    "opsi": {
      "A": "Layanan `dnsmasq` pada antarmuka publik `vmbr0` agar seluruh internet menggunakan host Proxmox sebagai resolver utama",
      "B": "Parameter `vm.swappiness=100` agar seluruh paket jaringan yang masuk terlebih dahulu disimpan ke dalam partisi swap disk",
      "C": "Parameter `net.ipv4.ip_forward=1` pada `/etc/sysctl.conf` sehingga kernel menolak meneruskan paket antar antarmuka jaringan (`vmbr0` ke `vmbr1`)",
      "D": "Penghapusan seluruh aturan `MASQUERADE` pada rantai `POSTROUTING` agar VM internal menggunakan alamat IP publik secara langsung",
      "E": "Pengaktifan fitur `ip_dynaddr=1` untuk mengubah alamat IP statis host Proxmox menjadi alamat IP dinamis setiap 5 menit"
    },
    "jawaban": "C",
    "pembahasan": "Agar mesin Linux dapat bertindak sebagai router yang meneruskan paket dari satu antarmuka (vmbr0) ke antarmuka lain (vmbr1), fitur IP Forwarding ('net.ipv4.ip_forward=1') wajib diaktifkan."
  },
  {
    "id": 100,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "Pada sebuah host Proxmox dengan IP publik `198.51.100.25` (antarmuka `vmbr0`) dan jaringan internal `10.10.10.0/24` (antarmuka `vmbr1`), administrator menjalankan dua layanan berikut:\n- VM Web Proxy (`10.10.10.10`) mendengarkan pada port TCP `80` dan `443`\n- VM Mail Server (`10.10.10.12`) mendengarkan pada port TCP `25` (SMTP) dan `587` (Submission)\nAdministrator telah menambahkan aturan DNAT pada rantai `PREROUTING`, namun pengujian akses dari internet ke port 80 dan 25 masih gagal (timed out).",
    "pertanyaan": "Penyebab kedua yang sering menggagalkan mekanisme Port Forwarding pada skenario di atas meskipun `ip_forward` sudah aktif dan aturan `PREROUTING` DNAT sudah terpasang adalah...",
    "opsi": {
      "A": "Tabel `filter` pada rantai `FORWARD` memiliki kebijakan default `DROP` tanpa aturan yang mengizinkan paket menuju `10.10.10.10` dan `10.10.10.12`, atau gateway pada VM belum diarahkan ke IP host Proxmox",
      "B": "Nomor port 25 dan 587 pada protokol TCP tidak diizinkan oleh standar RFC untuk melewati perangkat keras jembatan virtual Linux",
      "C": "Alamat IP `10.10.10.10` dan `10.10.10.12` berada pada subnet `/24` yang sama sehingga terjadi tabrakan alamat IP di tingkat layer 2",
      "D": "Perintah `iptables-save` belum dijalankan sehingga aturan DNAT yang baru dimasukkan tidak pernah diproses oleh kernel Linux",
      "E": "Layanan Nginx pada VM Web Proxy tidak mengizinkan penerimaan paket data yang berasal dari alamat IP publik kelas C"
    },
    "jawaban": "A",
    "pembahasan": "Setelah melalui PREROUTING (DNAT), paket yang ditujukan ke host lain akan melewati rantai FORWARD di tabel filter; jika kebijakan FORWARD adalah DROP tanpa izin eksplisit, atau VM tidak memakai Proxmox sebagai default gateway, paket balasan tidak akan kembali."
  },
  {
    "id": 101,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Seorang administrator ingin meneruskan akses SSH administrasi dari port non-standar `2222` pada IP publik `198.51.100.25` menuju port standar SSH `22` pada VM internal `10.10.10.15`. Sintaks perintah `iptables` yang paling tepat adalah...",
    "opsi": {
      "A": "iptables -t mangle -A FORWARD -p tcp -d 198.51.100.25 --dport 2222 -j REDIRECT --to-port 22",
      "B": "iptables -t nat -A POSTROUTING -p tcp -s 10.10.10.15 --sport 22 -j DNAT --to-destination 198.51.100.25:2222",
      "C": "iptables -t filter -A INPUT -p tcp -d 198.51.100.25 --dport 22 -j MASQUERADE --to-ports 2222",
      "D": "iptables -t nat -A PREROUTING -p udp -d 10.10.10.15 --dport 2222 -j SNAT --to-source 198.51.100.25:22",
      "E": "iptables -t nat -A PREROUTING -p tcp -d 198.51.100.25 --dport 2222 -j DNAT --to-destination 10.10.10.15:22"
    },
    "jawaban": "E",
    "pembahasan": "Port translation (PAT/DNAT) dari port publik 2222 ke port internal 22 menggunakan tabel nat, chain PREROUTING, protokol tcp, --dport 2222, dan target -j DNAT --to-destination 10.10.10.15:22."
  },
  {
    "id": 102,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Perbedaan fungsi antara target `-j DNAT` dengan target `-j REDIRECT` pada tabel `nat` iptables Linux adalah...",
    "opsi": {
      "A": "`DNAT` bersifat permanen setelah server di-reboot, sedangkan `REDIRECT` akan otomatis terhapus setiap 60 detik",
      "B": "`DNAT` hanya bekerja untuk paket berbasis protokol UDP, sedangkan `REDIRECT` khusus menangani paket protokol TCP dan ICMP",
      "C": "`DNAT` digunakan pada rantai `POSTROUTING` untuk lalu lintas keluar, sedangkan `REDIRECT` digunakan untuk memblokir serangan DDoS",
      "D": "`DNAT` mengubah isi muatan HTTP di lapisan aplikasi, sedangkan `REDIRECT` hanya mengubah alamat MAC pada lapisan data link",
      "E": "`DNAT` mengarahkan paket ke alamat IP dan port mesin lain di jaringan, sedangkan `REDIRECT` mengalihkan paket ke port berbeda di dalam mesin lokal (host itu sendiri)"
    },
    "jawaban": "E",
    "pembahasan": "Target DNAT menerjemahkan tujuan ke IP host target (misal VM internal), sedangkan REDIRECT adalah kasus khusus DNAT yang mengalihkan tujuan paket ke alamat IP antarmuka masuk mesin lokal itu sendiri."
  },
  {
    "id": 103,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Ketika klien dari jaringan internal (`10.10.10.50`) mencoba mengakses layanan web melalui nama domain publiknya (`www.vm1.net` yang mengarah ke IP publik host Proxmox `198.51.100.25`), koneksi sering kali gagal meskipun pengguna dari internet luar dapat mengaksesnya dengan lancar. Fenomena dalam administrasi jaringan ini dikenal sebagai masalah...",
    "opsi": {
      "A": "Split-Horizon DNS Poisoning",
      "B": "NAT Loopback / Hairpin NAT",
      "C": "ARP Cache Overflow",
      "D": "BGP Route Hijacking",
      "E": "MTU Path Discovery Blackhole"
    },
    "jawaban": "B",
    "pembahasan": "Hairpin NAT (NAT Loopback) terjadi ketika perangkat di jaringan internal mengakses IP publik milik gateway-nya sendiri untuk diteruskan kembali ke server internal di subnet yang sama, yang membutuhkan aturan SNAT/MASQUERADE tambahan atau DNS lokal."
  },
  {
    "id": 104,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Perhatikan perintah berikut: `iptables -t nat -L PREROUTING -n -v --line-numbers`. Penambahan opsi `--line-numbers` pada perintah pemantauan aturan NAT tersebut sangat berguna bagi administrator ketika ingin...",
    "opsi": {
      "A": "Membatasi jumlah aturan maksimal yang dapat dimuat ke dalam memori kernel sebesar 100 baris aturan",
      "B": "Menghitung total konsumsi bandwidth bulanan dalam satuan Gigabyte untuk setiap alamat IP publik yang terdaftar",
      "C": "Mengonversi seluruh aturan firewall iptables ke dalam format berkas konfigurasi nftables secara otomatis",
      "D": "Menampilkan kode sumber baris program kernel Linux yang memproses setiap paket TCP yang masuk",
      "E": "Menghapus atau menyisipkan aturan port forwarding spesifik berdasarkan nomor urut indeks barisnya (`iptables -t nat -D PREROUTING <nomor>`)"
    },
    "jawaban": "E",
    "pembahasan": "Opsi '--line-numbers' menampilkan nomor urut setiap aturan di dalam chain sehingga memudahkan administrator untuk menghapus (-D) atau menyisipkan (-I) aturan pada posisi tertentu secara presisi."
  },
  {
    "id": 105,
    "level": "Menengah",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Mengapa penggunaan perintah `iptables -t nat -A POSTROUTING -s 10.10.10.0/24 -o vmbr0 -j MASQUERADE` menggunakan target `MASQUERADE` alih-alih `SNAT --to-source` sangat disarankan apabila antarmuka publik `vmbr0` mendapatkan alamat IP secara dinamis (DHCP)?",
    "opsi": {
      "A": "Karena `MASQUERADE` mengenkripsi seluruh paket data yang keluar menuju internet menggunakan algoritma AES-256",
      "B": "Karena target `SNAT` hanya mendukung translasi untuk satu buah alamat IP tunggal dan tidak dapat digunakan untuk rentang subnet `/24`",
      "C": "Karena `MASQUERADE` secara otomatis membaca alamat IP terbaru yang terpasang pada antarmuka keluar `vmbr0` setiap kali terjadi perubahan IP tanpa perlu menulis ulang aturan firewall",
      "D": "Karena target `SNAT` akan menghentikan seluruh lalu lintas masuk yang diproses oleh rantai `PREROUTING` pada tabel yang sama",
      "E": "Karena `MASQUERADE` tidak memerlukan modul kernel `nf_conntrack` untuk melacak status koneksi TCP yang aktif"
    },
    "jawaban": "C",
    "pembahasan": "Target MASQUERADE secara dinamis mengambil alamat IP antarmuka keluar (egress interface) saat paket dikirim, sehingga cocok untuk IP dinamis, sedangkan SNAT mengharuskan pencantuman IP sumber statis."
  },
  {
    "id": 106,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "Perhatikan potongan konfigurasi virtual host pada Nginx Reverse Proxy berikut:\n```nginx\nserver {\n    listen 80;\n    server_name app.sekolah.sch.id;\n    location / {\n        proxy_pass http://10.10.10.30;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}\n```",
    "pertanyaan": "Berdasarkan konfigurasi pada narasi di atas, apabila backend di `10.10.10.30` tidak menjalankan web server pada port standar HTTP melainkan menjalankan aplikasi Node.js pada port `3000`, perubahan sintaks yang tepat pada baris `proxy_pass` adalah...",
    "opsi": {
      "A": "Mengganti skema protokol menjadi `https://10.10.10.30;` karena protokol HTTPS secara otomatis menggunakan port `3000` untuk aplikasi Node.js",
      "B": "Mengubah direktif `listen 80;` menjadi `listen 3000;` agar Nginx otomatis meneruskan seluruh lalu lintas ke port yang sama di server backend",
      "C": "Menambahkan baris `proxy_set_header Port 3000;` di bawah direktif `proxy_pass` tanpa mengubah alamat tujuan `http://10.10.10.30;`",
      "D": "Mengubahnya menjadi `proxy_pass http://10.10.10.30:3000;` karena tanpa pencantuman port `:3000`, Nginx akan terus mencoba menghubungi port default `80`",
      "E": "Menghapus titik koma di akhir baris `proxy_pass` dan menuliskan angka `3000` pada baris baru di luar blok `location /`"
    },
    "jawaban": "D",
    "pembahasan": "Secara default 'proxy_pass http://10.10.10.30;' mengarah ke port 80. Jika aplikasi backend berjalan di port non-standar seperti 3000, port tersebut harus ditulis eksplisit: 'proxy_pass http://10.10.10.30:3000;'."
  },
  {
    "id": 107,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perbedaan fungsi antara variabel `$remote_addr` pada `X-Real-IP` dengan variabel `$proxy_add_x_forwarded_for` pada `X-Forwarded-For` dalam konfigurasi Nginx di atas adalah...",
    "opsi": {
      "A": "`X-Real-IP` hanya berisi satu alamat IP dari klien yang terhubung langsung ke proxy, sedangkan `X-Forwarded-For` mengakumulasi daftar berantai seluruh alamat IP proxy yang pernah dilewati paket hingga klien asli",
      "B": "`X-Real-IP` berisi alamat MAC kartu jaringan klien, sedangkan `X-Forwarded-For` berisi nama domain server DNS yang digunakan oleh klien",
      "C": "`X-Real-IP` digunakan khusus untuk lalu lintas HTTP biasa, sedangkan `X-Forwarded-For` hanya aktif apabila sertifikat SSL/TLS terpasang",
      "D": "`X-Real-IP` menyimpan nomor port sumber klien, sedangkan `X-Forwarded-For` menyimpan nomor port tujuan pada server backend",
      "E": "`X-Real-IP` mengirimkan nama pengguna admin server, sedangkan `X-Forwarded-For` mengirimkan versi perangkat lunak peramban pengunjung"
    },
    "jawaban": "A",
    "pembahasan": "$proxy_add_x_forwarded_for mengambil nilai header X-Forwarded-For yang sudah ada (jika permintaan melewati CDN/proxy sebelumnya) lalu menambahkan $remote_addr di belakangnya, membentuk rantai IP lengkap."
  },
  {
    "id": 108,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator menulis konfigurasi lokasi berawalan path sebagai berikut:\n`location /blog/ { proxy_pass http://10.10.10.40/; }` (perhatikan tanda garis miring `/` di akhir URL `proxy_pass`). Ketika klien mengakses `http://domain.com/blog/artikel-1`, URL permintaan yang diterima oleh server backend `10.10.10.40` adalah...",
    "opsi": {
      "A": "Terjadi galat sintaks `502 Bad Gateway` karena direktif `proxy_pass` dilarang diakhiri dengan karakter garis miring",
      "B": "`http://10.10.10.40/blog/artikel-1` karena Nginx tidak pernah mengubah bagian path URI saat meneruskan permintaan ke server backend",
      "C": "`http://10.10.10.40/blog/blog/artikel-1` karena tanda garis miring di akhir menyebabkan pengulangan direktori secara otomatis",
      "D": "`http://10.10.10.40/` karena seluruh parameter sub-halaman di belakang `/blog/` akan dipotong demi keamanan server backend",
      "E": "`http://10.10.10.40/artikel-1` karena keberadaan URI `/` pada akhir `proxy_pass` menyebabkan awalan `/blog/` digantikan oleh URI tersebut"
    },
    "jawaban": "E",
    "pembahasan": "Dalam Nginx, jika 'proxy_pass' menyertakan bagian URI (bahkan hanya '/'), bagian URI yang cocok dengan direktif 'location' (/blog/) akan diganti dengan URI pada proxy_pass (/), menghasilkan '/artikel-1'."
  },
  {
    "id": 109,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Ketika klien mengakses situs melalui Nginx Reverse Proxy dan mendapatkan pesan galat `502 Bad Gateway` di layar peramban, analisis penyebab yang paling akurat adalah...",
    "opsi": {
      "A": "Layanan Nginx Reverse Proxy berjalan normal dan berhasil menerima permintaan klien, tetapi gagal terhubung atau menerima respons yang valid dari server backend pada alamat/port yang dituju `proxy_pass`",
      "B": "Nama domain yang diketikkan oleh klien belum terdaftar pada server DNS publik sehingga peramban gagal menemukan alamat IP publik proxy",
      "C": "Kapasitas ruang penyimpanan pada komputer klien sudah penuh sehingga peramban menolak mengunduh berkas HTML dari server",
      "D": "Sertifikat SSL/TLS pada server reverse proxy sudah kedaluwarsa lebih dari satu tahun sehingga protokol TCP memutus koneksi",
      "E": "Klien memasukkan kombinasi nama pengguna dan kata sandi yang salah sebanyak tiga kali pada halaman login aplikasi"
    },
    "jawaban": "A",
    "pembahasan": "Status HTTP 502 Bad Gateway menandakan server gateway/proxy menerima respons tidak valid atau tidak dapat menjangkau server upstream/backend (misalnya layanan backend mati, port salah, atau diblokir firewall internal)."
  },
  {
    "id": 110,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam konfigurasi Nginx yang meneruskan lalu lintas ke aplikasi modern berbasis WebSocket (seperti aplikasi chat real-time atau terminal berbasis web), dua header tambahan yang wajib disetel pada blok `location` agar koneksi protokol dapat ditingkatkan (upgrade) dari HTTP ke WebSocket adalah...",
    "opsi": {
      "A": "`proxy_set_header Cache-Control \"no-cache\";` dan `proxy_set_header Pragma \"no-cache\";`",
      "B": "`proxy_set_header Upgrade $http_upgrade;` dan `proxy_set_header Connection \"upgrade\";`",
      "C": "`proxy_set_header Accept-Encoding \"gzip\";` dan `proxy_set_header Content-Type \"text/html\";`",
      "D": "`proxy_set_header X-Frame-Options \"DENY\";` dan `proxy_set_header X-XSS-Protection \"1\";`",
      "E": "`proxy_set_header Authorization \"Basic\";` dan `proxy_set_header Cookie \"session_id\";`"
    },
    "jawaban": "B",
    "pembahasan": "WebSocket menggunakan mekanisme HTTP Upgrade handshake. Karena Nginx memperlakukan header Upgrade dan Connection sebagai hop-by-hop headers, keduanya harus diteruskan secara eksplisit ke backend."
  },
  {
    "id": 111,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang pengguna mencoba mengunggah berkas video berukuran 25 MB melalui aplikasi web yang berada di balik Nginx Reverse Proxy, namun langsung ditolak dengan kode status `413 Request Entity Too Large`. Konfigurasi yang perlu ditambahkan pada blok `http` atau `server` Nginx untuk mengatasi hal ini adalah...",
    "opsi": {
      "A": "`worker_connections 4096;` untuk menambah jumlah koneksi paralel yang dapat diterima oleh setiap proses pekerja Nginx",
      "B": "`client_max_body_size 50M;` untuk memperbesar batas maksimal ukuran badan permintaan HTTP yang diizinkan oleh Nginx",
      "C": "`keepalive_timeout 300s;` untuk memperpanjang durasi koneksi diam antara peramban klien dengan server proxy",
      "D": "`proxy_read_timeout 600s;` untuk memperpanjang waktu tunggu pembacaan respons dari server aplikasi backend",
      "E": "`gzip_comp_level 9;` untuk memadatkan seluruh ukuran berkas video yang diunggah pengguna sebelum dikirim ke backend"
    },
    "jawaban": "B",
    "pembahasan": "Secara default, direktif 'client_max_body_size' di Nginx bernilai 1 MB (1m). Jika ukuran unggahan melebihi batas ini, Nginx langsung mengembalikan galat 413 Request Entity Too Large."
  },
  {
    "id": 112,
    "level": "Menengah",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perbedaan dampak operasional antara menjalankan perintah `systemctl reload nginx` dengan `systemctl restart nginx` setelah melakukan perubahan pada berkas konfigurasi virtual host adalah...",
    "opsi": {
      "A": "`reload` mengosongkan seluruh ruang memori RAM server fisik, sedangkan `restart` melakukan pembaruan paket perangkat lunak dari repositori Debian",
      "B": "`reload` hanya membaca ulang berkas sertifikat SSL/TLS tanpa memeriksa kesalahan sintaks, sedangkan `restart` menghapus seluruh berkas log akses",
      "C": "`reload` memuat konfigurasi baru dengan memunculkan worker process baru secara mulus tanpa memutus koneksi klien yang sedang aktif (zero downtime), sedangkan `restart` mematikan proses induk dan seluruh koneksi aktif secara paksa lalu menyalakannya kembali",
      "D": "`reload` hanya dapat dijalankan oleh pengguna biasa tanpa hak akses sudo, sedangkan `restart` hanya dapat dijalankan melalui konsol serial Proxmox",
      "E": "`reload` menghentikan sementara penerimaan paket pada port 80 selama 30 detik, sedangkan `restart` mempertahankan seluruh sesi TCP tetap terbuka"
    },
    "jawaban": "C",
    "pembahasan": "Nginx mendukung graceful reload ('systemctl reload nginx'): master process memvalidasi konfigurasi, menjalankan worker baru dengan konfigurasi baru, dan membiarkan worker lama menyelesaikan permintaan aktif sebelum berhenti."
  },
  {
    "id": 113,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "Di lingkungan laboratorium jaringan sekolah, sebuah server Proxmox menjalankan layanan `dnsmasq` pada alamat IP internal `10.10.10.1` dengan isi berkas `/etc/dnsmasq.d/lab.conf`:\n```\naddress=/portal.lab.local/10.10.10.10\naddress=/ujian.lab.local/10.10.10.10\nserver=8.8.8.8\n```\nDi jaringan tersebut terdapat VM Client-1 (menggunakan DNS `10.10.10.1`) dan VM Client-2 (menggunakan DNS `1.1.1.1`).",
    "pertanyaan": "Berdasarkan konfigurasi pada narasi di atas, perbedaan hasil pengujian perintah `nslookup portal.lab.local` antara VM Client-1 dan VM Client-2 adalah...",
    "opsi": {
      "A": "Kedua mesin virtual sama-sama mengalami waktu tunggu habis (timed out) karena `dnsmasq` tidak diizinkan melayani domain dengan subdomain tiga tingkat",
      "B": "Baik VM Client-1 maupun VM Client-2 sama-sama berhasil mendapatkan alamat IP `10.10.10.10` karena `1.1.1.1` otomatis meneruskan kueri ke Proxmox",
      "C": "VM Client-1 gagal menemukan domain karena berakhiran `.local`, sedangkan VM Client-2 berhasil menemukannya melalui jalur pencarian global Cloudflare",
      "D": "VM Client-1 mendapatkan alamat IP `8.8.8.8`, sedangkan VM Client-2 mendapatkan alamat IP `10.10.10.1` sebagai hasil resolusi utama",
      "E": "VM Client-1 berhasil mendapatkan jawaban alamat IP `10.10.10.10` dari `dnsmasq`, sedangkan VM Client-2 mendapatkan pesan galat `NXDOMAIN` (non-existent domain) dari `1.1.1.1`"
    },
    "jawaban": "E",
    "pembahasan": "VM Client-1 bertanya ke 10.10.10.1 (dnsmasq) yang memiliki catatan lokal untuk portal.lab.local -> 10.10.10.10. Sebaliknya, VM Client-2 bertanya langsung ke DNS publik Cloudflare (1.1.1.1) yang tidak mengenal domain lokal tersebut."
  },
  {
    "id": 114,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "Di lingkungan laboratorium jaringan sekolah, sebuah server Proxmox menjalankan layanan `dnsmasq` pada alamat IP internal `10.10.10.1` dengan isi berkas `/etc/dnsmasq.d/lab.conf`:\n```\naddress=/portal.lab.local/10.10.10.10\naddress=/ujian.lab.local/10.10.10.10\nserver=8.8.8.8\n```\nDi jaringan tersebut terdapat VM Client-1 (menggunakan DNS `10.10.10.1`) dan VM Client-2 (menggunakan DNS `1.1.1.1`).",
    "pertanyaan": "Ketika VM Client-1 pada skenario di atas membuka peramban dan mengakses `https://www.google.com`, bagaimana alur resolusi DNS yang terjadi pada sistem tersebut?",
    "opsi": {
      "A": "Layanan `dnsmasq` menolak permintaan tersebut karena konfigurasi pada `/etc/dnsmasq.d/lab.conf` hanya mengizinkan akses ke domain `portal.lab.local` dan `ujian.lab.local`",
      "B": "VM Client-1 langsung menghubungi `8.8.8.8` tanpa melewati `10.10.10.1` karena sistem operasi Linux selalu memprioritaskan DNS publik untuk domain berakhiran `.com`",
      "C": "VM Client-1 mengirim kueri DNS ke `10.10.10.1`; karena `www.google.com` tidak cocok dengan aturan `address=/.../` lokal, `dnsmasq` meneruskan kueri tersebut ke upstream DNS `8.8.8.8` lalu mengembalikan hasilnya ke VM Client-1",
      "D": "VM Client-1 diarahkan ke server Nginx Reverse Proxy di `10.10.10.10` untuk mengunduh seluruh isi situs Google ke dalam jaringan lokal sekolah",
      "E": "Kueri DNS diblokir oleh firewall Proxmox karena penggunaan baris `server=8.8.8.8` melanggar aturan isolasi jaringan privat"
    },
    "jawaban": "C",
    "pembahasan": "dnsmasq bertindak sebagai DNS forwarder: catatan yang sesuai aturan lokal dijawab langsung, sedangkan kueri domain lain diteruskan (forwarded) ke server upstream yang didefinisikan pada direktif 'server=8.8.8.8'."
  },
  {
    "id": 115,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Konsep 'Split-Horizon DNS' (atau Split-Brain DNS) sering diterapkan oleh administrator jaringan perusahaan untuk mengakses domain resmi perusahaan (misalnya `erp.perusahaan.co.id`) baik dari dalam kantor maupun dari internet luar. Mekanisme kerja konsep ini adalah...",
    "opsi": {
      "A": "Membagi satu nama domain menjadi dua bagian terpisah sehingga pengguna internal hanya mengetikkan nama host sedangkan pengguna eksternal hanya mengetikkan ekstensi domain",
      "B": "Server DNS internal mengarahkan `erp.perusahaan.co.id` langsung ke alamat IP privat server di jaringan lokal (misal `10.10.10.10`), sedangkan server DNS publik mengarahkan domain yang sama ke alamat IP publik gateway perusahaan",
      "C": "Menjalankan dua layanan DNS yang saling bertentangan pada port 53 yang sama untuk mengacak alamat IP tujuan setiap kali ada paket masuk",
      "D": "Mematikan server DNS publik setiap jam kerja kantor dimulai dan menyalakannya kembali setelah seluruh karyawan pulang ke rumah",
      "E": "Mengalihkan seluruh permintaan resolusi DNS dari jaringan internal ke server luar negeri agar beban prosesor server lokal tetap ringan"
    },
    "jawaban": "B",
    "pembahasan": "Split-Horizon DNS memberikan jawaban resolusi DNS yang berbeda berdasarkan asal penanya (internal vs eksternal), menghindari masalah Hairpin NAT dan mempercepat akses internal langsung ke IP privat."
  },
  {
    "id": 116,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Apabila seorang administrator mengubah catatan alamat IP pada berkas `/etc/dnsmasq.d/domain.conf` dari `192.168.252.153` menjadi `192.168.252.160`, tetapi klien di jaringan lokal masih mendapatkan jawaban IP yang lama saat melakukan pengujian `ping`, penyebab yang paling mungkin adalah...",
    "opsi": {
      "A": "Perubahan alamat IP pada berkas konfigurasi `dnsmasq` membutuhkan waktu propagasi internasional selama 24 hingga 48 jam",
      "B": "Layanan `dnsmasq` belum di-restart untuk memuat perubahan konfigurasi baru, atau sistem operasi klien masih menyimpan catatan DNS lama di dalam cache lokalnya",
      "C": "Protokol ICMP yang digunakan oleh perintah `ping` tidak pernah menggunakan layanan DNS dan selalu memakai alamat IP terakhir yang tersimpan di BIOS",
      "D": "Berkas di dalam direktori `/etc/dnsmasq.d/` tidak pernah dibaca oleh layanan utama `dnsmasq` kecuali disalin ke direktori `/root/`",
      "E": "Alamat IP `192.168.252.160` berada di luar rentang IP privat kelas C sehingga otomatis ditolak oleh kernel Linux"
    },
    "jawaban": "B",
    "pembahasan": "Perubahan pada berkas konfigurasi dnsmasq baru aktif setelah layanan direstart ('systemctl restart dnsmasq'), dan klien juga dapat memiliki negative/positive DNS cache lokal yang perlu di-flush."
  },
  {
    "id": 117,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Pada sistem operasi Debian/Ubuntu modern yang menggunakan `systemd-resolved`, berkas `/etc/resolv.conf` sering kali berisi `nameserver 127.0.0.53`. Jika administrator ingin memasang dan menjalankan `dnsmasq` di port 53 pada mesin yang sama, konflik yang terjadi biasanya ditandai dengan pesan galat...",
    "opsi": {
      "A": "`dnsmasq: disk quota exceeded` karena setiap catatan domain lokal memakan ruang penyimpanan sebesar 10 Gigabyte",
      "B": "`dnsmasq: kernel module ipv6 not loaded` karena layanan DNS lokal tidak dapat beroperasi di atas protokol IPv4",
      "C": "`dnsmasq: permission denied on /etc/shadow` karena layanan DNS wajib membaca seluruh kata sandi pengguna sistem",
      "D": "`dnsmasq: failed to create listening socket for port 53: Address already in use` karena port 53 lokal sudah digunakan oleh stub listener `systemd-resolved`",
      "E": "`dnsmasq: invalid MAC address on loopback` karena antarmuka `lo` tidak mendukung penerimaan paket UDP"
    },
    "jawaban": "D",
    "pembahasan": "Layanan 'systemd-resolved' secara bawaan mengikat (bind) alamat 127.0.0.53 pada port 53, sehingga menjalankan dnsmasq di port 53 tanpa menonaktifkan DNSStubListener atau membatasi bind-interfaces akan memicu galat 'Address already in use'."
  },
  {
    "id": 118,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam pengelolaan DNS publik untuk domain yang menggunakan Reverse Proxy, apabila `www.vm1.net` menggunakan `A Record` ke IP publik `203.0.113.10`, jenis record DNS yang paling praktis digunakan untuk mengarahkan subdomain `blog.vm1.net` dan `shop.vm1.net` ke IP publik yang sama tanpa harus menulis ulang IP jika suatu saat IP publik berubah adalah...",
    "opsi": {
      "A": "`SRV Record` (Service) yang dikhususkan untuk layanan komunikasi suara VoIP",
      "B": "`MX Record` (Mail Exchanger) dengan nilai prioritas utama sebesar 10",
      "C": "`PTR Record` (Pointer) yang memetakan alamat IP balik ke nama host",
      "D": "`CNAME Record` (Canonical Name) yang menunjuk langsung ke `www.vm1.net`",
      "E": "`CAA Record` (Certification Authority Authorization) untuk membatasi penerbit SSL"
    },
    "jawaban": "D",
    "pembahasan": "CNAME Record membuat alias nama domain yang mengarah ke nama domain kanonik lain (www.vm1.net). Jika IP publik pada A Record www.vm1.net diubah, seluruh CNAME yang menunjuk ke sana otomatis ikut mengarah ke IP baru."
  },
  {
    "id": 119,
    "level": "Menengah",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Kombinasi interaksi antara DNS dan Nginx Reverse Proxy yang menyebabkan sebuah domain `baru.kampus.ac.id` menampilkan halaman situs lain (`default_server`) meskipun catatan A Record di DNS sudah mengarah ke IP publik yang benar adalah...",
    "opsi": {
      "A": "Layanan DNS lokal `dnsmasq` pada jaringan internal memblokir lalu lintas balik dari server backend ke internet",
      "B": "Server DNS publik mengirimkan nama domain dalam huruf kapital seluruhnya sehingga ditolak oleh protokol HTTP/1.1",
      "C": "Catatan DNS sudah berhasil mengantarkan paket HTTP ke server Nginx, namun di dalam konfigurasi Nginx belum ada blok `server` yang mencantumkan `server_name baru.kampus.ac.id;`",
      "D": "Aturan Port Forwarding pada router utama hanya mengenali nama domain yang didaftarkan lebih dari satu bulan yang lalu",
      "E": "Protokol TCP menghapus header HTTP `Host` setiap kali paket data melewati lebih dari lima router di internet"
    },
    "jawaban": "C",
    "pembahasan": "DNS hanya bertugas menerjemahkan domain menjadi IP publik. Setelah paket tiba di Nginx, jika Nginx tidak menemukan blok server dengan 'server_name' yang sesuai, ia akan menyajikan 'default_server'."
  },
  {
    "id": 120,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "Sebuah tim administrator sedang menyiapkan infrastruktur publik untuk tiga aplikasi web di atas satu node Proxmox dengan IP publik `203.0.113.88`:\n1. `web1.contoh.id` -> VM-1 (`10.10.10.11:80`)\n2. `web2.contoh.id` -> VM-2 (`10.10.10.12:80`)\n3. `web3.contoh.id` -> VM-3 (`10.10.10.13:8080`)\nDi jaringan internal terdapat VM-Proxy (`10.10.10.5`) yang menjalankan Nginx sebagai Reverse Proxy dan menangani sertifikat SSL/TLS Let's Encrypt.",
    "pertanyaan": "Berdasarkan arsitektur pada narasi di atas, aturan Port Forwarding (DNAT) yang tepat pada host Proxmox agar ketiga domain dapat diakses melalui port standar HTTP (`80`) dan HTTPS (`443`) adalah...",
    "opsi": {
      "A": "Meneruskan port TCP `80` dan `443` dari IP publik `203.0.113.88` secara terpusat ke VM-Proxy (`10.10.10.5:80` dan `10.10.10.5:443`), lalu membiarkan Nginx meneruskan ke masing-masing backend termasuk ke `10.10.10.13:8080`",
      "B": "Membuat tiga aturan DNAT pada port `80` IP publik yang masing-masing mengarah ke `10.10.10.11:80`, `10.10.10.12:80`, dan `10.10.10.13:8080` secara bersamaan",
      "C": "Meneruskan port `80` IP publik ke VM-1, port `443` IP publik ke VM-2, dan port `8080` IP publik ke VM-3 tanpa perlu menggunakan VM-Proxy",
      "D": "Mengarahkan seluruh port TCP `1-65535` dari IP publik langsung ke VM-3 karena VM-3 menggunakan nomor port aplikasi yang paling besar",
      "E": "Mengonfigurasi aturan DNAT pada protokol UDP port `80` dan `443` menuju VM-Proxy karena layanan web terenkripsi berjalan di atas UDP standar"
    },
    "jawaban": "A",
    "pembahasan": "Seluruh lalu lintas web masuk (port 80 dan 443) diteruskan via DNAT hanya ke VM-Proxy (10.10.10.5). Selanjutnya Nginx melakukan routing berbasis domain dan dapat meneruskan ke port internal mana pun (termasuk :8080 pada VM-3)."
  },
  {
    "id": 121,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "Sebuah tim administrator sedang menyiapkan infrastruktur publik untuk tiga aplikasi web di atas satu node Proxmox dengan IP publik `203.0.113.88`:\n1. `web1.contoh.id` -> VM-1 (`10.10.10.11:80`)\n2. `web2.contoh.id` -> VM-2 (`10.10.10.12:80`)\n3. `web3.contoh.id` -> VM-3 (`10.10.10.13:8080`)\nDi jaringan internal terdapat VM-Proxy (`10.10.10.5`) yang menjalankan Nginx sebagai Reverse Proxy dan menangani sertifikat SSL/TLS Let's Encrypt.",
    "pertanyaan": "Pada skenario di atas, mengapa proses penerbitan sertifikat SSL/TLS menggunakan Certbot (HTTP-01 challenge) sebaiknya dijalankan di dalam VM-Proxy (`10.10.10.5`) dan bukan di dalam masing-masing VM backend (`VM-1`, `VM-2`, `VM-3`)?",
    "opsi": {
      "A": "Karena protokol HTTPS melarang server backend menerima data yang sudah didekripsi oleh server reverse proxy di jaringan internal",
      "B": "Karena perangkat lunak Certbot tidak dapat dipasang pada sistem operasi Linux yang menjalankan aplikasi web di atas port `8080`",
      "C": "Karena satu sertifikat SSL/TLS dari Let's Encrypt hanya dapat digunakan apabila seluruh situs web digabung menjadi satu berkas HTML",
      "D": "Karena server validasi Let's Encrypt di internet akan menghubungi IP publik `203.0.113.88` pada port `80` yang diteruskan langsung ke VM-Proxy sebagai titik terminasi SSL/TLS",
      "E": "Karena aturan Port Forwarding pada kernel Linux akan otomatis terhapus apabila paket validasi SSL diteruskan ke lebih dari satu mesin virtual"
    },
    "jawaban": "D",
    "pembahasan": "Dalam skema SSL Termination di Reverse Proxy, seluruh koneksi HTTPS publik berakhir di VM-Proxy, dan verifikasi HTTP-01 Let's Encrypt dari internet langsung mendarat di VM-Proxy melalui port 80."
  },
  {
    "id": 122,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Apabila administrator ingin memaksa seluruh pengunjung yang mengetikkan `http://web1.contoh.id` (port 80) agar otomatis dialihkan ke koneksi aman terenkripsi `https://web1.contoh.id` (port 443) pada Nginx Reverse Proxy, direktif yang paling bersih dan efisien di dalam blok `server` port 80 adalah...",
    "opsi": {
      "A": "`return 301 https://$host$request_uri;`",
      "B": "`proxy_pass http://10.10.10.11:443;`",
      "C": "`rewrite ^.*$ http://$host:8080 permanent;`",
      "D": "`deny all; allow 10.10.10.0/24;`",
      "E": "`error_page 404 https://$host;`"
    },
    "jawaban": "A",
    "pembahasan": "Direktif 'return 301 https://$host$request_uri;' memberikan respons pengalihan permanen (HTTP 301 Moved Permanently) ke skema HTTPS dengan mempertahankan nama host dan path URL asli."
  },
  {
    "id": 123,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Ketika menguji integrasi domain baru sebelum mengubah DNS publik (atau saat DNS publik masih dalam masa propagasi), seorang administrator pada komputer klien Windows/Linux dapat menguji jalur Port Forwarding dan Reverse Proxy dengan menambahkan entri sementara pada berkas...",
    "opsi": {
      "A": "`/etc/ssh/sshd_config` pada komputer klien agar peramban web meneruskan seluruh permintaan HTTP melalui terowongan port 22",
      "B": "`/etc/fstab` (pada Linux) yang memasang direktori jarak jauh dari VM backend ke dalam folder lokal komputer klien",
      "C": "`/etc/iptables/rules.v4` pada komputer klien dengan menambahkan aturan `MASQUERADE` menuju alamat IP privat VM backend",
      "D": "`/etc/hosts` (pada Linux/macOS) atau `C:\\Windows\\System32\\drivers\\etc\\hosts` (pada Windows) yang memetakan IP publik ke nama domain tujuan",
      "E": "`/var/log/syslog` pada server Proxmox dengan menuliskan nama domain dan alamat IP publik secara berurutan"
    },
    "jawaban": "D",
    "pembahasan": "Berkas 'hosts' lokal pada sistem operasi klien memiliki prioritas resolusi nama sebelum DNS publik, sehingga administrator dapat menguji akses domain ke IP publik dan memverifikasi virtual host Nginx sebelum mengubah DNS live."
  },
  {
    "id": 124,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam integrasi jaringan dengan arsitektur berlapis (Internet -> Router/Proxmox NAT -> VM Reverse Proxy -> VM Backend), apabila situs web dapat diakses dengan normal tetapi proses pengunggahan lampiran berukuran besar selalu terputus tepat setelah 60 detik pemrosesan oleh aplikasi backend, parameter Nginx yang perlu disesuaikan adalah...",
    "opsi": {
      "A": "`tcp_nodelay` dimatikan agar paket data unggahan dikumpulkan terlebih dahulu selama satu jam sebelum dikirim ke backend",
      "B": "`dns_cache_timeout` diturunkan menjadi 1 detik agar Nginx lebih sering menanyakan alamat IP server backend ke resolver lokal",
      "C": "`worker_processes` dikurangi menjadi 1 agar seluruh pemrosesan unggahan berkas antre dalam satu utas eksekusi tunggal",
      "D": "`proxy_read_timeout` (serta `proxy_send_timeout`) diperbesar nilainya dari default 60 detik agar Nginx tidak memutus koneksi sebelum backend selesai memproses",
      "E": "`server_names_hash_bucket_size` diperkecil menjadi 8 byte untuk mempercepat pencocokan header Host saat unggahan berlangsung"
    },
    "jawaban": "D",
    "pembahasan": "Nilai default 'proxy_read_timeout' di Nginx adalah 60 detik. Jika backend membutuhkan waktu lebih dari 60 detik untuk memproses permintaan, Nginx akan menutup koneksi dan mengembalikan 504 Gateway Time-out."
  },
  {
    "id": 125,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Kode status HTTP `504 Gateway Time-out` yang muncul pada peramban klien saat mengakses layanan di balik Reverse Proxy menunjukkan kondisi teknis bahwa...",
    "opsi": {
      "A": "Kapasitas ruang penyimpanan pada VM Reverse Proxy penuh 100% sehingga tidak dapat menyimpan log akses permintaan klien",
      "B": "Aturan Port Forwarding pada host Proxmox belum diaktifkan sehingga paket TCP SYN dari klien tidak pernah mencapai mesin virtual mana pun",
      "C": "Sertifikat SSL/TLS pada server reverse proxy ditolak oleh peramban klien karena diterbitkan oleh otoritas sertifikat yang tidak dikenal",
      "D": "Koneksi jaringan dari klien ke IP publik dan Reverse Proxy berhasil terjalin, namun server aplikasi backend tidak memberikan respons dalam batas waktu tunggu yang ditentukan oleh Reverse Proxy",
      "E": "Klien mengirimkan permintaan menggunakan metode HTTP DELETE yang dilarang oleh kebijakan keamanan server backend"
    },
    "jawaban": "D",
    "pembahasan": "HTTP 504 Gateway Time-out menandakan proxy berhasil membuka koneksi ke upstream/backend, tetapi upstream terlalu lambat merespons hingga melampaui batas proxy_read_timeout."
  },
  {
    "id": 126,
    "level": "Menengah",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Agar VM Reverse Proxy (`10.10.10.5`) dapat meneruskan nama host internal server backend (misalnya `http://vm1.internal`) pada direktif `proxy_pass` selain menggunakan alamat IP privat statis, layanan pendukung yang harus dikonfigurasi di jaringan internal Proxmox adalah...",
    "opsi": {
      "A": "Pengaktifan protokol routing dinamis OSPF di antara peramban web klien dengan mesin virtual backend",
      "B": "Pendaftaran domain `vm1.internal` pada registrar domain publik internasional disertai penyewaan sertifikat wildcard komersial",
      "C": "Penambahan aturan `DNAT` pada port 53 di antarmuka publik Proxmox agar kueri nama internal dijawab oleh server DNS ISP",
      "D": "Resolver DNS lokal seperti `dnsmasq` atau entri pada `/etc/hosts` di dalam VM Reverse Proxy yang memetakan `vm1.internal` ke `10.10.10.11`",
      "E": "Pemasangan layanan FTP server pada setiap mesin virtual backend untuk bertukar tabel alamat IP setiap detik"
    },
    "jawaban": "D",
    "pembahasan": "Jika proxy_pass menggunakan hostname internal alih-alih IP langsung, sistem operasi pada VM Reverse Proxy membutuhkan resolver lokal (dnsmasq atau /etc/hosts) untuk menerjemahkan nama tersebut ke IP privat."
  },
  {
    "id": 127,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "Seorang administrator memasang panel kontrol HestiaCP di dalam sebuah VM internal (`10.10.10.11`) yang berjalan pada port HTTPS `8083`. Karena ingin mengelola panel tersebut dari luar kantor tanpa memasang VPN, administrator membuat aturan port forwarding pada router utama: `IP_PUBLIK:8311` diteruskan ke `10.10.10.11:8083`. Saat halaman login dibuka di `https://IP_PUBLIK:8311` dan administrator menekan tombol login, sistem selalu menolak login dengan pesan galat: `Potential CSRF use detected`.",
    "pertanyaan": "Berdasarkan analisis terhadap kasus di atas, tiga elemen validasi sesi yang mengalami ketidaksesuaian sehingga memicu galat `Potential CSRF use detected` pada HestiaCP adalah...",
    "opsi": {
      "A": "Header HTTP `Host` yang dikirim browser (`IP_PUBLIK:8311`) tidak cocok dengan harapan backend (`10.10.10.11:8083`), domain cookie sesi tidak sesuai, serta token CSRF terikat pada alamat internal",
      "B": "Versi protokol TLS peramban terlalu tinggi, ukuran layar monitor klien tidak standar, serta zona waktu sistem operasi klien berbeda dengan server",
      "C": "Port `8311` hanya mendukung protokol UDP, sertifikat SSL menggunakan algoritma RSA 2048-bit, serta layanan SSH pada VM belum diaktifkan",
      "D": "Tabel NAT pada router utama menghapus seluruh cookie sesi HTTP, mengubah metode POST menjadi GET, serta memblokir eksekusi JavaScript",
      "E": "Kapasitas cache DNS pada komputer klien penuh, alamat MAC router terdeteksi ganda, serta layanan basis data MariaDB sedang melakukan backup"
    },
    "jawaban": "A",
    "pembahasan": "Mekanisme keamanan CSRF HestiaCP memverifikasi bahwa permintaan POST berasal dari origin/Host yang sama dengan sesi login. Port forwarding dari IP_PUBLIK:8311 ke 10.10.10.11:8083 menyebabkan ketidakcocokan Host, cookie origin, dan token CSRF."
  },
  {
    "id": 128,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "Seorang administrator memasang panel kontrol HestiaCP di dalam sebuah VM internal (`10.10.10.11`) yang berjalan pada port HTTPS `8083`. Karena ingin mengelola panel tersebut dari luar kantor tanpa memasang VPN, administrator membuat aturan port forwarding pada router utama: `IP_PUBLIK:8311` diteruskan ke `10.10.10.11:8083`. Saat halaman login dibuka di `https://IP_PUBLIK:8311` dan administrator menekan tombol login, sistem selalu menolak login dengan pesan galat: `Potential CSRF use detected`.",
    "pertanyaan": "Apabila administrator pada kasus di atas beralih menggunakan VPN WireGuard yang terpasang di jaringan internal (`10.10.10.0/24`), bagaimana perubahan mekanisme akses dan alasan teknis sehingga pesan galat CSRF tersebut langsung teratasi?",
    "opsi": {
      "A": "Terowongan VPN meneruskan lalu lintas melalui port `8311` dengan menyembunyikan header `Host` dari seluruh paket permintaan HTTP yang dikirimkan",
      "B": "Protokol WireGuard secara otomatis memodifikasi kode sumber PHP milik HestiaCP di dalam server untuk mematikan pengecekan validitas token CSRF",
      "C": "VPN WireGuard mengubah seluruh lalu lintas HTTPS pada port 8083 menjadi protokol SSH terenkripsi sehingga tidak lagi melewati web server panel",
      "D": "Klien VPN WireGuard menyuntikkan sertifikat root CA resmi ke dalam peramban sehingga HestiaCP mengabaikan seluruh perbedaan alamat IP maupun port",
      "E": "Setelah terhubung ke terowongan VPN, administrator mengakses langsung `https://10.10.10.11:8083` sehingga peramban mengirimkan header `Host: 10.10.10.11:8083` yang persis sama dengan yang diharapkan server HestiaCP"
    },
    "jawaban": "E",
    "pembahasan": "Dengan VPN, klien menjadi bagian dari jaringan privat secara virtual dan dapat mengakses IP privat server (10.10.10.11:8083) secara langsung tanpa translasi port/IP, sehingga origin dan header Host sesuai 100%."
  },
  {
    "id": 129,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Perhatikan potongan konfigurasi server VPN WireGuard (`/etc/wireguard/wg0.conf`) berikut:\n```ini\n[Interface]\nAddress = 10.20.20.1/24\nListenPort = 51820\nPrivateKey = <server_private_key>\nPostUp = iptables -t nat -A POSTROUTING -s 10.20.20.0/24 -j MASQUERADE\nPostDown = iptables -t nat -D POSTROUTING -s 10.20.20.0/24 -j MASQUERADE\n```\nFungsi utama dari baris perintah `PostUp` dan `PostDown` pada konfigurasi server WireGuard tersebut adalah...",
    "opsi": {
      "A": "Menyimpan seluruh catatan log koneksi klien VPN ke dalam basis data eksternal sebelum antarmuka jaringan dimatikan",
      "B": "Membuka port UDP `51820` pada router ISP secara otomatis menggunakan protokol UPnP setiap kali layanan WireGuard dijalankan",
      "C": "Menghasilkan pasangan kunci publik dan kunci privat baru secara acak setiap kali antarmuka jaringan VPN dinyalakan ulang",
      "D": "Memblokir seluruh lalu lintas data dari klien VPN yang mencoba mengakses alamat IP privat di jaringan internal Proxmox",
      "E": "Menambahkan aturan SNAT/MASQUERADE secara otomatis saat antarmuka `wg0` aktif agar klien VPN (`10.20.20.0/24`) dapat mengakses VM lain di jaringan internal atau internet, dan menghapusnya kembali saat `wg0` dimatikan"
    },
    "jawaban": "E",
    "pembahasan": "Hook 'PostUp' menjalankan perintah iptables MASQUERADE tepat setelah antarmuka wg0 naik agar paket dari subnet VPN (10.20.20.0/24) dapat dirutekan ke jaringan lain (seperti subnet VM 10.10.10.0/24), dan 'PostDown' membersihkannya saat wg0 turun."
  },
  {
    "id": 130,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Pada konfigurasi klien WireGuard, pengaturan parameter `AllowedIPs` sangat menentukan jenis terowongan (tunnel) yang terbentuk. Jika administrator hanya ingin menggunakan VPN untuk mengakses jaringan VPN (`10.20.20.0/24`) dan jaringan internal server (`10.10.10.0/24`) tanpa membebani server VPN dengan lalu lintas browsing internet biasa (Split Tunneling), nilai `AllowedIPs` pada klien harus diisi...",
    "opsi": {
      "A": "`AllowedIPs = 127.0.0.1/32`",
      "B": "`AllowedIPs = 0.0.0.0/0, ::/0`",
      "C": "`AllowedIPs = 10.20.20.0/24, 10.10.10.0/24`",
      "D": "`AllowedIPs = 255.255.255.255/32`",
      "E": "`AllowedIPs = 8.8.8.8/32, 1.1.1.1/32`"
    },
    "jawaban": "C",
    "pembahasan": "Parameter AllowedIPs di sisi klien berfungsi sebagai tabel routing untuk menentukan subnet mana yang dilewatkan ke tunnel VPN. Mencantumkan hanya subnet VPN dan subnet internal menciptakan Split Tunnel."
  },
  {
    "id": 131,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Sebaliknya, apabila administrator sedang bekerja menggunakan Wi-Fi publik di bandara dan menginginkan seluruh lalu lintas internet dari laptopnya (`Full Tunnel`) terenkripsi melewati server VPN WireGuard kantor, maka nilai `AllowedIPs` pada konfigurasi klien diatur menjadi...",
    "opsi": {
      "A": "`AllowedIPs = 10.10.10.11/32`",
      "B": "`AllowedIPs = 10.20.20.2/32`",
      "C": "`AllowedIPs = 192.168.1.0/24`",
      "D": "`AllowedIPs = 0.0.0.0/0`",
      "E": "`AllowedIPs = 169.254.0.0/16`"
    },
    "jawaban": "D",
    "pembahasan": "Nilai '0.0.0.0/0' mewakili seluruh alamat IPv4 di internet (default route), sehingga memaksa seluruh lalu lintas jaringan klien melewati terowongan terenkripsi WireGuard (Full Tunnel)."
  },
  {
    "id": 132,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Dalam mekanisme pertukaran kunci pada WireGuard, agar server dan klien dapat saling terhubung dan terautentikasi dengan aman, konfigurasi yang benar pada masing-masing sisi adalah...",
    "opsi": {
      "A": "Klien tidak memerlukan `PrivateKey` sendiri karena seluruh proses dekripsi ditangani oleh sertifikat SSL yang terpasang di panel HestiaCP",
      "B": "Baik server maupun klien harus menggunakan `PrivateKey` yang identik di dalam bagian `[Interface]` agar proses enkripsi simetris dapat berjalan",
      "C": "Kunci publik milik server dikirimkan dalam bentuk teks terbuka melalui header HTTP setiap kali klien membuka peramban web",
      "D": "Pada bagian `[Peer]` di server dimasukkan `PublicKey` milik klien, sedangkan pada bagian `[Peer]` di klien dimasukkan `PublicKey` milik server; sementara `PrivateKey` masing-masing tetap disimpan rahasia di perangkat sendiri",
      "E": "Pada bagian `[Peer]` di server dimasukkan `PrivateKey` milik klien agar server dapat memverifikasi identitas perangkat keras klien"
    },
    "jawaban": "D",
    "pembahasan": "WireGuard menggunakan kriptografi kunci publik (Curve25519). Setiap peer menyimpan PrivateKey-nya sendiri di [Interface] dan saling bertukar PublicKey untuk didaftarkan pada bagian [Peer] lawannya."
  },
  {
    "id": 133,
    "level": "Menengah",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Selain menggunakan VPN WireGuard, alternatif lain untuk mengakses panel kontrol seperti HestiaCP secara aman dari internet melalui domain khusus (misalnya `panel.domain.id`) tanpa memicu galat CSRF adalah menggunakan Nginx Reverse Proxy dengan syarat...",
    "opsi": {
      "A": "Menghapus seluruh cookie sesi pada setiap permintaan HTTP yang melewati server Nginx Reverse Proxy",
      "B": "Menonaktifkan enkripsi SSL pada Nginx dan meneruskan seluruh lalu lintas panel ke port `80` milik VM HestiaCP dalam bentuk teks terbuka",
      "C": "Mengonfigurasi proxy dengan protokol backend `https://10.10.10.11:8083`, meneruskan header `Host` dan `X-Forwarded-Proto` secara tepat, serta menyesuaikan pengaturan domain panel pada HestiaCP",
      "D": "Mengubah alamat IP publik server menjadi alamat IP privat kelas A pada catatan A Record DNS publik",
      "E": "Mematikan layanan firewall dan proteksi brute-force Fail2Ban di dalam VM HestiaCP agar koneksi proxy tidak diblokir"
    },
    "jawaban": "C",
    "pembahasan": "Akses panel melalui Reverse Proxy tetap dapat dilakukan jika backend dihubungi via HTTPS (:8083), header Host/origin diselaraskan dengan hostname panel yang dikenali HestiaCP, dan cookie/CSRF tetap valid."
  },
  {
    "id": 134,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "Seorang administrator infrastruktur membuat template VM Debian 12 di Proxmox (`VM ID 900`) yang sudah dilengkapi drive `cloud-init`. Administrator melakukan proses cloning dari template tersebut menjadi dua mesin virtual baru: `VM-Web1` (ID 101) dan `VM-Web2` (ID 102). Pada tab Cloud-Init milik `VM-Web1`, administrator mengatur IP statis `10.10.10.101/24` dengan gateway `10.10.10.1`, lalu langsung menekan tombol 'Start' tanpa mengeklik 'Regenerate Image'.",
    "pertanyaan": "Berdasarkan skenario pada narasi di atas, dampak langsung yang terjadi ketika `VM-Web1` selesai melakukan booting pertama kali adalah...",
    "opsi": {
      "A": "Layanan `cloud-init` akan otomatis memformat ulang seluruh partisi sistem operasi Debian 12 dan mengembalikan sistem ke kondisi kosong",
      "B": "Proses booting `VM-Web1` akan berhenti pada layar BIOS dan menampilkan pesan galat bahwa disk penyimpanan utama tidak ditemukan",
      "C": "`VM-Web1` tetap menggunakan konfigurasi jaringan lama yang tersimpan di dalam image cloud-init milik template induk karena drive virtual cloud-init belum diperbarui dengan data baru",
      "D": "`VM-Web1` akan mengambil alih alamat IP fisik milik host Proxmox sehingga koneksi SSH administrator ke node Proxmox terputus",
      "E": "Sistem operasi di dalam `VM-Web1` otomatis mengubah metode pengalamatan jaringannya menjadi DHCP tanpa gateway"
    },
    "jawaban": "C",
    "pembahasan": "Drive cloud-init di Proxmox berupa file image ISO virtual yang di-mount ke VM. Jika parameter diubah di GUI tetapi tombol 'Regenerate Image' tidak diklik, isi ISO virtual tersebut masih memuat konfigurasi template lama."
  },
  {
    "id": 135,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "Seorang administrator infrastruktur membuat template VM Debian 12 di Proxmox (`VM ID 900`) yang sudah dilengkapi drive `cloud-init`. Administrator melakukan proses cloning dari template tersebut menjadi dua mesin virtual baru: `VM-Web1` (ID 101) dan `VM-Web2` (ID 102). Pada tab Cloud-Init milik `VM-Web1`, administrator mengatur IP statis `10.10.10.101/24` dengan gateway `10.10.10.1`, lalu langsung menekan tombol 'Start' tanpa mengeklik 'Regenerate Image'.",
    "pertanyaan": "Apabila setelah menyadari kesalahan pada skenario di atas administrator mematikan `VM-Web1`, mengeklik tombol 'Regenerate Image', lalu menyalakannya kembali, namun alamat IP `VM-Web1` tetap tidak berubah menjadi `10.10.10.101/24`, penyebab teknis di dalam sistem operasi tamu Linux adalah...",
    "opsi": {
      "A": "`cloud-init` hanya menerapkan modul konfigurasi jaringan secara penuh pada saat booting pertama kali (`per-instance`) berdasarkan `instance-id` yang tercatat di `/var/lib/cloud/`, sehingga perlu dijalankan perintah `cloud-init clean` sebelum reboot jika `instance-id` tidak berubah",
      "B": "Kernel Linux tidak mengizinkan perubahan alamat IP statis pada kartu jaringan `eth0` setelah sistem operasi pernah dinyalakan satu kali",
      "C": "Tombol 'Regenerate Image' di Proxmox hanya memperbarui nama pengguna dan kata sandi, sedangkan konfigurasi IP harus diubah manual di BIOS",
      "D": "Layanan `QEMU Guest Agent` secara otomatis mengunci berkas `/etc/network/interfaces` menjadi read-only setelah proses cloning selesai",
      "E": "Subnet mask `/24` pada alamat `10.10.10.101/24` tidak didukung oleh format berkas konfigurasi `network-config` milik cloud-init"
    },
    "jawaban": "A",
    "pembahasan": "Cloud-init melacak eksekusi modul berdasarkan instance-id pada direktori '/var/lib/cloud/instances/'. Jika VM sudah terlanjur boot pertama kali dengan instance-id lama, administrator perlu membersihkan cache status ('cloud-init clean --logs') atau memicu re-run."
  },
  {
    "id": 136,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Perbedaan prinsip antara metode 'Linked Clone' dengan 'Full Clone' ketika membuat mesin virtual baru dari sebuah VM Template cloud-init di Proxmox adalah...",
    "opsi": {
      "A": "`Linked Clone` menonaktifkan fitur `cloud-init` secara otomatis, sedangkan `Full Clone` mewajibkan administrator memasukkan file ISO installer ulang",
      "B": "`Linked Clone` hanya dapat dijalankan pada penyimpanan berbasis jaringan NFS, sedangkan `Full Clone` hanya dapat dijalankan pada disk lokal IDE",
      "C": "`Linked Clone` membuat disk baru yang hanya menyimpan perubahan blok data (delta) dengan tetap bergantung pada disk template induk (hemat ruang & sangat cepat), sedangkan `Full Clone` menyalin seluruh isi disk template secara utuh dan berdiri sendiri",
      "D": "`Linked Clone` membagikan alamat IP dan alamat MAC yang sama persis dengan template induk, sedangkan `Full Clone` menghasilkan IP publik otomatis",
      "E": "`Linked Clone` tidak dapat dimatikan atau di-reboot selama template induk masih ada, sedangkan `Full Clone` otomatis terhapus setelah 30 hari"
    },
    "jawaban": "C",
    "pembahasan": "Linked Clone menggunakan mekanisme copy-on-write snapshot/backing file dari template sehingga pembuatannya instan dan hemat disk, namun bergantung pada keberadaan template; Full Clone menyalin seluruh disk sehingga independen."
  },
  {
    "id": 137,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Sebelum mengonversi sebuah mesin virtual yang telah dikustomisasi menjadi Template di Proxmox, mengapa administrator sangat disarankan menjalankan perintah `cloud-init clean` serta mengosongkan berkas `/etc/machine-id` di dalam VM tersebut?",
    "opsi": {
      "A": "Agar sistem operasi tamu beralih dari mode multi-user menjadi mode single-user rescue setiap kali dilakukan proses booting",
      "B": "Agar ukuran berkas image qcow2 menyusut menjadi nol byte sehingga tidak memakan kapasitas penyimpanan pada host Proxmox",
      "C": "Agar seluruh paket perangkat lunak yang telah dipasang sebelumnya (seperti Nginx dan QEMU Guest Agent) terhapus otomatis saat di-clone",
      "D": "Agar kata sandi pengguna root dihapus secara permanen sehingga mesin virtual hanya dapat diakses melalui antarmuka serial console",
      "E": "Agar setiap VM hasil cloning nantinya memiliki identitas mesin (`machine-id`) dan DHCP client identifier yang unik serta menjalankan proses inisialisasi `cloud-init` dari awal secara bersih"
    },
    "jawaban": "E",
    "pembahasan": "Jika '/etc/machine-id' dan status cloud-init tidak dibersihkan sebelum dijadikan template, semua VM hasil clone akan memiliki machine-id identik (menyebabkan konflik DHCP lease) dan menganggap cloud-init sudah selesai dijalankan."
  },
  {
    "id": 138,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Di dalam drive virtual `cloud-init` yang dilampirkan ke VM Proxmox, terdapat tiga berkas metadata standar berdasarkan spesifikasi sumber data `NoCloud`, yaitu...",
    "opsi": {
      "A": "`grub.cfg` (konfigurasi bootloader), `vmlinuz` (kernel Linux), serta `initrd.img` (sistem berkas RAM awal)",
      "B": "`user-data` (konfigurasi user, paket, skrip), `meta-data` (instance-id dan hostname), serta `network-config` (pengaturan IP, gateway, dan DNS)",
      "C": "`nginx.conf` (aturan reverse proxy), `wg0.conf` (kunci VPN), serta `rules.v4` (aturan firewall NAT)",
      "D": "`authorized_keys` (kunci publik SSH), `shadow` (hash kata sandi), serta `fstab` (daftar partisi disk)",
      "E": "`resolv.conf` (alamat resolver), `hosts` (pemetaan nama lokal), serta `sysctl.conf` (parameter kernel)"
    },
    "jawaban": "B",
    "pembahasan": "Sumber data NoCloud pada cloud-init membaca tiga berkas utama dari media virtual CD-ROM/drive: meta-data, user-data, dan network-config."
  },
  {
    "id": 139,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Seorang administrator mengubah ukuran disk virtual template dari `2 GB` menjadi `30 GB` menggunakan `qemu-img resize` sebelum mengimpornya ke Proxmox. Ketika VM hasil cloning pertama kali menyala, bagian dari `cloud-init` (modul `growpart` dan `resizefs`) secara otomatis melakukan tindakan berupa...",
    "opsi": {
      "A": "Menyisakan ruang kosong sebesar 28 GB sebagai partisi tidak teralokasi hingga administrator memasang aplikasi basis data",
      "B": "Membagi kapasitas 30 GB tersebut menjadi 15 buah partisi terpisah masing-masing berukuran 2 GB untuk setiap pengguna lokal",
      "C": "Mengembalikan ukuran disk virtual ke kapasitas awal 2 GB demi menghemat ruang penyimpanan fisik pada host Proxmox",
      "D": "Mengubah format sistem berkas dari `ext4` menjadi `NTFS` agar dapat dibaca secara langsung oleh host Proxmox",
      "E": "Memperluas ukuran partisi root dan sistem berkas (filesystem) di dalam sistem operasi tamu agar langsung memanfaatkan seluruh kapasitas 30 GB tanpa perlu partisi manual"
    },
    "jawaban": "E",
    "pembahasan": "Cloud image standar berukuran sangat kecil (sekitar 2 GB). Saat di-resize di level hypervisor, modul growpart dan resizefs milik cloud-init secara otomatis memperbesar partisi dan filesystem saat boot pertama."
  },
  {
    "id": 140,
    "level": "Menengah",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Pada tab Cloud-Init di Proxmox VE, apabila kolom `DNS Domain` dan `DNS Servers` dikosongkan oleh administrator saat membuat VM baru dari template, perilaku bawaan (default) yang akan diterapkan oleh Proxmox pada konfigurasi jaringan VM tersebut adalah...",
    "opsi": {
      "A": "Mewarisi pengaturan domain pencarian dan alamat server DNS yang saat ini digunakan oleh host node Proxmox itu sendiri",
      "B": "Mematikan seluruh fitur resolusi nama domain di dalam VM sehingga berkas `/etc/resolv.conf` dibiarkan kosong melompong",
      "C": "Mengisi alamat server DNS secara otomatis dengan alamat IP gateway lokal `127.0.0.1` pada port `5353`",
      "D": "Menolak proses pembuatan drive cloud-init dan menampilkan pesan kesalahan validasi formulir di web GUI",
      "E": "Mengarahkan seluruh kueri DNS milik mesin virtual ke alamat IP broadcast jaringan lokal"
    },
    "jawaban": "A",
    "pembahasan": "Di Proxmox VE, jika kolom DNS Domain dan DNS Servers pada konfigurasi Cloud-Init dibiarkan kosong (use host settings), VM akan otomatis mewarisi konfigurasi DNS dari host Proxmox."
  },
  {
    "id": 141,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "Sebuah perusahaan e-commerce regional bersiap menghadapi kampanye promosi nasional 'Harbolnas'. Berdasarkan data historis, pada hari normal aplikasi mereka melayani rata-rata 800 permintaan per menit dengan kebutuhan komputasi stabil pada 4 vCPU dan 8 GB RAM, serta kapasitas basis data sebesar 120 GB yang membutuhkan kecepatan baca/tulis acak (random IOPS) tinggi. Namun pada puncak kampanye pukul 00.00–02.00 WIB, trafik melonjak hingga 25.000 permintaan per menit, lalu kembali turun ke level normal pada pukul 03.00 WIB. Manajemen perusahaan melarang keras penggunaan server mandiri di kantor karena lokasi kantor berada di wilayah dengan riwayat pemadaman listrik bergilir dan jalur ISP tunggal.",
    "pertanyaan": "Berdasarkan analisis kapasitas, pola lonjakan trafik ekstrem, dan efisiensi biaya pada narasi di atas, arsitektur layanan hosting yang paling optimal untuk diimplementasikan adalah...",
    "opsi": {
      "A": "Menggunakan satu unit Unmanaged VPS skala mikro dengan mengaktifkan fitur swap memori sebesar 64 GB di atas penyimpanan cakram magnetik untuk menampung lonjakan sesi pengguna",
      "B": "Menyewa satu unit Dedicated Server fisik berkapasitas 64 core CPU dan 256 GB RAM sepanjang tahun agar sanggup menampung puncak trafik 2 jam tersebut tanpa perlu mengubah arsitektur aplikasi",
      "C": "Menggunakan sepuluh akun Shared Hosting dari penyedia berbeda dan membagi beban pengunjung menggunakan teknik Round-Robin DNS pada catatan A Record publik",
      "D": "Menyewa layanan Colocation Server di pusat data terdekat dengan menempatkan komputer rakitan berprosesor desktop yang dilengkapi dua unit UPS rumahan berkapasitas standar",
      "E": "Menggunakan arsitektur Cloud Hosting terklaster dengan pemisahan layer: Auto-Scaling Group untuk node aplikasi web stateless yang bertambah otomatis saat puncak trafik dan menyusut saat normal, dipadukan dengan Managed Cloud Database berpenyimpanan NVMe IOPS tinggi"
    },
    "jawaban": "E",
    "pembahasan": "Menyewa Dedicated Server raksasa sepanjang tahun membuang biaya untuk kapasitas yang menganggur 99% waktu, sedangkan Shared Hosting/VPS mikro akan kolaps. Pemisahan web stateless (auto-scaling cloud) dan database NVMe terdedikasi memberikan elastisitas biaya sekaligus performa IOPS maksimal."
  },
  {
    "id": 142,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "Sebuah perusahaan e-commerce regional bersiap menghadapi kampanye promosi nasional 'Harbolnas'. Berdasarkan data historis, pada hari normal aplikasi mereka melayani rata-rata 800 permintaan per menit dengan kebutuhan komputasi stabil pada 4 vCPU dan 8 GB RAM, serta kapasitas basis data sebesar 120 GB yang membutuhkan kecepatan baca/tulis acak (random IOPS) tinggi. Namun pada puncak kampanye pukul 00.00–02.00 WIB, trafik melonjak hingga 25.000 permintaan per menit, lalu kembali turun ke level normal pada pukul 03.00 WIB. Manajemen perusahaan melarang keras penggunaan server mandiri di kantor karena lokasi kantor berada di wilayah dengan riwayat pemadaman listrik bergilir dan jalur ISP tunggal.",
    "pertanyaan": "Dalam kasus pada narasi di atas, seorang anggota tim mengusulkan skema hibrida: menaruh server utama di ruang server kantor dengan membeli 2 unit genset diesel otomatis dan berlangganan 2 ISP berbeda dengan protokol BGP, lalu membandingkannya dengan menyewa infrastruktur Cloud/Datacenter Tier III. Kelemahan kritis yang sering terabaikan dalam perhitungan Total Cost of Ownership (TCO) server mandiri di kantor adalah...",
    "opsi": {
      "A": "Aplikasi e-commerce berbasis web dilarang oleh regulasi internet internasional untuk dijalankan di atas alamat IP publik yang dikelola langsung oleh perusahaan",
      "B": "Protokol routing dinamis BGP secara teknis tidak dapat dijalankan di atas perangkat router berbasis sistem operasi Linux maupun perangkat keras komersial",
      "C": "Penggunaan dua ISP berbeda pada satu jaringan kantor akan menyebabkan tabrakan sertifikat SSL/TLS sehingga peramban pengunjung selalu menolak koneksi HTTPS",
      "D": "Kapasitas penyimpanan NVMe pada server lokal kantor akan kehilangan seluruh data tersimpan apabila genset diesel membutuhkan waktu transisi 10 detik saat listrik padam",
      "E": "Biaya tersembunyi (hidden cost) berupa gaji staf operasional shift 24/7 untuk memantau perangkat keras, perawatan berkala genset dan sistem pendingin presisi, biaya sewa blok IP publik serta nomor ASN untuk BGP, serta depresiasi perangkat keras"
    },
    "jawaban": "E",
    "pembahasan": "Banyak organisasi hanya menghitung harga beli server dan genset di awal (CAPEX), tetapi melupakan OPEX masif seperti SDM siaga 24/7, perawatan pendingin/genset, biaya ASN/BGP, dan penggantian komponen rusak."
  },
  {
    "id": 143,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah aplikasi SaaS (Software as a Service) multitenant mengalami fenomena 'noisy neighbor' pada tingkat I/O penyimpanan (disk IOPS) meskipun sudah menggunakan layanan VPS KVM dari sebuah penyedia hosting murah. Analisis akar masalah paling tepat mengenai mengapa masalah ini tetap terjadi di dalam VPS tersebut adalah...",
    "opsi": {
      "A": "Layanan VPS murah selalu menggunakan metode kontainerisasi chroot sederhana sehingga seluruh penyewa berbagi satu daftar proses kernel yang sama",
      "B": "Teknologi hypervisor KVM secara arsitektural tidak mendukung isolasi ruang alamat memori RAM maupun alokasi inti CPU antar mesin virtual",
      "C": "Sistem operasi tamu di dalam VPS menggunakan sistem berkas ext4 yang secara otomatis membagikan seluruh ruang disk kosongnya kepada mesin virtual tetangga",
      "D": "Penyedia hosting melakukan overselling sumber daya penyimpanan bersama (shared storage pool) pada node fisik tanpa menerapkan pembatasan batas kecepatan baca/tulis (IOPS throttling/QoS) per mesin virtual",
      "E": "Alamat IP publik pada VPS tersebut digunakan bersama-sama melalui mekanisme SNAT sehingga paket data antar penyewa saling bertabrakan di kartu jaringan"
    },
    "jawaban": "D",
    "pembahasan": "Meskipun CPU dan RAM pada VPS KVM terisolasi, jika penyedia hosting menumpuk terlalu banyak VPS pada array disk fisik yang sama (overselling) tanpa QoS IOPS per VM, aktivitas disk berat satu VPS akan melambatkan VPS lain di host yang sama."
  },
  {
    "id": 144,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dalam evaluasi keandalan arsitektur hosting profesional, sebuah sistem terdiri dari dua komponen yang tersusun secara seri tanpa redundansi: Web Server dengan SLA uptime 99,9% dan Database Server dengan SLA uptime 99,9%. Secara matematis probabilitas keandalan sistem, ketersediaan total (composite availability) dari layanan aplikasi tersebut adalah...",
    "opsi": {
      "A": "98,9% (berkurang sebesar 1% sebagai kompensasi latensi jaringan lokal saat kedua server saling bertukar kueri SQL)",
      "B": "99,9% (tetap sama persis dengan nilai SLA komponen terendah karena keduanya berada di dalam gedung pusat data yang sama)",
      "C": "99,9999% (meningkat dua kali lipat karena beban pemrosesan dibagi rata antara lapisan web server dan lapisan basis data)",
      "D": "100% (dijamin tanpa waktu henti sama sekali karena kegagalan pada web server otomatis diambil alih oleh server basis data)",
      "E": "99,8001% (lebih rendah dari SLA masing-masing komponen tunggal karena kegagalan salah satu komponen akan melumpuhkan keseluruhan layanan)"
    },
    "jawaban": "E",
    "pembahasan": "Untuk sistem seri (keduanya harus hidup agar layanan berjalan), total availability adalah perkalian availability tiap komponen: 0,999 x 0,999 = 0,998001 atau 99,8001%."
  },
  {
    "id": 145,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Seorang arsitek sistem harus memilih antara layanan 'Managed Kubernetes / Container Cloud' dengan 'Traditional Virtual Private Server (VPS)' untuk tim pengembang yang menerapkan arsitektur microservices dengan 18 layanan terpisah dan siklus rilis pembaruan kode sebanyak 15 kali sehari. Pertimbangan teknis utama yang menjadikan VPS konvensional kurang efisien untuk kasus ini adalah...",
    "opsi": {
      "A": "Protokol HTTP/2 dan gRPC yang digunakan antar layanan microservices hanya dapat dirutekan di atas jaringan cloud publik tanpa dukungan IP privat",
      "B": "VPS konvensional tidak dapat menjalankan runtime kontainer seperti Docker atau Podman di atas kernel Linux modern",
      "C": "Overhead duplikasi sistem operasi penuh pada banyak VM serta tingginya kompleksitas orkestrasi manual untuk rolling update tanpa downtime, service discovery, dan pemulihan otomatis kontainer yang gagal",
      "D": "Kapasitas ruang penyimpanan pada VPS tidak dapat dipartisi untuk menampung lebih dari lima berkas biner aplikasi yang berbeda",
      "E": "Sistem operasi pada VPS mewajibkan proses reboot penuh setiap kali administrator memperbarui satu berkas konfigurasi aplikasi"
    },
    "jawaban": "C",
    "pembahasan": "Meskipun Docker bisa dipasang di VPS, mengelola 18 microservices dengan rilis 15x sehari menuntut fitur orkestrasi bawaan (auto-healing, rolling deployment, service discovery, declarative scaling) yang sangat berat jika dirakit manual di atas VPS konvensional."
  },
  {
    "id": 146,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Ketika melakukan audit keamanan dan kontinuitas bisnis terhadap infrastruktur server yang di-hosting sendiri di ruang server perusahaan versus menggunakan penyedia Cloud/Hosting bersertifikasi ISO 27001 dan SOC 2 Type II, perbedaan paling krusial terkait pemulihan bencana (Disaster Recovery) adalah...",
    "opsi": {
      "A": "Sertifikasi ISO 27001 menjamin bahwa kode aplikasi web yang ditulis oleh pengembang perusahaan otomatis bebas dari kerentanan XSS dan CSRF",
      "B": "Penyedia profesional menyediakan kemampuan replikasi snapshot lintas zona ketersediaan (Multi-AZ) dan wilayah geografis secara otomatis, sedangkan server mandiri di satu lokasi rentan kehilangan seluruh sistem dan cadangan secara bersamaan saat terjadi bencana fisik lokal (kebakaran/banjir)",
      "C": "Server mandiri di perusahaan tidak dapat dihubungkan dengan media penyimpanan eksternal untuk melakukan pencadangan berkas basis data secara berkala",
      "D": "Penyedia layanan bersertifikasi SOC 2 secara hukum mengambil alih kepemilikan hak cipta seluruh data pelanggan yang disimpan di dalam pusat data mereka",
      "E": "Infrastruktur server mandiri di kantor memiliki latensi akses lokal yang jauh lebih lambat dibandingkan mengakses server yang berada di benua lain"
    },
    "jawaban": "B",
    "pembahasan": "Standar keamanan dan DR profesional mencakup isolasi geografis (Multi-AZ/Multi-Region) sehingga insiden fisik di satu lokasi tidak memusnahkan produksi dan backup sekaligus—hal yang sulit dan mahal dibangun sendiri oleh satu perusahaan."
  },
  {
    "id": 147,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Dalam mengevaluasi performa antara menjalankan beban kerja basis data berat (OLTP) pada sebuah VPS yang menggunakan penyimpanan jaringan terdistribusi (Network Block Storage / Ceph) dibandingkan dengan server yang menggunakan penyimpanan NVMe lokal langsung (Local NVMe Passthrough/RAID), faktor teknis yang paling memengaruhi penurunan transaksi per detik (TPS) pada penyimpanan jaringan terdistribusi adalah...",
    "opsi": {
      "A": "Kapasitas ruang penyimpanan jaringan terdistribusi dibatasi maksimal sebesar 50 Gigabyte untuk setiap instans mesin virtual yang terhubung",
      "B": "Penyimpanan jaringan terdistribusi tidak mendukung sistem penguncian baris (row-level locking) pada mesin penyimpanan InnoDB milik MariaDB maupun PostgreSQL",
      "C": "Latensi tambahan pada setiap operasi penulisan kecil (write latency) akibat keharusan paket data melewati tumpukan jaringan (network stack) dan proses replikasi sinkron ke minimal dua atau tiga node penyimpanan sebelum mengirimkan konfirmasi `fsync` ke basis data",
      "D": "Protokol jaringan TCP/IP secara otomatis mengompresi setiap halaman memori basis data berukuran 16 KB menjadi 1 KB sehingga merusak struktur indeks B-Tree",
      "E": "Penyimpanan NVMe lokal tidak dapat digunakan untuk menyimpan berkas log transaksi (WAL/binlog) karena sifat memorinya yang mudah menguap saat listrik padam"
    },
    "jawaban": "C",
    "pembahasan": "Basis data OLTP sangat sensitif terhadap latensi disk pada operasi fsync(). Pada Ceph/network storage, setiap write harus melewati jaringan dan direplikasi ke beberapa node OSD sebelum di-acknowledge, menambah latensi dibanding NVMe lokal langsung."
  },
  {
    "id": 148,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah platform video streaming edukasi melayani pengguna di seluruh Indonesia dengan ukuran berkas video mencapai ratusan Megabyte per materi. Apabila seluruh trafik unduhan video disajikan langsung dari satu VPS tunggal dengan batas kuota transfer bulanan (bandwidth cap) 4 TB, masalah operasional yang akan segera muncul adalah...",
    "opsi": {
      "A": "Kapasitas RAM pada VPS akan penuh secara permanen karena seluruh berkas video yang pernah diunduh pengguna disimpan selamanya di dalam cache kernel",
      "B": "Sistem operasi Linux pada VPS tidak sanggup membaca berkas video berukuran lebih dari 100 MB tanpa memasang kartu grafis fisik tambahan di slot PCIe",
      "C": "Protokol HTTP/1.1 dan HTTP/2 melarang pengiriman konten multimedia melalui antarmuka jaringan virtual pada layanan VPS komersial",
      "D": "Kuota transfer bulanan VPS akan habis dalam waktu singkat (menimbulkan biaya overage mahal atau pembatasan kecepatan drastis) serta pengguna di wilayah yang jauh dari lokasi datacenter mengalami buffering akibat latensi tinggi; solusinya adalah memisahkan aset statis/video ke Object Storage yang terintegrasi dengan Content Delivery Network (CDN)",
      "E": "Nama domain platform streaming otomatis ditangguhkan oleh registrar DNS apabila trafik keluar melebihi 100 Mbps selama lebih dari satu jam"
    },
    "jawaban": "D",
    "pembahasan": "Menyajikan file media besar langsung dari VPS menghabiskan kuota bandwidth mahal dan membebani I/O server. Memindahkan aset statis ke Object Storage + CDN mendistribusikan beban ke edge server terdekat dengan pengguna."
  },
  {
    "id": 149,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah instansi pemerintah mewajibkan bahwa seluruh data kependudukan harus disimpan pada perangkat keras fisik yang terisolasi sepenuhnya tanpa hipervisor multitenant, namun tim TI instansi tersebut tidak memiliki tenaga ahli untuk merawat pendingin ruangan, kelistrikan, dan keamanan fisik gedung. Model layanan infrastruktur yang paling tepat memenuhi kedua syarat tersebut adalah...",
    "opsi": {
      "A": "Public Multi-Tenant VPS dengan alokasi memori bersama (ballooning) dan penyimpanan jaringan terbagi",
      "B": "Shared Hosting paket korporat dengan fitur pencadangan harian otomatis ke penyimpanan awan publik lintas negara",
      "C": "Self-Hosted Desktop Server yang ditempatkan di ruang arsip kantor kelurahan dengan koneksi modem seluler cadangan",
      "D": "Managed Dedicated Server (atau Dedicated Host di pusat data lokal yang memenuhi regulasi kedaulatan data) di mana perangkat keras fisik digunakan eksklusif oleh instansi sementara pemeliharaan fasilitas fisik datacenter dan dukungan teknis dikelola penyedia",
      "E": "Free Serverless Function yang mengeksekusi kode aplikasi di atas kontainer bersama milik penyedia global"
    },
    "jawaban": "D",
    "pembahasan": "Managed Dedicated Server memberikan isolasi perangkat keras fisik 100% (single-tenant bare metal) untuk kepatuhan regulasi sekaligus membebaskan organisasi dari kerumitan pengelolaan fasilitas fisik datacenter."
  },
  {
    "id": 150,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Jika perusahaan ingin menaikkan standar keandalan layanan `app.bisnis.id` agar tidak lagi bergantung pada satu unit server fisik Proxmox tunggal di satu pusat data (menghilangkan risiko kegagalan motherboard/catu daya total pada host fisik), evolusi arsitektur infrastruktur yang paling tepat adalah...",
    "opsi": {
      "A": "Meningkatkan kapasitas penyimpanan lokal pada server tunggal tersebut dari 1 TB menjadi 8 TB menggunakan konfigurasi RAID 0 (striping)",
      "B": "Menambahkan dua buah kartu jaringan Gigabit tambahan pada server fisik Proxmox tunggal tersebut dan menghubungkannya ke switch yang sama",
      "C": "Mengganti sistem operasi host Proxmox menjadi sistem operasi desktop standar agar proses pemulihan grafis lebih mudah dilakukan oleh staf administrasi",
      "D": "Membangun klaster Proxmox High Availability (minimal 3 node dengan shared storage Ceph/ZFS replication) atau memigrasikan beban kerja ke klaster Multi-AZ Cloud Hosting dengan Load Balancer terkelola",
      "E": "Memindahkan server fisik Proxmox tersebut dari pusat data ke ruang kantor perusahaan agar teknisi internal dapat memantaunya secara langsung setiap saat"
    },
    "jawaban": "D",
    "pembahasan": "Satu mesin fisik selalu menjadi Single Point of Failure (SPOF) pada level perangkat keras. Menghilangkan SPOF fisik membutuhkan klaster multi-node dengan HA (seperti klaster Proxmox HA + Ceph atau arsitektur Multi-AZ Cloud)."
  },
  {
    "id": 151,
    "level": "Sulit",
    "indikator": "Layanan Hosting",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur cloud hosting modern, mengapa aplikasi web yang akan dijalankan pada lingkungan 'Auto-Scaling' wajib dirancang bersifat 'Stateless' (tidak menyimpan data sesi login maupun berkas unggahan pengguna di disk lokal instans server)?",
    "opsi": {
      "A": "Karena setiap instans server dalam klaster cloud hosting menggunakan alamat IP publik yang sama sehingga berkas lokalnya otomatis tertimpa",
      "B": "Karena sistem operasi Linux pada node auto-scaling tidak memiliki direktori `/tmp` maupun hak akses tulis pada sistem berkas lokalnya",
      "C": "Karena protokol Load Balancer menolak meneruskan cookie sesi HTTP apabila server backend memiliki ruang penyimpanan lokal di atas 10 GB",
      "D": "Karena instans server dalam grup auto-scaling dapat diciptakan dan dimusnahkan secara otomatis kapan saja sesuai fluktuasi beban; data lokal akan hilang saat instans dimatikan dan permintaan berikutnya bisa diarahkan ke instans lain, sehingga sesi harus disimpan di penyimpanan eksternal terpusat seperti Redis dan Object Storage",
      "E": "Karena bahasa pemrograman sisi server seperti PHP, Python, dan Node.js tidak mengizinkan pembuatan berkas baru di lingkungan virtualisasi"
    },
    "jawaban": "D",
    "pembahasan": "Pada auto-scaling, node aplikasi bersifat ephemeral (sementara). Jika state (session/file upload) disimpan di disk lokal satu node, data tersebut hilang saat scale-in dan tidak terbaca oleh node lain saat load balancer membagi request."
  },
  {
    "id": 152,
    "level": "Sulit",
    "indikator": "Konsep Web Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah server mandiri di ruang kantor mengalami kerusakan pada keping RAM non-ECC, yang menyebabkan terjadinya 'silent data corruption' pada tabel transaksi basis data sebelum sistem akhirnya mengalami kernel panic. Mengapa server kelas enterprise di layanan hosting profesional mewajibkan penggunaan memori ECC (Error-Correcting Code)?",
    "opsi": {
      "A": "Memori ECC mengisolasi lalu lintas jaringan antar mesin virtual tanpa memerlukan konfigurasi VLAN maupun firewall",
      "B": "Memori ECC menggandakan frekuensi kecepatan bus memori hingga dua kali lipat dibandingkan modul RAM desktop standar",
      "C": "Memori ECC memiliki baterai internal sehingga seluruh isi memori RAM tetap tersimpan meskipun pasokan listrik server padam selama berhari-hari",
      "D": "Memori ECC secara otomatis melakukan kompresi data basis data sehingga kapasitas RAM 32 GB dapat menampung data sebesar 128 GB",
      "E": "Memori ECC memiliki bit paritas tambahan dan sirkuit pengendali yang mampu mendeteksi serta memperbaiki kesalahan pembalikan bit tunggal (single-bit error) secara otomatis di tingkat perangkat keras sebelum data rusak tertulis ke disk"
    },
    "jawaban": "E",
    "pembahasan": "Memori ECC mendeteksi dan mengoreksi korupsi bit memori secara real-time, mencegah kerusakan data senyap (silent corruption) dan crash sistem pada server yang beroperasi 24/7."
  },
  {
    "id": 153,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "Seorang administrator sistem membuat skrip otomasi untuk membangun template VM Debian 12 Cloud-Init di Proxmox VE (VM ID 9000) dengan rangkaian perintah berikut:\n```bash\nwget https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-generic-amd64.qcow2\nqm create 9000 --name deb12-cloud --memory 2048 --cores 2 --net0 virtio,bridge=vmbr0\nqm importdisk 9000 debian-12-generic-amd64.qcow2 local-lvm\nqm set 9000 --scsihw virtio-scsi-pci --scsi0 local-lvm:vm-9000-disk-0\nqm set 9000 --boot c --bootdisk scsi0\nqm set 9000 --ide2 local-lvm:cloudinit\nqm set 9000 --serial0 socket --vga serial0\nqm set 9000 --agent enabled=1\nqm template 9000\n```\nSelanjutnya, administrator melakukan Full Clone dari template `9000` menjadi `VM 201`, mengatur IP statis `10.10.10.201/24` pada tab Cloud-Init, mengeklik 'Regenerate Image', lalu menyalakan `VM 201`. Namun, VM gagal masuk ke sistem operasi dan berhenti pada prompt `grub rescue>` atau `Booting from Hard Disk...` yang macet.",
    "pertanyaan": "Menganalisis rangkaian perintah pembuatan template pada narasi di atas, penyebab paling mendasar yang sering membuat image `debian-12-generic-amd64.qcow2` mengalami kegagalan proses booting pada konfigurasi VM baru Proxmox VE adalah...",
    "opsi": {
      "A": "Perintah `qm importdisk` tidak mendukung format berkas `.qcow2` dan mewajibkan administrator mengonversinya terlebih dahulu ke format `.vmdk` milik VMware",
      "B": "Image cloud modern seperti `debian-12-generic-amd64.qcow2` menggunakan partisi EFI (UEFI boot), sedangkan perintah `qm create` di atas secara default menggunakan SeaBIOS tanpa parameter `--bios ovmf` dan tanpa menambahkan `--efidisk0`",
      "C": "Pengaktifan fitur `--agent enabled=1` pada saat pembuatan template akan menghapus sektor boot utama (MBR) pada disk penyimpanan `scsi0`",
      "D": "Penambahan drive `--ide2 local-lvm:cloudinit` menimpa urutan booting utama sehingga sistem mencoba melakukan booting dari drive CD-ROM metadata cloud-init",
      "E": "Kapasitas memori sebesar `--memory 2048` tidak mencukupi untuk memuat kernel dasar sistem operasi Debian 12 berbasis konsol teks"
    },
    "jawaban": "B",
    "pembahasan": "Banyak cloud image distribusi Linux modern dikonfigurasi untuk booting UEFI (atau hybrid). Jika VM di Proxmox dibuat dengan BIOS default (SeaBIOS) tanpa '--bios ovmf' dan tanpa EFI disk, atau bootloader tidak cocok, VM dapat macet saat boot."
  },
  {
    "id": 154,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "Seorang administrator sistem membuat skrip otomasi untuk membangun template VM Debian 12 Cloud-Init di Proxmox VE (VM ID 9000) dengan rangkaian perintah berikut:\n```bash\nwget https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-generic-amd64.qcow2\nqm create 9000 --name deb12-cloud --memory 2048 --cores 2 --net0 virtio,bridge=vmbr0\nqm importdisk 9000 debian-12-generic-amd64.qcow2 local-lvm\nqm set 9000 --scsihw virtio-scsi-pci --scsi0 local-lvm:vm-9000-disk-0\nqm set 9000 --boot c --bootdisk scsi0\nqm set 9000 --ide2 local-lvm:cloudinit\nqm set 9000 --serial0 socket --vga serial0\nqm set 9000 --agent enabled=1\nqm template 9000\n```\nSelanjutnya, administrator melakukan Full Clone dari template `9000` menjadi `VM 201`, mengatur IP statis `10.10.10.201/24` pada tab Cloud-Init, mengeklik 'Regenerate Image', lalu menyalakan `VM 201`. Namun, VM gagal masuk ke sistem operasi dan berhenti pada prompt `grub rescue>` atau `Booting from Hard Disk...` yang macet.",
    "pertanyaan": "Apabila pada skenario di atas proses booting kernel sebenarnya berjalan normal di latar belakang, namun layar konsol hanya menampilkan `Booting from Hard Disk...` tanpa pernah menampilkan pesan teks booting kernel hingga prompt login muncul di `qm terminal 201`, penyebab teknis pada parameter kernel Linux tamu adalah...",
    "opsi": {
      "A": "Perintah `qm template 9000` secara permanen menonaktifkan seluruh perangkat antarmuka serial pada setiap mesin virtual hasil cloning",
      "B": "Kecepatan baud rate pada antarmuka `serial0` Proxmox ditetapkan sebesar 9600 bps sedangkan kartu jaringan virtio bekerja pada kecepatan 10 Gbps",
      "C": "Layanan `sshd` di dalam VM 201 memblokir seluruh keluaran teks ke perangkat karakter `/dev/ttyS0` demi mencegah kebocoran informasi boot",
      "D": "Drive `ide2` milik cloud-init mengunci saluran interupsi IRQ nomor 4 sehingga port serial virtual tidak dapat menerima masukan papan ketik",
      "E": "Parameter argumen kernel pada bootloader GRUB di dalam image tidak menyertakan `console=ttyS0,115200` sehingga output konsol kernel tetap dikirimkan ke `tty0` (VGA) yang sudah dinonaktifkan oleh `--vga serial0`"
    },
    "jawaban": "E",
    "pembahasan": "Agar kernel Linux dan systemd mengirimkan log boot serta prompt getty ke port serial virtual, argumen kernel 'console=ttyS0' harus dikonfigurasi di GRUB—yang sering hilang pada image custom atau minimal."
  },
  {
    "id": 155,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Seorang administrator membuat VM hasil cloning dari template cloud-init dan berhasil mengonfigurasi IP statis `10.10.10.50/24` pada boot pertama. Tiga bulan kemudian, administrator mengganti IP pada tab Cloud-Init Proxmox menjadi `10.10.10.99/24`, mengeklik 'Regenerate Image', dan me-reboot VM tersebut, tetapi IP di dalam VM tetap `10.10.10.50/24`. Berdasarkan mekanisme kerja modul internal `cloud-init`, solusi paling tepat di dalam VM adalah...",
    "opsi": {
      "A": "Menghapus perangkat keras `scsi0` dari pengaturan perangkat keras VM Proxmox lalu melampirkannya kembali sebagai drive `ide0`",
      "B": "Mengubah nilai `listen_port` pada layanan `sshd` di dalam VM menjadi port 2222 agar daemon cloud-init mendeteksi adanya perubahan lingkungan jaringan",
      "C": "Menjalankan perintah `cloud-init clean --logs` (atau menghapus berkas status pada `/var/lib/cloud/instance` dan `/etc/network/interfaces.d/50-cloud-init`) lalu me-reboot VM agar cloud-init memaksa pemrosesan ulang `network-config` terbaru",
      "D": "Menjalankan perintah `apt reinstall qemu-guest-agent` di dalam VM tanpa perlu menyentuh direktori konfigurasi maupun status layanan `cloud-init`",
      "E": "Mengubah nama node host Proxmox di dalam file `/etc/hosts` agar memicu sinkronisasi ulang seluruh parameter jaringan mesin virtual"
    },
    "jawaban": "C",
    "pembahasan": "Secara default, cloud-init mencatat hash/status instance-id pada '/var/lib/cloud/' dan hanya menerapkan konfigurasi jaringan sekali per-instance kecuali instance-id berubah atau status dibersihkan melalui 'cloud-init clean'."
  },
  {
    "id": 156,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Dalam skenario otomatisasi tingkat lanjut di Proxmox VE, fitur bawaan GUI Cloud-Init hanya menyediakan kolom terbatas (User, Password, DNS, SSH Key, IP Config). Jika administrator ingin agar setiap VM hasil cloning otomatis memasang paket `nginx` dan `wireguard` serta menonaktifkan login root SSH saat pertama kali booting, mekanisme Proxmox Cloud-Init yang tepat digunakan adalah...",
    "opsi": {
      "A": "Menuliskan daftar perintah instalasi paket Linux secara langsung ke dalam kolom komentar (Notes/Description) pada halaman ringkasan (Summary) VM di Proxmox GUI",
      "B": "Membuat berkas YAML kustom pada penyimpanan snippets Proxmox (misalnya `local:snippets/user-data.yaml`) yang berisi direktif `#cloud-config` (`packages:` dan `runcmd:`), lalu melampirkannya melalui perintah `qm set <vmid> --cicustom \"user=local:snippets/user-data.yaml\"`",
      "C": "Menyisipkan skrip bash ke dalam kolom `DNS Search Domain` pada tab Cloud-Init dengan memisahkan setiap perintah menggunakan tanda titik koma",
      "D": "Mengubah ekstensi berkas disk `vm-disk-0.raw` menjadi `.sh` agar dieksekusi langsung oleh kernel host Proxmox sebelum mesin virtual dinyalakan",
      "E": "Menambahkan baris perintah `apt install` ke dalam berkas `/etc/pve/storage.cfg` pada node induk Proxmox"
    },
    "jawaban": "B",
    "pembahasan": "Parameter '--cicustom' pada Proxmox memungkinkan administrator mengganti atau melengkapi berkas user-data, meta-data, atau network-config bawaan dengan berkas YAML #cloud-config kustom yang disimpan pada storage bertipe 'snippets'."
  },
  {
    "id": 157,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Pada sistem yang sangat sibuk (high I/O load) di Proxmox, administrator mengamati bahwa sesi konsol menggunakan noVNC berbasis web terasa sangat lambat dan sering terputus, sementara akses menggunakan `qm terminal <vmid>` melalui SSH ke node Proxmox tetap responsif. Perbedaan arsitektur antara noVNC dan `qm terminal` yang menjelaskan hal ini adalah...",
    "opsi": {
      "A": "noVNC mengirimkan seluruh data tampilan layar melalui protokol UDP tanpa koreksi kesalahan sehingga paket gambar sering hilang saat jaringan sibuk",
      "B": "`qm terminal` menggunakan jalur akselerasi perangkat keras kartu grafis khusus yang memintas seluruh antrean penjadwalan prosesor pada kernel host Proxmox",
      "C": "`qm terminal` berkomunikasi langsung secara lokal melalui UNIX domain socket QEMU tanpa membungkus frame piksel grafis melalui protokol VNC dan WebSocket HTTP, sehingga overhead CPU dan bandwidth sangat minimal",
      "D": "`qm terminal` mematikan seluruh mesin virtual lain di dalam node Proxmox secara sementara selama sesi konsol serial sedang dibuka oleh administrator",
      "E": "noVNC mewajibkan proses dekripsi sertifikat SSL/TLS terpisah untuk setiap satu piksel warna yang berubah pada layar terminal mesin virtual"
    },
    "jawaban": "C",
    "pembahasan": "noVNC harus merender framebuffer grafis, mengompresi gambar via RFB/VNC, dan membungkusnya ke WebSocket HTTPS di pveproxy, sedangkan 'qm terminal' membaca aliran karakter ASCII murni langsung dari UNIX socket serial0 QEMU."
  },
  {
    "id": 158,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Ketika mengonfigurasi jaringan menggunakan `cloud-init` pada distribusi Linux modern (seperti Ubuntu 22.04/24.04 atau Debian 12 dengan Netplan), administrator mendapati galat di `/var/log/cloud-init.log` berbunyi: `Invalid config: network-config schema validation failed`. Penyebab utama kegagalan konfigurasi IP pada kondisi ini adalah...",
    "opsi": {
      "A": "Ukuran drive virtual `cloud-init` pada bus `ide2` melebihi kapasitas maksimal sebesar 4 Megabyte yang ditentukan oleh standar ISO 9660",
      "B": "Alamat IP yang dimasukkan ke dalam konfigurasi jaringan berasal dari blok jaringan privat RFC 1918 yang tidak diizinkan oleh standar Cloud-Init versi 23 ke atas",
      "C": "Layanan `systemd-networkd` tidak mendukung konfigurasi alamat IP statis dan mewajibkan penggunaan server DHCP eksternal pada setiap jaringan jembatan",
      "D": "Kesalahan struktur indentasi spasi YAML atau penggunaan parameter lama (seperti penulisan `gateway4` yang sudah deprecated pada Netplan versi baru tanpa struktur `routes:`) pada metadata jaringan",
      "E": "Kata sandi pengguna pada berkas `user-data` belum di-hash menggunakan algoritma MD5 sebelum dimasukkan ke dalam konfigurasi"
    },
    "jawaban": "D",
    "pembahasan": "Cloud-init memvalidasi struktur YAML network-config secara ketat menggunakan skema JSON/Netplan. Kesalahan indentasi atau sintaks usang (seperti gateway4 di versi Netplan tertentu) menyebabkan schema validation gagal dan IP tidak diterapkan."
  },
  {
    "id": 159,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Ketika mengotomatiskan pembuatan puluhan VM menggunakan Proxmox dan `cloud-init`, administrator menyadari bahwa berkas `user-data` kustomnya tidak dieksekusi sama sekali pada saat boot pertama, dan di dalam berkas `/var/log/cloud-init.log` ditemukan pesan: `Failed to load user-data: File did not begin with #cloud-config or #!`. Penyebab kegagalan ini adalah...",
    "opsi": {
      "A": "Perintah `qm set` pada Proxmox melarang penggunaan tanda pagar (`#`) di dalam seluruh berkas konfigurasi yang berada di direktori `snippets`",
      "B": "Berkas `user-data` disimpan menggunakan pengkodean karakter UTF-8 tanpa tanda BOM sehingga tidak dapat dibaca oleh interpreter Python milik `cloud-init`",
      "C": "Ukuran berkas `user-data` melebihi 10 baris perintah sehingga melebihi kapasitas memori cache BIOS pada mesin virtual QEMU",
      "D": "Layanan `QEMU Guest Agent` belum dijalankan di dalam template sebelum berkas `user-data` dilampirkan ke drive virtual `ide2`",
      "E": "Baris pertama (header magic) pada berkas `user-data` tidak diawali secara persis dengan komentar `#cloud-config` (untuk format YAML deklaratif) atau `#!` (untuk skrip shell), sehingga parser `cloud-init` mengabaikan isi berkas tersebut"
    },
    "jawaban": "E",
    "pembahasan": "Cloud-init mengidentifikasi tipe handler untuk berkas user-data berdasarkan baris pertama berkas (seperti '#cloud-config' atau '#!/bin/bash'). Tanpa header tersebut, cloud-init tidak mengenali format file dan melewatinya."
  },
  {
    "id": 160,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Sebuah VM produksi di Proxmox memiliki disk utama sebesar 100 GB yang diperbesar menjadi 200 GB melalui GUI Proxmox (`Disk Action -> Resize`). Namun, administrator mendapati bahwa setelah VM di-reboot, perintah `df -h` di dalam VM Debian masih menunjukkan ukuran partisi root `/` sebesar 100 GB karena layanan `cloud-init` sudah dinonaktifkan sebelumnya. Dua perintah standar di dalam terminal VM Linux (tanpa LVM) untuk memperluas partisi ke-1 pada `/dev/sda` dan sistem berkas `ext4`-nya secara online adalah...",
    "opsi": {
      "A": "`qemu-img resize /dev/sda 200G` diikuti dengan perintah `fsck -y /dev/sda1`",
      "B": "`mkfs.ext4 /dev/sda1` diikuti dengan perintah `mount -a`",
      "C": "`growpart /dev/sda 1` diikuti dengan perintah `resize2fs /dev/sda1`",
      "D": "`dd if=/dev/zero of=/dev/sda1 bs=1G` diikuti dengan perintah `swapon -a`",
      "E": "`fdisk -l /dev/sda` diikuti dengan perintah `systemctl restart systemd-udevd`"
    },
    "jawaban": "C",
    "pembahasan": "Ketika disk diperbesar dari hypervisor tanpa cloud-init aktif, administrator harus memperbesar batas partisi pada tabel partisi menggunakan 'growpart /dev/sda 1', lalu memperbesar ukuran filesystem ext4 secara online menggunakan 'resize2fs /dev/sda1'."
  },
  {
    "id": 161,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Dalam skenario tim DevOps yang mengoperasikan puluhan VM di Proxmox, saat dilakukan pembaruan aturan firewall `iptables` di dalam `VM-1` (Nginx Reverse Proxy), administrator tanpa sengaja menjalankan `iptables -P INPUT DROP` sebelum menambahkan aturan `ESTABLISHED,RELATED` dan izin port `22`, sehingga `VM-1` terputus total dari jaringan internal maupun internet. Urutan langkah pemulihan paling cepat yang dapat dilakukan administrator setelah terhubung ke host Proxmox adalah...",
    "opsi": {
      "A": "Menjalankan `qm terminal 101` (ID milik VM-1) untuk masuk melalui serial console yang tidak bergantung pada firewall jaringan, melakukan login, menjalankan `iptables -P INPUT ACCEPT` atau memperbaiki skrip firewall, lalu memverifikasi kembalinya akses situs",
      "B": "Melakukan cloning ulang dari template `VM ID 900` menjadi VM baru, memasang ulang Nginx beserta seluruh sertifikat SSL Certbot dari awal, lalu mengubah seluruh aturan DNAT di host Proxmox",
      "C": "Menambahkan aturan `MASQUERADE` baru pada rantai `POSTROUTING` di host Proxmox untuk memaksa kebijakan `INPUT DROP` di dalam kernel VM-1 kembali terbuka",
      "D": "Menghapus kartu jaringan `net0` milik VM-1 melalui web GUI Proxmox lalu menyalakan ulang VM agar sistem operasi otomatis mengatur ulang kebijakan firewall iptables",
      "E": "Mengubah pengaturan `AllowedIPs` pada klien WireGuard menjadi `0.0.0.0/0` agar paket SSH dapat menembus kebijakan `INPUT DROP` di dalam kernel VM-1"
    },
    "jawaban": "A",
    "pembahasan": "Karena VM dilengkapi serial console, administrator cukup menjalankan 'qm terminal <vmid>' di host Proxmox untuk masuk ke shell VM tanpa melewati stack jaringan/iptables dan langsung memulihkan aturan firewall."
  },
  {
    "id": 162,
    "level": "Sulit",
    "indikator": "Cloud-init pada VM Template",
    "narasi": "",
    "pertanyaan": "Saat ingin mendeploy `VM-5` baru dari template `VM ID 900` untuk menjadi server worker tambahan, administrator mengatur IP statis `10.10.10.50/24` namun lupa mengisikan kolom `Gateway (IPv4)` pada tab Cloud-Init Proxmox (membiarkannya kosong). Setelah melakukan 'Regenerate Image' dan menyalakan `VM-5`, gejala jaringan spesifik yang akan dialami `VM-5` adalah...",
    "opsi": {
      "A": "`VM-5` secara otomatis mengambil alamat IP publik `203.0.113.150` milik host Proxmox sebagai default gateway-nya melalui protokol ARP broadcast",
      "B": "Antarmuka jaringan `eth0` di dalam `VM-5` gagal menyala (`DOWN`) dan tidak memiliki alamat IP sama sekali sehingga tidak dapat di-ping oleh mesin mana pun",
      "C": "`VM-5` dapat dihubungi oleh sesama VM di subnet `10.10.10.0/24` (seperti VM-1 dan VM-4), tetapi gagal total saat mencoba mengunduh pembaruan paket `apt` dari internet maupun merespons paket dari klien VPN `10.20.20.0/24` yang tidak di-NAT",
      "D": "Layanan `cloud-init` menolak menjalankan seluruh modul konfigurasi pengguna dan SSH key apabila kolom Gateway IPv4 tidak diisi dengan angka yang valid",
      "E": "Kernel Linux di dalam `VM-5` secara otomatis mengaktifkan protokol routing dinamis RIPv2 untuk mencari alamat IP router terdekat di jaringan lokal"
    },
    "jawaban": "C",
    "pembahasan": "Tanpa default gateway, komunikasi layer 2 di dalam subnet yang sama (10.10.10.0/24) tetap berjalan normal, tetapi setiap paket yang ditujukan ke luar subnet (seperti internet 0.0.0.0/0 atau subnet VPN) akan gagal dengan pesan 'Network is unreachable'."
  },
  {
    "id": 163,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Ketika mengonfigurasi serial console pada VM Linux yang sudah terpasang dari berkas ISO standar (bukan cloud image generik), administrator sudah menambahkan `--serial0 socket --vga serial0` dan me-restart VM, tetapi perintah `qm terminal <vmid>` tetap tidak menampilkan prompt login saat ditekan Enter. Konfigurasi di dalam OS tamu Linux yang perlu diperbarui agar konsol serial aktif secara permanen adalah...",
    "opsi": {
      "A": "Menambahkan entri `ttyS0` ke dalam berkas `/etc/fstab` sebagai sistem berkas sementara berjenis `tmpfs`",
      "B": "Mengubah nilai `PermitRootLogin` menjadi `yes` di dalam `/etc/ssh/sshd_config` lalu memulai ulang layanan `ssh.service`",
      "C": "Menambahkan `console=tty0 console=ttyS0,115200n8` pada `GRUB_CMDLINE_LINUX` di `/etc/default/grub`, menjalankan `update-grub`, serta mengaktifkan layanan `systemctl enable --now serial-getty@ttyS0.service`",
      "D": "Menghapus modul kernel `virtio_net` dan menggantinya dengan emulasi kartu jaringan `e1000` pada pengaturan perangkat keras VM",
      "E": "Mengubah izin akses berkas `/dev/null` menjadi `0777` agar keluaran teks terminal dapat dialihkan ke antarmuka serial"
    },
    "jawaban": "C",
    "pembahasan": "Pada instalasi Linux dari ISO standar, GRUB dan systemd serial-getty belum tentu dikonfigurasi mendengarkan ttyS0 secara bawaan, sehingga perlu ditambahkan parameter kernel 'console=ttyS0' di GRUB dan mengaktifkan serial-getty@ttyS0."
  },
  {
    "id": 164,
    "level": "Sulit",
    "indikator": "Virtualisasi Server (Proxmox)",
    "narasi": "",
    "pertanyaan": "Dalam skenario pemeliharaan darurat pada host Proxmox, perintah `qm stop 102` gagal menghentikan VM yang mengalami hang berat dan menampilkan pesan galat `can't lock file '/var/lock/qemu-server/lock-102.conf' - got timeout` akibat proses backup sebelumnya terhenti mendadak. Urutan perintah yang tepat untuk melepaskan kunci konfigurasi VM dan menghentikannya secara paksa adalah...",
    "opsi": {
      "A": "`rm -rf /etc/pve/qemu-server/102.conf` diikuti dengan `qm list`",
      "B": "`qm destroy 102 --skiplock` diikuti dengan `qm start 102`",
      "C": "`qm terminal 102 --force` diikuti dengan `reboot`",
      "D": "`systemctl restart pveproxy` diikuti dengan `qm snapshot 102`",
      "E": "`qm unlock 102` diikuti dengan `qm stop 102`"
    },
    "jawaban": "E",
    "pembahasan": "Ketika operasi Proxmox terhenti tidak wajar, file lock tertinggal pada '/var/lock/qemu-server/lock-<vmid>.conf'. Perintah 'qm unlock <vmid>' menghapus lock tersebut sehingga 'qm stop <vmid>' dapat dijalankan."
  },
  {
    "id": 165,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "Sebuah perusahaan mengoperasikan portal aplikasi web di balik dua lapis arsitektur proxy:\n- Lapisan 1 (Edge Load Balancer / Proxy Utama): `203.0.113.10` (menerima koneksi HTTPS langsung dari klien di internet)\n- Lapisan 2 (Internal Reverse Proxy Nginx): `10.10.10.10` (menerima trafik HTTP dari Lapisan 1 dan meneruskannya ke VM Backend `10.10.10.20:8080`)\nPada konfigurasi Nginx di Lapisan 2 (`10.10.10.10`), administrator menuliskan:\n```nginx\nproxy_set_header Host $host;\nproxy_set_header X-Real-IP $remote_addr;\nproxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\nproxy_set_header X-Forwarded-Proto $scheme;\n```\nAdministrator menemukan dua kejanggalan di log aplikasi backend (`10.10.10.20`): seluruh pengunjung tercatat memiliki alamat IP `203.0.113.10` pada header `X-Real-IP`, dan skema protokol pada `X-Forwarded-Proto` selalu terbaca `http`.",
    "pertanyaan": "Berdasarkan analisis terhadap alur paket dan variabel Nginx pada narasi di atas, mengapa header `X-Real-IP` dan `X-Forwarded-Proto` yang diterima oleh backend selalu bernilai `203.0.113.10` dan `http`?",
    "opsi": {
      "A": "Karena server aplikasi backend pada port `8080` tidak mendukung pembacaan header HTTP dengan huruf kapital dan mengubahnya menjadi nilai default",
      "B": "Karena variabel `$remote_addr` pada Nginx secara permanen hanya menyimpan alamat IP gateway default sistem operasi dan tidak pernah membaca alamat IP pengirim paket",
      "C": "Karena aturan Port Forwarding pada host Proxmox secara otomatis menghapus seluruh header HTTP kustom berawalan `X-` sebelum paket tiba di VM Nginx",
      "D": "Karena bagi Nginx di Lapisan 2 (`10.10.10.10`), koneksi TCP langsung (`$remote_addr`) berasal dari Lapisan 1 (`203.0.113.10`) menggunakan skema koneksi internal `http` (`$scheme`), sehingga menimpa nilai asli dari Lapisan 1",
      "E": "Karena sertifikat SSL/TLS pada Lapisan 1 mengalami kedaluwarsa sehingga seluruh lalu lintas dari internet diturunkan secara paksa menjadi HTTP biasa"
    },
    "jawaban": "D",
    "pembahasan": "Pada arsitektur proxy bertingkat (chained proxies), $remote_addr dan $scheme di Lapisan 2 mencerminkan koneksi dari Lapisan 1 (IP Lapisan 1 dan protokol http antar-proxy). Solusinya Lapisan 2 harus meneruskan $http_x_real_ip dan $http_x_forwarded_proto (atau memakai modul ngx_http_realip_module) dari Lapisan 1."
  },
  {
    "id": 166,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "Sebuah perusahaan mengoperasikan portal aplikasi web di balik dua lapis arsitektur proxy:\n- Lapisan 1 (Edge Load Balancer / Proxy Utama): `203.0.113.10` (menerima koneksi HTTPS langsung dari klien di internet)\n- Lapisan 2 (Internal Reverse Proxy Nginx): `10.10.10.10` (menerima trafik HTTP dari Lapisan 1 dan meneruskannya ke VM Backend `10.10.10.20:8080`)\nPada konfigurasi Nginx di Lapisan 2 (`10.10.10.10`), administrator menuliskan:\n```nginx\nproxy_set_header Host $host;\nproxy_set_header X-Real-IP $remote_addr;\nproxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\nproxy_set_header X-Forwarded-Proto $scheme;\n```\nAdministrator menemukan dua kejanggalan di log aplikasi backend (`10.10.10.20`): seluruh pengunjung tercatat memiliki alamat IP `203.0.113.10` pada header `X-Real-IP`, dan skema protokol pada `X-Forwarded-Proto` selalu terbaca `http`.",
    "pertanyaan": "Untuk memperbaiki masalah pencatatan IP asli klien pada skenario proxy bertingkat di atas menggunakan modul bawaan Nginx `ngx_http_realip_module` di dalam Nginx Lapisan 2 (`10.10.10.10`), kombinasi direktif yang paling akurat ditambahkan adalah...",
    "opsi": {
      "A": "`proxy_hide_header X-Forwarded-For;` dan `proxy_pass_request_headers off;` agar server backend menghitung sendiri alamat IP klien berdasarkan ukuran paket TCP",
      "B": "`set_real_ip_from 203.0.113.10;`, `real_ip_header X-Forwarded-For;`, dan `real_ip_recursive on;` agar Nginx mempercayai header dari Lapisan 1 dan mengekstrak IP klien pertama yang bukan proxy tepercaya",
      "C": "`listen 80 default_server;` dan `server_name _;` agar Nginx mengabaikan seluruh header HTTP yang dikirimkan oleh proxy di lapisan pertama",
      "D": "`proxy_redirect http:// https://;` dan `proxy_ssl_verify off;` agar seluruh komunikasi internal otomatis terenkripsi menggunakan sertifikat Lapisan 1",
      "E": "`resolver 8.8.8.8 valid=30s;` agar Nginx melakukan pencarian DNS balik terhadap alamat IP `203.0.113.10` pada setiap permintaan masuk"
    },
    "jawaban": "B",
    "pembahasan": "Modul ngx_http_realip_module dengan 'set_real_ip_from <IP_Proxy_1>', 'real_ip_header X-Forwarded-For', dan 'real_ip_recursive on' memerintahkan Nginx mengganti nilai $remote_addr internal dengan IP klien sesungguhnya yang dikirim proxy terpercaya."
  },
  {
    "id": 167,
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Sebuah server Nginx Reverse Proxy melayani dua blok server HTTPS pada port `443` dengan sertifikat SSL/TLS yang berbeda: `domain-a.com` dan `domain-b.com` pada satu alamat IP publik yang sama. Teknologi ekstensi protokol TLS yang memungkinkan Nginx memilih dan mengirimkan sertifikat SSL yang tepat kepada klien sebelum koneksi HTTP terenkripsi terbentuk adalah...",
    "opsi": {
      "A": "HTTP Strict Transport Security (HSTS) yang memaksa peramban menyimpan salinan seluruh sertifikat publik domain di dalam registri sistem operasi",
      "B": "Server Name Indication (SNI) yang mengirimkan nama domain tujuan dalam bentuk teks terbuka pada pesan awal `ClientHello` saat proses TLS Handshake",
      "C": "Online Certificate Status Protocol (OCSP Stapling) yang menggabungkan kunci privat kedua domain menjadi satu kunci simetris tunggal",
      "D": "DNS-based Authentication of Named Entities (DANE) yang mengunduh kunci sesi TLS langsung dari catatan TXT pada server DNS publik",
      "E": "Diffie-Hellman Ephemeral Key Exchange yang mengubah nomor port tujuan HTTPS dari 443 menjadi 8443 untuk domain kedua"
    },
    "jawaban": "B",
    "pembahasan": "Tanpa SNI (Server Name Indication), server tidak tahu domain mana yang diminta klien saat TLS handshake karena header HTTP Host terenkripsi. SNI menyertakan nama host di pesan TLS ClientHello sehingga Nginx bisa menyajikan sertifikat SSL yang sesuai."
  },
  {
    "id": 168,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Perhatikan dua cuplikan konfigurasi Nginx berikut:\n**Konfigurasi A:**\n```nginx\nlocation /app {\n    proxy_pass http://10.10.10.50:8080;\n}\n```\n**Konfigurasi B:**\n```nginx\nlocation /app {\n    proxy_pass http://10.10.10.50:8080/;\n}\n```\nJika klien mengirimkan permintaan `GET /app/login?user=admin`, perbedaan tepat antara URI yang diterima oleh backend `10.10.10.50:8080` pada Konfigurasi A dan Konfigurasi B adalah...",
    "opsi": {
      "A": "Konfigurasi A akan menghapus parameter query `?user=admin`, sedangkan Konfigurasi B mempertahankan seluruh parameter query beserta header otorisasi",
      "B": "Konfigurasi A meneruskan URI lengkap `/app/login?user=admin` karena tidak ada bagian URI pada `proxy_pass`, sedangkan Konfigurasi B meneruskan `//login?user=admin` (atau `/login?user=admin` setelah normalisasi) karena `/app` diganti dengan `/`",
      "C": "Konfigurasi A hanya meneruskan permintaan berjenis metode `GET`, sedangkan Konfigurasi B secara otomatis mengubah seluruh permintaan menjadi metode `POST`",
      "D": "Konfigurasi A menghasilkan galat sintaks saat dijalankan perintah `nginx -t`, sedangkan Konfigurasi B merupakan satu-satunya format valid untuk meneruskan ke port `8080`",
      "E": "Konfigurasi A mengarahkan lalu lintas menggunakan protokol HTTPS terenkripsi, sedangkan Konfigurasi B memaksa penggunaan protokol HTTP/1.0 tanpa keepalive"
    },
    "jawaban": "B",
    "pembahasan": "Aturan URI replacement Nginx: jika proxy_pass tidak memiliki URI (Konfigurasi A), seluruh URI asli (/app/login?user=admin) diteruskan utuh. Jika proxy_pass memiliki URI '/' (Konfigurasi B), prefix yang cocok (/app) digantikan dengan '/', menyisakan '//login?user=admin'."
  },
  {
    "id": 169,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator menggunakan nama domain internal di dalam direktif `proxy_pass` dengan cara menyimpannya ke dalam variabel terlebih dahulu:\n```nginx\nset $backend_upstream \"http://web-app.internal:8080\";\nproxy_pass $backend_upstream;\n```\nSaat klien mengakses situs tersebut, Nginx langsung mengembalikan galat `502 Bad Gateway` dan mencatat pesan `no resolver defined to resolve web-app.internal` di `error.log`, meskipun nama `web-app.internal` sudah terdaftar di `/etc/hosts`. Penyebab teknis hal ini adalah...",
    "opsi": {
      "A": "Berkas `/etc/hosts` pada sistem operasi Linux hanya dibaca oleh layanan SSH dan diabaikan sepenuhnya oleh seluruh proses web server",
      "B": "Nginx melarang penggunaan tanda kutip ganda di dalam direktif `set` sehingga nama domain dianggap berisi karakter spasi ilegal yang tidak dapat dirutekan",
      "C": "Penggunaan variabel di dalam direktif `proxy_pass` hanya didukung pada versi komersial Nginx Plus dan dinonaktifkan pada versi open source",
      "D": "Port `8080` tidak dapat digabungkan dengan nama domain di dalam sebuah variabel dan harus dipisahkan menggunakan direktif `upstream`",
      "E": "Ketika `proxy_pass` menggunakan variabel (`$backend_upstream`), Nginx melakukan resolusi nama secara dinamis saat runtime dan wajib diberikan direktif `resolver <IP_DNS>;` (seperti IP `dnsmasq` lokal) karena tidak membaca `/etc/hosts` untuk variabel dinamis"
    },
    "jawaban": "E",
    "pembahasan": "Jika proxy_pass memakai hostname statis, Nginx me-resolve-nya sekali saat startup (membaca /etc/hosts atau system resolver). Namun jika memakai variabel, Nginx menunda resolusi ke waktu permintaan (runtime) dan mewajibkan direktif 'resolver' eksplisit."
  },
  {
    "id": 170,
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Pada host Proxmox dengan IP publik `203.0.113.5` dan jaringan internal `10.10.10.0/24`, administrator menerapkan aturan port forwarding untuk port 80 ke VM Web (`10.10.10.11:80`). Suatu hari, administrator menambahkan interface publik kedua dengan IP publik cadangan `203.0.113.6` pada host yang sama, dan ingin mengarahkan port 80 dari `203.0.113.6` ke VM Web kedua (`10.10.10.12:80`). Kesalahan fatal apabila administrator menulis aturan DNAT tanpa parameter `-d <IP_PUBLIK>` (hanya menulis `iptables -t nat -A PREROUTING -p tcp --dport 80 -j DNAT --to 10.10.10.11:80`) adalah...",
    "opsi": {
      "A": "Paket data yang menuju ke `203.0.113.6` akan diduplikasi dan dikirimkan secara bersamaan ke kedua mesin virtual dalam satu sesi TCP",
      "B": "Kernel Linux akan menolak memuat aturan iptables tersebut karena parameter `-d` bersifat wajib secara sintaksis pada setiap perintah di tabel `nat`",
      "C": "Kedua alamat IP publik akan otomatis digabungkan menjadi satu alamat virtual melalui protokol LACP tanpa memerlukan konfigurasi switch fisik",
      "D": "Aturan kedua untuk `10.10.10.12` akan secara otomatis menimpa dan menghapus aturan pertama untuk `10.10.10.11` di dalam memori kernel",
      "E": "Seluruh lalu lintas TCP port 80 yang masuk ke IP publik mana pun (termasuk `203.0.113.6`) maupun lalu lintas HTTP keluar dari VM internal menuju internet akan ikut dibelokkan ke `10.10.10.11:80` karena aturan tidak membatasi alamat tujuan (`-d`) maupun antarmuka masuk (`-i`)"
    },
    "jawaban": "E",
    "pembahasan": "Tanpa filter destination IP (-d) atau input interface (-i), aturan PREROUTING '--dport 80 -j DNAT' mencocokkan SEMUA paket TCP port 80 yang melewati host—baik ke IP publik kedua maupun paket HTTP keluar dari VM ke internet!"
  },
  {
    "id": 171,
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Mengapa dalam arsitektur jaringan di mana satu VM internal memiliki dua jalur gateway atau mengakses layanan internal melalui IP publik host (Hairpin NAT), mekanisme DNAT saja tanpa tambahan aturan `SNAT`/`MASQUERADE` pada lalu lintas internal-ke-internal akan menyebabkan kegagalan handshake TCP (klien mengirim `SYN`, mendapat `SYN-ACK` dari IP privat backend langsung, lalu mengirim `RST`)?",
    "opsi": {
      "A": "Karena tabel koneksi `conntrack` pada kernel Linux secara otomatis memblokir seluruh paket `SYN-ACK` yang memiliki nomor urut sequence di atas 1024",
      "B": "Karena klien internal mengirim paket `SYN` ke IP publik (`203.0.113.5`), namun server backend melihat IP sumber klien yang asli (`10.10.10.50`) di subnet yang sama dan membalas `SYN-ACK` langsung secara lokal dari `10.10.10.11`, sehingga klien menolak paket dari IP tak dikenal tersebut dengan `RST`",
      "C": "Karena perangkat switch virtual Linux Bridge (`vmbr1`) melarang dua mesin virtual dalam subnet `/24` yang sama saling bertukar frame Ethernet secara langsung",
      "D": "Karena protokol TCP mewajibkan ukuran Maximum Segment Size (MSS) sebesar 9000 byte (Jumbo Frame) setiap kali terjadi translasi alamat sumber dan tujuan",
      "E": "Karena aturan `PREROUTING` pada tabel `nat` hanya memproses paket `SYN` pertama dan membiarkan paket `ACK` berikutnya melewati jalur routing tanpa translasi"
    },
    "jawaban": "B",
    "pembahasan": "Inilah anatomi klasik masalah Hairpin NAT: klien (10.10.10.50) menghubungi 203.0.113.5; gateway mengubah tujuan ke 10.10.10.11 tanpa mengubah sumber. 10.10.10.11 membalas langsung ke 10.10.10.50; klien yang menunggu balasan dari 203.0.113.5 menganggap paket dari 10.10.10.11 tidak sah dan mengirim TCP RST."
  },
  {
    "id": 172,
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Pada konfigurasi Nginx Reverse Proxy dengan beban trafik sangat tinggi, administrator mengamati pesan galat di log: `upstream timed out (110: Connection timed out) while connecting to upstream` dan `cannot assign requested address`. Analisis penyebab pada tingkat tumpukan jaringan TCP/IP sistem operasi reverse proxy adalah...",
    "opsi": {
      "A": "Sertifikat SSL/TLS pada server reverse proxy hanya mengizinkan maksimal 100 sesi jabat tangan kriptografi dalam satu jam",
      "B": "Kapasitas ruang penyimpanan berkas log `/var/log/nginx/access.log` telah mencapai batas maksimal ukuran sistem berkas ext4 sebesar 2 Gigabyte",
      "C": "Server DNS publik memblokir alamat IP reverse proxy karena terlalu sering melakukan kueri resolusi untuk nama domain lokal",
      "D": "Terjadinya kelelahan port sementara (ephemeral port exhaustion) pada koneksi keluar dari Nginx ke IP backend tunggal akibat puluhan ribu koneksi berstatus `TIME_WAIT` yang belum dilepaskan oleh kernel",
      "E": "Kartu jaringan virtual pada VM Reverse Proxy berjalan dalam mode half-duplex sehingga tidak dapat mengirim dan menerima paket secara bersamaan"
    },
    "jawaban": "D",
    "pembahasan": "Setiap koneksi TCP baru dari Nginx ke satu IP:port backend membutuhkan satu ephemeral port unik. Pada trafik tinggi tanpa HTTP keepalive ke upstream, puluhan ribu soket masuk status TIME_WAIT dan menghabiskan port ephemeral ('cannot assign requested address')."
  },
  {
    "id": 173,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Untuk mengatasi masalah kelelahan port sementara (ephemeral port exhaustion) serta mengurangi latensi pembukaan koneksi TCP baru antara Nginx Reverse Proxy dan server backend pada trafik tinggi, konfigurasi kombinasi yang direkomendasikan pada blok `upstream` dan `location` Nginx adalah...",
    "opsi": {
      "A": "Mendefinisikan direktif `keepalive 32;` di dalam blok `upstream`, disertai pengaturan `proxy_http_version 1.1;` dan `proxy_set_header Connection \"\";` di dalam blok `location`",
      "B": "Mengubah protokol koneksi ke server backend menjadi HTTP/1.0 dan menambahkan header `Connection \"close\";` pada setiap permintaan masuk",
      "C": "Mengurangi nilai `proxy_connect_timeout` menjadi `1ms` agar koneksi yang lambat segera diputus sebelum menghabiskan port jaringan",
      "D": "Menonaktifkan seluruh mekanisme buffering respons dengan mengatur `proxy_buffering off;` dan `proxy_request_buffering off;`",
      "E": "Menambahkan sepuluh alamat IP loopback sekunder (`127.0.0.2` hingga `127.0.0.11`) pada berkas konfigurasi DNS lokal"
    },
    "jawaban": "A",
    "pembahasan": "Secara default Nginx memakai HTTP/1.0 dengan 'Connection: close' ke upstream. Mengaktifkan 'keepalive' di blok upstream bersama 'proxy_http_version 1.1' dan mengosongkan header Connection memungkinkan penggunaan ulang koneksi TCP persisten ke backend."
  },
  {
    "id": 174,
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Seorang administrator ingin mengamankan server backend internal (`10.10.10.11`) yang berada di balik Nginx Reverse Proxy (`10.10.10.10`). Meskipun akses publik sudah melalui Nginx, ia menemukan bahwa pengguna dari jaringan internal lain (misalnya jaringan Wi-Fi tamu di `10.10.20.0/24` yang terhubung ke router Proxmox) masih dapat mengakses `http://10.10.10.11` secara langsung dengan memintas Nginx Reverse Proxy. Aturan firewall `iptables` yang paling tepat untuk menutup celah ini adalah...",
    "opsi": {
      "A": "Menonaktifkan layanan `dnsmasq` pada jaringan internal sehingga perangkat di subnet Wi-Fi tamu tidak dapat menerjemahkan alamat IPv4",
      "B": "Menghapus aturan `PREROUTING` DNAT untuk port `80` pada antarmuka publik host Proxmox agar tidak ada paket yang masuk ke jaringan internal",
      "C": "Mengubah alamat IP server backend `10.10.10.11` menjadi alamat IP loopback `127.0.0.1` pada kartu jaringan utama `eth0`",
      "D": "Menambahkan aturan pada chain `INPUT` di VM backend `10.10.10.11` (atau `FORWARD` di router) yang hanya mengizinkan paket TCP port `80` berasal dari sumber `-s 10.10.10.10` (IP Reverse Proxy) dan memblokir (`DROP`) sumber lainnya",
      "E": "Menambahkan direktif `deny all;` di dalam berkas konfigurasi blok `server` milik Nginx Reverse Proxy (`10.10.10.10`)"
    },
    "jawaban": "D",
    "pembahasan": "Untuk mencegah bypass Reverse Proxy dari segmen jaringan internal lain, server backend harus membatasi akses ke port layanannya hanya dari alamat IP Reverse Proxy (-s 10.10.10.10) dan menolak akses langsung dari IP lainnya."
  },
  {
    "id": 175,
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur High Availability untuk lapisan Reverse Proxy itu sendiri (mencegah satu VM Nginx menjadi Single Point of Failure), administrator memasang dua VM Nginx identik (`10.10.10.10` dan `10.10.10.11`) serta mengonfigurasi protokol VRRP menggunakan layanan `keepalived` dengan satu Virtual IP (`10.10.10.100`). Agar arsitektur ini berfungsi saat VM Nginx utama mati, aturan Port Forwarding pada host Proxmox harus diarahkan ke...",
    "opsi": {
      "A": "Kedua alamat IP VM Nginx secara bergantian dengan membuat dua baris aturan DNAT berurutan yang memiliki tujuan port dan protokol identik",
      "B": "Alamat Virtual IP (`10.10.10.100`) yang berpindah secara otomatis melalui paket multicast/unicast VRRP ke VM Nginx cadangan apabila node utama berhenti mengirimkan detak jantung (heartbeat)",
      "C": "Alamat IP broadcast `10.10.10.255` agar kedua server Nginx memproses setiap permintaan HTTP yang masuk secara paralel",
      "D": "Alamat IP privat salah satu server aplikasi backend secara langsung apabila layanan Nginx pada kedua proxy mengalami gangguan",
      "E": "Antarmuka jaringan loopback `127.0.0.1` pada host Proxmox yang secara otomatis mendeteksi status kesehatan layanan di dalam VM"
    },
    "jawaban": "B",
    "pembahasan": "Keepalived (VRRP) mengelola satu Virtual IP (VIP) mengambang (10.10.10.100) yang menempel pada node Master dan otomatis pindah ke Backup saat Master down. Dengan mengarahkan DNAT ke VIP, failover proxy terjadi transparan tanpa mengubah aturan firewall."
  },
  {
    "id": 176,
    "level": "Sulit",
    "indikator": "Konfigurasi Nginx Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Pada VM Nginx Reverse Proxy, administrator mengaktifkan pembatasan laju permintaan (`limit_req_zone`) berbasis alamat IP untuk melindungi halaman login `app.bisnis.id` dari serangan brute-force:\n`limit_req_zone $binary_remote_addr zone=login_limit:10m rate=5r/m;`\nNamun setelah beberapa saat, seluruh pengunjung situs dari internet secara bersamaan mengalami pemblokiran HTTP `503 Service Temporarily Unavailable` saat mencoba login, meskipun setiap pengunjung hanya mencoba satu kali. Penyebab paling mungkin pada topologi jaringan atau proxy di depan Nginx adalah...",
    "opsi": {
      "A": "Parameter `rate=5r/m` pada Nginx diartikan oleh sistem sebagai maksimal lima permintaan per bulan untuk seluruh domain yang ada di server",
      "B": "Ukuran zona memori sebesar `10m` hanya mampu menyimpan riwayat maksimal lima alamat IP pengunjung dalam kurun waktu satu bulan",
      "C": "Adanya lapisan proxy/CDN (seperti Cloudflare) atau aturan SNAT di depan Nginx yang membuat variabel `$binary_remote_addr` selalu berisi satu alamat IP yang sama milik proxy/gateway untuk semua pengunjung internet",
      "D": "Direktif `limit_req_zone` tidak kompatibel dengan protokol HTTPS pada port `443` dan hanya boleh digunakan pada layanan HTTP biasa",
      "E": "Layanan `dnsmasq` lokal pada host Proxmox mengirimkan ribuan permintaan ping ke halaman login setiap detiknya"
    },
    "jawaban": "C",
    "pembahasan": "Jika Nginx berada di belakang CDN atau gateway yang melakukan SNAT pada trafik masuk, $binary_remote_addr bagi Nginx adalah IP CDN/gateway tersebut. Akibatnya batas 5 permintaan/menit dihitung kumulatif untuk seluruh dunia dan memblokir semua pengguna."
  },
  {
    "id": 177,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "Sebuah perguruan tinggi mengintegrasikan infrastruktur jaringan hybrid untuk domain resmi `univ.ac.id`. Di internet publik, catatan DNS untuk `siakad.univ.ac.id` dan `elearning.univ.ac.id` diarahkan menggunakan A Record ke IP publik gateway kampus `203.0.113.200`. Di dalam kampus, jaringan dibagi menjadi VLAN Dosen/Mahasiswa (`172.16.0.0/16`) yang menggunakan server DNS internal `172.16.1.1` (menjalankan `dnsmasq` dengan catatan lokal `address=/univ.ac.id/10.10.10.10`), serta VLAN Server (`10.10.10.0/24`) tempat VM Nginx Reverse Proxy (`10.10.10.10`) dan VM Backend berada.",
    "pertanyaan": "Menganalisis efek dari baris konfigurasi `address=/univ.ac.id/10.10.10.10` pada `dnsmasq` di dalam VLAN Dosen/Mahasiswa pada narasi di atas, masalah sampingan kritis yang akan langsung dialami oleh pengguna di dalam kampus ketika mencoba mengakses situs web utama kampus `www.univ.ac.id` yang sebenarnya di-hosting di cloud eksternal (`198.51.100.77`) adalah...",
    "opsi": {
      "A": "Direktif `address=/univ.ac.id/10.10.10.10` pada `dnsmasq` bersifat wildcard untuk seluruh subdomain di bawah `univ.ac.id`, sehingga `www.univ.ac.id` ikut diarahkan ke proxy internal `10.10.10.10` alih-alih ke server cloud eksternal `198.51.100.77`",
      "B": "Layanan `dnsmasq` tidak mengizinkan penggunaan nama domain dengan ekstensi tiga tingkat seperti `.ac.id` sehingga seluruh kueri DNS kampus akan mengalami galat `SERVFAIL`",
      "C": "Pengguna di dalam kampus tidak akan dapat mengakses `siakad.univ.ac.id` karena alamat `10.10.10.10` berada di luar rentang subnet `172.16.0.0/16`",
      "D": "Server DNS publik di internet akan menyalin aturan wildcard tersebut dan memutus akses seluruh pengguna luar negeri menuju `www.univ.ac.id`",
      "E": "Protokol DNSSEC pada peramban modern akan memblokir akses ke `siakad.univ.ac.id` karena alamat IP internal tidak memiliki tanda tangan kriptografi dari registrar domain"
    },
    "jawaban": "A",
    "pembahasan": "Dalam dnsmasq, 'address=/domain.com/IP' mencocokkan domain.com BESERTA SELURUH subdomain-nya (*.domain.com). Untuk menghindari penyadapan subdomain eksternal (www.univ.ac.id), administrator harus menuliskan spesifik per subdomain (address=/siakad.univ.ac.id/10.10.10.10)."
  },
  {
    "id": 178,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "Sebuah perguruan tinggi mengintegrasikan infrastruktur jaringan hybrid untuk domain resmi `univ.ac.id`. Di internet publik, catatan DNS untuk `siakad.univ.ac.id` dan `elearning.univ.ac.id` diarahkan menggunakan A Record ke IP publik gateway kampus `203.0.113.200`. Di dalam kampus, jaringan dibagi menjadi VLAN Dosen/Mahasiswa (`172.16.0.0/16`) yang menggunakan server DNS internal `172.16.1.1` (menjalankan `dnsmasq` dengan catatan lokal `address=/univ.ac.id/10.10.10.10`), serta VLAN Server (`10.10.10.0/24`) tempat VM Nginx Reverse Proxy (`10.10.10.10`) dan VM Backend berada.",
    "pertanyaan": "Pada skenario kampus di atas, jika pembaruan sertifikat SSL/TLS Let's Encrypt menggunakan Certbot dilakukan pada saat aturan port forwarding port `80` sedang dimatikan sementara untuk pemeliharaan jaringan, mengapa perintah `certbot renew` langsung gagal dengan galat `Timeout during connect (likely firewall problem)` meskipun port `443` masih terbuka?",
    "opsi": {
      "A": "Karena metode validasi standar `HTTP-01 challenge` mengharuskan server Let's Encrypt di internet membuat koneksi masuk ke port TCP `80` IP publik (`203.0.113.200`) untuk mengunduh berkas token dari jalur `/.well-known/acme-challenge/` di VM Nginx",
      "B": "Karena perangkat lunak Certbot mengirimkan kunci privat sertifikat SSL ke server Let's Encrypt melalui port TCP `80` dalam bentuk paket ICMP terfragmentasi",
      "C": "Karena catatan DNS `A Record` untuk `siakad.univ.ac.id` otomatis terhapus dari server nama otoritatif apabila port `80` ditutup lebih dari 5 menit",
      "D": "Karena protokol HTTPS pada port `443` tidak dapat memperbarui sertifikatnya sendiri apabila port `80` tidak aktif mengirimkan sinyal sinkronisasi waktu NTP",
      "E": "Karena aturan DNS lokal `dnsmasq` pada VLAN kampus memblokir komunikasi keluar dari VM Nginx menuju server OCSP Let's Encrypt di internet"
    },
    "jawaban": "A",
    "pembahasan": "Validasi HTTP-01 Let's Encrypt selalu menghubungi domain target di port 80 publik melalui jalur /.well-known/acme-challenge/<token>. Jika port forwarding port 80 ditutup, server ACME Let's Encrypt akan mengalami connection timeout."
  },
  {
    "id": 179,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Apabila sebuah organisasi menginginkan penerbitan sertifikat Wildcard SSL (`*.contoh.id`) di server Nginx Reverse Proxy agar tidak perlu menerbitkan ulang sertifikat setiap kali menambahkan subdomain backend baru, metode validasi Let's Encrypt yang wajib digunakan adalah...",
    "opsi": {
      "A": "`SMTP-01 challenge` yang mengirimkan tautan konfirmasi otomatis ke alamat email `admin@contoh.id` melalui port `25`",
      "B": "`HTTP-01 challenge` dengan meletakkan satu berkas verifikasi tunggal di dalam direktori root halaman `default_server` pada port `80`",
      "C": "`TLS-ALPN-01 challenge` dengan membuka seluruh rentang port TCP dari `8000` hingga `9000` pada aturan firewall gateway publik",
      "D": "`DNS-01 challenge` yang memverifikasi kepemilikan domain dengan menambahkan catatan `TXT Record` khusus (`_acme-challenge.contoh.id`) melalui API penyedia DNS publik",
      "E": "`ICMP-01 challenge` yang mengirimkan paket ping dengan muatan kunci publik ke alamat IP gateway ISP"
    },
    "jawaban": "D",
    "pembahasan": "Let's Encrypt secara ketat mewajibkan tantangan DNS-01 (pembuatan TXT record _acme-challenge) untuk menerbitkan sertifikat wildcard (*.domain); validasi HTTP-01 tidak diizinkan untuk wildcard."
  },
  {
    "id": 180,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator menerapkan layanan DNS-over-HTTPS (DoH) atau pengaturan browser modern (Secure DNS) pada komputer klien di jaringan lokal laboratorium. Akibatnya, meskipun konfigurasi DHCP jaringan sudah memberikan alamat DNS lokal `dnsmasq` (`10.10.10.1`), peramban klien tetap gagal membuka domain lokal `ujian.lab.local`. Analisis akar penyebab kejadian ini adalah...",
    "opsi": {
      "A": "Protokol DHCP hanya mengirimkan alamat gateway default dan tidak pernah mengirimkan parameter alamat server DNS kepada sistem operasi klien",
      "B": "Layanan `dnsmasq` secara otomatis mengonversi seluruh kueri UDP port `53` menjadi paket HTTP biasa yang ditolak oleh peramban web modern",
      "C": "Ekstensi domain `.local` merupakan domain tingkat atas komersial yang baru didaftarkan sehingga hanya dapat diterjemahkan oleh server DNS bersertifikat",
      "D": "Fitur Secure DNS (DoH) pada peramban mengenkripsi kueri DNS melalui port HTTPS `443` langsung ke resolver publik (seperti Cloudflare/Google), sehingga memintas resolver DNS lokal port `53` yang diberikan oleh DHCP",
      "E": "Firewall pada host Proxmox memblokir seluruh lalu lintas port `53` yang berasal dari alamat IP privat di dalam subnet yang sama"
    },
    "jawaban": "D",
    "pembahasan": "Browser modern dengan fitur DNS-over-HTTPS (DoH) aktif membungkus kueri DNS dalam lalu lintas HTTPS (TCP 443) langsung ke penyedia DoH publik, mengabaikan server DNS lokal port 53 dari DHCP sehingga domain lokal tidak ditemukan."
  },
  {
    "id": 181,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur jaringan terintegrasi yang menempatkan Nginx Reverse Proxy di belakang router firewall, administrator mengamati bahwa alamat IP publik dari registrar domain sudah diubah dari IP lama (`203.0.113.10`) ke IP server baru (`203.0.113.99`). Namun, selama beberapa jam ke depan, sebagian pengguna masih masuk ke server lama sementara sebagian lainnya sudah masuk ke server baru. Parameter pada zona DNS yang mengendalikan durasi penyimpanan catatan DNS lama di server resolver perantara (ISP) selama masa transisi ini adalah...",
    "opsi": {
      "A": "Nilai `TTL` (Time To Live) pada catatan `A Record` yang sebaiknya diturunkan (misalnya menjadi 60 atau 300 detik) jauh sebelum proses migrasi IP dilakukan",
      "B": "Nilai `Serial Number` pada catatan `SOA Record` yang wajib dikurangi satu angka setiap kali terjadi perubahan alamat IP publik",
      "C": "Nilai `Priority` pada catatan `MX Record` yang menentukan urutan server mana yang harus dihubungi lebih dahulu oleh peramban klien",
      "D": "Nilai `Keepalive Timeout` pada berkas konfigurasi `nginx.conf` yang menahan sesi TCP pengguna lama tetap terhubung ke IP lama",
      "E": "Nilai `Netmask` pada antarmuka publik host Proxmox yang secara otomatis membagi lalu lintas masuk antara IP lama dan IP baru"
    },
    "jawaban": "A",
    "pembahasan": "TTL (Time To Live) menentukan berapa detik resolver DNS perantara boleh menyimpan cache record sebelum bertanya kembali ke nameserver otoritatif. Menurunkan TTL sebelum migrasi mempercepat peralihan trafik ke IP baru."
  },
  {
    "id": 182,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator ingin melayani tiga aplikasi web pada port `443` menggunakan satu IP publik: dua di antaranya adalah situs web HTTP/2 biasa yang di-terminate SSL-nya di Nginx Reverse Proxy, sedangkan aplikasi ketiga adalah layanan khusus yang mewajibkan verifikasi sertifikat klien (Mutual TLS / mTLS) langsung di level server aplikasi backend tanpa didekripsi oleh Nginx. Fitur khusus pada Nginx (modul `ngx_stream_core_module`) yang memungkinkan pemisahan lalu lintas TLS tanpa dekripsi berdasarkan nama domain SNI sebelum diteruskan ke backend adalah...",
    "opsi": {
      "A": "Menambahkan aturan `PREROUTING` pada `iptables` yang mencocokkan isi muatan string nama domain pada paket terenkripsi TLS menggunakan modul `string`",
      "B": "Menonaktifkan seluruh sertifikat SSL pada blok `http { ... }` dan mengganti direktif `proxy_pass` menjadi `fastcgi_pass` pada port `443`",
      "C": "Menggunakan blok `stream { ... }` dengan direktif `ssl_preread on;` untuk membaca nilai `$ssl_preread_server_name` (SNI) lalu merutekan paket TCP mentah ke masing-masing backend (TLS Passthrough)",
      "D": "Mengonfigurasi server DNS publik untuk mengirimkan nomor port tujuan yang berbeda-beda sesuai dengan versi protokol TLS yang digunakan klien",
      "E": "Mengubah protokol transport layanan backend ketiga dari TCP menjadi UDP agar tidak bertabrakan dengan sesi HTTPS milik Nginx"
    },
    "jawaban": "C",
    "pembahasan": "Modul stream Nginx dengan 'ssl_preread on' membaca header SNI pada pesan ClientHello tanpa melakukan terminasi SSL (TLS Passthrough), sehingga koneksi mTLS dapat diteruskan utuh dalam bentuk terenkripsi langsung ke backend."
  },
  {
    "id": 183,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator ingin memastikan bahwa komunikasi antara Nginx Reverse Proxy (`10.10.10.10`) dan server backend internal (`10.10.10.20:8443`) tetap terenkripsi menggunakan HTTPS internal dengan sertifikat yang ditandatangani oleh Certificate Authority (CA) internal perusahaan. Direktif konfigurasi pada blok `location` Nginx yang memerintahkan Nginx untuk memverifikasi keaslian sertifikat SSL milik server backend menggunakan sertifikat CA internal tersebut adalah...",
    "opsi": {
      "A": "`proxy_ssl_trusted_certificate /etc/nginx/ssl/internal-ca.crt;` disertai `proxy_ssl_verify on;`",
      "B": "`ssl_certificate /etc/nginx/ssl/internal-ca.crt;` disertai `ssl_stapling on;`",
      "C": "`proxy_set_header SSL-Verify \"true\";` disertai `proxy_pass http://10.10.10.20:8443;`",
      "D": "`add_header Strict-Transport-Security \"max-age=31536000\";` pada blok `server` port `80`",
      "E": "`resolver 10.10.10.1;` disertai `proxy_ssl_session_reuse off;` tanpa menentukan berkas sertifikat CA"
    },
    "jawaban": "A",
    "pembahasan": "Untuk memvalidasi sertifikat backend pada koneksi upstream HTTPS, Nginx menggunakan 'proxy_ssl_verify on;' bersama 'proxy_ssl_trusted_certificate' yang menunjuk ke berkas root/intermediate CA penerbit sertifikat backend."
  },
  {
    "id": 184,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Sebuah situs web dinamis di balik Nginx Reverse Proxy melayani unduhan berkas laporan berformat CSV yang dihasilkan secara dinamis oleh skrip backend selama 45 detik sebelum byte pertama dikirimkan, dan ukuran berkasnya mencapai 500 MB. Agar Nginx tidak menghabiskan ruang disk lokalnya untuk menampung seluruh berkas sementara sebelum dikirim ke klien serta tidak memutus koneksi saat menunggu byte pertama, kombinasi direktif Nginx yang tepat adalah...",
    "opsi": {
      "A": "`client_body_buffer_size 1k;` dan `proxy_connect_timeout 5s;` agar koneksi diulang secara otomatis setiap lima detik hingga berkas selesai dibuat",
      "B": "`proxy_buffering off;` (untuk mengalirkan data langsung ke klien secara real-time tanpa buffering disk proxy) dan `proxy_read_timeout 120s;` (agar Nginx sabar menunggu 45 detik pemrosesan awal backend)",
      "C": "`gzip on;` dan `gzip_min_length 1000;` agar Nginx menunggu seluruh berkas 500 MB selesai dibuat lalu memadatkannya di dalam RAM",
      "D": "`proxy_cache_valid 200 60m;` dan `proxy_ignore_headers Set-Cookie;` agar berkas laporan pribadi milik satu pengguna tersimpan untuk semua pengunjung lain",
      "E": "`keepalive_requests 1;` dan `sendfile off;` agar setiap paket TCP berukuran 1 Kilobyte dikirimkan melalui sesi koneksi yang terpisah"
    },
    "jawaban": "B",
    "pembahasan": "Dengan 'proxy_buffering off', respons dari upstream langsung diteruskan secara streaming ke klien tanpa disimpan ke temp file disk Nginx, sementara 'proxy_read_timeout 120s' mencegah pemutusan koneksi selama jeda 45 detik sebelum byte pertama dikirim."
  },
  {
    "id": 185,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Pada layanan `dnsmasq` di jaringan internal Proxmox, ketika sebuah VM melakukan kueri DNS terhadap domain publik yang tidak ada (`tidak-ada-sama-sekali.com`), administrator memperhatikan bahwa `dnsmasq` terus meneruskan kueri domain tunggal tanpa titik (single-label domain seperti `server-db`) ke server upstream publik `8.8.8.8`, yang berpotensi membocorkan nama host internal ke internet. Dua direktif konfigurasi pada `dnsmasq` untuk mencegah kebocoran kueri domain lokal/single-label ke DNS publik adalah...",
    "opsi": {
      "A": "`cache-size=0` (menonaktifkan penyimpanan cache lokal) dan `strict-order` (mengacak urutan pemilihan server DNS upstream)",
      "B": "`no-resolv` (melarang membaca berkas `/etc/resolv.conf`) dan `no-hosts` (mengabaikan seluruh entri di dalam berkas `/etc/hosts`)",
      "C": "`domain-needed` (mencegah penerusan nama polos tanpa titik/domain ke upstream) dan `bogus-priv` (mencegah penerusan kueri reverse lookup untuk rentang IP privat RFC 1918 ke upstream)",
      "D": "`bind-dynamic` (mengikat seluruh antarmuka jaringan baru) dan `expand-hosts` (menambahkan ekstensi `.com` pada semua nama lokal)",
      "E": "`log-queries` (mencatat seluruh permintaan DNS ke syslog) dan `clear-on-reload` (menghapus tabel ARP saat layanan dimuat ulang)"
    },
    "jawaban": "C",
    "pembahasan": "Direktif 'domain-needed' memerintahkan dnsmasq tidak meneruskan nama tanpa titik (plain names) ke upstream DNS, sedangkan 'bogus-priv' memblokir reverse DNS lookup IP privat (10.x, 192.168.x) agar tidak bocor ke internet."
  },
  {
    "id": 186,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Dalam arsitektur jaringan sekolah yang memiliki dua server `dnsmasq` internal (Primer `10.10.10.1` dan Sekunder `10.10.10.2`), administrator menambahkan catatan domain baru `rapor.sekolah.local` di server Primer tetapi lupa menyinkronkannya ke server Sekunder. Akibatnya, klien yang mendapatkan kedua alamat DNS via DHCP mengalami perilaku akses yang tidak konsisten ('kadang terbuka, kadang Server Not Found'). Penyebab teknis dari perilaku acak ini adalah...",
    "opsi": {
      "A": "Sistem operasi klien tidak selalu menggunakan DNS Primer secara eksklusif; beberapa resolver klien melakukan penyeimbangan beban atau beralih ke DNS Sekunder saat terjadi sedikit latensi, dan jika DNS Sekunder menjawab `NXDOMAIN` lebih cepat, klien langsung menerima hasil kegagalan tersebut",
      "B": "Server DNS Sekunder secara otomatis menghapus seluruh catatan domain yang dibuat pada server Primer melalui protokol sinkronisasi zona AXFR",
      "C": "Protokol DHCP mengirimkan alamat DNS Primer kepada perangkat bersistem operasi Linux dan alamat DNS Sekunder khusus kepada perangkat Windows",
      "D": "Layanan Nginx Reverse Proxy menolak permintaan HTTP apabila klien menggunakan alamat server DNS Sekunder saat menerjemahkan nama domain",
      "E": "Kabel jaringan virtual pada Proxmox secara acak membuang 50% paket UDP yang ditujukan ke port `53` pada alamat IP ganjil"
    },
    "jawaban": "A",
    "pembahasan": "DNS Sekunder bukan sekadar cadangan pasif; banyak OS mengirim kueri paralel atau failover cepat. Karena NXDOMAIN adalah jawaban DNS yang sah (otoritatif dari server sekunder yang tidak punya record lokal), OS langsung gagal membuka situs tanpa bertanya ulang ke Primer."
  },
  {
    "id": 187,
    "level": "Sulit",
    "indikator": "Integrasi DNS, Port Forwarding, dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Seorang administrator ingin menerapkan kebijakan keamanan 'HTTP Strict Transport Security' (HSTS) dengan flag `preload` pada Nginx Reverse Proxy agar peramban web di seluruh dunia tidak pernah lagi mencoba mengakses domain perusahaan melalui HTTP biasa (port 80) yang rentan terhadap serangan SSL Stripping. Namun sebelum menambahkan direktif `add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains; preload\" always;`, risiko operasional paling serius yang harus dipastikan terlebih dahulu oleh administrator adalah...",
    "opsi": {
      "A": "Seluruh subdomain di bawah domain utama wajib sudah memiliki sertifikat SSL/TLS valid dan mendukung HTTPS secara permanen, karena sekali domain masuk daftar HSTS Preload browser, akses HTTP biasa ke subdomain mana pun akan diblokir keras tanpa tombol bypass oleh peramban selama minimal satu tahun",
      "B": "Pengaktifan header HSTS akan otomatis mematikan fungsi aturan Port Forwarding pada port `80` di router utama sehingga validasi Certbot HTTP-01 tidak dapat berjalan lagi",
      "C": "Header HSTS menyebabkan server Nginx Reverse Proxy menolak seluruh permintaan yang berasal dari perangkat seluler bersistem operasi Android maupun iOS",
      "D": "Penambahan parameter `always` pada `add_header` akan menghapus seluruh header `Set-Cookie` yang dikirimkan oleh aplikasi backend di belakang proxy",
      "E": "Sertifikat SSL/TLS dari Let's Encrypt tidak kompatibel dengan kebijakan HSTS Preload dan mewajibkan pembelian sertifikat Extended Validation (EV) komersial"
    },
    "jawaban": "A",
    "pembahasan": "Flag 'includeSubDomains; preload' pada HSTS mengunci seluruh domain induk beserta semua subdomainnya ke HTTPS secara keras di level browser. Jika ada satu subdomain internal/lama yang hanya berjalan di HTTP, pengguna tidak akan bisa membukanya sama sekali."
  },
  {
    "id": 188,
    "level": "Sulit",
    "indikator": "DNS dan Reverse Proxy",
    "narasi": "",
    "pertanyaan": "Ketika mengintegrasikan `dnsmasq` sebagai server DNS lokal untuk puluhan mesin virtual di Proxmox, administrator mengamati bahwa perintah `dig @10.10.10.1 www.vm1.net` berjalan sangat cepat (1 ms), tetapi perintah `dig @10.10.10.1 -x 10.10.10.11` (Reverse DNS Lookup / PTR record) mengembalikan status `NXDOMAIN` meskipun catatan `address=/www.vm1.net/10.10.10.11` sudah ada. Agar `dnsmasq` otomatis menyediakan catatan PTR (reverse lookup) sekaligus A record tanpa konfigurasi ganda, pendekatan yang tepat adalah...",
    "opsi": {
      "A": "Menuliskan pemetaan IP dan nama host ke dalam berkas `/etc/hosts` pada server yang menjalankan `dnsmasq` (atau menggunakan direktif `host-record=www.vm1.net,10.10.10.11`), karena `dnsmasq` secara otomatis menghasilkan catatan `A` maupun `PTR` dari entri `hosts`/`host-record` sedangkan `address=/.../` hanya menghasilkan forward `A/AAAA` record",
      "B": "Menambahkan baris `server=10.10.10.11` pada berkas `/etc/dnsmasq.conf` agar `dnsmasq` menanyakan nama host langsung ke server backend melalui port `80`",
      "C": "Mengubah ekstensi nama domain menjadi `.arpa` pada setiap blok `server_name` di dalam konfigurasi Nginx Reverse Proxy",
      "D": "Menambahkan aturan `DNAT` pada tabel `nat` untuk membelokkan seluruh paket UDP port `53` menuju layanan SSH di port `22`",
      "E": "Mengaktifkan fitur `DNSSEC` pada `dnsmasq` dengan mengunduh kunci akar kriptografi dari server ICANN setiap kali VM dinyalakan"
    },
    "jawaban": "A",
    "pembahasan": "Dalam dnsmasq, direktif 'address=/domain/ip' hanya berfungsi untuk forward lookup (domain -> IP), sedangkan entri pada '/etc/hosts' atau direktif 'host-record=' secara otomatis melayani forward lookup (A/AAAA) sekaligus reverse lookup (PTR)."
  },
  {
    "id": 189,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "Sebuah perusahaan mengoperasikan infrastruktur Proxmox VE di pusat data dengan topologi jaringan sebagai berikut:\n- Host Proxmox IP Publik: `198.51.100.40` (`vmbr0`)\n- Subnet Internal VM: `10.10.10.0/24` (`vmbr1` dengan IP gateway Proxmox `10.10.10.1`)\n- VM VPN WireGuard: `10.10.10.5` (subnet terowongan VPN `10.20.20.0/24`, IP antarmuka `wg0` server `10.20.20.1/24`, port UDP `51820`)\n- VM HestiaCP Panel: `10.10.10.11` (antarmuka web panel HTTPS pada port `8083`)\nAdministrator telah membuat aturan port forwarding UDP `51820` dari `198.51.100.40` ke `10.10.10.5:51820`. Laptop administrator berhasil melakukan handshake WireGuard (mendapat IP `10.20.20.2`) dan dapat melakukan `ping` ke `10.10.10.5`, namun gagal mengakses `https://10.10.10.11:8083` maupun `ping` ke `10.10.10.11`.",
    "pertanyaan": "Menganalisis topologi dan hasil pengujian koneksi pada narasi di atas, tiga syarat berantai yang wajib terpenuhi agar paket dari klien VPN (`10.20.20.2`) dapat menjangkau `VM HestiaCP` (`10.10.10.11`) dan menerima paket balasannya kembali adalah...",
    "opsi": {
      "A": "(1) Port TCP `8083` dibuka pada firewall publik `198.51.100.40`, (2) fitur proteksi CSRF pada HestiaCP dinonaktifkan secara permanen, dan (3) antarmuka `wg0` dijalankan pada mode bridge layer 2",
      "B": "(1) `AllowedIPs` di konfigurasi klien menyertakan `10.10.10.0/24`, (2) `net.ipv4.ip_forward=1` aktif di dalam VM VPN `10.10.10.5`, dan (3) terdapat aturan `MASQUERADE` pada `wg0` menuju `10.10.10.0/24` ATAU rute statis `10.20.20.0/24 via 10.10.10.5` pada `VM HestiaCP`/gateway `10.10.10.1`",
      "C": "(1) `AllowedIPs` di klien diatur ke `127.0.0.1/32`, (2) layanan `dnsmasq` dipasang di dalam VM HestiaCP, dan (3) alamat IP `10.10.10.11` diubah menjadi `10.20.20.11`",
      "D": "(1) Kunci privat server WireGuard disalin ke berkas konfigurasi Nginx di VM HestiaCP, (2) aturan `DNAT` ditambahkan untuk port `8083` menuju `10.20.20.2`, dan (3) MTU `wg0` diturunkan menjadi 512 byte",
      "E": "(1) Layanan QEMU Guest Agent dimatikan pada kedua VM, (2) protokol transportasi WireGuard diubah dari UDP menjadi TCP port `443`, dan (3) tabel routing pada laptop klien dikosongkan"
    },
    "jawaban": "B",
    "pembahasan": "Agar lalu lintas melintasi subnet VPN (10.20.20.0/24) ke subnet VM (10.10.10.0/24): klien harus merutekan 10.10.10.0/24 ke wg0 (AllowedIPs), VM VPN harus meneruskan paket (ip_forward=1), dan VM tujuan (10.10.10.11) harus tahu jalur balik ke 10.20.20.0/24 (via SNAT/MASQUERADE di VM VPN atau static route)."
  },
  {
    "id": 190,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "Sebuah perusahaan mengoperasikan infrastruktur Proxmox VE di pusat data dengan topologi jaringan sebagai berikut:\n- Host Proxmox IP Publik: `198.51.100.40` (`vmbr0`)\n- Subnet Internal VM: `10.10.10.0/24` (`vmbr1` dengan IP gateway Proxmox `10.10.10.1`)\n- VM VPN WireGuard: `10.10.10.5` (subnet terowongan VPN `10.20.20.0/24`, IP antarmuka `wg0` server `10.20.20.1/24`, port UDP `51820`)\n- VM HestiaCP Panel: `10.10.10.11` (antarmuka web panel HTTPS pada port `8083`)\nAdministrator telah membuat aturan port forwarding UDP `51820` dari `198.51.100.40` ke `10.10.10.5:51820`. Laptop administrator berhasil melakukan handshake WireGuard (mendapat IP `10.20.20.2`) dan dapat melakukan `ping` ke `10.10.10.5`, namun gagal mengakses `https://10.10.10.11:8083` maupun `ping` ke `10.10.10.11`.",
    "pertanyaan": "Pada skenario di atas, administrator memilih menggunakan aturan `PostUp = iptables -t nat -A POSTROUTING -s 10.20.20.0/24 -d 10.10.10.0/24 -j MASQUERADE` di dalam VM VPN (`10.10.10.5`) alih-alih menambahkan rute statis pada setiap VM internal. Konsekuensi teknis yang tercatat pada log akses web HestiaCP (`10.10.10.11`) ketika administrator berhasil login ke `https://10.10.10.11:8083` adalah...",
    "opsi": {
      "A": "Koneksi terowongan WireGuard akan terputus secara otomatis setiap 60 detik akibat konflik pelacakan koneksi antara tabel NAT Proxmox dan VM VPN",
      "B": "Panel HestiaCP akan kembali memunculkan galat `Potential CSRF use detected` karena alamat IP sumber klien berbeda dengan alamat IP antarmuka `wg0`",
      "C": "Seluruh sesi login administrator dari klien VPN mana pun akan tercatat berasal dari alamat IP `10.10.10.5` (IP internal VM VPN) karena alamat asal `10.20.20.2` telah diterjemahkan oleh `MASQUERADE`",
      "D": "Sertifikat SSL/TLS milik HestiaCP akan ditolak secara mutlak oleh peramban klien karena akses dilakukan melewati proses translasi SNAT internal",
      "E": "Administrator hanya dapat melihat halaman login panel tetapi tidak diizinkan menekan tombol simpan pada pengaturan DNS maupun basis data"
    },
    "jawaban": "C",
    "pembahasan": "Karena paket dari 10.20.20.2 di-MASQUERADE oleh VM VPN (10.10.10.5) sebelum masuk ke 10.10.10.11, HestiaCP melihat koneksi datang dari 10.10.10.5 (header Host tetap 10.10.10.11:8083 sehingga bebas CSRF, namun IP klien di log tercatat sebagai 10.10.10.5)."
  },
  {
    "id": 191,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Sebuah aplikasi panel kontrol berbasis web mengimplementasikan mekanisme pertahanan berlapis terhadap serangan CSRF menggunakan pola 'Synchronizer Token Pattern' sekaligus atribut cookie `SameSite=Strict` dan validasi header `Origin`/`Host`. Apabila seorang penyerang membuat situs jebakan `https://promo-gratis.com` yang berisi formulir HTML tersembunyi yang otomatis melakukan `POST` ke `https://10.10.10.11:8083/add/user/` saat administrator yang sedang terhubung VPN membukanya, lapisan pertahanan pertama pada peramban modern yang langsung mencegah pengiriman cookie sesi administrator adalah...",
    "opsi": {
      "A": "Aturan Port Forwarding pada host Proxmox yang otomatis menolak paket HTTP `POST` apabila ukuran muatannya lebih kecil dari ukuran paket `GET`",
      "B": "Protokol enkripsi WireGuard yang memindai seluruh muatan kode HTML halaman web eksternal dan memblokir formulir yang mengandung tag `<input type=\"hidden\">`",
      "C": "Atribut cookie `SameSite=Strict` yang menginstruksikan peramban untuk tidak pernah menyertakan cookie sesi pada permintaan lintas situs (cross-site request) yang dipicu dari domain eksternal `promo-gratis.com`",
      "D": "Sertifikat SSL/TLS pada server HestiaCP yang memaksa peramban klien untuk menutup tab situs eksternal secara otomatis saat terdeteksi skrip JavaScript",
      "E": "Layanan `dnsmasq` lokal yang memblokir resolusi seluruh nama domain di internet selama sesi login panel HestiaCP masih aktif di peramban"
    },
    "jawaban": "C",
    "pembahasan": "Atribut 'SameSite=Strict' pada cookie mencegah browser mengirimkan cookie sesi dalam permintaan yang berasal dari situs pihak ketiga (cross-site), sehingga permintaan POST dari situs jebakan tiba di server tanpa identitas sesi."
  },
  {
    "id": 192,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Dalam konfigurasi keamanan WireGuard untuk infrastruktur produksi, administrator menambahkan parameter opsional `PresharedKey` (PSK) di dalam blok `[Peer]` selain pasangan `PrivateKey` dan `PublicKey`. Tujuan kriptografis dari penambahan `PresharedKey` simetris 256-bit tersebut adalah...",
    "opsi": {
      "A": "Mengizinkan terowongan WireGuard beroperasi di atas protokol TCP port `80` apabila jaringan Wi-Fi publik memblokir seluruh port UDP",
      "B": "Menggantikan kebutuhan pembuatan `PublicKey` pada sisi klien sehingga satu berkas konfigurasi klien yang sama dapat dibagikan kepada seratus staf berbeda",
      "C": "Memungkinkan server WireGuard melakukan autentikasi nama pengguna dan kata sandi ke server Active Directory atau LDAP milik perusahaan",
      "D": "Mempercepat proses jabat tangan koneksi VPN dengan melewati seluruh tahapan verifikasi tanda tangan digital pada setiap paket UDP",
      "E": "Memberikan lapisan enkripsi simetris tambahan di atas pertukaran kunci publik Curve25519 untuk melindungi lalu lintas terowongan terhadap ancaman serangan komputer kuantum di masa depan (post-quantum resistance)"
    },
    "jawaban": "E",
    "pembahasan": "WireGuard mendukung PresharedKey opsional per-peer untuk menambahkan lapisan kunci simetris pra-berbagi, memberikan perlindungan post-quantum security terhadap penyadapan lalu lintas hari ini yang didekripsi di masa depan."
  },
  {
    "id": 193,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Ketika klien VPN WireGuard berada di balik router NAT seluler atau jaringan Wi-Fi hotel yang memiliki tabel pelacakan koneksi (conntrack) dengan waktu habis (timeout) UDP sangat singkat (misalnya 30 detik), sesi koneksi SSH administrator ke server internal sering terputus atau membeku ketika didiamkan sebentar. Parameter konfigurasi di sisi klien WireGuard untuk menjaga pemetaan port NAT tetap hidup adalah...",
    "opsi": {
      "A": "Menambahkan baris `PostUp = ping -i 1 10.20.20.1` pada bagian `[Interface]` server VPN untuk membanjiri terowongan dengan paket ICMP",
      "B": "Mengubah nilai `ListenPort` pada bagian `[Interface]` klien menjadi port `53` agar router hotel menganggapnya sebagai lalu lintas DNS permanen",
      "C": "Menaikkan ukuran MTU pada antarmuka `wg0` menjadi `1500` byte agar paket data tidak terfragmentasi saat melewati jaringan seluler",
      "D": "Menambahkan direktif `PersistentKeepalive = 25` pada bagian `[Peer]` di konfigurasi klien agar klien mengirimkan paket keepalive terenkripsi kosong setiap 25 detik",
      "E": "Mengubah alamat subnet jaringan VPN dari IPv4 kelas A (`10.20.20.0/24`) menjadi rentang alamat IPv6 Link-Local (`fe80::/10`)"
    },
    "jawaban": "D",
    "pembahasan": "WireGuard bersifat 'silent' (tidak mengirim paket apa pun saat tidak ada data). Di balik NAT agresif, pemetaan port UDP bisa kedaluwarsa; 'PersistentKeepalive = 25' mengirim paket keepalive tiap 25 detik untuk menjaga lubang NAT tetap terbuka."
  },
  {
    "id": 194,
    "level": "Sulit",
    "indikator": "Keamanan Web (CSRF) dan Akses Server",
    "narasi": "",
    "pertanyaan": "Seorang administrator menghubungkan laptopnya ke VPN WireGuard dengan pengaturan Full Tunnel (`AllowedIPs = 0.0.0.0/0`), namun mengalami masalah 'MTU Blackhole': perintah `ping` ke server internal berjalan lancar dan halaman login ringan terbuka, tetapi saat memuat halaman panel HestiaCP yang berat atau mengunduh berkas besar, koneksi langsung macet (hang). Penyebab teknis di lapisan jaringan dari gejala ini adalah...",
    "opsi": {
      "A": "Algoritma enkripsi ChaCha20-Poly1305 yang digunakan oleh WireGuard secara otomatis membuang paket data yang berukuran di atas 512 byte",
      "B": "Kapasitas buffer memori pada kartu jaringan laptop klien tidak sanggup menampung lebih dari sepuluh paket UDP secara berurutan dalam satu detik",
      "C": "Overhead header enkapsulasi WireGuard (sekitar 60–80 byte) menyebabkan paket berukuran penuh 1500 byte melebihi batas MTU jalur internet ISP setelah dienkapsulasi, sementara paket ICMP 'Fragmentation Needed' diblokir oleh firewall di tengah jalur",
      "D": "Layanan panel HestiaCP menolak mengirimkan aset JavaScript yang berukuran besar apabila alamat IP klien berasal dari rentang jaringan privat",
      "E": "Aturan Port Forwarding pada host Proxmox membatasi ukuran maksimal setiap sesi koneksi UDP hanya sebesar 1 Megabyte"
    },
    "jawaban": "C",
    "pembahasan": "Enkapsulasi WireGuard menambah 60 byte (IPv4) atau 80 byte (IPv6) header. Jika MTU wg0 tidak diturunkan (misal menjadi 1420 atau 1380) dan Path MTU Discovery terhambat firewall yang memblokir ICMP, paket besar akan hilang diam-diam (PMTUD blackhole)."
  },
  {
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Ketika merancang sistem multi-tenant di mana ratusan pelanggan dapat mengarahkan domain kustom mereka sendiri (custom domain CNAME) ke alamat server Nginx Reverse Proxy perusahaan, tantangan teknis utama terkait sertifikat SSL/TLS adalah tidak mungkinnya menulis ratusan blok `server` statis dan menjalankan Certbot secara manual setiap kali pelanggan menambah domain. Arsitektur reverse proxy modern yang dirancang khusus untuk menyelesaikan masalah 'On-Demand TLS' (penerbitan sertifikat SSL otomatis saat permintaan HTTPS pertama kali datang untuk domain tersebut) adalah...",
    "opsi": {
      "A": "Menerbitkan satu buah sertifikat SSL tunggal dari Let's Encrypt yang berisi 10.000 nama domain berbeda di dalam kolom Subject Alternative Name (SAN)",
      "B": "Menggunakan reverse proxy modern seperti Caddy Server (dengan fitur On-Demand TLS dan endpoint validasi `ask`) atau Nginx yang dipadukan dengan modul OpenResty/Lua (`ssl_certificate_by_lua_block`) untuk memuat sertifikat secara dinamis dari penyimpanan terpusat",
      "C": "Menonaktifkan verifikasi sertifikat SSL pada peramban seluruh pengunjung situs pelanggan menggunakan header HTTP `X-Ignore-SSL-Errors: 1`",
      "D": "Menggunakan sertifikat self-signed yang dihasilkan secara acak setiap detik oleh skrip bash di dalam VM Reverse Proxy",
      "E": "Meminta setiap pelanggan untuk mengirimkan berkas kunci privat domain mereka melalui email terbuka lalu me-restart layanan Nginx setiap 5 menit"
    },
    "jawaban": "B",
    "pembahasan": "Let's Encrypt membatasi maksimal 100 SAN per sertifikat dan me-reload Nginx ribuan kali tidak skalabel. Solusi industri menggunakan Caddy On-Demand TLS atau OpenResty (Nginx + Lua) yang menerbitkan dan menyimpan sertifikat dinamis di Redis/storage tanpa reload.",
    "id": 195
  },
  {
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Perhatikan konfigurasi blok `upstream` pada Nginx Reverse Proxy untuk tiga server backend berikut:\n```nginx\nupstream backend_pool {\n    least_conn;\n    server 10.10.10.11:80 max_fails=3 fail_timeout=30s;\n    server 10.10.10.12:80 max_fails=3 fail_timeout=30s;\n    server 10.10.10.13:80 backup;\n}\n```\nBerdasarkan parameter konfigurasi di atas, kondisi tepat di mana server `10.10.10.13:80` mulai menerima lalu lintas permintaan dari Nginx adalah...",
    "opsi": {
      "A": "Hanya ketika kedua server utama (`10.10.10.11` dan `10.10.10.12`) sama-sama dinyatakan tidak tersedia (down) setelah masing-masing mengalami 3 kali kegagalan komunikasi dalam rentang waktu 30 detik",
      "B": "Setiap kali jumlah koneksi aktif pada server `10.10.10.11` dan `10.10.10.12` melebihi angka 3 koneksi bersamaan dalam waktu kurang dari 30 detik",
      "C": "Secara bergantian mengikuti urutan algoritma Round-Robin pada setiap permintaan ketiga yang masuk ke dalam server Nginx Reverse Proxy",
      "D": "Khusus untuk menangani permintaan dengan metode HTTP `POST` dan `PUT`, sedangkan metode `GET` tetap ditangani oleh dua server utama",
      "E": "Hanya pada saat dilakukan proses pencadangan malam hari ketika kedua server utama sedang menjalankan skrip pemeliharaan basis data"
    },
    "jawaban": "A",
    "pembahasan": "Parameter 'backup' menandai server cadangan yang tidak akan dikirimi trafik selama server-server primer masih hidup. Server backup baru aktif mengambil alih beban ketika seluruh server primer dinyatakan down (melampaui max_fails=3 dalam fail_timeout=30s).",
    "id": 196
  },
  {
    "level": "Sulit",
    "indikator": "Reverse Proxy dan Virtual Hosting",
    "narasi": "",
    "pertanyaan": "Dalam pengaturan Virtual Hosting dengan Nginx di belakang Reverse Proxy atau saat menangani banyak blok server dengan nama domain panjang (subdomain bertingkat banyak), administrator menjalankan `nginx -t` dan menemui pesan galat: `could not build server_names_hash, you should increase server_names_hash_bucket_size: 64`. Penyebab teknis dan direktif perbaikan yang harus ditambahkan di dalam blok `http { ... }` adalah...",
    "opsi": {
      "A": "Jumlah berkas sertifikat SSL di direktori `/etc/letsencrypt/` melebihi 64 berkas; solusinya menghapus sertifikat domain lama dari server",
      "B": "Jumlah atau panjang karakter nama domain pada direktif `server_name` melampaui ukuran ember tabel hash memori default (32/64 byte); solusinya menambahkan `server_names_hash_bucket_size 128;` di dalam blok `http`",
      "C": "Kapasitas memori cache DNS lokal sudah penuh sebanyak 64 entri; solusinya me-restart layanan `dnsmasq` pada host Proxmox",
      "D": "Panjang URL permintaan dari klien melebihi 64 karakter; solusinya memperbesar nilai `large_client_header_buffers` menjadi 64 Megabyte",
      "E": "Jumlah proses pekerja Nginx melebihi jumlah inti prosesor fisik; solusinya mengubah `worker_processes` menjadi angka tetap `64`"
    },
    "jawaban": "B",
    "pembahasan": "Nginx menyimpan daftar server_name dalam tabel hash untuk pencarian O(1) yang sangat cepat. Jika banyak nama domain atau ada domain sangat panjang, bucket hash default tidak muat dan perlu diperbesar via 'server_names_hash_bucket_size 128;'.",
    "id": 197
  },
  {
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Ketika menganalisis tabel pelacakan koneksi kernel Linux (`conntrack -L`) pada host Proxmox yang menjalankan puluhan aturan Port Forwarding (DNAT) dan SNAT (MASQUERADE) dengan trafik tinggi, administrator mendapati pesan `nf_conntrack: table full, dropping packet` di `dmesg`. Dampak langsung yang dirasakan pengguna layanan web dan VPN di server tersebut adalah...",
    "opsi": {
      "A": "Layanan Nginx Reverse Proxy secara otomatis mengalihkan seluruh lalu lintas HTTPS menuju port `22` milik layanan SSH",
      "B": "Seluruh berkas sistem operasi pada partisi root host Proxmox berubah menjadi mode baca-saja (read-only) untuk mencegah kerusakan disk",
      "C": "Aturan port forwarding pada tabel `nat` otomatis terhapus satu per satu dimulai dari nomor urut baris yang paling bawah",
      "D": "Koneksi baru dari pengunjung internet maupun klien VPN gagal terbentuk secara acak (paket SYN/UDP awal dibuang kernel) karena tabel status translasi NAT di memori sudah penuh",
      "E": "Alamat IP publik pada kartu jaringan utama host Proxmox dilepaskan kembali ke server DHCP milik penyedia layanan internet"
    },
    "jawaban": "D",
    "pembahasan": "Setiap sesi NAT (DNAT/SNAT) dicatat di dalam tabel nf_conntrack kernel agar paket balasan tahu ke mana harus diterjemahkan kembali. Saat tabel ini penuh akibat trafik tinggi atau serangan SYN flood, kernel membuang paket koneksi baru.",
    "id": 198
  },
  {
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Pada host Proxmox yang menjalankan layanan IPv4 dan IPv6 secara bersamaan (Dual-Stack), administrator mengamati bahwa aturan port forwarding pada utilitas `iptables` hanya meneruskan lalu lintas IPv4, sementara klien modern yang memiliki konektivitas IPv6 langsung menghubungi catatan `AAAA Record` domain dan gagal terhubung (Connection Refused). Dua langkah solusi yang konsisten untuk menyelaraskan akses IPv6 pada arsitektur tersebut adalah...",
    "opsi": {
      "A": "Menambahkan parameter `--ipv6` pada perintah `iptables -t nat` karena utilitas `iptables` secara otomatis mengelola tabel routing IPv4 dan IPv6 dalam satu basis data",
      "B": "Menambahkan aturan port forwarding IPv6 yang setara menggunakan utilitas `ip6tables` (atau `nftables`) menuju alamat IPv6 privat VM Reverse Proxy, ATAU merutekan blok subnet IPv6 publik yang didelegasikan ISP langsung ke VM Reverse Proxy tanpa NAT",
      "C": "Mengubah nilai port `80` pada `AAAA Record` DNS publik menjadi port `8080` agar klien IPv6 otomatis dialihkan melalui terowongan teredo",
      "D": "Menonaktifkan seluruh antarmuka loopback pada VM Reverse Proxy agar layanan Nginx hanya mendengarkan koneksi pada protokol IPv4",
      "E": "Menjalankan perintah `iptables-save > /etc/iptables/rules.v6` agar seluruh aturan NAT IPv4 disalin langsung menjadi aturan firewall IPv6"
    },
    "jawaban": "B",
    "pembahasan": "Utilitas iptables hanya mengelola paket IPv4; IPv6 dikelola oleh ip6tables (atau nftables untuk keduanya). Pada IPv6, administrator dapat menggunakan ip6tables DNAT atau lebih idiomatis merutekan prefix IPv6 global langsung ke VM proxy.",
    "id": 199
  },
  {
    "level": "Sulit",
    "indikator": "Network Address Translation (NAT) / Port Forwarding",
    "narasi": "",
    "pertanyaan": "Sebuah sistem operasi Debian modern pada host Proxmox menggunakan kerangka kerja firewall `nftables` sebagai backend default di balik perintah `iptables` (`iptables-nft`). Ketika administrator memuat aturan firewall dari berkas `/etc/nftables.conf` sekaligus menjalankan skrip `iptables` lawas yang berisi aturan port forwarding DNAT, potensi konflik kritis yang terjadi di dalam netfilter kernel adalah...",
    "opsi": {
      "A": "Adanya dua tabel NAT terpisah (`ip nat` milik `iptables-nft` dan `ip nft_nat` milik `nftables` asli) pada hook `prerouting` dengan prioritas yang saling bertabrakan sehingga salah satu aturan DNAT diabaikan atau tertimpa",
      "B": "Kernel Linux secara otomatis mematikan seluruh antarmuka jaringan fisik apabila mendeteksi penggunaan perintah `iptables` di atas Debian 12",
      "C": "Seluruh paket data UDP yang melewati port `51820` akan diubah menjadi paket ICMP Echo Request oleh modul terjemahan `nftables`",
      "D": "Berkas `/etc/iptables/rules.v4` akan terhapus secara otomatis oleh daemon `systemd` setiap kali layanan `nftables` dimuat ulang",
      "E": "Protokol TCP tidak dapat melakukan jabat tangan tiga arah (3-way handshake) apabila modul kernel `nf_tables` aktif bersamaan dengan `nf_conntrack`"
    },
    "jawaban": "A",
    "pembahasan": "Mencampur aturan NAT pada framework nftables native dan iptables-nft secara bersamaan dapat memicu konflik prioritas hook netfilter di kernel; praktik terbaik adalah menyatukan seluruh aturan NAT pada satu tool saja (nftables atau iptables secara konsisten).",
    "id": 200
  }
];

export const FULL_BANK_TKJ_ASJ = bankSoalAdministrasiServer;
export {
  FULL_BANK_TKJ_ASJ as FULL_BANK_TKJ_SERVER,
  FULL_BANK_TKJ_ASJ as bankSoalTKJ_ASJ,
  FULL_BANK_TKJ_ASJ as bankSoalAdminServer,
  FULL_BANK_TKJ_ASJ as bankSoalAdministrasiServer
};
export default FULL_BANK_TKJ_ASJ;

if (typeof window !== "undefined") {
  window.FULL_BANK_TKJ_ASJ = FULL_BANK_TKJ_ASJ;
  window.bankSoalAdministrasiServer = FULL_BANK_TKJ_ASJ;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = FULL_BANK_TKJ_ASJ;
}

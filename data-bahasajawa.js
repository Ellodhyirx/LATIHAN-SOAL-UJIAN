/**
 * Bank Soal Bahasa Jawa (200 Soal Pilihan Ganda - Kurikulum SMA/MA)
 * Distribusi Tingkat Kesulitan: 70 Mudah, 70 Menengah, 60 Sulit
 * Cakupan Materi:
 * 1. Aksara Jawa (Nulis Jawa)
 * 2. Pewayangan: Pandawa Lima dan Punakawan
 * 3. Tembang Macapat (11 Tembang, Serat Wedhatama, Serat Tripama)
 * 4. Geguritan (Puisi Jawa Modern)
 * 5. Cerita Rakyat (Cerita Legendha)
 * 6. Unggah-Ungguh Basa Jawa
 * 7. Kawruh Kagunan Basa (Paribasan, Bebasan, Saloka, Wangsalan, Parikan)
 * 8. Teks Pawarta dan Artikel Budaya Jawa (Busana Adat & Rumah Adat Joglo)
 * 9. Sesorah (Pidato Bahasa Jawa)
 */

const bankSoalBahasaJawa = [
  {
    "id": 1,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Aksara Jawa nglegena utawa carakan cacahe ana 20 kang ngemot kisah Ajisaka. Aksara kang nduweni teges 'padha jayane' sajrone urutan carakan yaiku...",
    "pilihan": [
      "ꦲ ꦤ ꦕ ꦫ ꦏ (Ha Na Ca Ra Ka)",
      "ꦩ ꦒ ꦧ ꦛ ꦔ (Ma Ga Ba Tha Nga)",
      "ꦥ ꦝ ꦗ ꦪ ꦚ (Pa Dha Ja Ya Nya)",
      "ꦢ ꦠ ꦱ ꦮ ꦭ (Da Ta Sa Wa La)",
      "ꦏ ꦒ ꦠ ꦥ ꦧ (Ka Ga Ta Pa Ba)"
    ],
    "jawaban": "C",
    "pembahasan": "Urutan aksara carakan nduweni makna filosofis kisah utusane Ajisaka: Ha Na Ca Ra Ka (ana utusan), Da Ta Sa Wa La (padha pasulayan/tukaran), Pa Dha Ja Ya Nya (padha digdayane/jayane), Ma Ga Ba Tha Nga (padha dadi bathang)."
  },
  {
    "id": 2,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Kanggo ngowahi swara vokal dhasar /a/ ing aksara nglegena dadi swara /i/, /u/, /é/, /ê/, lan /o/, dibutuhake piranti wujud...",
    "pilihan": [
      "Pasangan aksara",
      "Sandhangan swara",
      "Sandhangan panyigeg wanda",
      "Sandhangan wyanjana",
      "Aksara murda"
    ],
    "jawaban": "B",
    "pembahasan": "Sandhangan swara digunakake kanggo ngowahi vokal /a/ dadi vokal liyane, yaiku wulu (i), suku (u), taling (é/è), pepet (ê), lan taling tarung (o)."
  },
  {
    "id": 3,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Gatekna tulisan aksara Jawa iki: ꦧꦸꦏꦸꦧꦫꦸ. Wacan Latin kang trep saka tulisan aksara Jawa kasebut yaiku...",
    "pilihan": [
      "Buka baru",
      "Baku baru",
      "Buku baru",
      "Buku biru",
      "Batu baru"
    ],
    "jawaban": "C",
    "pembahasan": "ꦧ (ba) + ꦸ (suku = u) -> bu; ꦏ (ka) + ꦸ (suku = u) -> ku; ꦧ (ba) -> ba; ꦫ (ra) + ꦸ (suku = u) -> ru. Mula diwaca 'Buku baru'."
  },
  {
    "id": 4,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Sandhangan panyigeg wanda kang digunakake kanggo mateni swara konsonan /-ng/ ing pungkasane wanda yaiku...",
    "pilihan": [
      "Cecak (ꦁ)",
      "Cakra (ꦿ)",
      "Wignyan (ꦃ)",
      "Pangkon (꧀)",
      "Layaran (ꦂ)"
    ],
    "jawaban": "A",
    "pembahasan": "Sandhangan panyigeg wanda ana papat: wignyan kanggo sesigeg -h (ꦃ), layar kanggo sesigeg -r (ꦂ), cecak kanggo sesigeg -ng (ꦁ), lan pangkon kanggo mateni aksara ing pungkasane ukara."
  },
  {
    "id": 5,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Ing tata cara panulisan aksara Jawa, pasangan aksara kang panulisane manggon ing sisih tengene aksara kang dipasangi (sejajar) yaiku pasangan...",
    "pilihan": [
      "Ka (꧀ꦏ), Ta (꧀ꦠ), La (꧀ꦭ)",
      "Ha (꧀ꦲ), Sa (꧀ꦱ), Pa (꧀ꦥ)",
      "Na (꧀ꦤ), Da (꧀ꦢ), Wa (꧀ꦮ)",
      "Ca (꧀ꦕ), Ra (꧀ꦫ), Ya (꧀ꦪ)",
      "Ma (꧀ꦩ), Ga (꧀ꦒ), Ba (꧀ꦧ)"
    ],
    "jawaban": "B",
    "pembahasan": "Pasangan aksara Jawa kang manggon ing sisih tengen (jejer karo aksara kang dipatèni) mung ana telu, yaiku pasangan Ha (꧀ꦲ), Sa (꧀ꦱ), lan Pa (꧀ꦥ). Liyane manggon ing sangisore aksara utawa tugel burine."
  },
  {
    "id": 6,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Aksara rekan digunakake kanggo nulis tembung-tembung serapan saka basa manca (utamane basa Arab). Wujud aksara rekan kanggo swara 'fa' utawa 'va' yaiku...",
    "pilihan": [
      "ꦥ꦳",
      "ꦢ꦳",
      "ꦏ꦳",
      "ꦗ꦳",
      "ꦒ꦳"
    ],
    "jawaban": "A",
    "pembahasan": "Aksara rekan ditengeri nganggo cecak telu (꦳) ing ndhuwure aksara carakan: ꦏ꦳ (kha), ꦢ꦳ (dza), ꦥ꦳ (fa/va), ꦗ꦳ (za), lan ꦒ꦳ (gha)."
  },
  {
    "id": 7,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Nalika nulis angka Jawa ing satengahe ukara, angka kasebut kudu diapit dening tandha wacan kang diarani...",
    "pilihan": [
      "Pada pangkat (꧇)",
      "Pada guru (꧊)",
      "Pada lungsi (꧉)",
      "Adeg-adeg (꧋)",
      "Pada lingsa (꧈)"
    ],
    "jawaban": "A",
    "pembahasan": "Amarga wujude angka Jawa akeh kang meh padha karo aksara carakan (kayata 1 padha ga, 2 padha nga, 7 padha la), mula panulisane ing satengahe ukara wajib diapit pada pangkat (꧇...꧇)."
  },
  {
    "id": 8,
    "tingkat": "Mudah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Aksara Swara ing tata tulis aksara Jawa cacahe ana lima kanggo nulis huruf vokal ing wiwitan tembung manca. Aksara swara kanggo vokal 'U' yaiku...",
    "pilihan": [
      "ꦈ",
      "ꦆ",
      "ꦌ",
      "ꦎ",
      "ꦄ"
    ],
    "jawaban": "A",
    "pembahasan": "Lima aksara swara yaiku: ꦄ (A), ꦆ (I), ꦈ (U), ꦌ (E), lan ꦎ (O). Aksara swara ora kena dadi pasangan lan ora kena diwenehi sandhangan swara."
  },
  {
    "id": 9,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Tembung 'krupuk' lan 'kyai' menawa ditulis nganggo aksara Jawa mbutuhake sandhangan wyanjana kanggo ngganteni panulisan pasangan ra lan ya. Sandhangan wyanjana kang trep kanggo kaloro tembung kasebut kanthi urut yaiku...",
    "pilihan": [
      "Cakra lan pengkal",
      "Cakra lan keret",
      "Layar lan wignyan",
      "Pengkal lan cakra",
      "Keret lan pengkal"
    ],
    "jawaban": "A",
    "pembahasan": "Tembung 'krupuk' ngemot gugus konsonan kr- mula nganggo cakra (ꦿ), dene 'kyai' ngemot gugus konsonan ky- mula nganggo pengkal (ꦾ). Keret (ꦽ) mung kanggo gugus konsonan kanthi vokal pepet (kre-)."
  },
  {
    "id": 10,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Gatekna tembung-tembung iki: (1) kreteg, (2) srengenge, (3) prajurit, (4) trenggiling. Tembung kang panulisane kudu nggunakake sandhangan wyanjana 'keret' (ꦽ) yaiku nomer...",
    "pilihan": [
      "(1), (2), lan (4)",
      "(1), (3), lan (4)",
      "(1), (2), lan (3)",
      "(2), (3), lan (4)",
      "(1) lan (3) wae"
    ],
    "jawaban": "A",
    "pembahasan": "Keret (ꦽ) iku sesulih saka cakra + pepet (kre). Ing tembung 'kreteg' (1), 'srengenge' (2), lan 'trenggiling' (4), vokal sawuse konsonan r yaiku pepet (ê). Dene 'prajurit' (3) nggunakake cakra biasa (pra)."
  },
  {
    "id": 11,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Panulisan tembung 'mangan sega' ing aksara Jawa kang bener miturut paugeran pasangan yaiku...",
    "pilihan": [
      "ꦩꦔꦤꦱꦼꦒ",
      "ꦩꦔꦤ꧀ꦯꦼꦒ",
      "ꦩꦔꦤ꧀ꦱꦺꦒ",
      "ꦩꦔꦤ꧀ꦱꦒ",
      "ꦩꦔꦤ꧀ꦱꦼꦒ"
    ],
    "jawaban": "E",
    "pembahasan": "ꦩꦔꦤ꧀ (mangan) dipateni nganggo pasangan ꦱ (sa) kang manggon ing sisih tengene aksara ꦤ (na), banjur diwenehi sandhangan pepet (ꦼ) dadi ꦱꦼ (se), lan diakhiri ꦒ (ga)."
  },
  {
    "id": 12,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Ing ngisor iki kang mujudake paugeran baku panggunaan Aksara Murda sajrone tata tulis aksara Jawa yaiku...",
    "pilihan": [
      "Panulisane kudu diwenehi tandha pada pangkat ing ngarep lan burine tembung",
      "Digunakake ing saben wiwitan ukara kaya huruf kapital ing ejaan Latin",
      "Kabeh aksara carakan sing cacahe rong puluh nduweni wujud aksara murda",
      "Digunakake kanggo pakurmatan jeneng wong, gelar, lan jeneng papan panggonan",
      "Bisa dipasangi sandhangan pangkon ing pungkasaning ukara utawa tembung"
    ],
    "jawaban": "D",
    "pembahasan": "Aksara Murda dudu huruf kapital, nanging aksara pakurmatan (tata prungu/tata tulis) kanggo asma tokoh/ratu, gelar, lembaga, utawa jeneng panggonan. Cacahe mung ana 8 (Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba) lan ora kena dipangku."
  },
  {
    "id": 13,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Gatekna tulisan angka Jawa ing ukara iki: ꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇. Wacan angka Jawa kasebut yaiku...",
    "pilihan": [
      "Taun 2026",
      "Taun 2029",
      "Taun 2027",
      "Taun 2024",
      "Taun 2025"
    ],
    "jawaban": "A",
    "pembahasan": "Angka Jawa: ꧒ (2), ꧐ (0), ꧒ (2), ꧖ (6). Mula ꧇꧒꧐꧒꧖꧇ diwaca 2026."
  },
  {
    "id": 14,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Tembung 'bapak tindak' menawa ditulis nganggo aksara Jawa bakal nemoni aksara 'ka' ketemu 'ta'. Kepriye cara panulisane kang bener?",
    "pilihan": [
      "Aksara 'ka' dipangku dhisik banjur ditulis aksara 'ta' ing burine",
      "Aksara 'ka' diilangi banjur diganti sandhangan wignyan ing pungkasane",
      "Aksara 'ka' diwenehi pasangan 'ta' kang manggon ing sisih tengene aksara 'ka'",
      "Aksara 'ta' owah dadi aksara murda supaya ora perlu nganggo pasangan",
      "Aksara 'ka' diwenehi pasangan 'ta' kang manggon ing sangisore aksara 'ka'"
    ],
    "jawaban": "E",
    "pembahasan": "Ing satengahe ukara, sesigeg (konsonan mati) ora kena dipangku (kejaba ing kahanan tartamtu kanggo ngindari tumpuk telu), nanging kudu dipasangi. Pasangan 'ta' (꧀ꦠ) manggon ing sangisore aksara 'ka' (ꦧꦥꦏ꧀ꦠꦶꦤ꧀ꦢꦏ꧀)."
  },
  {
    "id": 15,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Wacanen tulisan aksara Jawa iki kanthi premati: ꦱꦼꦏꦺꦴꦭꦃꦏꦸꦩꦗꦸ. Tulisane nganggo aksara Latin kang trep yaiku...",
    "pilihan": [
      "Sakolahku maju",
      "Sekolahmu maju",
      "Sekolahku maju",
      "Sokolahku maju",
      "Sekolahku meja"
    ],
    "jawaban": "C",
    "pembahasan": "ꦱꦼ (se) + ꦏꦺꦴ (ko) + ꦭꦃ (lah) + ꦏꦸ (ku) + ꦩ (ma) + ꦗꦸ (ju) -> 'Sekolahku maju'. Sandhangan wignyan (ꦃ) ing aksara 'la' ndadekake swara 'lah'."
  },
  {
    "id": 16,
    "tingkat": "Menengah",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Manawa nulis tembung 'pasar anyar' nganggo aksara Jawa, aksara 'ra' ing tembung 'pasar' ora perlu diwenehi pasangan 'ha', nanging cukup diganti nganggo...",
    "pilihan": [
      "Tandha pada lingsa (꧈)",
      "Sandhangan wignyan (ꦃ)",
      "Sandhangan cecak (ꦁ)",
      "Sandhangan cakra (ꦿ)",
      "Sandhangan layar (ꦂ)"
    ],
    "jawaban": "E",
    "pembahasan": "Sesigeg -r ing pungkasane wanda (kayata ing tembung 'pasar') wajib ditulis nganggo sandhangan layar (ꦂ), dudu aksara 'ra' kang dipasangi. Dadi panulisane ꦥꦱꦂꦲꦚꦂ."
  },
  {
    "id": 17,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Nalika nulis tembung 'sampun bidhal' nganggo aksara Jawa, kedadeyan sesigeg 'na' ketemu aksara 'ba', lan sesigeg 'ma' ketemu 'pa'. Ing kasus 'sampun' (ma ketemu pa), sandhangan wulu utawa suku kang duweke pasangan 'pa' manggon ing...",
    "pilihan": [
      "Ndhuwure aksara 'ma' amarga pasangan 'pa' ora bisa nampa sandhangan",
      "Sisih tengene pasangan 'pa' sawise diwenehi sandhangan pangkon",
      "Ndhuwure pasangan 'pa' kanthi ngowahi pasangan 'pa' dadi aksara murda",
      "Sangisore aksara 'ma' sadurunge pasangan 'pa' ditulis ing sisih tengene",
      "Sangisore pasangan 'pa' amarga pasangan 'pa' sejajar karo aksara 'ma'"
    ],
    "jawaban": "E",
    "pembahasan": "Pasangan 'pa' (꧀ꦥ) manggon ing sisih tengene aksara 'ma' (ꦩ꧀ꦥ). Menawa pasangan 'pa' entuk sandhangan suku (u), kaya ing tembung 'sampun' (ꦱꦩ꧀ꦥꦸꦤ꧀), sandhangan suku kasebut tetep dipasang ing sangisore pasangan 'pa' (꧀ꦥꦸ)."
  },
  {
    "id": 18,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Ing panulisan aksara Jawa, ana aturan kang nglarang anane 'tumpuk telu' (aksara mati dipasangi, banjur pasangane dipasangi maneh). Kepriye cara ngudhari menawa ana tembung 'mangan klepon' nalika ditulis nganggo aksara Jawa?",
    "pilihan": [
      "Aksara 'na' ing tembung mangan dipangku dhisik, banjur ditulis aksara 'ka' kanthi pasangan 'la'",
      "Aksara 'na' diwenehi pasangan 'ka', banjur aksara 'la' diowahi nganggo sandhangan cakra",
      "Pasangan 'ka' lan pasangan 'la' ditulis jejer ing sisih tengene aksara 'na' tanpa pangkon",
      "Aksara 'na' diilangi lan swara /n/ diganti nganggo sandhangan cecak ing ndhuwure aksara 'nga'",
      "Tembung 'klepon' ditulis nganggo aksara murda supaya ora mbutuhake pasangan 'la'"
    ],
    "jawaban": "A",
    "pembahasan": "Ing tembung 'mangan klepon', aksara 'na' mati ketemu gugus konsonan 'kl' (aksara ka mati + la). Supaya ora kedadeyan tumpuk telu (aksara na + pasangan ka + pasangan la), mula aksara 'na' dipangku dhisik (ꦩꦔꦤ꧀), banjur ditulis 'ka' kanthi pasangan 'la' (ꦏ꧀ꦭꦺꦥꦺꦴꦤ꧀)."
  },
  {
    "id": 19,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Gatekna tulisan aksara Jawa iki: ꦦꦿꦧꦸꦑꦽꦱ꧀ꦤ. Panganggone aksara murda lan sandhangan ing tulisan kasebut yaiku...",
    "pilihan": [
      "Aksara Murda Sa (ꦯ) kanggo asma Kresna, lan sandhangan pangkon ing pungkasaning tembung",
      "Aksara Murda Pa (ꦦ) kanggo pakurmatan gelar Prabu, lan Aksara Murda Ka (ꦑ) kanggo asma Kresna",
      "Aksara Murda Pa (ꦦ) kanggo gelar Prabu, lan sandhangan cakra ing aksara Ka murda",
      "Aksara Murda Ba (ꦨ) kanggo gelar Prabu, lan Aksara Swara E kanggo asma Kresna",
      "Aksara Rekan Pa kanggo gelar Prabu, lan sandhangan pengkal ing aksara Ka murda"
    ],
    "jawaban": "B",
    "pembahasan": "ꦦꦿꦧꦸ (Prabu) nggunakake Aksara Murda Pa (ꦦ) + cakra (ꦿ) + suku (ꦸ) kanggo pakurmatan gelar; ꦑꦽꦱ꧀ꦤ (Kresna) nggunakake Aksara Murda Ka (ꦑ) + keret (ꦽ) kanggo pakurmatan asma tokoh pewayangan."
  },
  {
    "id": 20,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Tembung 'zakat fitrah' minangka tembung serapan saka basa Arab. Panulisan kang paling trep miturut kaidah Aksara Rekan lan sandhangan aksara Jawa yaiku...",
    "pilihan": [
      "ꦗ꦳ꦏꦠ꧀ꦥ꦳ꦶꦠꦽꦃ",
      "ꦗꦏꦠ꧀ꦥ꦳ꦶꦠꦿꦃ",
      "ꦗ꦳ꦏꦠ꧀ꦥ꦳ꦶꦠꦿꦃ",
      "ꦗ꦳ꦏꦠ꧀ꦥꦶꦠꦿꦃ",
      "ꦙꦏꦠ꧀ꦦꦶꦠꦿꦃ"
    ],
    "jawaban": "C",
    "pembahasan": "Tembung 'zakat' nganggo aksara rekan za (ꦗ꦳), banjur 'ka' lan 'ta' mati dipasangi aksara rekan fa (ꦥ꦳) kang manggon ing sisih tengene 'ta' lan diwenehi wulu (ꦶ) dadi fi, diterusake 'ta' dicakra (ꦠꦿ) lan diwignyan (ꦃ) dadi trah."
  },
  {
    "id": 21,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Ing panulisan tembung lingga utawa andhahan kang ngemot vokal /a/ jejeg lan /a/ miring (tuladhane tembung 'bapa' lan 'kanca'), kepriye paugeran panulisan aksara Jawane?",
    "pilihan": [
      "Vokal /a/ miring ditulis nganggo aksara swara A, dene vokal /a/ jejeg nganggo aksara nglegena",
      "Vokal /a/ jejeg diowahi nganggo sandhangan pepet yen manggon ing wanda wiwitan",
      "Vokal /a/ jejeg kudu diwenehi sandhangan taling tarung supaya bedane karo /a/ miring cetha",
      "Vokal /a/ jejeg (diwaca /ɔ/) tetep ditulis nganggo aksara nglegena tanpa sandhangan taling tarung",
      "Kalorone kudu dipateni nganggo pangkon yen manggon ing wanda wekasan tembung lingga"
    ],
    "jawaban": "D",
    "pembahasan": "Aksara Jawa iku sipate silabis-fonemis miturut aksara carakan. Swara /a/ nglegena (kayata 'bapa' diwaca /bɔpɔ/ lan 'kanca' diwaca /kɔncɔ/) ora kena diwenehi taling tarung (o), nanging tetep ditulis nglegena ꦧꦥ lan ꦏꦚ꧀ꦕ."
  },
  {
    "id": 22,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Gatekna ukara aksara Jawa ing ngisor iki: ꧋ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀ꦠꦁꦒꦭ꧀꧇꧑꧗꧇꧉ Wacan lan analisis tata tulis aksara Jawa kasebut kang bener yaiku...",
    "pilihan": [
      "Agustus tanggal 14; nggunakake aksara rekan Ga lan tandha pada lingsa",
      "Agustus tanggal 71; nggunakake aksara murda Sa lan sandhangan pangkon",
      "Agustus tanggal 16; nggunakake pada guru, aksara murda Ga, lan pada lingsa",
      "Agustus tanggal 17; nggunakake pada pangkat ing wiwitan lan wekasaning ukara",
      "Agustus tanggal 17; nggunakake adeg-adeg, aksara swara A, lan pada lungsi"
    ],
    "jawaban": "E",
    "pembahasan": "꧋ (adeg-adeg kanggo miwiti ukara/alinea), ꦄ (aksara swara A), ꦒꦸꦱ꧀ꦠꦸꦱ꧀ (gustus), ꦠꦁꦒꦭ꧀ (tanggal), ꧇꧑꧗꧇ (angka 17 diapit pada pangkat), ꧉ (pada lungsi kanggo tandha titik ing pungkasaning ukara)."
  },
  {
    "id": 23,
    "tingkat": "Sulit",
    "topik": "Aksara Jawa (Nulis Jawa)",
    "pertanyaan": "Menawa tembung 'wedhus' (kewan) lan 'wedhus' kanthi ater-ater utawa panambang 'wedhuse' ditulis nganggo aksara Jawa, owah-owahan kang kedadeyan ing aksara 'sa' wekasan yaiku...",
    "pilihan": [
      "Ing tembung 'wedhus' nganggo wignyan, dene ing 'wedhuse' nganggo pasangan 'sa' lan pepet",
      "Ing tembung 'wedhus' aksara 'sa' dipangku, dene ing 'wedhuse' aksara 'sa' urip lan diwenehi taling",
      "Kalorone tetep nggunakake sandhangan pangkon ing pungkasaning aksara 'sa' supaya ora owah",
      "Aksara 'sa' ing tembung 'wedhuse' diowahi dadi aksara murda Sa amarga entuk panambang -e",
      "Ing tembung 'wedhus' aksara 'dha' dipangku, dene ing 'wedhuse' aksara 'sa' diwenehi taling tarung"
    ],
    "jawaban": "B",
    "pembahasan": "Tembung 'wedhus' ditulis ꦮꦼꦝꦸꦱ꧀ (aksara 'sa' dipangku amarga mati ing pungkasan). Nalika entuk panambang -e dadi 'wedhuse', aksara 'sa' dadi urip maneh lan diwenehi sandhangan taling (ꦺ) dadi ꦮꦼꦝꦸꦱꦺ."
  },
  {
    "id": 24,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Sajrone wiracarita Mahabharata lan pewayangan Jawa, Pandawa Lima minangka putra-putrane Prabu Pandhu Dewanata. Pembarepe Pandawa kang kondhang duwe watak jujur, adil, lan ora tau nesu yaiku...",
    "pilihan": [
      "Raden Janaka",
      "Raden Werkudara",
      "Raden Nakula",
      "Raden Puntadewa",
      "Raden Sadewa"
    ],
    "jawaban": "D",
    "pembahasan": "Pembarepe (anak nomer siji) Pandawa yaiku Prabu Puntadewa utawa Yudhistira, kang nduweni watak sabar, jujur, adil, narima ing pandum, lan getihe putih."
  },
  {
    "id": 25,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Kasatriyan utawa papan panggonane panengahing Pandawa (Raden Arjuna) sajrone jagad pewayangan Jawa yaiku ing...",
    "pilihan": [
      "Bumiretawu",
      "Ngamarta",
      "Sawojajar",
      "Madukara",
      "Jodhipati"
    ],
    "jawaban": "D",
    "pembahasan": "Kasatriyan Pandawa: Puntadewa ing Ngamarta (Amarta), Werkudara ing Jodhipati, Arjuna ing Madukara, Nakula ing Sawojajar, lan Sadewa ing Bumiretawu."
  },
  {
    "id": 26,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Pusaka andelane Raden Werkudara (Bima) kang manggon ing driji jempol tangan tengen lan wujud kuku dawa sarta landhep diarani...",
    "pilihan": [
      "Panah Pasopati",
      "Jamus Kalimasada",
      "Keris Pulanggeni",
      "Kuku Pancanaka",
      "Gada Rujakpala"
    ],
    "jawaban": "D",
    "pembahasan": "Kuku Pancanaka minangka pusaka gawan lair kang tumempel ing jempol astane Raden Werkudara, kejaba Gada Rujakpala."
  },
  {
    "id": 27,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Ing pewayangan gagrag Jawa, Punakawan cacahe ana papat minangka pamomonge para satriya Pandawa. Bapake para Punakawan kang sejati minangka panjalmane Bathara Ismaya yaiku...",
    "pilihan": [
      "Togog",
      "Ki Lurah Semar",
      "Petruk",
      "Bagong",
      "Nala Gareng"
    ],
    "jawaban": "B",
    "pembahasan": "Ki Lurah Semar (Badranaya) minangka bapake Gareng, Petruk, lan Bagong, sarta sejati-jatine panjalmane dewa Bathara Ismaya kang mudhun ing marcapada kanggo momong satriya utama."
  },
  {
    "id": 28,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Dasanama utawa jeneng liya saka Raden Arjuna kang kondhang minangka lelananging jagad lan satriya kang wasis manah yaiku...",
    "pilihan": [
      "Bratasena, Bayusuta, Bimasena",
      "Badranaya, Nayantaka, Ismaya",
      "Pinten, Tangsen, Sudarmaputra",
      "Dwijakangka, Darmakusuma, Ajatasatru",
      "Janaka, Permadi, Dananjaya"
    ],
    "jawaban": "E",
    "pembahasan": "Dasanama Arjuna yaiku Janaka, Permadi, Dananjaya, Parta, Kumbalyali, lan Endra Putra. Dene Bratasena iku dasanamane Werkudara, lan Darmakusuma dasanamane Puntadewa."
  },
  {
    "id": 29,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Putra kembar ing kulawarga Pandawa kang lair saka Dewi Madrim nduweni kapinteran babagan tetanen, ngrumat jaran, lan kawruh usada (tetamba). Paraga kembar kasebut yaiku...",
    "pilihan": [
      "Werkudara lan Arjuna",
      "Puntadewa lan Werkudara",
      "Nakula lan Sadewa",
      "Gathutkaca lan Antareja",
      "Gareng lan Petruk"
    ],
    "jawaban": "C",
    "pembahasan": "Nakula (Pinten) lan Sadewa (Tangsen) minangka putra kembar saka Prabu Pandhu Dewanata lan Dewi Madrim."
  },
  {
    "id": 30,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Paraga Punakawan kang nduweni ciri fisik pawakan dhuwur kuru, irunge mancung dawa, lan kondhang kanthi julukan Kantong Bolong yaiku...",
    "pilihan": [
      "Petruk",
      "Bagong",
      "Bilung",
      "Nala Gareng",
      "Semar"
    ],
    "jawaban": "A",
    "pembahasan": "Petruk nduweni ciri fisik dhuwur, irung mancung, lan julukane Kantong Bolong (loma/seneng weweh tanpa petung) sarta Dawala."
  },
  {
    "id": 31,
    "tingkat": "Mudah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Pusaka wujud layang/kitab kang dadi andelane Prabu Puntadewa ing kraton Ngamarta lan ngemot piwulang kautaman urip yaiku...",
    "pilihan": [
      "Keris Kalanadhah",
      "Jamus Kalimasada",
      "Tumbak Kyai Plered",
      "Panah Sarotama",
      "Gada Lukitasari"
    ],
    "jawaban": "B",
    "pembahasan": "Jamus Kalimasada minangka pusaka piandel kang paling ampuh duweke Prabu Puntadewa kang njalari kraton Ngamarta tansah tentrem lan adoh saka bebaya."
  },
  {
    "id": 32,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Raden Werkudara nduweni sipat kang beda banget karo sedulur-sedulure nalika wicara karo sapa wae, kalebu marang para dewa lan wong tuwane. Titenan khas unggah-ungguh basane Raden Werkudara yaiku...",
    "pilihan": [
      "Nganggo basa krama alus marang Kurawa nanging ngoko lugu marang sedulur Pandawa",
      "Ora tau gelem guneman langsung lan mung nganggo isyarat tangan sarta pratingkah",
      "Nganggo basa ngoko lugu marang sapa wae kejaba marang Sang Hyang Wenang lan Dewa Ruci",
      "Nganggo basa bagongan kraton nalika ngadhep Prabu Kresna lan Prabu Puntadewa",
      "Tansah nganggo basa krama inggil marang kabeh paraga minangka tandha pakurmatan"
    ],
    "jawaban": "C",
    "pembahasan": "Werkudara nduweni watak jujur, prasaja, tanpa tedheng aling-aling, lan nganggep kabeh titah padha ing ngarsane Gusti, mula dheweke tansah nganggo basa ngoko marang sapa wae kejaba marang Dewa Ruci (guru sejatine)."
  },
  {
    "id": 33,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Ciri fisik Nala Gareng kang cacat (sikile gejik, tangane ceko, mripate kera) sejati-jatine ngemot piwulang filosofis Jawa kang jero. Makna filosofis saka sikile Gareng kang gejik (pincang) yaiku...",
    "pilihan": [
      "Wong urip kudu sregep nyambut gawe tanpa ngarep-arep pituwas saka wong liya",
      "Wong urip kudu gelem ngrungokake pitutur becik lan nutup kuping saka kabar goroh",
      "Wong urip kudu bisa nyimpen wadi lan ora seneng nyatur alane tangga teparo",
      "Wong urip aja seneng njupuk barang kang dudu duweke utawa melik darbeking liyan",
      "Wong urip kudu tansah ngati-ati lan waspada sajrone tumindak supaya ora kesandhung masalah"
    ],
    "jawaban": "E",
    "pembahasan": "Filosofi fisik Gareng: sikil gejik (tansah ngati-ati nalika mlaku/tumindak ing bebrayan), tangan ceko (ora gelem nyolong/njupuk hake liyan), mripat kera (ora gelem ndeleng bab kang ala/maksiat)."
  },
  {
    "id": 34,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Sajrone lakon pewayangan Jawa, Bagong dicritakake dumadi saka ayang-ayange Semar. Watak khas Bagong kang dadi simbol kritik sosial sajrone pagelaran wayang yaiku...",
    "pilihan": [
      "Licik, seneng ngapusi sedulure dhewe, lan tansah golek kauntungan pribadi",
      "Meneng bae lan tansah nyetujoni kabeh dhawuhe para ratu tanpa wani mbantah",
      "Gampang nesu, seneng perang tandhing, lan ora nate gelem diajak rembugan",
      "Alus budine, pinter ngarang tembang, lan dadi penasehat resmi kraton Astina",
      "Lugu, blaka suta, lan wani ngomong apa anane tanpa wedi marang panguwasa kang salah"
    ],
    "jawaban": "E",
    "pembahasan": "Bagong nduweni watak lugu, prasaja, lan blaka suta (ceplas-ceplos). Watake iki nglambangake swara rakyat cilik kang jujur lan wani ngritik tumindak culika para panguwasa."
  },
  {
    "id": 35,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Saben paraga Pandawa Lima lair kanthi panyuwunan marang dewa tartamtu (mantra Kunti). Raden Arjuna minangka satriya kang wasis olah kaprajuritan sejati-jatine putrane dewa...",
    "pilihan": [
      "Bathara Indra",
      "Bathara Surya",
      "Bathara Dharma",
      "Bathara Bayu",
      "Bathara Aswin"
    ],
    "jawaban": "A",
    "pembahasan": "Silsilah spiritual Pandawa: Puntadewa putrane Bathara Dharma, Werkudara putrane Bathara Bayu (dewa angin), Arjuna putrane Bathara Indra (dewa perang/kahyangan), dene Nakula lan Sadewa putrane dewa kembar Bathara Aswin."
  },
  {
    "id": 36,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Ing sajrone adegan Gara-Gara pagelaran wayang kulit purwa, Punakawan tansah metu ing tengah wengi. Fungsi utama anane Punakawan ing pagelaran wayang kasebut yaiku...",
    "pilihan": [
      "Minangka juru tulis kraton kang nyathet silsilah para dewa ing kahyangan Jonggringsalaka",
      "Minangka pamomong satriya utama kang menehi pitutur luhur, panglipur, lan kritik sosial",
      "Mung minangka lelucon kanggo nggugah penonton supaya ora ngantuk tanpa makna filosofis",
      "Minangka panglima perang Pandawa kang maju ing garis ngarep nalika perang Baratayudha",
      "Minangka utusan saka kraton Astina kanggo mata-matai kekuwatane prajurit Ngamarta"
    ],
    "jawaban": "B",
    "pembahasan": "Punakawan (saka tembung pana = ngerti/paham lan kawan = kanca) nduweni fungsi dadi kanca kang ngerti kahanan, pamomong satriya utama supaya tetep ing dalan kautaman, panglipur, sarta medhia kritik sosial."
  },
  {
    "id": 37,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Prabu Puntadewa nduweni getih putih kang dadi pralambang kasucening ati. Watak utama Prabu Puntadewa kang patut dituladhani dening para mudha ing jaman saiki yaiku...",
    "pilihan": [
      "Tansah ngutamakake katentreman, jujur, adil, lan ora nduweni rasa dendam marang mungsuh",
      "Tansah ngendelake kasekten pusaka kanggo ngrampungi saben perkara ing bebrayan",
      "Gampang percaya marang omongane wong liya tanpa diteliti dhisik bener lan lupute",
      "Seneng pamer kapinteran lan kasekten ing ngarepe wong akeh supaya diajeni",
      "Wani ngorbanake nyawa kanggo mbela tumindak kancane sanajan kancane mau luput"
    ],
    "jawaban": "A",
    "pembahasan": "Puntadewa nglambangake kasucen, kejujuran, keadilan, lan katentreman (ora nduweni mungsuh/Ajatasatru)."
  },
  {
    "id": 38,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Gathutkaca (satriya Pringgadani) lan Abimanyu (satriya Plangkawati) minangka generasi penerus Pandawa kang gugur ing perang Baratayudha. Kalorone masing-masing putrane...",
    "pilihan": [
      "Arjuna lan Nakula",
      "Werkudara lan Arjuna",
      "Werkudara lan Sadewa",
      "Puntadewa lan Werkudara",
      "Puntadewa lan Arjuna"
    ],
    "jawaban": "B",
    "pembahasan": "Raden Gathutkaca minangka putrane Raden Werkudara karo Dewi Arimbi, dene Raden Abimanyu (Angkawijaya) minangka putrane Raden Arjuna karo Dewi Wara Sembadra."
  },
  {
    "id": 39,
    "tingkat": "Menengah",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Raden Sadewa minangka ragile Pandawa nduweni kawruh lan kapinteran kang istimewa ngungkuli sedulur-sedulure babagan...",
    "pilihan": [
      "Kasekten mabur ing awang-awang lan kekuwatan otot balung wesi",
      "Ilmu perbintangan (astronomi), tetanen, lan ilmu kawruh rahasia alam",
      "Nglakokake kereta perang lan ngatur strategi barisaning prajurit",
      "Ngobati wong lara nganggo pusaka Jamus Kalimasada",
      "Olah gegaman panah lan ilmu tata negara kraton"
    ],
    "jawaban": "B",
    "pembahasan": "Sadewa (Tangsen) kondhang wasis ing babagan astronomi/perbintangan (palintangan), tetanen, lan kawruh spiritual nganti bisa ngruwat Bethari Durga ing lakon Sudamala."
  },
  {
    "id": 40,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Wujud awake Ki Lurah Semar kang sarwa kontradiktif (mripate rembes nanging mesem, pawakane lemu nanging lincah, dedege kaya wong wadon nanging swarane lanang) ngemot simbol filosofis...",
    "pilihan": [
      "Kahanan masyarakat kang tansah bingung milih antarane kabecikan lan ala",
      "Manunggaling sifat kaluhuran dewa lan prasajaning kawula cilik (loroning atunggal)",
      "Pralambang yen kekuwatan fisik luwih utama tinimbang kawicaksanan batin",
      "Ketidaksempurnaan manungsa kang kudu disingkiri supaya bisa dadi ratu kang gagah",
      "Tandha yen wong kang sugih bandha mesthi nduweni watak andhap asor"
    ],
    "jawaban": "B",
    "pembahasan": "Semar minangka simbol 'loroning atunggal' (manunggaling kawula lan Gusti, sarta manunggaling sipat lanang-wadon, bungah-susah, dewa-manungsa). Iki nuduhake kawicaksanan sejati kang nyawiji ing batin."
  },
  {
    "id": 41,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Ing lakon pewayangan 'Bima Suci' utawa 'Dewa Ruci', Raden Werkudara diutus dening gurune, Pandhita Durna, supaya golek banyu panguripan 'Tirta Prawitasari' ing telenging samodra. Makna simbolis saka lelakone Werkudara kasebut yaiku...",
    "pilihan": [
      "Panggolekan ilmu sejati lan kasampurnaning urip kudu ditindakake kanthi tekad kuat lan ngalahake hawa nepsu",
      "Murid kudu tansah manut marang kabeh prentahe guru sanajan prentah kasebut tujuane kanggo nyilakani",
      "Hubungan antarane guru lan murid ing jaman biyen tansah kebak rasa curiga lan memungsuhan",
      "Banyu segara nduweni khasiat kanggo nambani sakabehing lelara fisik kang dialami dening para satriya",
      "Kasekten manungsa mung bisa dipikolehi yen gelem tapa brata ing tengah alas kang angker"
    ],
    "jawaban": "A",
    "pembahasan": "Lakon Dewa Ruci nyritakake perjalanan spiritual Werkudara nemokake jati dhiri (kasampurnaning urip) sawise ngalahake naga (simbol hawa nepsu) lan ketemu Dewa Ruci (pancer/guru sejati ing njero atine dhewe)."
  },
  {
    "id": 42,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Pandawa Lima asring dipunmaknani minangka pralambang papat keblat lima pancer utawa lima pancadriya manungsa. Menawa diurutake saka Puntadewa nganti Sadewa, gegayutane karo sipat manungsa yaiku...",
    "pilihan": [
      "Puntadewa (angin), Werkudara (geni), Arjuna (banyu), Nakula (lemah), Sadewa (langit)",
      "Puntadewa (kasugihan), Werkudara (kepinteran), Arjuna (kasekten), Nakula-Sadewa (panguwasa)",
      "Puntadewa (kasucen/cipta), Werkudara (karsa/tekad), Arjuna (rasa/kaendahan), Nakula-Sadewa (karya/kasunyatan)",
      "Puntadewa (hawa nepsu), Werkudara (katentreman), Arjuna (kasedhihan), Nakula-Sadewa (kabungahan)",
      "Puntadewa (kekuwatan fisik), Werkudara (kawicaksanan), Arjuna (kesabaran), Nakula-Sadewa (kesombongan)"
    ],
    "jawaban": "C",
    "pembahasan": "Sajrone filsafat Jawa, Pandawa Lima minangka simbol kesatuan Cipta (Puntadewa - pikiran suci), Karsa (Werkudara - tekad lan kemauan baja), Rasa (Arjuna - kehalusan budi lan estetika), lan Karya/Pengabdian (Nakula-Sadewa)."
  },
  {
    "id": 43,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Ing lakon 'Petruk Dadi Ratu' (Welgeduwelbeh), Petruk nate dadi ratu ing kraton Ngrancang Kencana lan ora ana satriya Pandawa kang bisa ngalahake kajaba Semar. Piwulang kepemimpinan Jawa saka lakon kasebut yaiku...",
    "pilihan": [
      "Kawula cilik yen pinaringan panguwasa bisa dadi lali marang asal-usule yen ora dielingake dening pamomong sejati",
      "Wong cilik ora pantes dadi pemimpin negara amarga ora nduweni trah darah biru saka kraton",
      "Pemimpin kang apik iku kudu bisa ngalahake kabeh satriya ing medan perang kanthi cara apa wae",
      "Pusaka Jamus Kalimasada bakal ilang ampuhane yen dicekel dening wong kang asale saka desa",
      "Kekuwatan militer Pandawa kalah adoh tinimbang kasektene para Punakawan nalika dadi ratu"
    ],
    "jawaban": "A",
    "pembahasan": "Lakon 'Petruk Dadi Ratu' minangka pasemon (satire) yen wong kang dumadakan entuk panguwasa/jabatan tinggi bisa lali dhiri (kebablasen), lan mung kawicaksanan sejati (Semar) kang bisa ngelingake."
  },
  {
    "id": 44,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Bedane paraga Punakawan ing pewayangan Jawa karo wiracarita Mahabharata asli saka India yaiku...",
    "pilihan": [
      "Punakawan minangka paraga asli ciptaan pujangga Jawa kang ora ana ing naskah Mahabharata India",
      "Semar ing Mahabharata India dadi patih kraton Astina, dene ing Jawa dadi pamomong Pandawa",
      "Punakawan ing Mahabharata India cacahe ana lima, dene ing pewayangan Jawa mung ana telu",
      "Gareng lan Petruk ing naskah India dicritakake minangka putrane Prabu Drestarastra",
      "Kabeh paraga Punakawan ing naskah India gugur ing perang Baratayudha sadurunge Bisma"
    ],
    "jawaban": "A",
    "pembahasan": "Punakawan (Semar, Gareng, Petruk, Bagong) minangka kearifan lokal (local genius) ciptaan para pujangga lan wali ing tanah Jawa kang dilebokake ing lakon wayang kanggo medhia dakwah lan piwulang budi pekerti."
  },
  {
    "id": 45,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Nalika perang Baratayudha lumaku, Prabu Puntadewa kapeksa ngucapake ukara 'Aswatama mati' kanthi swara lirih ing tembung 'gajah' kanggo ngalahake Pandhita Durna. Prastawa iki njalari rodha kretane Puntadewa kang maune ngambang dadi ngidak lemah. Piwulang moral saka prastawa iki yaiku...",
    "pilihan": [
      "Ing kahanan perang, kabeh cara ngapusi diperbolehake tanpa ana akibat moral marang pelakune",
      "Prabu Puntadewa pancen nduweni watak licik wiwit enom kang didhelikake ing mburi praupane kang alus",
      "Kejujuran ora perlu ditindakake nalika ngadhepi guru kang wis mihak marang golongan angkara murka",
      "Senajan kanthi ancas menangake kabecikan, tumindak nyimpang saka kejujuran tetep ngurangi darajating kasucen",
      "Pandhita Durna gugur amarga kasektene wis dicabut dening Bathara Guru sadurunge perang diwiwiti"
    ],
    "jawaban": "D",
    "pembahasan": "Prastawa kasebut nuduhake konsep hukum karma lan integritas ing budaya Jawa: sithik wae kejujuran cacat (setengah ngapusi), kasampurnan batin (kreta kang ngambang) langsung mudhun ngidak lemah."
  },
  {
    "id": 46,
    "tingkat": "Sulit",
    "topik": "Pewayangan: Pandawa Lima dan Punakawan",
    "pertanyaan": "Kuncung putih ing sirahe Ki Lurah Semar nduweni makna filosofis minangka pralambang...",
    "pilihan": [
      "Tandha yen Semar wis tuwa banget lan ora kuwat maneh melu perang ing palagan",
      "Pralambang yen wong urip kudu tansah ngumpulake bandha donya kanggo anak putu",
      "Pikiran kang wening, suci, lan tansah nyawiji marang Gusti Kang Murbeng Dumadi",
      "Simbol pangkat tumenggung kang diparingake dening Prabu Pandhu Dewanata",
      "Gegaman rahasia kanggo ngalahake para raseksa kang nyerang kraton Ngamarta"
    ],
    "jawaban": "C",
    "pembahasan": "Kuncung putih ing sirahe Semar nglambangake pikiran kang bening (suci), wicaksana, sarta tansah eling lan waspada marang kersaning Gusti Allah."
  },
  {
    "id": 47,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang macapat iku kaiket dening telung paugeran baku. Paugeran kang nuduhake cacahing wanda (suku kata) ing saben sagatra diarani...",
    "pilihan": [
      "Guru swara",
      "Guru lagu",
      "Guru sastra",
      "Guru gatra",
      "Guru wilangan"
    ],
    "jawaban": "E",
    "pembahasan": "Telung paugeran tembang macapat yaiku: guru gatra (cacahing larik saben sapada), guru wilangan (cacahing wanda/suku kata saben sagatra), lan guru lagu/dhong-dhing (tibaning swara vokal ing pungkasaning gatra)."
  },
  {
    "id": 48,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Urutan 11 tembang macapat nggambarake lelakone urip manungsa wiwit ing kandhutan nganti tekan pati. Tembang macapat kang nggambarake bayi kang lagi lair ing alam donya kanthi rasa tresna asih wong tuwa yaiku...",
    "pilihan": [
      "Pocung",
      "Sinom",
      "Mijil",
      "Kinanthi",
      "Maskumambang"
    ],
    "jawaban": "C",
    "pembahasan": "Maskumambang nggambarake jabang bayi ing kandhutan, dene Mijil (tegese metu/lair) nggambarake proses laire manungsa menyang alam donya."
  },
  {
    "id": 49,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang macapat kang nduweni watak lucu, sembrana parikena, lan asring digunakake kanggo cangkriman utawa batangan yaiku...",
    "pilihan": [
      "Pangkur",
      "Pocung",
      "Durma",
      "Asmaradana",
      "Megatruh"
    ],
    "jawaban": "B",
    "pembahasan": "Tembang Pocung nduweni paugeran 12u, 6a, 8i, 12a lan watake kendho, lucu, sembrana, sarta cocog kanggo medharake cangkriman utawa pitutur entheng."
  },
  {
    "id": 50,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang macapat kang paling dawa guru gatrane (ana 10 gatra saben sapada) lan nduweni watak luwes, manis, sarta resep yaiku...",
    "pilihan": [
      "Sinom",
      "Kinanthi",
      "Dhandhanggula",
      "Gambuh",
      "Pangkur"
    ],
    "jawaban": "C",
    "pembahasan": "Dhandhanggula minangka tembang macapat kang paling dawa gatrane yaiku 10 gatra (10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a) kanthi watak luwes lan ngresepake."
  },
  {
    "id": 51,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Serat Wedhatama minangka salah sawijining karya sastra Jawa adi luhung kang ngemot piwulang budi pekerti lan kawruh spiritual. Pujangga agung kang nganggit Serat Wedhatama yaiku...",
    "pilihan": [
      "Yasadipura I",
      "Sri Susuhunan Pakubuwana IV",
      "KGPAA Mangkunegara IV",
      "Ki Hadjar Dewantara",
      "Ranggawarsita"
    ],
    "jawaban": "C",
    "pembahasan": "Serat Wedhatama (tegese piwulang utama) dianggit dening KGPAA Mangkunegara IV saka Surakarta, kang isine dumadi saka limang pupuh tembang: Pangkur, Sinom, Pocung, Gambuh, lan Kinanthi."
  },
  {
    "id": 52,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang macapat kang nduweni watak galak, nesu, muntab, lan cocog kanggo nyritakake kahanan perang utawa pangamuk yaiku...",
    "pilihan": [
      "Mijil",
      "Asmaradana",
      "Durma",
      "Maskumambang",
      "Kinanthi"
    ],
    "jawaban": "C",
    "pembahasan": "Durma (saka tembung munduring tata krama) nduweni paugeran 12a, 7i, 6a, 7a, 8i, 5a, 7i lan watake galak, keras, nesu, cocog kanggo adegan peperangan."
  },
  {
    "id": 53,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang Gambuh nduweni makna filosofis minangka tahapan manungsa nalika wis nemokake jodho lan mbangun bale wisma kang rukun. Guru gatra tembang Gambuh cacahe ana...",
    "pilihan": [
      "6 gatra",
      "5 gatra",
      "7 gatra",
      "9 gatra",
      "4 gatra"
    ],
    "jawaban": "B",
    "pembahasan": "Tembang Gambuh nduweni 5 gatra (7u, 10u, 12i, 8u, 8o) kanthi watak grapyak, sumanak, lan cocog kanggo medharake pitutur."
  },
  {
    "id": 54,
    "tingkat": "Mudah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang macapat kang nggambarake pisahing nyawa karo raga (sakaratul maut) lan nduweni watak sedhih sarta getun yaiku...",
    "pilihan": [
      "Dhandhanggula",
      "Gambuh",
      "Kinanthi",
      "Sinom",
      "Megatruh"
    ],
    "jawaban": "E",
    "pembahasan": "Megatruh asale saka tembung 'megat' (misah) lan 'ruh' (nyawa), nggambarake ucule nyawa saka raga kanthi paugeran 12u, 8i, 8u, 8i, 8o."
  },
  {
    "id": 55,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Gatekna pethikan tembang macapat saka Serat Wedhatama ing ngisor iki:\n\nNulada laku utama,\nTumrape wong tanah Jawi,\nWong agung ing Ngeksiganda,\nPanembahan Senapati,\nKepati amarsudi,\nSudane hawa lan nepsu,\nPinesu tapa brata,\nTanapi ing siyang ratri,\nAmamangun karyenak tyasing sasama.\n\nMiturut paugeran guru gatra, guru wilangan, lan guru lagune, pethikan tembang ing ndhuwur kalebu jinise tembang...",
    "pilihan": [
      "Sinom (8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a)",
      "Pangkur (8a, 11i, 8u, 7a, 12u, 8a, 8i)",
      "Asmaradana (8i, 8a, 8e, 8a, 7a, 8u, 8a)",
      "Dhandhanggula (10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a)",
      "Kinanthi (8u, 8i, 8a, 8i, 8a, 8i)"
    ],
    "jawaban": "A",
    "pembahasan": "Pethikan kasebut dumadi saka 9 gatra kanthi paugeran 8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a, kang minangka paugeran baku tembang Sinom ing pupuh Sinom Serat Wedhatama."
  },
  {
    "id": 56,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Gatekna pethikan tembang Sinom ing ngisor iki:\n\nNulada laku utama,\nTumrape wong tanah Jawi,\nWong agung ing Ngeksiganda,\nPanembahan Senapati,\nKepati amarsudi,\nSudane hawa lan nepsu,\nPinesu tapa brata,\nTanapi ing siyang ratri,\nAmamangun karyenak tyasing sasama.\n\nPiwulang utama kang bisa dijupuk saka tumindake Panembahan Senapati sajrone tembang kasebut yaiku...",
    "pilihan": [
      "Manungsa urip ing alam donya kudu ngutamakake kasenengan pribadi sadurunge nulungi wong liya",
      "Ngelmu kasampurnan mung bisa digayuh yen wong gelem ninggalake kulawarga lan urip ing gunung",
      "Pemimpin kudu tansah ngurangi hawa nepsu liwat laku prihatin lan gawe senenge atine sapadha-padha",
      "Tapa brata mung perlu ditindakake dening para ratu nalika negara lagi ngadhepi pacoban",
      "Wong agung ing Mataram kudu ngumpulake prajurit kang akeh kanggo nguwasani kabeh tanah Jawa"
    ],
    "jawaban": "C",
    "pembahasan": "Gatra 'Sudane hawa lan nepsu, pinesu tapa brata, tanapi ing siyang ratri, amamangun karyenak tyasing sasama' ngajarake supaya ngendhaleni hawa nepsu lan tansah gawe seneng atine wong liya."
  },
  {
    "id": 57,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Wacanen kanthi premati pethikan tembang ing ngisor iki:\n\nNgelmu iku kalakone kanthi laku,\nLekase lawan kas,\nTegese kas nyantosani,\nSetya budya pangekese dur angkara.\n\nPaugeran guru wilangan lan guru lagu tembang ing ndhuwur kang bener yaiku...",
    "pilihan": [
      "12a, 6u, 8i, 12a",
      "10u, 6a, 8i, 12a",
      "11u, 6a, 8i, 12a",
      "12u, 7a, 8i, 11a",
      "12u, 6a, 8i, 12a"
    ],
    "jawaban": "E",
    "pembahasan": "Ngel-mu i-ku ka-la-ko-ne kan-thi la-ku (12u), Le-ka-se la-wan kas (6a), Te-ge-se kas nyan-to-sa-ni (8i), Se-tya bu-dya pa-nge-ke-se dur ang-ka-ra (12a). Iki paugeran tembang Pocung."
  },
  {
    "id": 58,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Wacanen kanthi premati pethikan tembang Pocung ing ngisor iki:\n\nNgelmu iku kalakone kanthi laku,\nLekase lawan kas,\nTegese kas nyantosani,\nSetya budya pangekese dur angkara.\n\nTegese tembung 'laku' lan 'dur angkara' sajrone pethikan tembang kasebut kanthi urut yaiku...",
    "pilihan": [
      "Turu ing wengi lan kasugihan bandha",
      "Nglamun lan rasa wedi marang mungsuh",
      "Mlaku-mlaku lan tumindak jujur",
      "Lelungan adoh lan budi pekerti luhur",
      "Tumindak nyata/pangamalan lan watak ala/angkara murka"
    ],
    "jawaban": "E",
    "pembahasan": "'Ngelmu iku kalakone kanthi laku' tegese ilmu iku bisa kasembadan yen diamalake kanthi tumindak nyata (laku), dene 'dur angkara' tegese watak ala utawa angkara murka."
  },
  {
    "id": 59,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang Pangkur nduweni makna filosofis 'mungkur' utawa nyingkiri hawa nepsu kedonyan kanggo nyedhaki Gusti Allah. Paugeran guru wilangan lan guru lagune tembang Pangkur yaiku...",
    "pilihan": [
      "10i, 6o, 10e, 10i, 6i, 6u",
      "12a, 7i, 6a, 7a, 8i, 5a, 7i",
      "8a, 11i, 8u, 7a, 12u, 8a, 8i",
      "8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a",
      "8i, 8a, 8e, 8a, 7a, 8u, 8a"
    ],
    "jawaban": "C",
    "pembahasan": "Tembang Pangkur dumadi saka 7 gatra kanthi paugeran guru wilangan lan guru lagu: 8a, 11i, 8u, 7a, 12u, 8a, 8i."
  },
  {
    "id": 60,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Serat Tripama kang dianggit dening KGPAA Mangkunegara IV ngemot telung paraga patuladhan utama tumrap para prajurit lan kawula negara. Telung paraga kang dicritakake ing Serat Tripama kasebut yaiku...",
    "pilihan": [
      "Gathutkaca, Abimanyu, lan Antasena",
      "Panembahan Senapati, Sultan Agung, lan Pangeran Diponegoro",
      "Semar, Gareng, lan Petruk",
      "Patih Suwanda (Bambang Sumantri), Kumbakarna, lan Suryaputra (Adipati Karna)",
      "Puntadewa, Werkudara, lan Arjuna"
    ],
    "jawaban": "D",
    "pembahasan": "Serat Tripama (telung tuladha utama) nggunakake tembang Dhandhanggula cacah 7 pada kang nyritakake pengabdian Patih Suwanda, Kumbakarna, lan Adipati Karna."
  },
  {
    "id": 61,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang Asmaradana nggambarake mangsa nalika manungsa wiwit thukul rasa tresna marang lawan jinise. Tembang iki nduweni watak...",
    "pilihan": [
      "Lucu, sembrana, lan tanpa beban",
      "Luwes, manis, lan ngresepake",
      "Galak, muntab, lan kebak amarah",
      "Sedhih, prihatin, lan tresna asih",
      "Sereng, nepsu, lan nggrantes"
    ],
    "jawaban": "D",
    "pembahasan": "Asmaradana (saka tembung asmara lan dahana/geni) nduweni watak sedhih, prihatin, lan tresna asih (kesengsem), kanthi paugeran 8i, 8a, 8e/o, 8a, 7a, 8u, 8a."
  },
  {
    "id": 62,
    "tingkat": "Menengah",
    "topik": "Tembang Macapat",
    "pertanyaan": "Tembang Kinanthi asale saka tembung 'kanthi' utawa tuntunan. Ing siklus uripe manungsa, tembang Kinanthi nggambarake kahanan...",
    "pilihan": [
      "Raga kang wis dibungkus kain mori putih lan siap disarekake ing kuburan",
      "Jabang bayi kang isih ana ing njero guwa garbane ibu sadurunge lair",
      "Prajurit kang lagi maju ing medan perang mbela negarane",
      "Bocah cilik kang lagi dituntun lan digulawenthah dening wong tuwane supaya ngerti tata krama",
      "Wong tuwa kang wis ninggalake urusan kadonyan lan mung fokus ngibadah"
    ],
    "jawaban": "D",
    "pembahasan": "Kinanthi tegese digandheng/dituntun, nggambarake mangsa bocah kang mbutuhake tuntunan wong tuwa lan guru kanggo sangu urip."
  },
  {
    "id": 63,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Gatekna pethikan tembang Dhandhanggula saka Serat Tripama ing ngisor iki:\n\nYogyanira kang para prajurit,\nLamun bisa samya anulada,\nKadya nguni caritane,\nAndelira sang Prabu,\nSasrabau ing Maespati,\nAran Patih Suwanda,\nLelabuhanipun,\nKang ginelung tri prakara,\nGuna kaya purune kang den antepi,\nNuhoni trah utama.\n\nSajrone pethikan kasebut, Patih Suwanda nduweni lelabuhan (pengabdian) kang karingkes ing 'tri prakara' yaiku guna, kaya, lan purun. Tegese 'guna' lan 'kaya' ing konteks keprajuritan kasebut yaiku...",
    "pilihan": [
      "Guna tegese migunani tumrap kulawargane dhewe, dene kaya tegese mirip karo praupane ratu Maespati",
      "Guna tegese pinter ngapusi mungsuh, dene kaya tegese kuwat nahan rasa luwe nalika tapa brata",
      "Guna tegese nduweni pusaka sekti, dene kaya tegese nduweni kasugihan pribadi kang ora entek-entek",
      "Guna tegese pinter/mumpuni ing olah kaprajuritan, dene kaya tegese sugih asil/kasil mboyong kamenangan lan bandha negara",
      "Guna tegese seneng tetulung marang tangga, dene kaya tegese gedhe awake lan medeni mungsuh"
    ],
    "jawaban": "D",
    "pembahasan": "Tri prakara Patih Suwanda: Guna (kapinteran/keahlian ngrampungi tugas negara), Kaya (kasil mboyong kamenangan/kekayaan kanggo negara nalika ngalahake negara Magada), lan Purun (kendel/wani mati mbela negara)."
  },
  {
    "id": 64,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Gatekna maneh pethikan tembang Dhandhanggula ing ngisor iki:\n\nYogyanira kang para prajurit,\nLamun bisa samya anulada,\nKadya nguni caritane,\nAndelira sang Prabu,\nSasrabau ing Maespati,\nAran Patih Suwanda,\nLelabuhanipun,\nKang ginelung tri prakara,\nGuna kaya purune kang den antepi,\nNuhoni trah utama.\n\nMenawa ditlusuri saka paugeran tembang Dhandhanggula, gatra kaping 9 ('Guna kaya purune kang den antepi') nduweni guru wilangan lan guru lagu...",
    "pilihan": [
      "10i",
      "8i",
      "12i",
      "11i",
      "12a"
    ],
    "jawaban": "C",
    "pembahasan": "Etungan wanda gatra kaping 9: Gu-na ka-ya pu-ru-ne kang den an-te-pi = 12 wanda, lan pungkasane vokal 'i', mula 12i."
  },
  {
    "id": 65,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Ing Serat Tripama, paraga Kumbakarna (adike Prabu Dasamuka saka Ngalengka) dipilih dadi patuladhan sanajan dheweke wujud raseksa. Alesan filosofis kenapa Kumbakarna dianggep satriya utama ing serat kasebut yaiku...",
    "pilihan": [
      "Dheweke diwenehi janji bakal diangkat dadi ratu ing Ayodya yen bisa ngalahake Raden Lesmana",
      "Dheweke tansah nyetujoni kabeh kekarepane Dasamuka nyulik Dewi Sinta minangka wujud kesetiaan marang sedulur tuwa",
      "Dheweke nduweni awak raseksa kang luwih gedhe tinimbang prajurit Rama saengga gampang ngalahake Anoman",
      "Dheweke maju perang dudu kanggo mbela tumindak culikane Dasamuka, nanging kanggo mbela tanah wutah getihe saka serangan mungsuh",
      "Dheweke pengin ngrebut tahta kraton Ngalengka saka tangane Dasamuka kanthi cara ngalahake prajurit wanara"
    ],
    "jawaban": "D",
    "pembahasan": "Kumbakarna ngelingake Dasamuka supaya mbalekake Dewi Sinta, nanging ora digugu. Nalika Ngalengka diserang, Kumbakarna maju perang kanthi prinsip nasionalisme: 'right or wrong my country' (mbela tanah kelahiran, dudu mbela angkara murkane kakange)."
  },
  {
    "id": 66,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Paraga kaping telu ing Serat Tripama yaiku Adipati Karna (Suryaputra). Sanajan dheweke ngerti yen sejati-jatine sedulur tuwane Pandawa (putrane Dewi Kunti), nanging ing perang Baratayudha dheweke tetep mbela Kurawa. Nilai luhur kang dadi dhasar sikape Adipati Karna yaiku...",
    "pilihan": [
      "Rasa sengit marang Pandawa amarga pengin ngrebut pusaka Jamus Kalimasada saka Prabu Puntadewa",
      "Males budi lan netepi janji kesetiaan marang Prabu Duryudana kang wis ngangkat drajate nalika diasorake",
      "Ora ngakoni Dewi Kunti minangka ibu kandunge amarga rumangsa luwih mulya dadi ratu Awangga",
      "Wedi marang ancaman Pandhita Durna yen ora gelem mimpin prajurit Astina ing tegal Kurusetra",
      "Ngarep-arep warisan separo wilayah kraton Astina yen bisa mateni Raden Arjuna"
    ],
    "jawaban": "B",
    "pembahasan": "Adipati Karna netepi watak 'males budi' (tahu balas budi) lan kasetyan marang Prabu Duryudana kang wis menehi kamulyan lan kalungguhan nalika Karna dipoyoki minangka anake kusir."
  },
  {
    "id": 67,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Ing pupuh Gambuh Serat Wedhatama ana piwulang babagan patang prakara sembah (Catur Sembah) kang kudu dilakoni manungsa supaya tekan kasampurnaning urip. Urutan patang sembah kasebut wiwit saka tataran dhasar nganti paling luhur yaiku...",
    "pilihan": [
      "Sembah cipta, sembah raga, sembah rasa, lan sembah jiwa",
      "Sembah raga, sembah jiwa, sembah rasa, lan sembah cipta",
      "Sembah jiwa, sembah rasa, sembah cipta, lan sembah raga",
      "Sembah raga, sembah cipta (kalbu), sembah jiwa, lan sembah rasa",
      "Sembah rasa, sembah jiwa, sembah raga, lan sembah cipta"
    ],
    "jawaban": "D",
    "pembahasan": "Ing Serat Wedhatama pupuh Gambuh, KGPAA Mangkunegara IV ngajarake Catur Sembah: (1) Sembah Raga (syariat/ibadah fisik), (2) Sembah Cipta/Kalbu (tarekat/ngendhaleni ati), (3) Sembah Jiwa (hakikat/nyucekake jiwa), lan (4) Sembah Rasa (makrifat/ngrasakake manunggaling kawula-Gusti)."
  },
  {
    "id": 68,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Sajrone pethikan tembang macapat, asring ditemokake tembung-tembung kang sengaja diowahi wanda-wandane (kayata 'anulada' saka 'nulada', utawa 'tyas' saka 'ati'). Babagan iki sajrone kawruh tembang Jawa ditindakake kanggo...",
    "pilihan": [
      "Nambah dawa gatra tembang supaya swara gamelan pengiringe luwih suwe",
      "Nggawe tembang dadi angel dimangerteni dening masyarakat umum supaya mung diwaca para pujangga",
      "Ngganti basa Jawa anyar dadi basa Sanskerta murni tanpa campuran tembung lokal",
      "Ngilangi makna asli tembung supaya bisa ditafsirake kanthi bebas dening saben wong",
      "Nyocogake cacahing guru wilangan lan tibaning guru lagu supaya ora nyimpang saka paugeran tembang"
    ],
    "jawaban": "E",
    "pembahasan": "Pujangga Jawa nggunakake wancahan (cekakan), uluran (nambah wanda kayata a-nulada), lan tembung Kawi kanggo njaga ketepatan guru wilangan lan guru lagu (dhong-dhing)."
  },
  {
    "id": 69,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Wonten kalih tembang macapat ingkang nggadhahi guru gatra sami-sami 7 gatra, inggih punika Pangkur lan Durma. Bedanipun paugeran antawisipun kalih tembang kasebut manggon ing...",
    "pilihan": [
      "Pangkur kalebu tembang tengahan, dene Durma kalebu tembang gedhe (kawi)",
      "Pangkur kawiwitan 12a lan dipungkasi 7i, dene Durma kawiwitan 8a lan dipungkasi 8i",
      "Pangkur watake galak kanggo perang, dene Durma watake tresna asih lan sedhih",
      "Pangkur nduweni guru lagu vokal 'u' ing saben gatrane, dene Durma nganggo vokal 'a'",
      "Pangkur kawiwitan 8a lan dipungkasi 8i, dene Durma kawiwitan 12a lan dipungkasi 7i"
    ],
    "jawaban": "E",
    "pembahasan": "Pangkur nduweni paugeran 8a, 11i, 8u, 7a, 12u, 8a, 8i (7 gatra), dene Durma nduweni paugeran 12a, 7i, 6a, 7a, 8i, 5a, 7i (7 gatra). Asmaradana uga 7 gatra (8i, 8a, 8e/o, 8a, 7a, 8u, 8a)."
  },
  {
    "id": 70,
    "tingkat": "Sulit",
    "topik": "Tembang Macapat",
    "pertanyaan": "Urutan 11 tembang macapat yen dianalisis minangka filsafat sangkan paraning dumadi diwiwiti saka Maskumambang lan dipungkasi dening Pocung. Makna filosofis saka tembang Pocung minangka panutup siklus urip yaiku...",
    "pilihan": [
      "Manungsa kudu tansah ngguyu lan gegojegan sanajan lagi ngadhepi pacoban urip kang abot",
      "Wong kang wis tuwa kudu miwiti urip anyar kanthi golek ngelmu lan bandha sakakeh-akehe",
      "Sakabehing dosa manungsa bakal ilang kanthi otomatis yen wis tekan umur sewidak taun",
      "Raga manungsa bakal urip langgeng ing alam donya yen wis nguwasani sewelas tembang macapat",
      "Manungsa kang wis seda bakal dibungkus kain mori (dipocong) lan bali menyang ngarsane Gusti kanthi ninggalake kabeh bandha"
    ],
    "jawaban": "E",
    "pembahasan": "Pocung asale saka tembung 'pocong' (jenazah kang wis dikafani). Iki dadi pangeling-eling yen pungkasan urip manungsa mung nggawa kain kafan lan amal kabecikan."
  },
  {
    "id": 71,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Sajrone kasusastran Jawa, karya sastra wujud puisi Jawa modern kang ora kaiket dening paugeran guru gatra, guru wilangan, lan guru lagu diarani...",
    "pilihan": [
      "Tembang macapat",
      "Suluk",
      "Wangsalan",
      "Geguritan",
      "Parikan"
    ],
    "jawaban": "D",
    "pembahasan": "Geguritan yaiku puisi Jawa modern (gagrag anyar) kang bebas saka paugeran metrum macapat, nanging tetep ngutamakake kaendahan diksi (pilihan tembung), purwakanthi, lan makna."
  },
  {
    "id": 72,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Titenan utama kang mbedakake geguritan gagrag lawas (tradisional) karo geguritan gagrag anyar (modern) yaiku anane ukara pambuka ing wiwitaning geguritan gagrag lawas kang muni...",
    "pilihan": [
      "Ingsun miwiti...",
      "Sun gegurit...",
      "Nuwun sewu...",
      "Kula nuwun...",
      "Sugeng enjang..."
    ],
    "jawaban": "B",
    "pembahasan": "Geguritan gagrag lawas nduweni titenan khusus yaiku diwiwiti nganggo tembung 'Sun gegurit...' utawa 'Sun anggurit...', cacahe gatra ing saben pada padha, lan tibaning swara (rima) ing pungkasan runtut."
  },
  {
    "id": 73,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Nalika maca geguritan ing ngarepe wong akeh, pamaca kudu nggatekake teknik 4W. Unsur kang ana gayutane karo pocapan (lafal), cethaning vokal lan konsonan nalika ngucapake tembung diarani...",
    "pilihan": [
      "Wirama",
      "Wibawa",
      "Wirasa",
      "Wiraga",
      "Wicara"
    ],
    "jawaban": "E",
    "pembahasan": "Teknik 4W ing maca geguritan: Wicara (pocapan/artikulasi kang cetha), Wirama (intonasi, dhuwur-cendheke swara, lan cepet-alone maca), Wirasa (penghayatan isi geguritan), lan Wiraga (obahing awak lan ekspresi praupan)."
  },
  {
    "id": 74,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Unsur intrinsik geguritan kang mujudake gagasan pokok utawa inti sari kang dadi dhasare panggurit nyipta geguritan diarani...",
    "pilihan": [
      "Diksi",
      "Tema",
      "Tipografi",
      "Imaji",
      "Amanat"
    ],
    "jawaban": "B",
    "pembahasan": "Tema yaiku gagasan pokok/underaning prakara kang dadi landhesan utama panggurit nalika nulis geguritan."
  },
  {
    "id": 75,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Pesen utawa piwulang kabecikan kang kepengin diaturake dening panggurit marang para pamaos lumantar geguritane diarani...",
    "pilihan": [
      "Amanat",
      "Purwakanthi",
      "Lelewaning basa",
      "Rima",
      "Latar"
    ],
    "jawaban": "A",
    "pembahasan": "Amanat minangka pesen moral utawa pitutur kang kinandhut ing sajrone geguritan kang bisa dijupuk dening pamaos."
  },
  {
    "id": 76,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Sajrone teknik 4W maca geguritan, obahing awak, polatan (ekspresi rai), lan sikep ngadeg kang laras karo isine geguritan kalebu unsur...",
    "pilihan": [
      "Wiraga",
      "Wirasa",
      "Wicara",
      "Wiwaha",
      "Wirama"
    ],
    "jawaban": "A",
    "pembahasan": "Wiraga (saka tembung raga = awak) yaiku olah gerak awak, gestur tangan, lan mimik/ekspresi wajah sing trep karo swasana geguritan."
  },
  {
    "id": 77,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Runting swara utawa aksara ing sajrone geguritan kang ndadekake geguritan kasebut endah yen diwaca lan dirungokake diarani...",
    "pilihan": [
      "Purwakanthi",
      "Paribasan",
      "Cangkriman",
      "Pawarta",
      "Sesorah"
    ],
    "jawaban": "A",
    "pembahasan": "Purwakanthi (nggandheng swara/sastra kang wis kasebut ing ngarep) digunakake ing geguritan kanggo ngasilake kaendahan irama (musikalitas puisi)."
  },
  {
    "id": 78,
    "tingkat": "Mudah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Babagan kang mangaribawani anggone panggurit nyipta geguritan saka njaba teks, kayata latar belakang pendidikan panggurit lan kahanan sosial budaya masyarakat, diarani unsur...",
    "pilihan": [
      "Sintaksis",
      "Fonetik",
      "Ekstrinsik",
      "Semantik",
      "Intrinsik"
    ],
    "jawaban": "C",
    "pembahasan": "Unsur ekstrinsik yaiku unsur saka njaba karya sastra kang melu mbentuk isine geguritan, kayata biografi panggurit, nilai sosial, religi, lan kahanan jaman."
  },
  {
    "id": 79,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Wacanen geguritan ing ngisor iki kanthi premati:\n\nWutah Getihku\n(Dening: Mahardono Wuryantoro)\n\nGumelar jembar bumi asri,\nSumunar surya nyoroti wukir,\nNadyan adoh papan dunungku,\nNanging atiku tansah nyawiji,\nIng bumi wutah getihku kang suci,\nTansah dakjaga nganti tumekaning pati.\n\nTema utama kang diangkat dening panggurit sajrone geguritan ing ndhuwur yaiku...",
    "pilihan": [
      "Pitutur supaya sregep nyambut gawe ing sawah",
      "Tresna asih marang tanah wutah getih (nasionalisme)",
      "Kangelane urip ing papan panggonan kang adoh saka kutha",
      "Kaendahan alam pegunungan nalika wayah sore",
      "Kasedhihan amarga ditinggal lunga dening wong tuwa"
    ],
    "jawaban": "B",
    "pembahasan": "Geguritan kanthi irah-irahan 'Wutah Getihku' kasebut nyritakake rasa tresna lan setya marang tanah kelairan sanajan lagi ana ing papan kang adoh."
  },
  {
    "id": 80,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Gatekna maneh pethikan geguritan ing ngisor iki:\n\nWutah Getihku\n(Dening: Mahardono Wuryantoro)\n\nGumelar jembar bumi asri,\nSumunar surya nyoroti wukir,\nNadyan adoh papan dunungku,\nNanging atiku tansah nyawiji,\nIng bumi wutah getihku kang suci,\nTansah dakjaga nganti tumekaning pati.\n\nGatra 'Sumunar surya nyoroti wukir' ing geguritan kasebut ngemu imaji (citraan) kang magepokan karo indra...",
    "pilihan": [
      "Pandeleng (visual)",
      "Pangganda (olfaktori)",
      "Pangrasa kulit (taktil)",
      "Pangrungu (auditif)",
      "Pangecap (gustatori)"
    ],
    "jawaban": "A",
    "pembahasan": "'Sumunar surya nyoroti wukir' (srengenge sumunar madhangi gunung) nggambarake sesawangan kang bisa dideleng dening mripat, mula kalebu imaji pandeleng (visual)."
  },
  {
    "id": 81,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Wacanen geguritan ing ngisor iki:\n\nPahlawan Tanpa Tandha Jasa\n\nIng wayah esuk kang adhem njekut,\nPanjenengan rawuh kanthi esem kang tulus,\nNgasta kapur lan buku minangka gegaman,\nNuntun putra-putri bangsa saka pepeteng,\nMenyang padhanging ngelmu kang tanpa wates,\nTanpa ngarep-arep piwales bandha donya.\n\nParaga kang digambarake kanthi tembung 'Panjenengan' sajrone geguritan ing ndhuwur yaiku...",
    "pilihan": [
      "Prajurit",
      "Dalang",
      "Petani",
      "Dokter",
      "Guru"
    ],
    "jawaban": "E",
    "pembahasan": "Saka tetenger 'ngasta kapur lan buku minangka gegaman, nuntun putra-putri bangsa saka pepeteng menyang padhanging ngelmu', cetha yen paraga kang dikarepake yaiku Guru."
  },
  {
    "id": 82,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Gatekna geguritan ing ngisor iki:\n\nPahlawan Tanpa Tandha Jasa\n\nIng wayah esuk kang adhem njekut,\nPanjenengan rawuh kanthi esem kang tulus,\nNgasta kapur lan buku minangka gegaman,\nNuntun putra-putri bangsa saka pepeteng,\nMenyang padhanging ngelmu kang tanpa wates,\nTanpa ngarep-arep piwales bandha donya.\n\nManawa geguritan kasebut diwaca ing ngarep kelas, wirasa (penghayatan) kang paling trep dituduhake dening pamaca yaiku...",
    "pilihan": [
      "Rasa lucu, seneng, lan gegojegan supaya penonton ngguyu",
      "Rasa nesu, muntab, lan nantang marang kahanan kang ora adil",
      "Rasa sombong lan pamer kepinteran ing ngarepe kanca-kanca",
      "Rasa hormat, trenyuh, lan kebak panuwun marang jasane guru",
      "Rasa wedi, gugup, lan bingung ngadhepi pepeteng"
    ],
    "jawaban": "D",
    "pembahasan": "Isi geguritan medharake pengabdian guru tanpa pamrih, mula wirasa kang kudu diwedharake yaiku rasa takzim, hormat, lan panuwun kang tulus."
  },
  {
    "id": 83,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Geguritan gagrag lawas lan gagrag anyar nduweni prabedan kang cetha ing babagan struktur wujude. Pranyatan ing ngisor iki kang paling trep nuduhake titenane geguritan gagrag lawas yaiku...",
    "pilihan": [
      "Cacahe gatra saben pada ajeg (minimal 4 gatra), tibaning swara runtut, lan diwiwiti ukara 'Sun gegurit'",
      "Tansah nyritakake babagan kritik sosial lan politik modern ing kutha-kutha gedhe",
      "Bentuk tipografine bebas, bisa rata tengah, zig-zag, lan ora mbutuhake purwakanthi swara",
      "Nggunakake basa Jawa ngoko campuran basa manca lan ora ana wewatesan cacahe wanda",
      "Ora kena diwaca kanthi lagu utawa irama lan kudu diwaca kanthi swara banter"
    ],
    "jawaban": "A",
    "pembahasan": "Geguritan gagrag lawas isih nduweni paugeran struktur kang ajeg (cacah gatra saben pada padha, purwakanthi guru swara runtut, lan ana pambuka 'Sun gegurit')."
  },
  {
    "id": 84,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Pilihan tembung (diksi) sajrone geguritan asring nggunakake tembung-tembung entar (konotatif) lan lelewaning basa (majas). Tujuane panggurit milih diksi kang mentes yaiku...",
    "pilihan": [
      "Supaya geguritan bisa ditembangake nganggo laras pelog lan slendro",
      "Ngilangi unsur budaya Jawa supaya luwih gampang diterjemahake menyang basa liya",
      "Nuduhake yen panggurit apal kabeh kamus basa Kawi tanpa ngerti tegese",
      "Nggawe geguritan dadi dawa banget nganti pirang-pirang kaca kaya cerkak",
      "Nggugah rasa estetis (kaendahan) lan ngemot makna kang jero sanajan tembunge cekak"
    ],
    "jawaban": "E",
    "pembahasan": "Diksi kang mentes lan konotatif ndadekake geguritan nduweni daya estetika kang dhuwur sarta makna kang jembar lan jero."
  },
  {
    "id": 85,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Sajrone maca geguritan, ana wong kang swarane cetha (wicara apik) lan ekspresine pas (wiraga apik), nanging anggone maca datar bae saka wiwitan nganti pungkasan tanpa ana munggah-mudhune swara utawa mandheg ing papan kang trep. Unsur 4W kang durung dikuwasani dening pamaca kasebut yaiku...",
    "pilihan": [
      "Wicara (artikulasi lan lafal)",
      "Wigati (isi pokok geguritan)",
      "Wiraga (gestur lan mimik)",
      "Wirama (intonasi, jeda, lan tempo)",
      "Wisesa (panguwasa panggung)"
    ],
    "jawaban": "D",
    "pembahasan": "Maca geguritan kanthi nada datar tanpa dinamika munggah-mudhune swara, jeda (andhegan), lan tempo nuduhake kurange pangetrape Wirama."
  },
  {
    "id": 86,
    "tingkat": "Menengah",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Tata wujud utawa bentuk panulisan geguritan ing kaca kertas (kayata panulisan rata kiwa, rata tengah, bait kang menjorok, utawa panggunaan tandha wacan) sajrone struktur fisik geguritan diarani...",
    "pilihan": [
      "Tipografi",
      "Diksi",
      "Nada lan swasana",
      "Enjambemen",
      "Amanat"
    ],
    "jawaban": "A",
    "pembahasan": "Tipografi yaiku perwajahan utawa tata letak visual geguritan ing kaca tulisan kang uga bisa nyengkuyung makna puisi."
  },
  {
    "id": 87,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Gatekna pethikan geguritan iki:\n'Srengenge wis angslup ing bang kulon /\nNanging atiku isih peteng dhedhet lelimengan /\nNgenteni tekamu kang tanpa kabar.'\n\nLelewaning basa (majas) lan makna konotatif kang kinandhut ing gatra kaping pindho ('atiku isih peteng dhedhet lelimengan') yaiku...",
    "pilihan": [
      "Majas personifikasi kang nggambarake yen lampu ing njero omah lagi mati amarga udan deres",
      "Majas litotes kang tegese atine panggurit lagi bungah banget nanging diandhap-asorake",
      "Majas ironi kang nyemoni kanca-kancane supaya cepet bali menyang omahe dhewe-dhewe",
      "Majas metafora kang nggambarake kahanan batin kang kebak rasa sedhih, bingung, lan kelangan pangarep-arep",
      "Majas hiperbola kang nuduhake yen wayah bengi ing desa kasebut ora ana rembulan lan lintang"
    ],
    "jawaban": "D",
    "pembahasan": "'Atiku peteng dhedhet lelimengan' minangka metafora/tembung entar kang ngibaratake rasa susah, bingung, lan putus asa."
  },
  {
    "id": 88,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Sajrone geguritan, panggurit asring nggunakake 'purwakanthi guru swara', 'purwakanthi guru sastra', lan 'purwakanthi lumaksita'. Gatekna gatra iki: 'Becik ketitik ala ketara, sapa salah bakal seleh.' Gatra kasebut didominasi dening...",
    "pilihan": [
      "Cangkriman pepindhan kang mbutuhake batangan wujud barang pecah belah",
      "Purwakanthi guru sastra (konsonan 'k', 't', lan 's' kang dibolan-baleni)",
      "Purwakanthi lumaksita (tembung ing pungkasaning gatra dibaleni ing wiwitan gatra candhake)",
      "Purwakanthi guru swara vokal /u/ lan /o/ ing saben pungkasaning tembung",
      "Sandhangan wyanjana kanggo ngganteni aksara murda ing tengahing ukara"
    ],
    "jawaban": "B",
    "pembahasan": "Ing 'sapa salah bakal seleh', konsonan 's' lan 'l' dibolan-baleni (purwakanthi guru sastra/aliterasi), dene 'ketitik - ketara' uga ngulang konsonan 'k' lan 't'."
  },
  {
    "id": 89,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Nalika nganalisis geguritan kanthi pendekatan struktural-semiotik, pamaca ora mung maca teges lugas (denotatif), nanging uga kudu nggoleki 'nada' lan 'swasana'. Bedane nada lan swasana sajrone geguritan yaiku...",
    "pilihan": [
      "Nada yaiku iringan musik gamelan nalika geguritan diwaca, dene swasana yaiku jumlah penonton ing panggung",
      "Nada yaiku pesan moral kang ditulis ing pungkasan, dene swasana yaiku judhul geguritan ing sisih ndhuwur",
      "Nada yaiku sikep panggurit marang pamaos/objek (kayata nggurui, nyemoni, utawa memelas), dene swasana yaiku kahanan batin pamaos sawise maca geguritan",
      "Nada yaiku dhuwur-cendheke swara nalika maca, dene swasana yaiku wektu esuk utawa sore nalika geguritan ditulis",
      "Nada lan swasana nduweni teges kang padha persis yaiku cacahing gatra ing saben sapada geguritan"
    ],
    "jawaban": "C",
    "pembahasan": "Ing analisis puisi/geguritan, nada (tone) mujudake sikep penyair marang pamaos/pokok perkara, dene swasana (atmosphere) mujudake efek psikologis/rasa kang dirasakake pamaos sawise maca."
  },
  {
    "id": 90,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Geguritan gagrag anyar wiwit ngrembaka ing kasusastran Jawa sekitar taun 1920-an nganti saiki, dipelopori dening tokoh-tokoh kayata R. Intoyo lan Subagijo I.N. Faktor utama kang njalari laire geguritan gagrag anyar yaiku...",
    "pilihan": [
      "Larangan saka pemerintah kolonial kanggo nulis lan nembangake tembang macapat ing lingkungan kraton",
      "Pengaruh sastra modern (Pujangga Baru) lan kepinginan para panggurit Jawa kanggo medharake ekspresi kanthi bebas tanpa kaiket aturan metrum tradisional",
      "Kabeh tembang macapat dianggep wis ora nduweni nilai piwulang budi pekerti tumrap generasi mudha",
      "Ilange aksara Jawa ing masyarakat saengga para pujangga ora bisa maneh ngitung guru wilangan",
      "Anane prentah supaya kabeh karya sastra Jawa diterjemahake menyang basa Melayu"
    ],
    "jawaban": "B",
    "pembahasan": "Geguritan gagrag anyar lair minangka wujud pembaruan sastra Jawa kang dipengaruhi semangat kebebasan berekspresi ing era Pujangga Baru, uwal saka paugeran ketat macapat lan geguritan gagrag lawas."
  },
  {
    "id": 91,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Sajrone maca geguritan, panggunaan tanda andhegan (jeda) '/' (mandheg sedhela) lan '//' (mandheg suwe/pungkasan gagasan) wigati banget. Yen pamaca salah nyelehake tanda andhegan ing tengahing frasa, akibat kang kedadeyan yaiku...",
    "pilihan": [
      "Tipografi geguritan ing kertas bakal owah dadi paragraf narasi biasa",
      "Makna gatra bisa owah utawa dadi rancu saengga pamiarsa ora bisa nangkep pesen geguritan kanthi trep",
      "Swara pamaca bakal otomatis dadi serak lan kelangan wiraga ing ngarep panggung",
      "Purwakanthi guru swara ing pungkasaning gatra bakal ilang kabeh",
      "Geguritan kasebut bakal owah jinise dadi tembang macapat Dhandhanggula"
    ],
    "jawaban": "B",
    "pembahasan": "Jeda (andhegan) nemtokake kesatuan makna (frasa/klausa). Yen jeda salah panggonan, teges ukara bisa pedhot lan nyebabake salah tafsir tumrap pamireng."
  },
  {
    "id": 92,
    "tingkat": "Sulit",
    "topik": "Geguritan (Puisi Jawa Modern)",
    "pertanyaan": "Gatekna pethikan geguritan iki:\n'Godhong garing tiba ing lemah /\nKagawa angin kang sumilir alon /\nNgelingake yen kabeh kang urip bakal bali.'\n\nSimbol 'godhong garing tiba ing lemah' ing geguritan kasebut mujudake perlambang...",
    "pilihan": [
      "Kasugihan donya kang gampang mabur yen ora disimpen ing papan kang aman",
      "Manungsa kang wis tekan wancine seda (pejah) lan bali menyang asale (lemah/Gusti)",
      "Musim ketiga (kemarau) kang dawa saengga wit-witan ing alas padha mati",
      "Semangat para mudha kang ilang amarga ora gelem sinau budaya Jawa",
      "Karegedan lingkungan amarga ora ana wong kang gelem nyapu latar saben esuk"
    ],
    "jawaban": "B",
    "pembahasan": "Godhong garing kang tiba ing lemah minangka simbol filosofis kefanaan urip manungsa (sangkan paraning dumadi), yen saben titah bakal tuwa lan seda."
  },
  {
    "id": 93,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita rakyat kang nyritakake asal-usul dumadine sawijining papan panggonan, gunung, telaga, utawa desa lan dipercaya dening masyarakat minangka prastawa kang nate kedadeyan diarani...",
    "pilihan": [
      "Babad",
      "Fabel",
      "Mite (Mitos)",
      "Legendha",
      "Sage"
    ],
    "jawaban": "D",
    "pembahasan": "Legendha yaiku crita prosa rakyat kang dianggep bener-bener kedadeyan dening sing duwe crita, asring magepokan karo asal-usul dumadine papan panggonan (kayata Legendha Rawa Pening, Tangkuban Perahu, utawa Kutha Surabaya)."
  },
  {
    "id": 94,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita rakyat kang paragane wujud kewan-kewan kang bisa guneman lan tumindak kaya dene manungsa sarta ngemot piwulang budi pekerti (tuladhane crita Kancil lan Baya) diarani...",
    "pilihan": [
      "Legendha",
      "Parabel",
      "Mite",
      "Sage",
      "Fabel"
    ],
    "jawaban": "E",
    "pembahasan": "Fabel yaiku crita rakyat kang nggunakake paraga kewan kanthi watak kaya manungsa kanggo menehi piwulang moral marang pamaca."
  },
  {
    "id": 95,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita rakyat kang ngemot unsur sejarah, kapahlawanan, utawa kasektene tokoh ing jaman biyen kang wis kacampuran imajinasi masyarakat (kayata crita Ciung Wanara, Jaka Tingkir, utawa Damarwulan) diarani...",
    "pilihan": [
      "Parikan",
      "Fabel",
      "Mite",
      "Geguritan",
      "Sage"
    ],
    "jawaban": "E",
    "pembahasan": "Sage yaiku crita rakyat kang ngandhut unsur sejarah lan kapahlawanan tokoh tartamtu."
  },
  {
    "id": 96,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita rakyat kang dianggep suci (sakral) dening masyarakat amarga nyritakake babagan dewa-dewi, roh alus, utawa makhluk gaib (kayata crita Nyi Roro Kidul lan Dewi Sri) kalebu jinise...",
    "pilihan": [
      "Wara-wara",
      "Mite (Mitos)",
      "Fabel",
      "Cerkak",
      "Sage"
    ],
    "jawaban": "B",
    "pembahasan": "Mite yaiku crita rakyat kang dianggep suci lan magepokan karo alam gaib, dewa-dewi, utawa panguwasa alam semesta."
  },
  {
    "id": 97,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Salah sawijining titenan (ciri khas) crita rakyat yaiku 'anonim'. Tegese tembung anonim sajrone sastra lisan yaiku...",
    "pilihan": [
      "Mung kena dicritakake ing njero kraton nalika ana upacara adat",
      "Ditulis nganggo aksara Jawa ing ndhuwur godhong lontar kuno",
      "Critane mesthi rampung kanthi kahanan kang nyedhihake para pamaca",
      "Nggunakake basa manca kang angel dimangerteni dening masyarakat desa",
      "Ora dimangerteni sapa jeneng pengarange amarga sumebar kanthi turun-temurun"
    ],
    "jawaban": "E",
    "pembahasan": "Crita rakyat nduweni sifat anonim (ora dingerteni sapa pangriptane), kolektif (dianggep duweke bebrayan agung), statis, lan sumebar kanthi lisan (gethok tular)."
  },
  {
    "id": 98,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Unsur intrinsik crita rakyat kang nuduhake papan panggonan, wektu, lan swasana kedadeyane crita diarani...",
    "pilihan": [
      "Paraga lan watak",
      "Sudut pandang",
      "Latar (setting)",
      "Alur (plot)",
      "Amanat"
    ],
    "jawaban": "C",
    "pembahasan": "Latar (setting) kaperang dadi telu: latar panggonan (ing ngendi), latar wektu (kapan), lan latar swasana (kepriye kahanan batin/lingkungane)."
  },
  {
    "id": 99,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Urutan prastawa kang sambung-sinambung adhedhasar hubungan sebab-akibat wiwit saka tetepungan, munculing perkara, klimaks, nganti rampunging crita diarani...",
    "pilihan": [
      "Tema",
      "Diksi",
      "Alur (Plot)",
      "Amanat",
      "Purwakanthi"
    ],
    "jawaban": "C",
    "pembahasan": "Alur utawa plot yaiku rerangkening prastawa sajrone crita kang disusun kanthi urutan wektu lan sebab-akibat."
  },
  {
    "id": 100,
    "tingkat": "Mudah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Legendha Rawa Pening ing Kabupaten Semarang nyritakake bocah bajang aran Baru Klinthing kang njaluk pangan ing desa nanging ditampik dening warga, kejaba dening Mbok Randa. Piwulang moral utama saka crita kasebut yaiku...",
    "pilihan": [
      "Manungsa ora kena nduweni watak cethil, sombong, lan ngremehake wong liya kang katon ringkih",
      "Wong kang mlarat ora perlu nulungi wong liya amarga awake dhewe isih kekurangan",
      "Sada lanang ing lemah ora kena dicabut dening sapa wae kejaba kepala desa",
      "Warga desa kudu tansah nganakake pesta gedhe saben panen raya tanpa ngundang wong manca",
      "Bocah cilik ora pareng dolan adoh saka omah tanpa pamit marang wong tuwane"
    ],
    "jawaban": "A",
    "pembahasan": "Legendha Rawa Pening menehi piwulang supaya ora cethil (pelit), ora sombong, lan tansah welas asih marang sapadha-padha tanpa mbedakake drajat utawa wujud fisik."
  },
  {
    "id": 101,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Wacanen pethikan crita rakyat ing ngisor iki:\n\nIng jaman biyen, ana sawijining wadon tuwa aran Mbok Randa ing desa Dhadhapan kang nemu timun mas ing kebone. Nalika dipecah, timun mas kasebut isine bayi wadon kang ayu banget lan dijenengi Timun Mas. Nanging, nalika Timun Mas wis ngancik dewasa, Buta Ijo teka nagih janji amarga biyen Mbok Randa nate janji bakal masrahake anake marang Buta Ijo. Kanthi sangu papat bungkusan (wiji timun, dom, uyah, lan trasi) saka pertapa ing gunung, Timun Mas mlayu ngindari oyakane Buta Ijo nganti Buta Ijo klelep ing segara lendhut panas.\n\nPiwulang moral kang paling trep dijupuk saka lelakone Timun Mas lan Mbok Randa sajrone crita ing ndhuwur yaiku...",
    "pilihan": [
      "Barang-barang pawon kaya uyah lan trasi luwih ampuh tinimbang senjata modern ing jaman saiki",
      "Anak kudu mlayu saka omah supaya wong tuwane ora melu tanggung jawab marang janjine",
      "Wong tuwa oleh nggawe janji apa wae marang makhluk ala angger kabeh kekarepane keturutan",
      "Pertapa ing gunung nduweni kekuwatan kanggo ngowahi kabeh kewan dadi segara lendhut",
      "Ngadhepi bebaya lan angkara murka kudu kanthi ikhtiar, kapinteran, lan ora gampang nyerah"
    ],
    "jawaban": "E",
    "pembahasan": "Crita Timun Mas ngajarake yen kanthi ikhtiar, tekad kang kuwat, lan nggunakake akal budi (saran saka wong wicaksana), bebaya gedhe (Buta Ijo) bisa dikalahake."
  },
  {
    "id": 102,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Gatekna maneh pethikan crita Timun Mas ing ngisor iki:\n\nIng jaman biyen, ana sawijining wadon tuwa aran Mbok Randa ing desa Dhadhapan kang nemu timun mas ing kebone. Nalika dipecah, timun mas kasebut isine bayi wadon kang ayu banget lan dijenengi Timun Mas. Nanging, nalika Timun Mas wis ngancik dewasa, Buta Ijo teka nagih janji amarga biyen Mbok Randa nate janji bakal masrahake anake marang Buta Ijo. Kanthi sangu papat bungkusan (wiji timun, dom, uyah, lan trasi) saka pertapa ing gunung, Timun Mas mlayu ngindari oyakane Buta Ijo nganti Buta Ijo klelep ing segara lendhut panas.\n\nWatak paraga Buta Ijo lan Timun Mas sajrone crita kasebut kanthi urut yaiku...",
    "pilihan": [
      "Buta Ijo watake sabar lan loma, dene Timun Mas watake gampang nangis lan weden",
      "Buta Ijo watake jujur netepi janji, dene Timun Mas watake licik lan seneng ngapusi",
      "Buta Ijo watake wicaksana, dene Timun Mas watake manja lan gumantung marang ibune",
      "Buta Ijo watake andhap asor, dene Timun Mas watake sombong marang kekuwatane",
      "Buta Ijo watake murka lan kejem, dene Timun Mas watake kendel, cerdas, lan tangguh"
    ],
    "jawaban": "E",
    "pembahasan": "Buta Ijo minangka paraga antagonis kang wengis lan murka, dene Timun Mas minangka paraga protagonis kang kendel lan cerdas nggunakake sangu pertapa kanggo nylametake awake."
  },
  {
    "id": 103,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Wacanen pethikan crita rakyat ing ngisor iki:\n\nRaden Bandung Bondowoso kasil ngalahake Prabu Boko lan kepengin nggarwa putri kraton Prambanan kang ayu banget, yaiku Rara Jonggrang. Amarga Rara Jonggrang ora gelem nanging wedi nolak langsung, dheweke njaluk syarat supaya digawekake sewu candhi lan rong sumur jero sajroning sewengi sadurunge jago kluruk. Kanthi bantuan bangsa lelembut, Bandung Bondowoso meh ngrampungake candhi kaping sewu. Rara Jonggrang banjur ngutus para prawan desa nutu pari ing lesung lan ngobong dami supaya katon wis esuk. Jago-jago padha kluruk lan bangsa lelembut mlayu ninggalake gaweyan. Nesu amarga diapusi, Bandung Bondowoso nyupatani Rara Jonggrang dadi reca kanggo ngganepi candhi kaping sewu.\n\nMiturut klasifikasi crita rakyat, crita ing ndhuwur kalebu jinise legendha papan panggonan amarga nyritakake asal-usule...",
    "pilihan": [
      "Gunung Tangkuban Perahu lan Rawa Pening",
      "Candhi Prambanan (Candhi Sewu) lan reca Rara Jonggrang",
      "Guwa Jatijajar lan Pantai Parangtritis",
      "Candhi Borobudur lan telaga Warna",
      "Kerajaan Majapahit lan Trowulan"
    ],
    "jawaban": "B",
    "pembahasan": "Crita Rara Jonggrang lan Bandung Bondowoso minangka legendha kang njlentrehake dumadine kompleks Candhi Prambanan (Candhi Sewu) ing Yogyakarta/Klaten."
  },
  {
    "id": 104,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Gatekna maneh crita Rara Jonggrang ing ngisor iki:\n\nRaden Bandung Bondowoso kasil ngalahake Prabu Boko lan kepengin nggarwa putri kraton Prambanan kang ayu banget, yaiku Rara Jonggrang. Amarga Rara Jonggrang ora gelem nanging wedi nolak langsung, dheweke njaluk syarat supaya digawekake sewu candhi lan rong sumur jero sajroning sewengi sadurunge jago kluruk. Kanthi bantuan bangsa lelembut, Bandung Bondowoso meh ngrampungake candhi kaping sewu. Rara Jonggrang banjur ngutus para prawan desa nutu pari ing lesung lan ngobong dami supaya katon wis esuk. Jago-jago padha kluruk lan bangsa lelembut mlayu ninggalake gaweyan. Nesu amarga diapusi, Bandung Bondowoso nyupatani Rara Jonggrang dadi reca kanggo ngganepi candhi kaping sewu.\n\nKonflik utama (underaning prakara) kang njalari kedadeyane klimaks sajrone crita kasebut yaiku...",
    "pilihan": [
      "Prabu Boko urip maneh lan ngrebut kraton Prambanan saka tangane Bandung Bondowoso",
      "Para prawan desa ora gelem nutu pari ing lesung amarga wedi marang bangsa lelembut",
      "Bangsa lelembut njaluk upah marang Rara Jonggrang sadurunge candhi kaping sewu rampung",
      "Bandung Bondowoso ora gelem ngakoni kekalahane Prabu Boko ing medan perang",
      "Rara Jonggrang ngapusi Bandung Bondowoso kanthi nggawe swasana esuk palsu supaya pambangunan candhi gagal"
    ],
    "jawaban": "E",
    "pembahasan": "Klimaks crita dumadi nalika Rara Jonggrang nggawe rekadaya nutu pari lan ngobong dami kanggo nggagalake syarate Bandung Bondowoso, kang pungkasan nyebabake dheweke disupatani dadi reca."
  },
  {
    "id": 105,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Legendha Dumadine Kutha Banyuwangi nyritakake kasetyane Dewi Sri Tanjung marang garwane, Patih Sidapeksa. Kanggo mbuktekake kasucene nalika difitnah selingkuh, Sri Tanjung nyemplung ing kali kang banjur ngetokake ganda wangi. Nilai luhur kang ditonjolake saka paraga Sri Tanjung yaiku...",
    "pilihan": [
      "Kapinteran nglangi ing kali kang jero supaya bisa mlayu saka paukuman",
      "Rasa dendam marang garwane kang wis gampang percaya marang kabar goroh",
      "Kasetyan, kasucen ati, lan wani mbuktekake kabeneran sanajan kudu ngorbanake jiwa",
      "Kasugihan kraton kang bisa ngowahi banyu kali dadi wangi kaya kembang",
      "Kepatuhan tanpa syarat marang kabeh fitnah kang ditujokake marang awake"
    ],
    "jawaban": "C",
    "pembahasan": "Dewi Sri Tanjung nglambangake kasucen lan kasetyan garwa kang tulus nganti wani mbuktekake kabeneran marang Patih Sidapeksa."
  },
  {
    "id": 106,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Legendha Malin Kundang saka Sumatra lan Legendha Batu Menangis saka Kalimantan nduweni persamaan tema lan amanat karo crita rakyat Jawa 'Jaka Tarub' utawa 'Anak Durhaka'. Persamaan nilai moral kang diusung yaiku...",
    "pilihan": [
      "Wong tuwa kudu tansah nuruti kabeh panjaluke anak supaya anak ora lunga merantau",
      "Batu ing pinggir segara lan gunung nduweni nyawa kang bisa nangis saben wengi",
      "Wong lanang kang bagus rupane mesthi bakal entuk jodho widadari saka kahyangan",
      "Anak ora pareng durhaka, ngremehake, utawa ngisin-isini wong tuwa kang wis nglairake lan nggedhekake",
      "Kasugihan mung bisa digayuh yen wong gelem ninggalake desa kelairane menyang kutha gedhe"
    ],
    "jawaban": "D",
    "pembahasan": "Crita-crita rakyat Nusantara babagan anak durhaka nduweni fungsi edukatif supaya anak tansah bekti lan ngajeni wong tuwane (mikul dhuwur mendhem jero)."
  },
  {
    "id": 107,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Sajrone crita rakyat, tokoh kang duwe watak becik, disenengi pamaca, lan biasane ngadhepi pacoban diarani paraga protagonis. Dene tokoh kang nentang utawa dadi sumber konflik diarani...",
    "pilihan": [
      "Antagonis",
      "Tritagonis",
      "Sutradara",
      "Figuran",
      "Narator"
    ],
    "jawaban": "A",
    "pembahasan": "Paraga sajrone crita kaperang dadi protagonis (nyengkuyung lakuning crita/watak becik), antagonis (penentang/sumber konflik), lan tritagonis (penengah/pelerai)."
  },
  {
    "id": 108,
    "tingkat": "Menengah",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Bedane sing paling utama antarane 'Legendha' lan 'Mite' sajrone sastra lisan Nusantara yaiku...",
    "pilihan": [
      "Legendha asal-usule saka negara manca, dene mite asli saka tanah Jawa",
      "Legendha paragane mesthi kewan alas, dene mite paragane mesthi para ratu lan prajurit kraton",
      "Legendha wis ditulis ing buku modern, dene mite mung diwulangake ing sekolah dasar",
      "Legendha ora nduweni alur crita, dene mite nduweni alur maju lan mundur",
      "Legendha critane kadonyan lan magepokan karo asal-usul papan panggonan, dene mite dianggep suci lan magepokan karo dewa/alam gaib"
    ],
    "jawaban": "E",
    "pembahasan": "Miturut William R. Bascom, legendha sipate sekuler (kadonyan) lan asring nerangake asal-usul panggonan, dene mite sipate sakral (suci) lan magepokan karo kapercayan/dewa."
  },
  {
    "id": 109,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita rakyat ora mung dadi panglipur (hiburan) kanggo bocah sadurunge turu, nanging nduweni fungsi sosiologis lan antropologis kang wigati ing masyarakat Jawa. Salah sawijining fungsi sosial crita legendha panggonan yaiku...",
    "pilihan": [
      "Minangka piranti kontrol sosial lan pelestarian alam supaya masyarakat ngajeni lan njaga lingkungan ing papan kasebut",
      "Minangka cara kanggo meden-medeni wisatawan supaya ora gelem teka menyang papan wisata alam",
      "Minangka bukti hukum tertulis kanggo ngrebut wilayah administrasi antarane kabupaten siji lan sijine",
      "Minangka sarana kanggo ngilangi tradisi gotong royong ing masyarakat desa",
      "Minangka catatan sejarah resmi kang akurasine padha karo prasasti watu lan arsip kolonial"
    ],
    "jawaban": "A",
    "pembahasan": "Sajrone kajian folklor, legendha panggonan (kayata larangan ngrusak alas utawa sumber banyu keramat) dadi kearifan lokal kanggo njaga kelestarian ekologi lan tata krama sosial."
  },
  {
    "id": 110,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Ing crita Jaka Tarub lan Dewi Nawangwulan, Jaka Tarub nyolong slendhang widadari lan ngelanggar wewaler (larangan) ora oleh mbukak tutup kukusan sega. Akibate, kasektene Nawangwulan ilang lan dheweke bali menyang kahyangan. Makna simbolis saka prastawa mbukak kukusan kasebut yaiku...",
    "pilihan": [
      "Wong lanang ora pareng mlebu pawon utawa melu ngurusi babagan masak ing njero omah",
      "Kapercayan ing kulawarga bakal rusak yen salah siji pasangan ora jujur lan nglanggar janji kesepakatan bebarengan",
      "Slendhang sutra nduweni kekuwatan magis kanggo nggawe wong bisa mabur ing langit",
      "Pari sakwuli bisa dadi sega sakukusan yen dimasak nganggo geni saka kayu jati",
      "Widadari saka kahyangan ora bisa urip bebarengan karo manungsa biasa ing bumi"
    ],
    "jawaban": "B",
    "pembahasan": "Crita Jaka Tarub ngemot pasemon rumah tangga: langgenge bebrayan gumantung marang kejujuran lan njaga amanah/komitmen. Nalika kapercayan dikhianati, harmonine kulawarga bakal bubrah."
  },
  {
    "id": 111,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Crita 'Keong Mas' (Candra Kirana lan Raden Inu Kertapati) kerep digolongake minangka legendha romantis kang ngemot unsur trasformasi wujud. Nilai filosofis kang bisa disinaoni saka lelakone Dewi Candra Kirana nalika disihir dadi keong mas yaiku...",
    "pilihan": [
      "Nelayan ing pinggir kali bakal dadi sugih mendadak yen nemu keong kang wernane kuning emas",
      "Kautaman lan kasetyan sejati bakal tetep sumunar lan nemokake dalan mulya sanajan ngadhepi pacoban lan panganiaya",
      "Raja kraton Daha ora nduweni kawicaksanan kanggo mbedakake anake dhewe karo wong liya",
      "Wong kang ayu rupane mesthi bakal entuk paukuman saka penyihir ing tengah alas",
      "Kabeh masalah ing kraton bisa rampung kanthi cara ngusir anggota kulawarga menyang desa"
    ],
    "jawaban": "B",
    "pembahasan": "Crita Keong Mas nyritakake kasabaran lan keteguhan ati Dewi Candra Kirana ngadhepi fitnah Galuh Ajeng nganti pungkasan kabeneran menang."
  },
  {
    "id": 112,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Sajrone proses pewarisan kanthi lisan, crita rakyat asring ngalami owah-owahan rincian alur utawa jeneng paraga ing saben daerah, saengga muncul maneka warna versi (varian). Fenomena iki ing kajian sastra lisan diarani...",
    "pilihan": [
      "Tandha yen crita rakyat kasebut mung karangan fiksi modern kang digawe kanggo tujuan komersial",
      "Kesalahan fatal para juru crita kang kudu dihukum amarga ngowahi naskah asli pengarange",
      "Proses folklorisasi lan adaptasi kultural kang nuduhake yen crita rakyat iku urip lan dinamis ing masyarakat",
      "Ilange nilai moral asli crita amarga dicampur karo basa daerah kang beda-beda",
      "Bukti yen masyarakat jaman biyen ora nduweni daya eling kang kuwat"
    ],
    "jawaban": "C",
    "pembahasan": "Amarga disebarake kanthi lisan (oral tradition), anane varian crita iku lumrah lan justru dadi bukti yen folklor kasebut urip lan diadaptasi miturut konteks budaya lokal."
  },
  {
    "id": 113,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Legendha Dumadine Gunung Tidar ing Magelang (kang dijuluki 'Pakuning Tanah Jawa') nyritakake perjuangane Syekh Subakir ngalahake lelembut Semar (Kyai Semar/Sabdapalon) lan nancepake tumbak kyai Panjang. Kajian kultural saka legendha kasebut nggambarake...",
    "pilihan": [
      "Perang gedhe antarane prajurit saka Timur Tengah nglawan kraton Majapahit ing puncak gunung",
      "Larangan tumrap manungsa kanggo munggah ing gunung kang ana ing tengah kutha",
      "Asal-usul ditemokake tambang wesi paling gedhe ing satengahe pulo Jawa",
      "Kemenangan kekuwatan fisik tanpa nggunakake pendekatan spiritual lan budaya",
      "Proses akulturasi budaya lan mlebu-ngrembakane syiar Islam ing tanah Jawa kanthi cara wicaksana lan damai"
    ],
    "jawaban": "E",
    "pembahasan": "Legendha Gunung Tidar minangka simbol pertemuan antara tradisi spiritual Jawa kuno lan dakwah Islam awal ing tanah Jawa kang ngasilake harmoni budaya."
  },
  {
    "id": 114,
    "tingkat": "Sulit",
    "topik": "Cerita Rakyat (Cerita Legendha)",
    "pertanyaan": "Nalika ngowahi teks crita rakyat (legendha) dadi naskah drama utawa sandiwara basa Jawa, babagan paling wigati kang kudu digatekake dening penulis naskah supaya jiwa crita rakyat kasebut ora ilang yaiku...",
    "pilihan": [
      "Mbusak latar panggonan asli crita supaya ora ana daerah kang rumangsa diduweni",
      "Ngowahi amanat crita supaya paraga antagonis dadi menang lan nguwasani kraton",
      "Njaga keutuhan alur konflik utama, watak paraga, latar budaya Jawa, lan amanat luhur sanajan wujud teks owah dadi pacelathon",
      "Ngganti kabeh jeneng paraga tradisional dadi jeneng modern supaya luwih disenengi bocah enom",
      "Ngilangi kabeh unsur keajaiban (fantasi) supaya crita kasebut dadi logis kaya berita ing koran"
    ],
    "jawaban": "C",
    "pembahasan": "Alih wahana (transformasi) saka prosa crita rakyat menyang naskah drama kudu tetep njaga intisari crita (tema, konflik, watak tokoh, lan nilai moral) nalika ngowahi narasi dadi dialog."
  },
  {
    "id": 115,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Sajrone unggah-ungguh basa Jawa, ragam basa kang kabeh tembunge nggunakake tembung ngoko tanpa kecampuran tembung krama utawa krama inggil, lan lumrahe digunakake dening wong kang wis raket banget utawa wong tuwa marang bocah diarani...",
    "pilihan": [
      "Krama Alus",
      "Ngoko Lugu",
      "Ngoko Alus",
      "Krama Lugu",
      "Basa Bagongan"
    ],
    "jawaban": "B",
    "pembahasan": "Ngoko Lugu yaiku ragam basa kang 100% tembunge ngoko, digunakake marang sapadha-padha kang wis kulina raket, marang wong kang luwih enom, utawa nalika ngunandika (ngomong dhewe)."
  },
  {
    "id": 116,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Ragam basa kang kabeh tetembungane wujud basa krama kang alus sarta kecampuran tembung krama inggil (kanggo ngajeni wong kang diajak guneman utawa wong kang dicritakake), lumrahe digunakake dening murid marang guru utawa anak marang wong tuwa yaiku...",
    "pilihan": [
      "Krama Desa",
      "Krama Alus (Krama Inggil)",
      "Ngoko Alus",
      "Ngoko Lugu",
      "Krama Lugu"
    ],
    "jawaban": "B",
    "pembahasan": "Krama Alus yaiku tataran unggah-ungguh basa Jawa kang paling alus, nggunakake basa krama kecampuran krama inggil/andhap kanggo ngurmati mitra wicara."
  },
  {
    "id": 117,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung 'mangan' menawa diowahi dadi tembung krama lugu lan krama inggil kanthi urut yaiku...",
    "pilihan": [
      "Tindak lan kesah",
      "Dhahar lan nedha",
      "Sare lan tilem",
      "Nedha lan dhahar",
      "Ngunjuk lan ngombe"
    ],
    "jawaban": "D",
    "pembahasan": "Ngoko: mangan -> Krama Lugu (kanggo awake dhewe): nedha -> Krama Inggil (kanggo wong kang diajeni): dhahar."
  },
  {
    "id": 118,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna ukara iki: 'Ibu lagi ... koran ing teras.' Tembung krama inggil kang paling trep kanggo ngganepi ukara kasebut yaiku...",
    "pilihan": [
      "Maca",
      "Nyerat",
      "Mirsani",
      "Maos",
      "Midhangetaken"
    ],
    "jawaban": "D",
    "pembahasan": "Ngoko: maca -> Krama/Krama Inggil: maos. Dene 'mirsani' tegese ndeleng/nonton, lan 'midhangetaken' tegese ngrungokake."
  },
  {
    "id": 119,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung 'turu' menawa digunakake kanggo nyritakake kahanane simbah utawa bapak kudu nganggo tembung krama inggil, yaiku...",
    "pilihan": [
      "Kondur",
      "Tilem",
      "Sare",
      "Lenggahan",
      "Siram"
    ],
    "jawaban": "C",
    "pembahasan": "Ngoko: turu -> Krama Lugu: tilem (kanggo awake dhewe/sapadha) -> Krama Inggil: sare (kanggo wong tuwa/wong kang diajeni)."
  },
  {
    "id": 120,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung krama andhap digunakake kanggo ngasorake awake dhewe nalika sesambungan karo wong kang diajeni. Tembung 'menehake' (ngoko: menehi) yen kanggo awake dhewe marang guru nggunakake tembung krama andhap...",
    "pilihan": [
      "Ngaturi / nyaosi",
      "Maringi",
      "Nyukani",
      "Nimbali",
      "Ndhawuhi"
    ],
    "jawaban": "A",
    "pembahasan": "Yen wong tuwa/guru menehi marang kita = maringi (krama inggil). Yen kita menehi marang wong tuwa/guru = ngaturi utawa nyaosi (krama andhap)."
  },
  {
    "id": 121,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna ukara ngoko lugu iki: 'Kowe arep lunga menyang ngendi?' Menawa diowahi dadi basa krama alus marang wong kang luwih tuwa, ukara kang trep yaiku...",
    "pilihan": [
      "Kowe badhe kesah dhateng pundi?",
      "Sampeyan badhe tindak teng pundi?",
      "Sampeyan ajeng kesah dhateng pundi?",
      "Panjenengan badhe tindak dhateng pundi?",
      "Panjenengan ajeng lunga menyang pundi?"
    ],
    "jawaban": "D",
    "pembahasan": "Krama alus nggunakake 'Panjenengan' (kowe), 'badhe' (arep), 'tindak' (lunga - krama inggil), 'dhateng pundi' (menyang ngendi)."
  },
  {
    "id": 122,
    "tingkat": "Mudah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung krama inggil kanggo perangan awak 'sirah' lan 'mripat' kanthi urut yaiku...",
    "pilihan": [
      "Mustaka lan soca",
      "Asta lan ampeyan",
      "Waja lan lathi",
      "Padharan lan jangga",
      "Grana lan talingan"
    ],
    "jawaban": "A",
    "pembahasan": "Krama inggil perangan awak: sirah = mustaka, mripat = soca, tangan = asta, sikil = ampeyan, irung = grana, kuping = talingan, untu = waja, lambe = lathi."
  },
  {
    "id": 123,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna ukara ing ngisor iki:\n'Mas Budi mau wis kondur saka kantor, nanging durung dhahar amarga isih gerah waja.'\nUkara kasebut nggunakake ragam basa...",
    "pilihan": [
      "Krama Inggil murni",
      "Krama Lugu",
      "Ngoko Lugu",
      "Ngoko Alus",
      "Krama Alus"
    ],
    "jawaban": "D",
    "pembahasan": "Ukara kasebut dhasare nggunakake tembung ngoko (mau, wis, saka, nanging, durung, amarga, isih), nanging tembung kriya lan perangan awake Mas Budi diowahi dadi krama inggil (kondur, dhahar, gerah waja). Iki titikane Ngoko Alus."
  },
  {
    "id": 124,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Nalika matur marang Bapak Kepala Sekolah, Rina ngucapake ukara: 'Nyuwun pangapunten Pak, kula kala wau sampun dhahar wonten kantin.' Panganggone tembung 'dhahar' ing ukara kasebut luput amarga...",
    "pilihan": [
      "Tembung 'kula' kudune diganti nganggo tembung 'dalem' utawa 'panjenengan'",
      "Tembung 'wonten' ing ukara kasebut salah lan kudu diganti nganggo tembung 'ing'",
      "Tembung 'dhahar' mung kena digunakake kanggo kewan utawa bocah cilik ing basa ngoko",
      "Tembung krama inggil ora pareng digunakake kanggo awake dhewe; kudune nggunakake tembung 'nedha'",
      "Tembung 'sampun' kudune diganti nganggo tembung 'wis' supaya dadi basa krama alus"
    ],
    "jawaban": "D",
    "pembahasan": "Salah siji paugeran baku unggah-ungguh basa Jawa yaiku: tembung krama inggil ora oleh dianggo kanggo awake dhewe (ora oleh ngajeni awake dhewe). Kanggo awake dhewe kudu nganggo krama lugu/andhap ('nedha')."
  },
  {
    "id": 125,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna pacelathon iki:\nBu Guru : 'Danang, apa kowe wis rampung nggarap tugas basa Jawa?'\nDanang : '..., Bu. Tugasipun sampun kula kempalaken wonten meja guru.'\nWangsulane Danang kang trep karo unggah-ungguh basa yaiku...",
    "pilihan": [
      "Nggih, wis rampung, Bu",
      "Inggih, sampun rampung",
      "Wis, Bu",
      "Sampun, Bu",
      "Sampun paripurna, Bu"
    ],
    "jawaban": "D",
    "pembahasan": "Wangsalan cekak marang guru saka pitakonan 'apa kowe wis rampung?' cukup dijawab nganggo krama 'Sampun, Bu.' Dene 'paripurna' lumrahe kanggo acara resmi."
  },
  {
    "id": 126,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Ibu ngutus Siti supaya nimbali Bapak ing teras kanggo ngunjuk teh. Ukara kang kudu diucapake Siti marang Bapak miturut tata krama basa Jawa yaiku...",
    "pilihan": [
      "Pak, sampeyan dipunkengken Ibu ngombe teh wonten lebet",
      "Pak, kowe ditimbali Ibu kon ngunjuk teh wonten lebet",
      "Pak, panjenengan didhawuhi Ibu ngunjuk teh ing njero",
      "Pak, panjenengan dipunaturi Ibu ngunjuk teh wonten ing lebet",
      "Pak, panjenengan dipuntimbali Ibu supados nginum teh"
    ],
    "jawaban": "D",
    "pembahasan": "Anak matur marang Bapak kudu nganggo Krama Alus: 'Panjenengan' (kowe), 'dipunaturi' (diundang/diajak kanthi alus, dudu dipundhawuhi amarga Ibu marang Bapak padha drajate/ngajeni), lan 'ngunjuk' (ngombe)."
  },
  {
    "id": 127,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Ing ngisor iki kang mujudake titenan utama ragam basa 'Krama Lugu' yaiku...",
    "pilihan": [
      "Kabeh tetembungane krama (kalebu ater-ater dipun- lan panambang -ipun/-aken) tanpa kecampuran krama inggil",
      "Nggunakake ater-ater di- lan panambang -e/-ake sanajan tembung linggane krama inggil",
      "Kabeh tembunge ngoko lugu kang diwenehi lagu supaya katon alus",
      "Campuran antarane tembung ngoko lan tembung krama inggil kanggo wong kang diajeni",
      "Mung digunakake dening abdi dalem kraton nalika matur marang Sri Sultan"
    ],
    "jawaban": "A",
    "pembahasan": "Krama Lugu nggunakake kosakata krama murni (kayata sampeyan, nedha, tilem, kesah) kanthi afiks krama (dipun-, -ipun, -aken), tanpa tembung krama inggil (panjenengan, dhahar, sare, tindak)."
  },
  {
    "id": 128,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna ukara-ukara ing ngisor iki:\n(1) Bapak lagi tindak menyang Surabaya numpak sepur.\n(2) Eyang nembe gerah waja wiwit kalawingi.\n(3) Kula badhe wangsul rumiyin amargi sampun sonten.\n(4) Pakdhe wis rawuh saka daleme simbah.\nUkara kang nggunakake ragam basa Ngoko Alus dituduhake dening nomer...",
    "pilihan": [
      "(2) lan (4)",
      "(1) lan (2)",
      "(3) lan (4)",
      "(2) lan (3)",
      "(1) lan (4)"
    ],
    "jawaban": "E",
    "pembahasan": "Ukara (1) lan (4) nganggo tembung dhasar ngoko (lagi, menyang, numpak; wis, saka) kecampuran krama inggil (tindak; rawuh, daleme). Ukara (2) iku Krama Alus, lan (3) iku Krama Lugu/Alus kanggo awake dhewe."
  },
  {
    "id": 129,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Nalika arep pamit mulih saka daleme Pak Lurah, ukara pamitan kang paling trep lan ngajeni miturut unggah-ungguh basa Jawa yaiku...",
    "pilihan": [
      "Pak Lurah, panjenengan kula aturi wangsul rumiyin amargi sampun dalu",
      "Pak Lurah, kula badhe kondur rumiyin amargi sampun dalu",
      "Pak Lurah, dalem ajeng mulih dhisik amarga wis bengi",
      "Pak Lurah, kula nyuwun pamit badhe tindak rumiyin amargi sampun dalu",
      "Pak Lurah, kula nyuwun pamit badhe wangsul rumiyin amargi sampun dalu"
    ],
    "jawaban": "E",
    "pembahasan": "Kanggo awake dhewe (mulih), ora pareng nganggo 'kondur' utawa 'tindak' (krama inggil), nanging kudu nganggo 'wangsul' utawa 'mantuk'."
  },
  {
    "id": 130,
    "tingkat": "Menengah",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung 'omah' lan 'jeneng' menawa diowahi dadi tembung krama inggil kanggo wong tuwa utawa guru yaiku...",
    "pilihan": [
      "Griya lan nami",
      "Dalem lan nami",
      "Dalem lan asma",
      "Papan lan aran",
      "Griya lan asma"
    ],
    "jawaban": "C",
    "pembahasan": "Omah: ngoko = omah, krama lugu = griya (kanggo awake dhewe), krama inggil = dalem (kanggo wong kang diajeni). Jeneng: ngoko = jeneng, krama lugu = nami, krama inggil = asma."
  },
  {
    "id": 131,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna ukara iki: 'Kula dipunparingi arta dening Simbah, lajeng arta punika badhe kula aturaken dhateng Ibu.' Analisis ketepatan panggunaan tembung krama inggil lan krama andhap ing ukara kasebut yaiku...",
    "pilihan": [
      "Salah ing tembung 'kula aturaken', kudune diganti 'kula paringaken' supaya luwih alus marang Ibu",
      "Salah ing tembung 'lajeng', kudune diganti 'banjur' amarga ukara kasebut kalebu ragam ngoko alus",
      "Salah ing tembung 'dipunparingi', kudune diganti 'dipunsukani' amarga sing nampa dhuwit yaiku awake dhewe",
      "Wis bener kabeh amarga 'dipunparingi' nuduhake tumindake Simbah marang aku, lan 'kula aturaken' nuduhake tumindakku marang Ibu",
      "Salah ing tembung 'arta', kudune diganti 'dhuwit' amarga dhuwit kasebut duweke awake dhewe"
    ],
    "jawaban": "D",
    "pembahasan": "Simbah menehi marang aku = Simbah maringi aku -> aku dipunparingi Simbah (bener, amarga sing nindakake yaiku Simbah). Aku menehi marang Ibu = kula ngaturaken dhateng Ibu -> badhe kula aturaken (bener, krama andhap)."
  },
  {
    "id": 132,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Sajrone unggah-ungguh basa Jawa, ana ukara kang nggunakake krama alus nanging kerep salah kaprah ing masyarakat, kayata: 'Kula badhe siram rumiyin, Pak.' Geneya ukara kasebut dianggep nyalahi aturan unggah-ungguh basa?",
    "pilihan": [
      "Amarga ing basa krama alus, tembung 'kula' kudu diilangi ing wiwitaning ukara",
      "Amarga tembung 'rumiyin' mung kena digunakake dening wong tuwa marang bocah cilik",
      "Amarga 'siram' ing basa Jawa tegese nyirami kembang ing latar, dudu adus",
      "Amarga 'siram' iku tembung krama inggil kanggo wong kang diajeni, dene kanggo awake dhewe kudu nganggo 'adus'",
      "Amarga tembung 'badhe' ora pareng digandhengake karo tembung kriya kang ana gayutane karo banyu"
    ],
    "jawaban": "D",
    "pembahasan": "Tembung 'adus' ora duwe bentuk krama lugu, mung duwe ngoko ('adus') lan krama inggil ('siram'). Mula sanajan matur nganggo krama alus, kanggo awake dhewe tetep ngucapake 'Kula badhe adus rumiyin'."
  },
  {
    "id": 133,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Sajrone unggah-ungguh basa Jawa ana prabedan antarane basa Ngoko Alus lan Krama Alus. Ing kahanan sosial kaya ngapa basa Ngoko Alus paling trep digunakake?",
    "pilihan": [
      "Wong kang lagi nesu banget lan nyeneni wong liya ing satengahe pasar",
      "Abdi dalem kraton kang lagi ngaturake lapuran resmi ing ngarsane Sri Sultan Hamengkubuwana",
      "Wong kang wis raket banget (kayata kanca raket utawa sedulur) nanging isih padha-padha ngajeni, utawa wong tuwa marang wong enom kang dhuwur drajate",
      "Murid anyar kang lagi sepisanan tepung lan matur marang kepala sekolah ing ruang kantor",
      "Bocah TK kang lagi dolanan nekeran karo kanca sebayane ing latar omah"
    ],
    "jawaban": "C",
    "pembahasan": "Ngoko Alus digunakake nalika hubungan akrab (ngoko) nanging ana rasa pakurmatan (alus), tuladhane garwa marang kakunge (ing kahanan akrab), kanca akrab kang wis padha diwasa, utawa wong tuwa marang priyayi enom."
  },
  {
    "id": 134,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Gatekna owah-owahan ater-ater lan panambang sajrone ngowahi ukara Ngoko Alus dadi Krama Alus:\nNgoko Alus: 'Bukune Bapak wis digawa menyang kantor dening Mas Andi.'\nYen diowahi dadi Krama Alus kang sampurna, ukara kasebut dadi...",
    "pilihan": [
      "Seratipun Bapak wis dipunasta dhateng kantor kalih Mas Andi",
      "Bukune Bapak sampun dibekta teng kantor kalih Mas Andi",
      "Bukunipun Bapak sampun dipunasta dhateng kantor dening Mas Andi",
      "Bukunipun Bapak sampun dipunngasta menyang kantor dening Mas Andi",
      "Bukunipun Bapak sampun dipunbekta dhateng kantor dening Mas Andi"
    ],
    "jawaban": "C",
    "pembahasan": "Bukune -> bukunipun (panambang -e dadi -ipun); wis -> sampun; digawa -> dipunasta (ater-ater di- dadi dipun-, lan 'gawa' kanggo barange Bapak dadi krama inggil 'asta'); menyang -> dhateng."
  },
  {
    "id": 135,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung 'anak' lan 'bojo' yen kanggo awake dhewe lan yen kanggo wong kang diajeni nduweni kosakata kang beda. Pasangan tembung krama lugu (kanggo awake dhewe) lan krama inggil (kanggo wong liya kang diajeni) kang bener yaiku...",
    "pilihan": [
      "Anak = yoga (krama lugu) / putra (krama inggil); Bojo = semah (krama lugu) / garwa (krama inggil)",
      "Anak = suta (krama lugu) / lare (krama inggil); Bojo = garwa (krama lugu) / rabi (krama inggil)",
      "Anak = lare (krama lugu) / atmaja (krama inggil); Bojo = kanca (krama lugu) / sisihan (krama inggil)",
      "Anak = putra (krama lugu) / yoga (krama inggil); Bojo = garwa (krama lugu) / semah (krama inggil)",
      "Anak = bocah (krama lugu) / putra (krama inggil); Bojo = bojo (krama lugu) / garwa (krama inggil)"
    ],
    "jawaban": "A",
    "pembahasan": "Kanggo awake dhewe: 'anak kula' / 'yoga kula', lan 'semah kula'. Kanggo wong kang diajeni: 'putranipun Bapak' lan 'garwanipun Bapak'."
  },
  {
    "id": 136,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Sajrone unggah-ungguh basa Jawa, ana istilah 'krama desa' utawa 'krama salah kaprah' kang asring dianggo ing masyarakat nanging ora baku ing tata basa Jawa (tuladhane: 'kinten-kinten' dadi 'kintun-kintun', 'sepur' dadi 'sepos', utawa 'pari' dadi 'pantun'). Ukara ing ngisor iki kang ngemot tembung krama salah kaprah yaiku...",
    "pilihan": [
      "Ibu mundhut gendhis pasir kalih kilogram ing warung",
      "Simbah ngunjuk wedang jahe wonten ing teras dalem",
      "Kula badhe tumbas pantun wonten sabin kangge pakan ayam",
      "Kula badhe tumbas uwos wonten peken kangge kabetahan griya",
      "Bapak nembe tindak dhateng sabin mirsani tanduran pantun"
    ],
    "jawaban": "C",
    "pembahasan": "Tembung 'pantun' iku krama inggil/baku kanggo 'pari', dene 'beras' kramane 'uwos'. Ing masyarakat ana kang salah ngira yen 'pakan ayam' (gabah/beras) dikramakake dadi 'pantun' (padahal gabah/beras dudu pari). Kajaba iku, tembung 'ayam' (krama kanggo pitik) bener, dene 'pantun' kanggo beras iku salah kaprah."
  },
  {
    "id": 137,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Nalika Pak Guru ngendika marang para siswa ing kelas: 'Bocah-bocah, sesuk Bapak ora bisa mulang amarga Bapak arep tindak rapat ing Dinas Pendidikan.' Tembung 'tindak' ing ukara kasebut digunakake dening Pak Guru kanggo awake dhewe. Miturut paramasastra Jawa, panggunaan kasebut...",
    "pilihan": [
      "Njalari ukara kasebut owah tegese dadi larangan supaya murid-murid ora mlebu sekolah",
      "Wajib ditindakake dening kabeh wong tuwa supaya bocah-bocah wedi lan tundhuk marang prentahe",
      "Nuduhake yen Pak Guru ora ngerti bedane antarane basa ngoko lugu lan basa krama alus",
      "Mung kena diucapake yen rapat kasebut dianakake ing njero lingkungan kraton Yogyakarta",
      "Lumrah kedadeyan ing komunikasi guru marang murid minangka sarana menehi tuladha kosakata krama inggil (edukatif), sanajan ing teori baku kanggo awake dhewe nganggo 'kesah'"
    ],
    "jawaban": "E",
    "pembahasan": "Ing sosiolinguistik basa Jawa, wong tuwa/guru marang bocah asring nggunakake krama inggil kanggo awake dhewe ('Bapak/Ibu tindak/dhahar') kanthi ancas 'mulang' kosakata alus marang bocah supaya bocah kulina krungu lan niru."
  },
  {
    "id": 138,
    "tingkat": "Sulit",
    "topik": "Unggah-Ungguh Basa Jawa",
    "pertanyaan": "Tembung 'takon' nduweni telung tataran: ngoko, krama lugu, lan krama inggil/andhap. Menawa murid takon marang guru, lan guru takon marang murid, urutan tembung kang bener yaiku...",
    "pilihan": [
      "Murid ngendika marang guru; Guru matur marang murid",
      "Murid nyuwun pirsa marang guru; Guru ndangu marang murid",
      "Murid ndangu marang guru; Guru nyuwun pirsa marang murid",
      "Murid takon marang guru; Guru nyuwun pirsa marang murid",
      "Murid taken marang guru; Guru taken marang murid"
    ],
    "jawaban": "B",
    "pembahasan": "Takon (ngoko): yen wong enom/andhahan takon marang wong tuwa/dhuwuran = nyuwun pirsa (krama andhap). Yen wong tuwa/dhuwuran takon marang wong enom = ndangu (krama inggil). Krama lugune = taken."
  },
  {
    "id": 139,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Unen-unen kang ajeg panganggone, mawa teges entar (kiasan), nanging ora ngemu surasa pepindhan (pengandaian), kayata 'becik ketitik ala ketara', diarani...",
    "pilihan": [
      "Bebasan",
      "Saloka",
      "Wangsalan",
      "Parikan",
      "Paribasan"
    ],
    "jawaban": "E",
    "pembahasan": "Paribasan yaiku unen-unen kang ajeg panganggone, mawa teges entar, lan ora ngemu surasa pepindhan (tuladhane: jer basuki mawa beya, rawe-rawe rantas malang-malang putung)."
  },
  {
    "id": 140,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Unen-unen kang ajeg panganggone, mawa teges entar, ngemu surasa pepindhan, lan kang dipindhahake yaiku wonge (biasane kewan utawa barang manggon ing ngarep ukara, kayata 'kebo nusu gudel') diarani...",
    "pilihan": [
      "Saloka",
      "Paribasan",
      "Cangkriman",
      "Bebasan",
      "Parikan"
    ],
    "jawaban": "A",
    "pembahasan": "Saloka yaiku unen-unen kang ngemu pepindhan tumrap wonge/pelakune (jejere), biasane ditengeri anane jeneng kewan utawa barang ing wiwitane ukara (kayata: kebo nusu gudel, gajah ngidak rapah)."
  },
  {
    "id": 141,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Unen-unen kang ajeg panganggone, ngemu surasa pepindhan, lan kang dipindhahake yaiku kahanane utawa tumindake wonge (kayata 'nabok nyilih tangan' utawa 'kocak tandha lukak') diarani...",
    "pilihan": [
      "Paribasan",
      "Wangsalan",
      "Saloka",
      "Purwakanthi",
      "Bebasan"
    ],
    "jawaban": "E",
    "pembahasan": "Bebasan yaiku unen-unen kang ngemu pepindhan tumrap kahanan, sipat, utawa tumindake manungsa (kayata: nabok nyilih tangan, ngubak-ubak banyu bening)."
  },
  {
    "id": 142,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Gatekna unen-unen iki:\n'Wajik klethik gula Jawa,\nLuwih becik sing prasaja.'\nKagunan basa Jawa kang dumadi saka sampiran lan isi sarta nduweni purwakanthi swara kaya ing ndhuwur diarani...",
    "pilihan": [
      "Geguritan",
      "Wangsalan",
      "Saloka",
      "Bebasan",
      "Parikan"
    ],
    "jawaban": "E",
    "pembahasan": "Parikan yaiku unen-unen kang kaya pantun ing basa Indonesia, dumadi saka ukara pambuka (sampiran) lan ukara isi kanthi purwakanthi swara kang runtut."
  },
  {
    "id": 143,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Unen-unen kang saemper cangkriman, nanging batangane (tebusane) wis kasebut ing ukara candhake kanthi sinandi (disamarake), kayata 'njanur gunung, kadingaren sliramu dolan mrene', diarani...",
    "pilihan": [
      "Saloka",
      "Parikan",
      "Paribasan",
      "Wangsalan",
      "Sanepa"
    ],
    "jawaban": "D",
    "pembahasan": "Wangsalan yaiku unen-unen kaya cangkriman sing tebusane wis ana ing njero ukara kasebut (janur gunung = aren -> kadingaren)."
  },
  {
    "id": 144,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Tegese paribasan 'Jer basuki mawa beya' kang kondhang minangka sesanti Provinsi Jawa Timur yaiku...",
    "pilihan": [
      "Wong kang seneng tetulung marang tangga mesthi bakal sugih bandha",
      "Wong tuwa kang njaluk wuruk marang wong enom kang luwih pinter",
      "Kabeh tumindak ala lan becik bakal ketara ing tembe mburi",
      "Kahanan negara kang tentrem amarga rakyate padha rukun",
      "Sakabehing gegayuhan utawa kamulyan mbutuhake pangorbanan lan ragad"
    ],
    "jawaban": "E",
    "pembahasan": "Jer (sakabehing), basuki (kaslametan/kamulyan/gegayuhan), mawa (mbutuhake), beya (ragad/pangorbanan). Tegese saben gegayuhan luhur mbutuhake pangorbanan."
  },
  {
    "id": 145,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Saloka 'Kebo nusu gudel' nduweni teges kiasan...",
    "pilihan": [
      "Pemimpin kang nglanggar aturan kang digawe dhewe",
      "Anak kang nerusake kapinteran lan kaluhurane wong tuwane",
      "Wong tuwa njaluk wuruk (sinau) marang wong enom",
      "Wong enom kang ngajari wong tuwa babagan tata krama",
      "Wong cilik kang nyoba nglawan panguwasa kang sekti"
    ],
    "jawaban": "C",
    "pembahasan": "Kebo (simbol wong tuwa) nusu (njaluk wuruk/ngangsu kawruh) marang gudel (anak kebo = simbol wong enom)."
  },
  {
    "id": 146,
    "tingkat": "Mudah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Gatekna wangsalan iki: 'Balung klapa, ethok-ethok ora ngerti.' Batangan saka 'balung klapa' kang dadi dhasar tembung 'ethok-ethok' yaiku...",
    "pilihan": [
      "Sepet",
      "Bathok",
      "Bluluk",
      "Mancung",
      "Janur"
    ],
    "jawaban": "B",
    "pembahasan": "Balung klapa iku wujude 'bathok', kang nduweni wanda 'thok' kanggo nebus tembung 'ethok-ethok'."
  },
  {
    "id": 147,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Pak Darmo nduweni jabatan dhuwur ing kantor, nanging dheweke dhewe kang nerak aturan perusahaan kang wis ditetepake. Tumindake Pak Darmo kasebut yen dipindhahake nganggo saloka Jawa yaiku...",
    "pilihan": [
      "Cebol nggayuh lintang",
      "Emprit abuntut bedhug",
      "Gajah ngidak rapah",
      "Kacang mangsa ninggala lanjaran",
      "Kutuk marani sunduk"
    ],
    "jawaban": "C",
    "pembahasan": "Gajah ngidak rapah (gajah ngidak wit-witan/tetanduran sing wis diwatesi dhewe) tegese wong kang nerak wewaler utawa aturan kang digawe dhewe."
  },
  {
    "id": 148,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Sajrone bebasan 'Nabok nyilih tangan', gambaran tumindak ala kang dikarepake yaiku...",
    "pilihan": [
      "Kahanan wong kang ora nduweni ilmu nanging seneng umuk kaya wong pinter",
      "Wong kang njaluk tulung marang kancane kanggo ngrampungi gaweyan abot",
      "Wong kang seneng gelut lan ngajar mungsuhe ing ngarepe wong akeh tanpa rasa wedi",
      "Tumindak ala utawa nyilakani wong liya kanthi ngongkon wong liya supaya awake dhewe ora katon salah",
      "Wong kang ngrebut rejekine kancane dhewe kanthi cara alus"
    ],
    "jawaban": "D",
    "pembahasan": "'Nabok nyilih tangan' tegese nindakake tumindak ala kanthi kongkonan wong liya supaya ora konangan utawa tetep katon resik."
  },
  {
    "id": 149,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Gatekna parikan iki:\n'Manuk emprit nucuk pari,\nDadi murid kudu ...'\nTembung kang paling trep kanggo ngganepi gatra isi parikan kasebut supaya runtut purwakanthine lan becik tegese yaiku...",
    "pilihan": [
      "Wani",
      "Sregep sinau",
      "Luhur budine",
      "Taberi",
      "Maju"
    ],
    "jawaban": "D",
    "pembahasan": "Gatra sampiran 'Manuk emprit nucuk pari' (4 wanda + 4 wanda, pungkasan vokal 'i'). Gatra isi 'Dadi murid kudu taberi' (4 wanda + 4 wanda, pungkasan vokal 'i'). Taberi tegese sregep/tekun."
  },
  {
    "id": 150,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Gatekna wangsalan iki:\n'Roning mlinjo, sampun sayah nyuwun ngaso.'\nTebusan (batangan) saka 'roning mlinjo' (godhong mlinjo) sajrone wangsalan kasebut yaiku...",
    "pilihan": [
      "Kroto (kang dadi dhasar tembung 'nyuwun')",
      "Klathak (kang dadi dhasar tembung 'ngaso')",
      "Mlinjo (kang dadi dhasar tembung 'sampun')",
      "So (kang dadi dhasar tembung 'ngaso')",
      "Godhong (kang dadi dhasar tembung 'sayah')"
    ],
    "jawaban": "D",
    "pembahasan": "Roning mlinjo (godhong mlinjo) ing basa Jawa diarani 'so'. Tembung 'so' kasebut dadi tebusan kanggo tembung 'ngaso' (leren/istirahat)."
  },
  {
    "id": 151,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Bebasan 'Kocak tandha lukak' ngemot pitutur luhur tumrap pasrawungan. Tegese bebasan kasebut yaiku...",
    "pilihan": [
      "Wong kang pinter banget biasane seneng pamer kapinterane ing ngarep umum",
      "Banyu ing njero kendhi yen digoyang-goyangake mesthi bakal kutah ing lemah",
      "Wong kang meneng wae iku tandhane lagi nandhang lara ati kang jero",
      "Wong kang kakehan omong lan umuk iku tandhane malah ora nduweni ilmu (kosong isine)",
      "Kahanan desa kang rame banget nalika ana tontonan wayang kulit sewengi natas"
    ],
    "jawaban": "D",
    "pembahasan": "Kocak (obahing banyu ing wadhah) tandha lukak (ora kebak/kurang isine). Pasemone: wong kang kakehan umuk biasane kawruhe cethek (kaya tong kosong nyaring bunyinya)."
  },
  {
    "id": 152,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Ing ngisor iki kang kalebu tuladha 'Paribasan' (dudu bebasan utawa saloka) yaiku...",
    "pilihan": [
      "Ancik-ancik pucuking eri",
      "Timun mungsuh duren",
      "Kriwikan dadi grojogan",
      "Kebo kabotan sungu",
      "Rawe-rawe rantas malang-malang putung"
    ],
    "jawaban": "E",
    "pembahasan": "'Rawe-rawe rantas malang-malang putung' iku paribasan (ora ngemu pepindhan wujud kewan/barang kanggo wong, tegese kabeh alangan bakal disingkirake). Dene 'kebo kabotan sungu' lan 'timun mungsuh duren' iku saloka, lan 'ancik-ancik pucuking eri' sarta 'kriwikan dadi grojogan' iku bebasan."
  },
  {
    "id": 153,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Anak iku lumrahe niru sipat, tindak-tanduk, lan kabiasane wong tuwane. Saloka Jawa kang paling trep kanggo nggambarake kahanan kasebut yaiku...",
    "pilihan": [
      "Beras wutah arang bali marang takere",
      "Kacang mangsa ninggala lanjaran",
      "Cebol nggayuh lintang",
      "Asune belang kalung wang",
      "Iwak klebu ing wuwu"
    ],
    "jawaban": "B",
    "pembahasan": "'Kacang mangsa ninggala lanjaran' (wit kacang ora bakal ninggalake rambatane) tegese kabiyasan utawa watake anak ora adoh saka watake wong tuwane (buah jatuh tidak jauh dari pohonnya)."
  },
  {
    "id": 154,
    "tingkat": "Menengah",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Saloka 'Kutuk marani sunduk' nduweni teges kiasan...",
    "pilihan": [
      "Wong kang nemokake rejeki gedhe tanpa disangka-sangka",
      "Wong tuwa kang njaga anake kanthi kebak rasa tresna",
      "Prajurit kang wedi maju ing medan perang",
      "Iwak gabus kang seneng nglangi ing kali kang bening",
      "Wong kang sengaja marani bebaya utawa cilaka"
    ],
    "jawaban": "E",
    "pembahasan": "Kutuk (iwak gabus) marani sunduk (tusukan/sunduk sate), tegese wong kang njarag marani bebaya utawa kacilakan."
  },
  {
    "id": 155,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Sajrone kasusastran Jawa ana wangsalan 'rangkep' utawa wangsalan 'memet', yaiku wangsalan kang batangane kudu diudhari kaping pindho sadurunge nemu tembung sing dimaksud. Gatekna wangsalan iki:\n'Uler kambang, yen trima alon-alonan.'\nProses ngudhari batangan wangsalan kasebut nganti ketemu tembung 'alon-alonan' yaiku...",
    "pilihan": [
      "Uler kambang = cacing -> cacing ing lemah -> lemah dadi dhasar tembung 'trima'",
      "Uler kambang = lele -> lele nduweni patil -> patil dadi dhasar tembung 'alon-alonan'",
      "Uler kambang = lintah -> lintah kang gedhe diarani 'pacet' -> pacet dadi dhasar tembung 'macet/alon-alonan' (utawa lintah = alon)",
      "Uler kambang = kecebong -> kecebong dadi kodhok -> kodhok dadi dhasar tembung 'alon'",
      "Uler kambang = welut -> welut urip ing lendhut -> lendhut dadi dhasar tembung 'trima'"
    ],
    "jawaban": "C",
    "pembahasan": "Wangsalan memet mbutuhake rong tahap asosiasi: 'uler kambang' (lintah/pacet) -> wanda 'cet' (macet/alon-alonan). Iki nuduhake kaprigelan olah rasa lan basa wong Jawa."
  },
  {
    "id": 156,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Bedane struktur lan sipat antarane 'Bebasan' lan 'Saloka' kerep mbingungake. Analisis prabedan kalorone kang paling akurat miturut paramasastra Jawa yaiku...",
    "pilihan": [
      "Bebasan isine babagan kewan ing alas, dene saloka isine babagan tanduran ing sawah",
      "Bebasan ngemu pepindhan tumrap kahanan/sipat/tumindak (tembung kriya/kahanan ing ngarep), dene saloka ngemu pepindhan tumrap wonge/pelakune (tembung aran kewan/barang ing ngarep)",
      "Bebasan ora ngemu pepindhan babar pisan, dene saloka tansah nggunakake purwakanthi guru swara",
      "Bebasan ditulis wujud tembang macapat, dene saloka ditulis wujud geguritan gagrag anyar",
      "Bebasan mung kena diucapake dening wong tuwa, dene saloka mung kena diucapake dening bocah enom"
    ],
    "jawaban": "B",
    "pembahasan": "Kunci mbedakake Bebasan lan Saloka: Bebasan = sing dipindhahake kahanan/tumindake (tuladha: ngubak-ubak banyu bening, nabok nyilih tangan); Saloka = sing dipindhahake wonge/jejere lan tembung ing ngarep wujud aran kewan/barang (tuladha: kebo nusu gudel, timun mungsuh duren)."
  },
  {
    "id": 157,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Sajrone pagelaran wayang kulit utawa kethoprak, parikan asring ditembangake dening sindhen utawa waranggana wujud parikan dhapur '4 wanda + 4 wanda' utawa '8 wanda + 8 wanda'. Gatekna parikan iki:\n'Kembang aren, sumebar tepining kalen /\nAja dahwen, yen kowe kepengin kajen.'\nStruktur etungan wanda lan purwakanthi parikan kasebut yaiku...",
    "pilihan": [
      "Parikan tunggal (4 wanda + 4 wanda) kanthi purwakanthi guru sastra konsonan 'k' lan 'd'",
      "Tembang Pocung kang guru wilangan lan guru lagune wis diowahi dening waranggana",
      "Parikan rangkep (4 wanda + 8 wanda) x 2 gatra kanthi purwakanthi swara -en ing tengah lan pungkasaning gatra",
      "Bebasan kang ngibaratake wong dahwen kaya kembang aren kang tiba ing kali",
      "Wangsalan padinan kang batangane kembang aren yaiku dangu kanggo nebus tembung kajen"
    ],
    "jawaban": "C",
    "pembahasan": "Kem-bang a-ren (4), su-me-bar te-pi-ning ka-len (8) / A-ja dah-wen (4), yen ko-we ke-pe-ngin ka-jen (8). Purwakanthi swara '-en' ing tengah (aren-dahwen) lan pungkasan (kalen-kajen)."
  },
  {
    "id": 158,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Bebasan 'Kriwikan dadi grojogan' lan bebasan 'Emprit abuntut bedhug' nduweni makna kang meh padha ing pasrawungan masyarakat Jawa, yaiku...",
    "pilihan": [
      "Kahanan kali ing gunung nalika musim rendheng kang banyune mili banter banget",
      "Swara manuk ing esuk hari kang rame kaya swarane bedhug ing masjid",
      "Kabecikan cilik kang ditindakake kanthi ikhlas bakal entuk piwales kang gedhe",
      "Prakara cilik lan sepele kang dadi gedhe lan ngambra-ambra amarga digedhek-gedhekake",
      "Wong cilik kang duwe gegayuhan dhuwur banget nanging ora duwe modal kang cukup"
    ],
    "jawaban": "D",
    "pembahasan": "Kriwikan (aliran banyu cilik) dadi grojogan (air terjun gedhe), lan emprit (manuk cilik) abuntut bedhug (bedhug gedhe), kalorone ngemu teges prakara sepele kang dadi gedhe."
  },
  {
    "id": 159,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Sajrone budaya Jawa, panggunaan unen-unen tradisional (paribasan, bebasan, saloka, wangsalan) nduweni fungsi pragmatik kang luhur nalika nyemoni utawa ngelingake wong liya, yaiku...",
    "pilihan": [
      "Minangka bukti yen wong Jawa ora wani ngomong jujur lan seneng ndhelikake kasunyatan",
      "Supaya wong enom ora ngerti apa kang lagi dirembug dening para wong tuwa",
      "Supaya ukara kang diucapake dadi angel dimangerteni dening mungsuh ing medan perang",
      "Kanggo ngganti basa krama alus ing upacara resmi kraton supaya luwih cekak",
      "Minangka sarana komunikasi ora langsung (pasemon) supaya wong kang dielingake ora rumangsa dipermalukan utawa lara ati"
    ],
    "jawaban": "E",
    "pembahasan": "Wong Jawa ngugemi prinsip 'ngono ya ngono ning aja ngono' (tepa selira). Unen-unen tradisional dadi piranti pasemon kang alus kanggo ngelingake tanpa natoni ati (mikul dhuwur)."
  },
  {
    "id": 160,
    "tingkat": "Sulit",
    "topik": "Kawruh Kagunan Basa (Ungkapan Tradisional)",
    "pertanyaan": "Gatekna wangsalan iki: 'Sekar aren, rawuhipun sampun dangu.' Tebusan (batangan) saka 'sekar aren' sajrone wangsalan kasebut yaiku...",
    "pilihan": [
      "Puspita (kembang ing basa Kawi)",
      "Manggar (kembang klapa kang isih enom)",
      "Dangu (kembang aren ing basa Jawa diarani dangu)",
      "Mancung (kembang klapa ing basa Jawa diarani mancung)",
      "Mayang (kembang jambe ing basa Jawa diarani mayang)"
    ],
    "jawaban": "C",
    "pembahasan": "Kembang aren ing basa Jawa diarani 'dangu'. Tembung 'dangu' kasebut langsung dianggo ing gatra candhake kanthi teges 'suwe' (sampun dangu)."
  },
  {
    "id": 161,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Teks kang isine ngabarake prastawa utawa kedadeyan nyata (aktual lan faktual) kang lagi wae dumadi lan disebarake lumantar medhia cetak utawa elektronik diarani...",
    "pilihan": [
      "Pawarta",
      "Legendha",
      "Sesorah",
      "Geguritan",
      "Cerkak"
    ],
    "jawaban": "A",
    "pembahasan": "Pawarta yaiku informasi utawa kabar anyar ngenani prastawa kang nyata (faktual) lan lagi dumadi (aktual)."
  },
  {
    "id": 162,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone nulis teks pawarta basa Jawa, unsur-unsur pokok berita kudu ngemot 5W+1H utawa ing basa Jawa disingkat Adiksimba. Tembung pitakon 'Kapan' lan 'Ing ngendi' nuduhake unsur...",
    "pilihan": [
      "Papan panggonan (Where) lan paraga (Who)",
      "Sebab (Why) lan wektu (When)",
      "Wektu (When) lan papan panggonan (Where)",
      "Prastawa (What) lan cara/proses (How)",
      "Paraga (Who) lan sebab (Why)"
    ],
    "jawaban": "C",
    "pembahasan": "Adiksimba (Apa, Dimana/Ing ngendi, Kapan, Siapa/Sapa, Mengapa/Geneya, Bagaimana/Kepriye) padha karo 5W+1H (What, Where, When, Who, Why, How)."
  },
  {
    "id": 163,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Perangan wiwitan ing struktur teks pawarta kang isine ringkesan inti sari berita lan ditulis ing paragraf kapisan diarani...",
    "pilihan": [
      "Pungkasaning pawarta (Leg/Tail)",
      "Pambuka sesorah",
      "Teras pawarta (Lead)",
      "Irah-irahan (Headline)",
      "Surasa pawarta (Body)"
    ],
    "jawaban": "C",
    "pembahasan": "Struktur pawarta piramida kuwalik: Irah-irahan (judhul), Teras pawarta/Lead (paragraf kapisan kang ngemot inti 5W+1H), Surasa/Body (rincian prastawa), lan Pungkasan/Tail (katrangan tambahan)."
  },
  {
    "id": 164,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Omah adat tradisional Jawa kang nduweni payon dhuwur lan disangga dening papat cagak utama ing tengah diarani omah...",
    "pilihan": [
      "Tajug",
      "Kampung",
      "Limasan",
      "Panggang Pe",
      "Joglo"
    ],
    "jawaban": "E",
    "pembahasan": "Omah Joglo minangka omah adat Jawa kang paling kondhang, ditengeri anane payon utama kang njulang lan disangga papat saka guru."
  },
  {
    "id": 165,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Papat cagak utama kang manggon ing satengahe omah adat Joglo kanggo nyangga payon utama diarani...",
    "pilihan": [
      "Gebyog",
      "Tumpang sari",
      "Saka pengarak",
      "Saka guru",
      "Blandar"
    ],
    "jawaban": "D",
    "pembahasan": "Saka guru yaiku papat tiang utama ing tengah omah Joglo kang nyangga beban utama atap lan nglambangake papat penjuru mata angin."
  },
  {
    "id": 166,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Perangan omah adat Joglo kang manggon ing sisih ngarep dhewe, wujude jembar lan tanpa tembok panutup, kang digunakake kanggo nampa tamu utawa pagelaran seni diarani...",
    "pilihan": [
      "Gandhok",
      "Pendhapa",
      "Pringgitan",
      "Senthong",
      "Dalem ageng"
    ],
    "jawaban": "B",
    "pembahasan": "Pendhapa manggon ing ngarep dhewe, sipate terbuka (tanpa dinding) minangka pralambang sikep grapyak lan terbuka wong Jawa marang tamu."
  },
  {
    "id": 167,
    "tingkat": "Mudah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone busana adat Jawa kakung (pria), panutup sirah kang digawe saka kain bathik lan diiket kanthi rapi diarani...",
    "pilihan": [
      "Beskap",
      "Blangkon",
      "Jarit (Sinjang)",
      "Stagen",
      "Keris (Dhuwung)"
    ],
    "jawaban": "B",
    "pembahasan": "Blangkon yaiku panutup sirah tradisional Jawa kang digawe saka kain bathik. Gagrag Yogyakarta nduweni mondholan ing mburi, dene gagrag Surakarta trepes."
  },
  {
    "id": 168,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Wacanen teks pawarta ing ngisor iki kanthi premati:\n\nPAWARTA BUDAYA: Kirab Pusaka Malam Siji Sura ing Kraton Ngayogyakarta lumaku kanthi khidmat. Dina Setu legi bengi (18/7), ewonan warga masyarakat saka maneka wilayah padha nglumpuk ing sadawane dalan saka Pagelaran Kraton nganti mubeng beteng kraton. Upacara adat taunan iki dianakake dening pihak Kraton Ngayogyakarta Hadiningrat minangka wujud pandonga marang Gusti Kang Murbeng Dumadi supaya nagari tansah tentrem, gemah ripah loh jinawi, sarta adoh saka sakabehing bebaya. Para abdi dalem kang nggawa pusaka kraton mlaku kanthi 'tapa bisu' utawa ora ngucapake tembung babar pisan minangka simbol introspeksi dhiri ing taun anyar Jawa.\n\nUnsur 'Why' (geneya/sebab) sajrone teks pawarta ing ndhuwur yaiku...",
    "pilihan": [
      "Amarga Kraton Ngayogyakarta Hadiningrat lagi ngrayakake dina kamardikan negara",
      "Minangka wujud pandonga marang Gusti supaya nagari tansah tentrem, gemah ripah loh jinawi, lan adoh saka bebaya",
      "Supaya wisatawan manca negara padha teka lan nonton pusaka kraton saka cedhak",
      "Supaya para abdi dalem bisa latihan mlaku mubeng beteng kraton ing wayah bengi",
      "Amarga dina Setu legi bengi ewonan warga masyarakat padha nglumpuk ing Pagelaran Kraton"
    ],
    "jawaban": "B",
    "pembahasan": "Sajrone teks kasebut dijelasake kanthi cetha: '...minangka wujud pandonga marang Gusti Kang Murbeng Dumadi supaya nagari tansah tentrem, gemah ripah loh jinawi, sarta adoh saka sakabehing bebaya.'"
  },
  {
    "id": 169,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Gatekna maneh teks pawarta ing ngisor iki:\n\nPAWARTA BUDAYA: Kirab Pusaka Malam Siji Sura ing Kraton Ngayogyakarta lumaku kanthi khidmat. Dina Setu legi bengi (18/7), ewonan warga masyarakat saka maneka wilayah padha nglumpuk ing sadawane dalan saka Pagelaran Kraton nganti mubeng beteng kraton. Upacara adat taunan iki dianakake dening pihak Kraton Ngayogyakarta Hadiningrat minangka wujud pandonga marang Gusti Kang Murbeng Dumadi supaya nagari tansah tentrem, gemah ripah loh jinawi, sarta adoh saka sakabehing bebaya. Para abdi dalem kang nggawa pusaka kraton mlaku kanthi 'tapa bisu' utawa ora ngucapake tembung babar pisan minangka simbol introspeksi dhiri ing taun anyar Jawa.\n\nSipat pawarta kang nuduhake yen prastawa Kirab Pusaka kasebut pancen bener-bener kedadeyan lan dudu karangan fiksi diarani...",
    "pilihan": [
      "Subjektif",
      "Aktual",
      "Imajinatif",
      "Fiktif",
      "Faktual"
    ],
    "jawaban": "E",
    "pembahasan": "Faktual tegese adhedhasar kasunyatan/fakta kang bener-bener kedadeyan, dene aktual tegese anyar/lagi wae dumadi."
  },
  {
    "id": 170,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Perangan omah adat Joglo kang manggon ing antarane Pendhapa lan Dalem Ageng, sarta biyasane digunakake kanggo nggelar wayang kulit (ringgit) diarani...",
    "pilihan": [
      "Senthong tengah",
      "Gandhok kiwa",
      "Kuncung",
      "Pawon",
      "Pringgitan"
    ],
    "jawaban": "E",
    "pembahasan": "Pringgitan (saka tembung ringgit = wayang) manggon ing antarane pendhapa lan dalem ageng, fungsine minangka ruang peralihan lan papan pagelaran wayang kulit."
  },
  {
    "id": 171,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Ing njero Dalem Ageng omah adat Joglo ana telung kamar kang diarani Senthong (senthong kiwa, senthong tengah, lan senthong tengen). Fungsi utama 'Senthong Tengah' (Krobongan) yaiku...",
    "pilihan": [
      "Pawon kanggo masak dhaharan padinan kanggo kabeh anggota kulawarga",
      "Papan kang disucikake kanggo semedi, nyimpen pusaka, sarta ngurmati Dewi Sri (dewi kasuburan)",
      "Kamar turu kanggo para tamu agung kang teka saka adoh lan nginep ing omah",
      "Ruang sinau lan dolanan kanggo bocah-bocah cilik ing wayah awan",
      "Papan kanggo nyimpen piranti tetanen kayata pacul, arit, lan luku"
    ],
    "jawaban": "B",
    "pembahasan": "Senthong tengah (pasren/krobongan) minangka ruangan paling sakral ing omah Joglo kanggo nyimpen pusaka, sesaji kanggo Dewi Sri, lan papan semedi."
  },
  {
    "id": 172,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Prabedan wujud fisik kang paling gampang dititeni antarane Blangkon gagrag Yogyakarta lan Blangkon gagrag Surakarta (Solo) yaiku...",
    "pilihan": [
      "Blangkon Yogyakarta mung dienggo dening wong wadon, dene blangkon Surakarta kanggo wong lanang",
      "Blangkon Yogyakarta ora nutupi rambut, dene blangkon Surakarta nutupi nganti tekan gulu",
      "Blangkon Yogyakarta ora nganggo kain bathik, dene blangkon Surakarta digawe saka kulit sapi",
      "Blangkon Yogyakarta nduweni mondholan (benjolan) ing sisih mburi, dene blangkon Surakarta mburine trepes (rata)",
      "Blangkon Yogyakarta wernane abang padhang, dene blangkon Surakarta wernane putih polos"
    ],
    "jawaban": "D",
    "pembahasan": "Blangkon gagrag Yogyakarta nduweni mondholan ing mburi (biyen minangka wadhah rambut dawa wong lanang Jawa sing digelung), dene gagrag Surakarta mburine rata (trepes)."
  },
  {
    "id": 173,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone busana adat Jawa, keris utawa dhuwung diselipake ing bangkekan sisih mburi. Filosofi diselehake keris ing mburi (ora ing ngarep) yaiku...",
    "pilihan": [
      "Wong Jawa kudu bisa ngendhaleni hawa nepsu lan emosi, ora gampang umuk kasekten, lan mung nggegem pusaka yen kahanan wis kepeksa banget",
      "Amarga ing sisih ngarep wis kebak karo timang, epek, lan sabuk stagen",
      "Supaya mungsuh ora ngerti yen wong kasebut nggawa senjata tajam ing awake",
      "Minangka tandha yen wong kasebut wis pensiun saka tugas keprajuritan kraton",
      "Supaya keris ora gampang tiba nalika wong lanang lagi mlaku cepet utawa numpak jaran"
    ],
    "jawaban": "A",
    "pembahasan": "Keris ing mburi nglambangake sikap 'ngungkurake angkara murka'—wong Jawa ngutamakake katentreman lan rembugan, dene pusaka mung minangka dalan pungkasan (ungkur-ungkuran)."
  },
  {
    "id": 174,
    "tingkat": "Menengah",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Kain dawa kang diubedake ing bangkekan kanthi kenceng sadurunge nganggo sabuk lan epek ing busana adat Jawa diarani 'Stagen'. Makna filosofis saka panggunaan stagen kang dawa banget yaiku...",
    "pilihan": [
      "Supaya kain jarit ora gampang suwek nalika dienggo lungguh bersila",
      "Supaya wetenge wong kang nganggo busana adat katon cilik lan gagah",
      "Minangka tali cadhangan yen ana barang gawan kang ucul ing tengah dalan",
      "Manungsa kudu nduweni ati kang dawa (sabar), ulet, lan kuwat ngadhepi cobaning urip",
      "Nglambangake dalan urip kang dawa tanpa ana alangan babar pisan"
    ],
    "jawaban": "D",
    "pembahasan": "Stagen kang dawane nganti pirang-pirang meter minangka simbol 'dawa ususe' (sabar banget, ora gampang nesu, lan kuwat nahan hawa nepsu)."
  },
  {
    "id": 175,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone arsitektur omah adat Joglo, ing sisih ndhuwur saka guru ana susunan balok kayu kang undhak-undhakan mlebu menyang tengah diarani 'Tumpang Sari'. Makna filosofis saka susunan Tumpang Sari kasebut yaiku...",
    "pilihan": [
      "Hiasan ukiran kayu kang fungsine mung kanggo nambah bobot payon supaya ora kabur kena angin",
      "Tataran spiritual manungsa kang tansah munggah nyedhaki kasampurnan lan manunggal marang Gusti Kang Murbeng Dumadi",
      "Papan kanggo nyimpen gabah lan asil panen supaya ora dipangan tikus ing lemah",
      "Piranti kanggo ngukur dhuwure banyu udan nalika musim rendheng teka",
      "Simbol tingkatan kasta sosial ing masyarakat desa antarane wong sugih lan wong mlarat"
    ],
    "jawaban": "B",
    "pembahasan": "Tumpang sari kang susunane saya mendhuwur saya nyawiji ing titik tengah (puncak) nglambangake perjalanan spiritual manungsa tumuju marang Gusti Kang Maha Tunggal (Sangkan Paraning Dumadi)."
  },
  {
    "id": 176,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone busana adat putri Jawa, 'Kain Jarit' (sinjang) diubedake ing awak kanthi wiru (lipatan kain) ing sisih ngarep. Filosofi panggunaan kain jarit kang njalari langkah sikil ora bisa amba (kudu alon lan teratur) yaiku...",
    "pilihan": [
      "Nglambangake yen urip ing alam donya iki kebak watesan kang ora bisa dilanggar",
      "Supaya sikile wong kang nganggo jarit ora kesel nalika ngadeg suwe ing pesta",
      "Wong Jawa kudu tansah ngati-ati sajrone lumaku lan tumindak (aja grusa-grusu) sarta njaga subasita",
      "Minangka bukti yen kain bathik tulis nduweni rega kang larang lan kudu dijaga",
      "Supaya wong wadon ora bisa mlayu adoh saka omah tanpa idin saka wong tuwane"
    ],
    "jawaban": "C",
    "pembahasan": "Jarit (saka tembung aja serik / aja gampang iri) lan wiru (wiwire aja nganti kleru) ngajarake supaya manungsa tumindak ngati-ati, alus, lan ora grusa-grusu."
  },
  {
    "id": 177,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Sajrone busana adat Jawa gagrag Yogyakarta, ana klambi kakung kang diarani 'Surjan' (asring nganggo motif lurik). Panggunaan benik (kancing) ing gulon lan dhadhane klambi Surjan ngemot filosofi keislaman lan kejawaan, yaiku...",
    "pilihan": [
      "Telung pasang kancing (6 kancing) ing gulon nglambangake Rukun Iman, lan rong kancing ing dhadha nglambangake Kalimat Syahadat",
      "Pitung kancing ing pundhak nglambangake pitung dina sajrone seminggu",
      "Kancing ing klambi Surjan ora nduweni makna simbolis lan mung kanggo nutup klambi saka angin",
      "Limang kancing ing lengen kiwa nglambangake Pandawa Lima, lan satus kancing ing mburi nglambangake Kurawa",
      "Kabeh kancing digawe saka emas murni minangka simbol kasugihan kraton Mataram"
    ],
    "jawaban": "A",
    "pembahasan": "Surjan (saka tembung suraksa-janma = manungsa kang njaga dhiri) dirancang dening Sunan Kalijaga: 6 kancing ing gulon = Rukun Iman, 2 kancing ing dhadha = Syahadatain, lan 3 kancing tertutup ing jero = hawa nepsu kang kudu ditutup."
  },
  {
    "id": 178,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Nalika nulis teks pawarta basa Jawa kang becik, panulis kudu netepi prinsip 'objektif' lan 'berimbang' (cover both sides). Tegese prinsip kasebut sajrone jurnalistik basa Jawa yaiku...",
    "pilihan": [
      "Pawarta ditulis adhedhasar kasunyatan tanpa dicampuri panemu pribadine panulis, sarta menehi papan kang adil marang kabeh pihak kang ana gayutane karo prastawa",
      "Pawarta kudu ditulis nganggo basa krama inggil kabeh sanajan sing diwaca dening bocah-bocah sekolah dasar",
      "Kabeh ukara ing pawarta kudu diwiwiti nganggo tembung 'Miturut kabar angin ing pasar'",
      "Pawarta mung kena ngabarake babagan kabecikan pemerintah tanpa oleh ngritik kekurangan ing masyarakat",
      "Panulis pawarta oleh nambah-nambahi crita fiksi supaya pawarta kasebut luwih narik kawigaten pamaos"
    ],
    "jawaban": "A",
    "pembahasan": "Objektif tegese apa anane sesuai fakta (ora subjektif/opini pribadi), dene berimbang tegese adil menehi informasi saka maneka sumber/pihak."
  },
  {
    "id": 179,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Ing tata ruang omah adat Joglo, urutan ruangan saka ngarep menyang mburi yaiku Pendhapa -> Pringgitan -> Dalem Ageng -> Senthong -> Gandhok/Pawon. Tata ruang iki nggambarake konsép filosofis Jawa babagan...",
    "pilihan": [
      "Niru arsitektur benteng pertahanan kolonial Walanda ing jaman perang Diponegoro",
      "Cara gampang kanggo ngusir maling yen mlebu ing pekarangan omah ing wayah bengi",
      "Strategi supaya cahya srengenge ora bisa mlebu ing njero omah ing wayah awan",
      "Transisi saka wilayah publik (sosial/profan) ing ngarep tumuju wilayah privat lan sakral (spiritual) ing mburi",
      "Pemisahan papan panggonan antarane anggota kulawarga lanang lan anggota kulawarga wadon"
    ],
    "jawaban": "D",
    "pembahasan": "Tata ruang Joglo nggambarake hierarki ruang: Pendhapa (publik/sosial), Pringgitan (semi-publik/budaya), Dalem Ageng (privat/kulawarga), lan Senthong Tengah (sakral/spiritual)."
  },
  {
    "id": 180,
    "tingkat": "Sulit",
    "topik": "Teks Pawarta dan Artikel Budaya Jawa",
    "pertanyaan": "Motif bathik klasik Jawa kayata 'Parang Rusak' lan 'Sido Mukti' ora digawe mung kanggo kaendahan visual, nanging nduweni fungsi lan makna filosofis tartamtu. Motif 'Sido Mukti' biyasane dienggo ing upacara manten kanthi pangajab...",
    "pilihan": [
      "Penganten kekalih nduweni kekuwatan fisik kanggo ngalahake sakabehing mungsuh ing medan perang",
      "Supaya udan ora mudhun nalika upacara panggih penganten lumaku ing pendhapa",
      "Minangka tandha yen kulawarga penganten asale saka golongan petani ing desa",
      "Penganten kekalih tansah pinaringan kabegjan, kamulyan, lan katentreman lair batin sajrone mbangun bale wisma",
      "Supaya penganten bisa cepet lunga merantau menyang luar negeri"
    ],
    "jawaban": "D",
    "pembahasan": "Sido tegese dadi/kelakon, Mukti tegese mulya/bahagia. Bathik Sido Mukti minangka donga supaya penganten tansah mulya lan bahagia."
  },
  {
    "id": 181,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Kagiyatan medharake gagasan, panemu, utawa informasi kanthi lisan ing ngarepe wong akeh kanthi ancas tartamtu ing basa Jawa diarani...",
    "pilihan": [
      "Sesorah (Pamedharsabda)",
      "Pacelathon",
      "Geguritan",
      "Pawarta",
      "Cangkriman"
    ],
    "jawaban": "A",
    "pembahasan": "Sesorah utawa pidhato (pamedharsabda) yaiku micara ing sangarepe wong akeh kanggo ngaturake gagasan utawa panemu."
  },
  {
    "id": 182,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Perangan struktur teks sesorah kang isine atur pakurmatan marang para rawuh (sapa aruh) lan puji syukur marang Gusti Kang Maha Kuwasa diarani...",
    "pilihan": [
      "Salam pambuka",
      "Surasa basa",
      "Purwaka basa",
      "Wasana basa",
      "Dudutan"
    ],
    "jawaban": "C",
    "pembahasan": "Purwaka basa (pambuka) isine atur pakurmatan marang para rawuh (sapa aruh/pepundhen) lan ngunjukake puji syukur marang Gusti Allah."
  },
  {
    "id": 183,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Perangan inti utawa wosing wigati kang diandharake dening pamedharsabda sajrone sesorah (kayata atur pamitan utawa atur pasrah penganten) diarani...",
    "pilihan": [
      "Surasa basa (isi)",
      "Purwaka basa",
      "Pangarep-arep",
      "Salam pambuka",
      "Salam panutup"
    ],
    "jawaban": "A",
    "pembahasan": "Surasa basa yaiku perangan inti (isi) sesorah kang medharake maksud lan tujuan utama pidhato."
  },
  {
    "id": 184,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Metode sesorah kang ditindakake kanthi cara dadakan tanpa persiapan naskah utawa cathetan sadurunge diarani metode...",
    "pilihan": [
      "Deklamasi",
      "Impromptu",
      "Ekstemporan",
      "Memoriter",
      "Naskah (Manuskrip)"
    ],
    "jawaban": "B",
    "pembahasan": "Metode impromptu yaiku sesorah dadakan tanpa persiapan sadurunge, mung ngendelake pengalaman lan kawruh kang wis diduweni."
  },
  {
    "id": 185,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Metode sesorah kanthi cara nggawe cathetan cilik kang isine pokok-pokok pikiran (garis besar) minangka pathokan nalika micara diarani metode...",
    "pilihan": [
      "Memoriter",
      "Impromptu",
      "Ekstemporan",
      "Membaca",
      "Naskah"
    ],
    "jawaban": "C",
    "pembahasan": "Metode ekstemporan yaiku metode pidhato paling efektif kang nyiapake cengkorongan (pokok-pokok gagasan) lan dikembangake dhewe kanthi lisan."
  },
  {
    "id": 186,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Perangan pungkasan ing teks sesorah kang isine nyuwun pangapura tumrap sakabehing kaluputan anggone matur sarta atur panuwun diarani...",
    "pilihan": [
      "Wasana basa (panutup)",
      "Surasa basa",
      "Dudutan",
      "Salam pambuka",
      "Purwaka basa"
    ],
    "jawaban": "A",
    "pembahasan": "Wasana basa (panutup) isine atur panuwun marang kawigatene para rawuh lan nyuwun pangapura yen ana kaluputan basa utawa tindak-tanduk."
  },
  {
    "id": 187,
    "tingkat": "Mudah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Tata krama, unggah-ungguh, lan sikep awak kang becik sarta ngajeni nalika wong lagi sesorah ing sangarepe wong akeh diarani...",
    "pilihan": [
      "Subasita",
      "Cangkriman",
      "Paribasan",
      "Purwakanthi",
      "Sandhangan"
    ],
    "jawaban": "A",
    "pembahasan": "Subasita yaiku tata krama, sopan santun, lan etika sikep nalika micara lan sesambungan karo wong liya."
  },
  {
    "id": 188,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Gatekna pethikan teks sesorah ing ngisor iki:\n\nAssalamualaikum warahmatullahi wabarakatuh.\nNuwun, Bapak Kepala Sekolah ingkang satuhu kinurmatan, Bapak saha Ibu Guru ingkang dahat kinabekten, sarta kanca-kanca sedaya ingkang kula tresnani.\nLangkung rumiyin sumangga kita ngaturaken puji syukur dhumateng ngarsanipun Gusti Allah SWT ingkang sampun paring rahmat saha hidayah, satemah kita saged makempal ing aula punika kanthi wilujeng nir ing sambekala.\nPara rawuh ingkang minulya, keparenga kula ing mriki minangka wakilipun siswa kelas XII badhe ngaturaken atur panuwun saha nyuwun pamit...\n\nMiturut struktur teks sesorah, perangan kang diwiwiti saka 'Nuwun, Bapak Kepala Sekolah...' nganti tekan '...kanthi wilujeng nir ing sambekala' kalebu...",
    "pilihan": [
      "Purwaka basa (pambuka)",
      "Dudutan (kesimpulan)",
      "Wasana basa (panutup)",
      "Pangarep-arep (harapan)",
      "Surasa basa (isi)"
    ],
    "jawaban": "A",
    "pembahasan": "Perangan kasebut ngemot sapa aruh (atur pakurmatan marang Kepala Sekolah, Guru, lan kanca-kanca) sarta puji syukur marang Gusti Allah, kang minangka isi saka Purwaka Basa."
  },
  {
    "id": 189,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Gatekna maneh pethikan teks sesorah ing ngisor iki:\n\nAssalamualaikum warahmatullahi wabarakatuh.\nNuwun, Bapak Kepala Sekolah ingkang satuhu kinurmatan, Bapak saha Ibu Guru ingkang dahat kinabekten, sarta kanca-kanca sedaya ingkang kula tresnani.\nLangkung rumiyin sumangga kita ngaturaken puji syukur dhumateng ngarsanipun Gusti Allah SWT ingkang sampun paring rahmat saha hidayah, satemah kita saged makempal ing aula punika kanthi wilujeng nir ing sambekala.\nPara rawuh ingkang minulya, keparenga kula ing mriki minangka wakilipun siswa kelas XII badhe ngaturaken atur panuwun saha nyuwun pamit...\n\nAdhedhasar pethikan kasebut, ancas (tujuan) utama sesorah kang diaturake dening pamedharsabda yaiku...",
    "pilihan": [
      "Ngundang para rawuh supaya melu kerja bakti ngresiki lingkungan sekolah",
      "Atur panuwun lan nyuwun pamit minangka wakil siswa kelas XII kang wis rampung sinau",
      "Ngelingake kanca-kanca supaya ora telat mlebu sekolah ing wayah esuk",
      "Menehi laporan keuangan kas kelas marang Bapak Kepala Sekolah lan wali murid",
      "Nyambut tekane siswa anyar kelas X ing upacara masa pengenalan lingkungan sekolah"
    ],
    "jawaban": "B",
    "pembahasan": "Ing ukara pungkasan pethikan kasebut kasebutake: '...minangka wakilipun siswa kelas XII badhe ngaturaken atur panuwun saha nyuwun pamit...'"
  },
  {
    "id": 190,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Urutan struktur teks sesorah kang runtut lan baku wiwit saka wiwitan nganti pungkasan yaiku...",
    "pilihan": [
      "Salam pambuka -> Pangarep-arep -> Purwaka basa -> Surasa basa -> Wasana basa -> Dudutan -> Salam panutup",
      "Purwaka basa -> Salam pambuka -> Dudutan -> Surasa basa -> Wasana basa -> Pangarep-arep -> Salam panutup",
      "Salam pambuka -> Purwaka basa -> Surasa basa -> Dudutan -> Pangarep-arep -> Wasana basa -> Salam panutup",
      "Salam pambuka -> Surasa basa -> Purwaka basa -> Pangarep-arep -> Dudutan -> Wasana basa -> Salam panutup",
      "Purwaka basa -> Surasa basa -> Salam pambuka -> Wasana basa -> Dudutan -> Pangarep-arep -> Salam panutup"
    ],
    "jawaban": "C",
    "pembahasan": "Urutan baku sesorah: (1) Salam pambuka, (2) Purwaka basa, (3) Surasa basa, (4) Dudutan/ringkesan, (5) Pangarep-arep/harapan, (6) Wasana basa/panutup, (7) Salam panutup."
  },
  {
    "id": 191,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Nalika sesorah ing upacara resmi (kayata pidhato kenegaraan utawa acara kraton), pamedharsabda lumrahe nggunakake metode naskah (manuskrip). Kauntungan utama nggunakake metode naskah yaiku...",
    "pilihan": [
      "Pamedharsabda bisa bebas obah lan nggawe guyonan spontan tanpa kaiket aturan",
      "Kontak mata karo pamiarsa bisa lumaku terus-terusan tanpa nate ndeleng kertas",
      "Tembung lan ukara kang diucapake luwih tumata, akurat, lan ngindari kaluputan informasi resmi",
      "Ora perlu nyiapake apa-apa sadurunge maju ing ngarep podium",
      "Swasana pidhato dadi santai kaya lagi jagongan ing warung kopi"
    ],
    "jawaban": "C",
    "pembahasan": "Metode naskah njamin akurasi data, ketepatan diksi basa krama alus, lan nyegah salah ucap ing acara resmi."
  },
  {
    "id": 192,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Metode sesorah 'Memoriter' ditindakake kanthi cara nulis naskah luwih dhisik banjur diapalake tembung mbaka tembung. Kelemahan utama metode memoriter iki yaiku...",
    "pilihan": [
      "Njalari pamedharsabda tansah ndingkluk maca kertas saka wiwitan nganti pungkasan",
      "Tembung-tembunge ora tumata amarga ora tau ditulis sadurunge",
      "Ora bisa digunakake kanggo acara perpisahan sekolah utawa lomba pidhato",
      "Mung kena ditindakake dening wong kang wis tuwa lan dadi pejabat kraton",
      "Yen dumadakan lali salah siji ukara, pamedharsabda bisa bingung lan mandheg suwe (grogi)"
    ],
    "jawaban": "E",
    "pembahasan": "Kelemahan metode apalan (memoriter) yaiku kaku lan rawan blank (lali) yen ana gangguan ing tengah pidhato."
  },
  {
    "id": 193,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Sajrone atur pakurmatan (sapa aruh) ing purwaka basa sesorah, ana paugeran tata urutan sapa kang kudu disebutake luwih dhisik. Urutan kang trep karo subasita Jawa yaiku...",
    "pilihan": [
      "Diwiwiti saka wong kang paling enom umure nganti tekan wong kang paling tuwa",
      "Diwiwiti saka kanca-kanca sakelas dhisik supaya swasana dadi akrab, banjur nembe kepala sekolah",
      "Cukup nyebutake jeneng awake dhewe lan kulawargane tanpa perlu nyebut para rawuh",
      "Diwiwiti saka priyayi kang paling sepuh utawa paling dhuwur kalungguhane (jabatan), banjur mudhun nganti tekan tamu lan kanca-kanca",
      "Disebutake kanthi acak miturut sapa kang lungguh paling cedhak karo podium"
    ],
    "jawaban": "D",
    "pembahasan": "Miturut tata krama Jawa, sapa aruh kudu urut saka sing paling sepuh/dhuwur drajat kalungguhane (pepundhen) menyang sing luwih enom/andhahan."
  },
  {
    "id": 194,
    "tingkat": "Menengah",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Gatekna ukara ing ngisor iki:\n'Kula nyuwun agunging samodra pangaksami mbok bilih anggen kula matur kathah kalepatan saha kirang trapsila.'\nUkara kasebut manggon ing perangan...",
    "pilihan": [
      "Salam pambuka",
      "Dudutan",
      "Wasana basa (panutup)",
      "Purwaka basa",
      "Surasa basa"
    ],
    "jawaban": "C",
    "pembahasan": "Nyuwun pangapura (nyuwun agunging samodra pangaksami) tumrap kaluputan basa lan sikep minangka ciri khas perangan Wasana Basa (panutup)."
  },
  {
    "id": 195,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Sajrone kawruh sesorah tradhisional Jawa, ana tuntunan olah raga lan sikep (subasita) kang diarani 'Saptama Pangolahing Raga' (7 bab kang kudu digatekake nalika micara). Salah sijine yaiku 'Magatra' lan 'Malaksana'. Tegese kaloro istilah kasebut kanthi urut yaiku...",
    "pilihan": [
      "Magatra tegese nggawa cathetan cilik, dene Malaksana tegese maca teks saka wiwitan nganti pungkasan",
      "Magatra tegese patrap/sikep ngadeg lan busana kang pantes, dene Malaksana tegese mlaku maju lan mundur kanthi luwes lan tenang",
      "Magatra tegese apal kabeh naskah pidhato, dene Malaksana tegese nggunakake basa krama inggil",
      "Magatra tegese praupan kang mesem terus, dene Malaksana tegese lungguh bersila ing ndhuwur panggung",
      "Magatra tegese swara kang banter banget, dene Malaksana tegese tangane obah terus tanpa leren"
    ],
    "jawaban": "B",
    "pembahasan": "Saptama Pangolahing Raga: (1) Magatra (sikep/penampilan lan busana trep), (2) Malaksana (cara mlaku luwes/ora kesusu), (3) Mawastha (ngadeg jejeg, ora dhoyong), (4) Maraga (manteb, ora grogi), (5) Malaghawa (trampil/lancar), (6) Matanggap (tanggap swasana), (7) Mawwat (ngentasi karya/rampung kanthi becik)."
  },
  {
    "id": 196,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Sajrone subasita sesorah Jawa, ana sawetara tumindak kang dianggep 'ora ilok' utawa saru (nyalahi tata krama) nalika ngadeg ing sangarepe para rawuh, kajaba...",
    "pilihan": [
      "Ngadeg jejeg kanthi tenang, tangan ngapurancang ing ngarep weteng, lan mripat nyawang para rawuh kanthi sumeh",
      "Goyang-goyangake sikil utawa nyandharake awak ing meja podium amarga kesel",
      "Nglebokake tangan ing sak clana utawa malang kerik nalika lagi matur marang wong sepuh",
      "Nuding-nuding para rawuh nganggo driji panuding nalika lagi nerangake isi sesorah",
      "Ndingkluk terus ndeleng lemah utawa ndhangak ndeleng langit-langit tanpa kontak mata karo pamiarsa"
    ],
    "jawaban": "A",
    "pembahasan": "Sikep 'ngapurancang' (tangan tengen nyekel ugel-ugel tangan kiwa ing ngarep weteng), ngadeg jejeg (mawastha), lan praupan sumeh minangka wujud subasita kang paling luhur ing budaya Jawa."
  },
  {
    "id": 197,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Nalika sesorah ing acara 'Pasrah Penganten Kakung' (masrahake penganten lanang marang kulawarga penganten putri), ragam basa lan gaya basa kang digunakake dening pamedharsabda yaiku...",
    "pilihan": [
      "Basa Ngoko Lugu supaya hubungan antarane kaloro kulawarga penganten langsung katon akrab",
      "Basa Krama Alus kang rinengga tembung kawi/rinengga minangka tandha pakurmatan luhur marang besan",
      "Basa Krama Lugu tanpa tembung krama inggil amarga kulawarga penganten kakung luwih dhuwur drajate",
      "Basa Ngoko Alus campuran basa Indonesia supaya gampang dimangerteni dening tamu enom",
      "Basa Bagongan kraton kang mung kena diucapake dening abdi dalem ing njero cepuri"
    ],
    "jawaban": "B",
    "pembahasan": "Sesorah ing upacara adat manten (pasrah-tampi) nggunakake Basa Krama Alus lan basa rinengga (endah) kanggo ngajeni besan lan tamu undhangan."
  },
  {
    "id": 198,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Sajrone teks sesorah, antarane 'Dudutan' lan 'Pangarep-arep' nduweni fungsi kang beda sanajan manggon sawise surasa basa. Prabedan kalorone yaiku...",
    "pilihan": [
      "Dudutan diucapake dening pranatacara (MC), dene pangarep-arep diucapake dening kepala desa",
      "Dudutan mung ana ing pidhato basa Indonesia, dene pangarep-arep mung ana ing sesorah basa Jawa",
      "Dudutan isine daftar jeneng tamu undhangan, dene pangarep-arep isine daftar susunan acara",
      "Dudutan yaiku ringkesan utawa kesimpulan saka inti sesorah, dene pangarep-arep yaiku panyuwunan/harapan becik tumrap perkara kang wis diandharake",
      "Dudutan yaiku salam pambuka ing wiwitan acara, dene pangarep-arep yaiku nyuwun pangapura ing pungkasan"
    ],
    "jawaban": "D",
    "pembahasan": "Dudutan (kesimpulan) ngringkes wosing sesorah, dene pangarep-arep (harapan/pesan) medharake pangajab becik marang pamiarsa sawise ngrungokake sesorah."
  },
  {
    "id": 199,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Ana prabedan tugas kang cetha antarane 'Pranatacara' (MC/Pambiwara) lan 'Pamedharsabda' (wong kang sesorah) sajrone upacara adat Jawa. Tugas utamane Pranatacara yaiku...",
    "pilihan": [
      "Nulis teks sesorah kanggo kabeh pejabat kang bakal maju ing ngarep podium",
      "Ngatur lan nglantarake lumakune rerangkening acara saka wiwitan nganti pungkasan supaya runtut lan lancar",
      "Nampa lan ngitung sumbangan saka para tamu undhangan ing ngarep lawang pendhapa",
      "Nglagokake tembang macapat kanggo ngiringi tekane penganten sarimbit",
      "Ngaturake pidhato inti babagan seserepan agama utawa pitutur manten ing satengahe acara"
    ],
    "jawaban": "B",
    "pembahasan": "Pranatacara (pambiwara/MC) tugase mandhegani lan ngatur urutan acara, dene pamedharsabda (orator) tugase medharake pidhato/sesorah ing salah sawijining mata acara."
  },
  {
    "id": 200,
    "tingkat": "Sulit",
    "topik": "Sesorah (Pidato Bahasa Jawa)",
    "pertanyaan": "Gatekna ukara pepethan (kiasan) kang asring dianggo ing wasana basa sesorah iki:\n'Cekap semanten atur kula, jenang sela wader kali sesondheran, apuranta yen wonten lepat kawula.'\nUkara 'jenang sela wader kali sesondheran' ing pungkasaning sesorah kasebut sejati-jatine wujud...",
    "pilihan": [
      "Wangsalan kang batangane 'apu' (jenang sela) lan 'sepat' (wader kali sesondheran) minangka tebusan tembung 'apuranta' lan 'lepat'",
      "Pawarta babagan wong dodol jenang lan iwak wader ing pinggir kali",
      "Saloka kang ngibaratake pamedharsabda kaya iwak kali kang pinter nglangi ing banyu",
      "Tembang Kinanthi kang wis diowahi dadi ukara gancaran supaya luwih cekak",
      "Paribasan kang tegese panganan tradisional desa luwih enak tinimbang panganan kutha"
    ],
    "jawaban": "A",
    "pembahasan": "Jenang sela (bubur watu/gamping) = apu (tebusan 'apuranta'); wader kali sesondheran (iwak kali kang nduweni selendang/sirip amba) = iwak sepat (tebusan 'lepat'). Iki wangsalan klasik ing panutup sesorah Jawa."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { bankSoalBahasaJawa };
}

if (typeof window !== "undefined") {
  window.bankSoalBahasaJawa = bankSoalBahasaJawa;
  window.FULL_BANK_BAHASAJAWA = bankSoalBahasaJawa;
}

export { bankSoalBahasaJawa, bankSoalBahasaJawa as FULL_BANK_BAHASAJAWA };
export default bankSoalBahasaJawa;

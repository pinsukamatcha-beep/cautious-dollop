/* =========================================================
   DATA.JS
   Seluruh data konten situs: landmark, budaya daerah, bank
   soal kuis, dan kegiatan sekolah. Dipisah dari script.js
   supaya mudah diubah tanpa menyentuh logika aplikasi.
   ========================================================= */

// Sumber foto: Wikimedia Commons (lisensi Creative Commons),
// diakses melalui redirector resmi Special:FilePath.
const LANDMARKS = [
  {
    name: "Candi Borobudur",
    province: "Jawa Tengah",
    desc: "Candi Buddha terbesar di dunia, warisan Wangsa Syailendra abad ke-9 dan Situs Warisan Dunia UNESCO.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur_Temple.jpg"
  },
  {
    name: "Raja Ampat",
    province: "Papua Barat Daya",
    desc: "Surga bawah laut dengan biodiversitas karang tertinggi di bumi — jantung segitiga terumbu karang dunia.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Raja%20Ampat%2C%20West%20Papua%2C%20Indonesia.jpg"
  },
  {
    name: "Gunung Bromo",
    province: "Jawa Timur",
    desc: "Gunung berapi aktif dengan lautan pasir dan matahari terbit legendaris di kaldera Tengger.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Bromo.jpg"
  },
  {
    name: "Pulau Komodo",
    province: "Nusa Tenggara Timur",
    desc: "Rumah bagi komodo, kadal purba raksasa yang hanya ditemukan di Indonesia — salah satu 7 Keajaiban Dunia Baru.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Komodo_dragon_at_Komodo_National_Park.jpg"
  },
  {
    name: "Danau Toba",
    province: "Sumatera Utara",
    desc: "Danau vulkanik terbesar di dunia, bekas letusan supervolcano purba yang mengubah iklim global.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Lake_Toba_Aerial_View.JPG"
  },
  {
    name: "Pura Tanah Lot",
    province: "Bali",
    desc: "Pura suci di atas batu karang yang diterjang ombak, ikon spiritual dan budaya Pulau Dewata.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tanah_Lot_banner.jpg"
  }
];

// Ringkasan budaya per wilayah besar Indonesia.
const REGIONS = [
  {
    id: "sumatera",
    label: "Sumatera",
    rumah: "Rumah Gadang (Minangkabau) &amp; Rumah Bolon (Batak)",
    tari: "Tari Piring, Tari Saman, Tari Tor-Tor",
    musik: "Talempong, Gondang, Aramba",
    kuliner: "Rendang, Gulai Ikan, Mie Aceh",
    pakaian: "Ulos &amp; songket bermotif emas",
    fun: "Tari Saman dari Aceh pernah ditarikan oleh lebih dari 12.000 penari serentak."
  },
  {
    id: "jawa",
    label: "Jawa",
    rumah: "Rumah Joglo",
    tari: "Tari Bedhaya, Tari Jaipong, Tari Remo",
    musik: "Gamelan &amp; Angklung",
    kuliner: "Gudeg, Rawon, Rujak Cingur",
    pakaian: "Batik &amp; kebaya",
    fun: "Batik ditetapkan UNESCO sebagai Warisan Budaya Tak Benda pada 2 Oktober 2009, diperingati sebagai Hari Batik Nasional."
  },
  {
    id: "kalimantan",
    label: "Kalimantan",
    rumah: "Rumah Betang (Panjang)",
    tari: "Tari Hudoq, Tari Gong, Tari Enggang",
    musik: "Sape'",
    kuliner: "Soto Banjar, Bubur Pedas, Kue Bingka",
    pakaian: "Baju Kustin &amp; ulap doyo",
    fun: "Rumah Betang Dayak bisa dihuni puluhan keluarga sekaligus dalam satu atap panjang."
  },
  {
    id: "sulawesi",
    label: "Sulawesi",
    rumah: "Rumah Tongkonan (Toraja)",
    tari: "Tari Kipas Pakarena, Tari Pa'gellu",
    musik: "Kolintang",
    kuliner: "Coto Makassar, Konro, Pallubasa",
    pakaian: "Baju Bodo",
    fun: "Baju Bodo dari Sulawesi Selatan dipercaya sebagai salah satu busana tertua di dunia."
  },
  {
    id: "bali-nusra",
    label: "Bali & Nusa Tenggara",
    rumah: "Rumah Gapura Candi Bentar (Bali) &amp; Rumah Musalaki (Flores)",
    tari: "Tari Kecak, Tari Legong, Tari Caci",
    musik: "Gamelan Gong Kebyar, Sasando",
    kuliner: "Ayam Betutu, Se'i Sapi, Plecing Kangkung",
    pakaian: "Kain Endek &amp; Tenun Ikat",
    fun: "Sasando, alat musik dawai khas Rote (NTT), dibunyikan dengan resonator dari daun lontar."
  },
  {
    id: "maluku-papua",
    label: "Maluku & Papua",
    rumah: "Rumah Baileo (Maluku) &amp; Rumah Honai (Papua)",
    tari: "Tari Cakalele, Tari Yospan",
    musik: "Tifa",
    kuliner: "Papeda, Ikan Kuah Kuning, Sagu Lempeng",
    pakaian: "Kain Timor &amp; rok rumbai Papua",
    fun: "Rumah Honai berbentuk bundar dirancang khusus menahan suhu dingin pegunungan Papua."
  }
];

// Bank soal Kuis Merdeka — 10 pertanyaan seputar kemerdekaan RI.
const QUIZ_QUESTIONS = [
  {
    q: "Proklamasi Kemerdekaan Indonesia dibacakan pada tanggal berapa?",
    options: ["17 Agustus 1945", "20 Mei 1945", "28 Oktober 1928", "1 Juni 1945"],
    answer: 0,
    note: "Proklamasi dibacakan Ir. Soekarno didampingi Drs. Mohammad Hatta pada 17 Agustus 1945 di Jalan Pegangsaan Timur No. 56, Jakarta."
  },
  {
    q: "Siapa yang mengetik naskah proklamasi asli?",
    options: ["Ahmad Soebardjo", "Sayuti Melik", "Fatmawati", "Sutan Sjahrir"],
    answer: 1,
    note: "Naskah proklamasi yang telah disusun kemudian diketik oleh Sayuti Melik."
  },
  {
    q: "Bendera Pusaka pertama dijahit oleh?",
    options: ["Fatmawati", "Cut Nyak Dhien", "R.A. Kartini", "Dewi Sartika"],
    answer: 0,
    note: "Bendera Merah Putih pertama dijahit oleh Ibu Fatmawati, istri Presiden Soekarno."
  },
  {
    q: "Dasar negara Indonesia dirumuskan dan disahkan sebagai?",
    options: ["Undang-Undang Darurat", "Pancasila", "Piagam Jakarta saja", "Dekrit Presiden"],
    answer: 1,
    note: "Pancasila disahkan sebagai dasar negara pada sidang PPKI 18 Agustus 1945."
  },
  {
    q: "Peristiwa penyusunan teks proklamasi terjadi di rumah milik?",
    options: ["Laksamana Maeda", "Douwes Dekker", "Ki Hajar Dewantara", "Wage Rudolf Supratman"],
    answer: 0,
    note: "Perumusan naskah proklamasi dilakukan di rumah Laksamana Tadashi Maeda."
  },
  {
    q: "Lagu kebangsaan Indonesia Raya diciptakan oleh?",
    options: ["Ismail Marzuki", "W.R. Supratman", "Gesang", "C. Simanjuntak"],
    answer: 1,
    note: "Indonesia Raya digubah oleh Wage Rudolf Supratman dan pertama diperdengarkan pada Kongres Pemuda II 1928."
  },
  {
    q: "Peristiwa 'Rengasdengklok' berkaitan dengan?",
    options: ["Penculikan Soekarno-Hatta oleh golongan muda", "Pertempuran melawan Belanda", "Penandatanganan naskah proklamasi", "Kongres Pemuda"],
    answer: 0,
    note: "Golongan muda membawa Soekarno-Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan."
  },
  {
    q: "Semboyan negara Indonesia yang tertulis di lambang Garuda Pancasila adalah?",
    options: ["Tut Wuri Handayani", "Bhinneka Tunggal Ika", "Rawe-Rawe Rantas", "Gotong Royong"],
    answer: 1,
    note: "Bhinneka Tunggal Ika berarti 'berbeda-beda tetapi tetap satu jua'."
  },
  {
    q: "Sumpah Pemuda diikrarkan pada tahun?",
    options: ["1908", "1928", "1945", "1949"],
    answer: 1,
    note: "Sumpah Pemuda diikrarkan pada Kongres Pemuda II, 28 Oktober 1928."
  },
  {
    q: "Pengakuan kedaulatan Indonesia oleh Belanda terjadi melalui?",
    options: ["Perjanjian Linggarjati", "Konferensi Meja Bundar", "Perjanjian Renville", "Perjanjian Bongaya"],
    answer: 1,
    note: "Konferensi Meja Bundar (KMB) tahun 1949 menghasilkan pengakuan kedaulatan Indonesia oleh Belanda."
  }
];

// Kegiatan HUT RI ke-81 di sekolah (contoh — silakan sesuaikan).
const SEKOLAH_KEGIATAN = [
  "Upacara bendera peringatan Detik-Detik Proklamasi",
  "Lomba tradisional antar kelas: balap karung, tarik tambang, makan kerupuk",
  "Pentas seni &amp; budaya nusantara oleh siswa lintas jurusan",
  "Karnaval kebangsaan dengan kostum adat & profesi",
  "Lomba kebersihan &amp; hias kelas bertema kemerdekaan",
  "Kegiatan bakti sosial menyambut Hari Kemerdekaan"
];

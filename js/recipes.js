/*
  Data utama Rasa Nusantara.
  Semua resep dibentuk dari seed kuliner nyata Indonesia lalu dinormalisasi
  menjadi objek lengkap yang dipakai seluruh website.
*/
(function () {
  const categories = [
    "Makanan Utama",
    "Lauk",
    "Soto",
    "Gulai",
    "Rendang",
    "Sup",
    "Sayur",
    "Nasi",
    "Mie",
    "Seafood",
    "Ayam",
    "Daging",
    "Ikan",
    "Sambal",
    "Jajanan Tradisional",
    "Kue Tradisional",
    "Minuman Tradisional"
  ];

  const nutritionByCategory = {
    "Makanan Utama": [430, 16, 15, 58],
    "Lauk": [310, 18, 18, 18],
    "Soto": [360, 23, 17, 27],
    "Gulai": [460, 22, 30, 22],
    "Rendang": [520, 28, 34, 18],
    "Sup": [280, 19, 12, 22],
    "Sayur": [190, 7, 8, 24],
    "Nasi": [470, 14, 18, 66],
    "Mie": [480, 18, 20, 60],
    "Seafood": [330, 25, 16, 20],
    "Ayam": [410, 30, 22, 20],
    "Daging": [470, 29, 28, 20],
    "Ikan": [350, 27, 17, 18],
    "Sambal": [120, 4, 7, 12],
    "Jajanan Tradisional": [260, 8, 11, 36],
    "Kue Tradisional": [290, 6, 13, 41],
    "Minuman Tradisional": [150, 2, 3, 32]
  };

  const recipeSeeds = [
    ["Mie Aceh", "Aceh", "Banda Aceh", "Mie", "mie kuning", "daging sapi atau seafood", "kari rempah Aceh", 20, 25, "Sedang", 4.8],
    ["Ayam Tangkap", "Aceh", "Aceh Besar", "Ayam", "ayam kampung", "daun kari dan pandan", "bawang putih, ketumbar, dan asam sunti", 20, 35, "Sedang", 4.7],
    ["Kuah Pliek U", "Aceh", "Pidie", "Sayur", "sayuran kampung", "pliek u", "cabai, bawang, dan kelapa gongseng", 25, 45, "Sedang", 4.6],
    ["Bika Ambon", "Sumatera Utara", "Medan", "Kue Tradisional", "tepung tapioka", "telur dan santan", "serai, daun jeruk, dan ragi", 35, 55, "Sulit", 4.8],
    ["Arsik Ikan Mas", "Sumatera Utara", "Tapanuli", "Ikan", "ikan mas", "andaliman dan kacang panjang", "bawang Batak, kunyit, dan asam cikala", 25, 45, "Sedang", 4.8],
    ["Mi Gomak", "Sumatera Utara", "Tapanuli", "Mie", "mi lidi", "santan", "andaliman dan bumbu kuning", 20, 30, "Mudah", 4.6],
    ["Rendang", "Sumatera Barat", "Minangkabau", "Rendang", "daging sapi", "santan kental", "cabai, lengkuas, serai, dan daun kunyit", 35, 180, "Sulit", 4.9],
    ["Sate Padang", "Sumatera Barat", "Padang Panjang", "Daging", "daging sapi", "ketupat", "kuah kunyit berempah", 30, 65, "Sulit", 4.8],
    ["Dendeng Balado", "Sumatera Barat", "Bukittinggi", "Daging", "daging sapi iris", "cabai merah", "bawang merah dan jeruk nipis", 25, 45, "Sedang", 4.7],
    ["Soto Padang", "Sumatera Barat", "Padang", "Soto", "daging sapi", "soun dan perkedel", "kaldu sapi, kayu manis, dan pala", 30, 70, "Sedang", 4.7],
    ["Gulai Ikan Patin Riau", "Riau", "Pekanbaru", "Gulai", "ikan patin", "santan", "kunyit, cabai, dan asam kandis", 20, 40, "Sedang", 4.6],
    ["Bolu Kemojo", "Riau", "Pekanbaru", "Kue Tradisional", "tepung terigu", "santan dan telur", "pandan", 20, 45, "Mudah", 4.5],
    ["Otak-Otak Tanjungpinang", "Kepulauan Riau", "Tanjungpinang", "Seafood", "ikan tenggiri", "daun kelapa atau daun pisang", "cabai, bawang, dan santan", 25, 30, "Sedang", 4.7],
    ["Gonggong Rebus", "Kepulauan Riau", "Batam", "Seafood", "siput gonggong", "sambal cocol", "jahe, serai, dan bawang putih", 15, 20, "Mudah", 4.5],
    ["Tempoyak Ikan Patin", "Jambi", "Jambi", "Ikan", "ikan patin", "tempoyak durian", "cabai, kunyit, dan serai", 20, 35, "Sedang", 4.7],
    ["Gulai Tepek Ikan", "Jambi", "Seberang Kota Jambi", "Gulai", "tepek ikan", "santan", "bumbu kuning dan nanas", 30, 45, "Sedang", 4.6],
    ["Pendap", "Bengkulu", "Bengkulu", "Ikan", "ikan laut", "daun talas", "kelapa parut, cabai, dan kencur", 30, 60, "Sulit", 4.7],
    ["Lempuk Durian", "Bengkulu", "Bengkulu", "Jajanan Tradisional", "daging durian", "gula", "garam", 15, 90, "Sedang", 4.5],
    ["Pempek", "Sumatera Selatan", "Palembang", "Seafood", "ikan tenggiri", "tepung sagu", "bawang putih dan kuah cuko", 35, 35, "Sedang", 4.9],
    ["Tekwan", "Sumatera Selatan", "Palembang", "Sup", "bola ikan", "jamur kuping dan bengkuang", "kaldu udang dan bawang putih", 30, 35, "Sedang", 4.7],
    ["Pindang Patin", "Sumatera Selatan", "Musi Banyuasin", "Ikan", "ikan patin", "nanas dan tomat", "serai, kunyit, dan asam jawa", 20, 35, "Mudah", 4.7],
    ["Laksan", "Sumatera Selatan", "Palembang", "Makanan Utama", "pempek lenjer iris", "santan", "cabai dan ebi", 25, 35, "Sedang", 4.6],
    ["Lempah Kuning", "Kepulauan Bangka Belitung", "Bangka", "Ikan", "ikan laut", "nanas", "kunyit, terasi, dan cabai", 20, 30, "Mudah", 4.6],
    ["Mie Belitung", "Kepulauan Bangka Belitung", "Belitung", "Mie", "mie kuning", "udang", "kuah udang dan ebi", 20, 30, "Mudah", 4.6],
    ["Seruit", "Lampung", "Lampung Barat", "Ikan", "ikan bakar", "sambal terasi dan tempoyak", "jeruk limau", 20, 30, "Mudah", 4.6],
    ["Gulai Taboh", "Lampung", "Pesisir Lampung", "Gulai", "ikan atau udang", "santan", "cabai, kunyit, dan daun kemangi", 25, 40, "Sedang", 4.5],
    ["Sate Bandeng", "Banten", "Serang", "Ikan", "ikan bandeng", "kelapa sangrai", "bawang, ketumbar, dan santan", 35, 45, "Sulit", 4.7],
    ["Rabeg", "Banten", "Serang", "Daging", "daging kambing", "kecap", "jahe, pala, dan kayu manis", 25, 60, "Sedang", 4.6],
    ["Kerak Telor", "DKI Jakarta", "Betawi", "Jajanan Tradisional", "beras ketan", "telur bebek", "ebi sangrai dan kelapa serundeng", 15, 20, "Mudah", 4.7],
    ["Soto Betawi", "DKI Jakarta", "Betawi", "Soto", "daging sapi", "susu atau santan", "pala, cengkih, dan kayu manis", 25, 70, "Sedang", 4.8],
    ["Nasi Uduk Betawi", "DKI Jakarta", "Betawi", "Nasi", "beras", "santan", "serai, daun salam, dan lengkuas", 15, 35, "Mudah", 4.7],
    ["Bir Pletok", "DKI Jakarta", "Betawi", "Minuman Tradisional", "jahe", "kayu secang", "serai, kayu manis, dan cengkih", 10, 25, "Mudah", 4.5],
    ["Nasi Timbel", "Jawa Barat", "Priangan", "Nasi", "nasi hangat", "daun pisang", "ayam goreng, lalap, dan sambal", 20, 35, "Mudah", 4.7],
    ["Karedok", "Jawa Barat", "Sunda", "Sayur", "sayuran mentah", "kacang tanah", "kencur dan gula merah", 20, 0, "Mudah", 4.6],
    ["Batagor", "Jawa Barat", "Bandung", "Jajanan Tradisional", "tahu dan adonan ikan", "bumbu kacang", "bawang putih dan kecap", 25, 30, "Sedang", 4.8],
    ["Seblak", "Jawa Barat", "Bandung", "Mie", "kerupuk basah", "telur dan sayuran", "kencur, cabai, dan bawang putih", 15, 20, "Mudah", 4.6],
    ["Surabi", "Jawa Barat", "Bandung", "Kue Tradisional", "tepung beras", "santan", "kelapa dan garam", 20, 25, "Mudah", 4.6],
    ["Empal Gentong", "Jawa Barat", "Cirebon", "Gulai", "daging sapi", "santan", "kunyit, serai, dan daun salam", 30, 70, "Sedang", 4.8],
    ["Lumpia Semarang", "Jawa Tengah", "Semarang", "Jajanan Tradisional", "kulit lumpia", "rebung", "ebi dan bawang putih", 25, 25, "Sedang", 4.7],
    ["Soto Kudus", "Jawa Tengah", "Kudus", "Soto", "ayam suwir", "taoge", "kaldu bening dan bawang putih", 25, 50, "Sedang", 4.7],
    ["Garang Asem", "Jawa Tengah", "Grobogan", "Ayam", "ayam", "belimbing wuluh", "cabai, tomat, dan daun pisang", 25, 45, "Sedang", 4.7],
    ["Nasi Liwet Solo", "Jawa Tengah", "Surakarta", "Nasi", "beras", "santan", "ayam suwir, labu siam, dan areh", 25, 45, "Sedang", 4.8],
    ["Tempe Mendoan", "Jawa Tengah", "Banyumas", "Lauk", "tempe tipis", "tepung berbumbu", "daun bawang dan ketumbar", 15, 15, "Mudah", 4.7],
    ["Tahu Gimbal", "Jawa Tengah", "Semarang", "Jajanan Tradisional", "tahu goreng", "bakwan udang", "bumbu kacang petis", 20, 25, "Mudah", 4.6],
    ["Gudeg", "DI Yogyakarta", "Yogyakarta", "Nasi", "nangka muda", "santan", "gula aren, daun jati, dan salam", 35, 150, "Sulit", 4.9],
    ["Bakpia Pathok", "DI Yogyakarta", "Yogyakarta", "Kue Tradisional", "tepung terigu", "kacang hijau", "gula dan minyak", 45, 35, "Sulit", 4.7],
    ["Sate Klathak", "DI Yogyakarta", "Bantul", "Daging", "daging kambing", "garam", "kuah gulai sederhana", 20, 35, "Sedang", 4.8],
    ["Wedang Uwuh", "DI Yogyakarta", "Imogiri", "Minuman Tradisional", "jahe", "kayu secang", "daun cengkih, pala, dan gula batu", 10, 20, "Mudah", 4.6],
    ["Rawon", "Jawa Timur", "Surabaya", "Sup", "daging sapi", "taoge pendek", "kluwek, serai, dan daun jeruk", 30, 80, "Sedang", 4.9],
    ["Rujak Cingur", "Jawa Timur", "Surabaya", "Makanan Utama", "cingur sapi", "sayur, lontong, dan buah", "petis udang dan kacang", 30, 35, "Sedang", 4.7],
    ["Pecel Madiun", "Jawa Timur", "Madiun", "Sayur", "sayuran rebus", "sambal kacang", "kencur dan daun jeruk", 20, 15, "Mudah", 4.7],
    ["Lontong Balap", "Jawa Timur", "Surabaya", "Makanan Utama", "lontong", "taoge dan lentho", "kuah bawang dan petis", 20, 30, "Mudah", 4.6],
    ["Soto Lamongan", "Jawa Timur", "Lamongan", "Soto", "ayam", "soun dan kol", "kunyit dan koya kerupuk udang", 25, 55, "Sedang", 4.8],
    ["Tahu Tek", "Jawa Timur", "Surabaya", "Jajanan Tradisional", "tahu goreng", "lontong dan kentang", "petis, kacang, dan bawang putih", 20, 20, "Mudah", 4.6],
    ["Ayam Betutu", "Bali", "Gianyar", "Ayam", "ayam utuh", "daun singkong", "base genep Bali", 35, 120, "Sulit", 4.9],
    ["Lawar", "Bali", "Bali", "Lauk", "sayuran cincang", "kelapa parut", "base genep dan jeruk limau", 30, 20, "Sedang", 4.6],
    ["Sate Lilit", "Bali", "Bali", "Ikan", "ikan cincang", "batang serai", "kelapa dan base genep", 25, 25, "Sedang", 4.8],
    ["Ayam Taliwang", "Nusa Tenggara Barat", "Lombok", "Ayam", "ayam kampung", "cabai merah", "terasi, kencur, dan bawang", 25, 45, "Sedang", 4.8],
    ["Plecing Kangkung", "Nusa Tenggara Barat", "Lombok", "Sayur", "kangkung", "taoge", "sambal tomat dan jeruk limau", 15, 10, "Mudah", 4.6],
    ["Sate Rembiga", "Nusa Tenggara Barat", "Mataram", "Daging", "daging sapi", "cabai", "gula merah dan terasi", 25, 30, "Sedang", 4.7],
    ["Beberuk Terong", "Nusa Tenggara Barat", "Lombok", "Sambal", "terong lalap", "kacang panjang", "cabai, tomat, dan jeruk limau", 15, 0, "Mudah", 4.5],
    ["Sei Sapi", "Nusa Tenggara Timur", "Kupang", "Daging", "daging sapi asap", "sambal luat", "garam dan asap kayu", 20, 60, "Sedang", 4.8],
    ["Jagung Bose", "Nusa Tenggara Timur", "Timor", "Makanan Utama", "jagung putih", "kacang merah", "santan", 20, 75, "Sedang", 4.6],
    ["Catemak Jagung", "Nusa Tenggara Timur", "Timor", "Sup", "jagung", "kacang-kacangan dan sayur", "bawang dan garam", 20, 45, "Mudah", 4.5],
    ["Sambal Luat", "Nusa Tenggara Timur", "Kupang", "Sambal", "cabai rawit", "daun kemangi", "jeruk nipis dan bawang", 15, 0, "Mudah", 4.6],
    ["Bubur Pedas Sambas", "Kalimantan Barat", "Sambas", "Sup", "beras sangrai", "sayuran dan daun kesum", "rempah Melayu", 30, 45, "Sedang", 4.7],
    ["Chai Kue", "Kalimantan Barat", "Pontianak", "Jajanan Tradisional", "kulit tepung beras", "bengkuang atau kucai", "bawang putih", 35, 25, "Sedang", 4.6],
    ["Pengkang", "Kalimantan Barat", "Pontianak", "Jajanan Tradisional", "beras ketan", "ebi", "santan dan daun pisang", 25, 35, "Sedang", 4.5],
    ["Juhu Singkah", "Kalimantan Tengah", "Palangka Raya", "Sayur", "umbut rotan", "ikan atau udang", "bumbu kuning", 25, 35, "Sedang", 4.5],
    ["Kalumpe", "Kalimantan Tengah", "Dayak", "Sayur", "daun singkong tumbuk", "terong pipit", "santan dan bumbu bawang", 25, 35, "Mudah", 4.5],
    ["Wadi Patin", "Kalimantan Tengah", "Dayak", "Ikan", "ikan patin fermentasi", "beras sangrai", "bawang dan cabai", 20, 30, "Sedang", 4.4],
    ["Soto Banjar", "Kalimantan Selatan", "Banjarmasin", "Soto", "ayam", "ketupat", "kayu manis, cengkih, dan kapulaga", 30, 60, "Sedang", 4.8],
    ["Ketupat Kandangan", "Kalimantan Selatan", "Hulu Sungai Selatan", "Makanan Utama", "ketupat", "ikan haruan", "santan dan bumbu kuning", 25, 50, "Sedang", 4.7],
    ["Mandai", "Kalimantan Selatan", "Banjar", "Lauk", "kulit cempedak fermentasi", "bawang", "cabai dan garam", 15, 20, "Mudah", 4.4],
    ["Nasi Bekepor", "Kalimantan Timur", "Kutai Kartanegara", "Nasi", "beras", "ikan asin", "rempah, minyak sayur, dan daun kemangi", 20, 35, "Mudah", 4.6],
    ["Gangan Manok", "Kalimantan Timur", "Kutai", "Ayam", "ayam", "santan", "bumbu kuning dan serai", 25, 45, "Sedang", 4.5],
    ["Amplang", "Kalimantan Timur", "Samarinda", "Jajanan Tradisional", "ikan tenggiri", "tepung tapioka", "bawang putih dan telur", 30, 35, "Sedang", 4.6],
    ["Kepiting Soka Tarakan", "Kalimantan Utara", "Tarakan", "Seafood", "kepiting soka", "tepung berbumbu", "bawang putih dan lada", 20, 25, "Sedang", 4.7],
    ["Lawa", "Kalimantan Utara", "Bulungan", "Seafood", "udang atau rumput laut", "kelapa sangrai", "jeruk nipis dan cabai", 20, 0, "Mudah", 4.5],
    ["Tinutuan", "Sulawesi Utara", "Manado", "Sayur", "beras", "labu, jagung, dan bayam", "kemangi dan serai", 20, 45, "Mudah", 4.8],
    ["Cakalang Fufu", "Sulawesi Utara", "Manado", "Ikan", "ikan cakalang asap", "cabai rica", "bawang dan jeruk limau", 15, 25, "Mudah", 4.7],
    ["Ayam Woku", "Sulawesi Utara", "Manado", "Ayam", "ayam", "daun kemangi", "cabai, kunyit, serai, dan daun jeruk", 25, 45, "Sedang", 4.8],
    ["Klappertaart", "Sulawesi Utara", "Manado", "Kue Tradisional", "kelapa muda", "susu", "tepung, telur, dan kayu manis", 25, 45, "Sedang", 4.6],
    ["Binte Biluhuta", "Gorontalo", "Gorontalo", "Sup", "jagung manis", "udang atau ikan", "kelapa, daun kemangi, dan jeruk nipis", 20, 25, "Mudah", 4.6],
    ["Ilabulo", "Gorontalo", "Gorontalo", "Lauk", "hati dan ampela ayam", "sagu", "bumbu rempah dan daun pisang", 25, 35, "Sedang", 4.5],
    ["Kaledo", "Sulawesi Tengah", "Palu", "Sup", "kaki sapi", "asam jawa", "cabai rawit dan garam", 25, 120, "Sulit", 4.7],
    ["Uta Dada", "Sulawesi Tengah", "Palu", "Ayam", "ayam", "santan", "cabai, kunyit, dan serai", 25, 50, "Sedang", 4.6],
    ["Jepa", "Sulawesi Barat", "Mandar", "Makanan Utama", "sagu atau singkong", "kelapa parut", "garam", 20, 20, "Mudah", 4.5],
    ["Bau Peapi", "Sulawesi Barat", "Mandar", "Ikan", "ikan laut", "asam mangga", "kunyit, bawang Mandar, dan cabai", 20, 30, "Mudah", 4.7],
    ["Coto Makassar", "Sulawesi Selatan", "Makassar", "Soto", "daging dan jeroan sapi", "ketupat", "kacang tanah dan rempah", 35, 90, "Sulit", 4.9],
    ["Pallubasa", "Sulawesi Selatan", "Makassar", "Sup", "daging sapi", "kelapa sangrai", "serai, lengkuas, dan pala", 30, 80, "Sedang", 4.8],
    ["Konro", "Sulawesi Selatan", "Makassar", "Daging", "iga sapi", "kluwek", "ketumbar dan kayu manis", 30, 100, "Sulit", 4.8],
    ["Pisang Epe", "Sulawesi Selatan", "Makassar", "Jajanan Tradisional", "pisang kepok", "gula merah", "kelapa atau durian", 10, 15, "Mudah", 4.6],
    ["Sinonggi", "Sulawesi Tenggara", "Kendari", "Makanan Utama", "sagu", "kuah ikan", "sayur bening dan sambal", 15, 25, "Mudah", 4.5],
    ["Kabuto", "Sulawesi Tenggara", "Muna", "Makanan Utama", "singkong kering", "kelapa parut", "ikan asin", 20, 35, "Mudah", 4.4],
    ["Papeda", "Maluku", "Maluku dan Papua", "Makanan Utama", "sagu", "air panas", "ikan kuah kuning", 10, 15, "Mudah", 4.6],
    ["Ikan Kuah Kuning Maluku", "Maluku", "Ambon", "Ikan", "ikan laut", "kemangi", "kunyit, serai, dan jeruk nipis", 20, 30, "Mudah", 4.7],
    ["Gohu Ikan", "Maluku Utara", "Ternate", "Seafood", "ikan tuna mentah segar", "kemangi", "jeruk cui, cabai, dan bawang", 20, 0, "Sedang", 4.6],
    ["Udang Selingkuh", "Papua Pegunungan", "Wamena", "Seafood", "udang air tawar", "sambal", "bawang putih dan jeruk", 15, 25, "Mudah", 4.6],
    ["Ikan Bakar Manokwari", "Papua Barat", "Manokwari", "Ikan", "ikan tongkol", "sambal khas Manokwari", "cabai, bawang, dan jeruk limau", 20, 30, "Mudah", 4.7]
  ];

  const referenceNotes = [
    "Wonderful Indonesia dan materi promosi kuliner daerah dari Kementerian Pariwisata dan Ekonomi Kreatif.",
    "Portal pemerintah daerah untuk pengenalan kuliner khas setempat.",
    "KBBI/Kemdikbud untuk istilah makanan daerah.",
    "Buku dan referensi resep Indonesia populer; takaran disesuaikan untuk format resep rumahan."
  ];

  /* Membuat slug aman untuk id HTML dan localStorage. */
  function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  /* Mengubah angka menit menjadi teks waktu yang mudah dibaca. */
  function minutesToText(minutes) {
    if (minutes === 0) return "Tanpa memasak";
    if (minutes < 60) return `${minutes} menit`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest ? `${hours} jam ${rest} menit` : `${hours} jam`;
  }

  /* Menghasilkan gambar placeholder berbasis CSS gradient tanpa API eksternal. */
  function createArt(seed, index) {
    const palettes = [
      ["#3f1f12", "#e86f20", "#f5b642"],
      ["#16392f", "#e5572f", "#f0c36d"],
      ["#231a35", "#c75724", "#ffd166"],
      ["#1d2f45", "#da7c2f", "#fff1c9"],
      ["#442615", "#9f3f24", "#ffe0a3"]
    ];
    const colors = palettes[index % palettes.length];
    return `linear-gradient(135deg, rgba(0,0,0,.35), rgba(0,0,0,.08)), radial-gradient(circle at 22% 28%, ${colors[2]} 0 9%, transparent 10%), radial-gradient(circle at 74% 30%, ${colors[1]} 0 12%, transparent 13%), linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
  }

  /* Menyusun bahan berdasarkan jenis hidangan dan bahan utama daerah. */
  function ingredientSet(seed) {
    const [name, province, origin, category, main, companion, spice] = seed;
    const common = {
      "Minuman Tradisional": [
        { qty: 120, unit: "g", name: main },
        { qty: 800, unit: "ml", name: "air" },
        { qty: 80, unit: "g", name: "gula batu atau gula merah" },
        { qty: 2, unit: "batang", name: companion },
        { qty: 1, unit: "sdm", name: spice }
      ],
      "Kue Tradisional": [
        { qty: 250, unit: "g", name: main },
        { qty: 200, unit: "ml", name: companion },
        { qty: 120, unit: "g", name: "gula" },
        { qty: 2, unit: "butir", name: "telur" },
        { qty: 1, unit: "sdt", name: spice }
      ],
      "Jajanan Tradisional": [
        { qty: 300, unit: "g", name: main },
        { qty: 150, unit: "g", name: companion },
        { qty: 4, unit: "siung", name: "bawang putih" },
        { qty: 2, unit: "sdm", name: spice },
        { qty: 500, unit: "ml", name: "minyak atau air untuk memasak" }
      ],
      "Nasi": [
        { qty: 400, unit: "g", name: main },
        { qty: 250, unit: "ml", name: companion },
        { qty: 2, unit: "lembar", name: "daun salam" },
        { qty: 2, unit: "batang", name: "serai" },
        { qty: 2, unit: "sdm", name: spice }
      ],
      "Mie": [
        { qty: 400, unit: "g", name: main },
        { qty: 200, unit: "g", name: companion },
        { qty: 2, unit: "butir", name: "telur" },
        { qty: 150, unit: "g", name: "sayuran pelengkap" },
        { qty: 3, unit: "sdm", name: spice }
      ],
      "Sambal": [
        { qty: 120, unit: "g", name: main },
        { qty: 80, unit: "g", name: companion },
        { qty: 8, unit: "buah", name: "cabai rawit" },
        { qty: 1, unit: "buah", name: "jeruk limau atau nipis" },
        { qty: 1, unit: "sdt", name: spice }
      ]
    };

    if (common[category]) return common[category];

    return [
      { qty: 500, unit: "g", name: main },
      { qty: 200, unit: "g", name: companion },
      { qty: 6, unit: "siung", name: "bawang merah dan bawang putih" },
      { qty: 3, unit: "sdm", name: spice },
      { qty: 500, unit: "ml", name: category === "Gulai" || category === "Rendang" ? "santan" : "air atau kaldu" },
      { qty: 1, unit: "sdt", name: "garam dan gula secukup rasa" }
    ];
  }

  /* Membuat langkah memasak yang sesuai dengan teknik umum kategori resep. */
  function buildSteps(seed) {
    const [name, province, origin, category, main, companion, spice] = seed;
    if (category === "Minuman Tradisional") {
      return [
        `Cuci dan memarkan ${main} agar aromanya keluar.`,
        `Rebus air bersama ${spice} dengan api kecil sampai harum.`,
        "Masukkan gula, aduk sampai larut, lalu koreksi rasa.",
        "Saring minuman agar rempah tidak ikut tersaji.",
        `Sajikan ${name} hangat atau dingin sesuai selera.`
      ];
    }
    if (category === "Kue Tradisional") {
      return [
        `Campur ${main}, gula, telur, dan ${companion} sampai rata.`,
        `Masukkan ${spice}, lalu diamkan adonan sesuai kebutuhan tekstur.`,
        "Tuang adonan ke cetakan yang sudah dioles tipis minyak.",
        "Panggang atau kukus sampai matang dan permukaan set.",
        `Dinginkan sebentar sebelum ${name} dipotong dan disajikan.`
      ];
    }
    if (category === "Sambal" || seed[7] === 15 && seed[8] === 0) {
      return [
        `Cuci ${main}, ${companion}, cabai, dan bahan segar lain.`,
        "Ulek atau iris bahan sambal sesuai tekstur khas hidangan.",
        `Bumbui dengan ${spice}, garam, dan perasan jeruk.`,
        "Aduk sampai rasa pedas, asam, dan gurih seimbang.",
        `Sajikan ${name} sebagai pendamping lauk hangat.`
      ];
    }
    if (category === "Jajanan Tradisional") {
      return [
        `Siapkan ${main} dan ${companion} sesuai bentuk hidangan.`,
        `Haluskan atau campur ${spice} hingga menjadi bumbu dasar.`,
        "Bentuk, isi, atau bungkus adonan sesuai ciri jajanan.",
        "Goreng, kukus, panggang, atau rebus sampai matang.",
        `Sajikan ${name} dengan saus atau pelengkap khas daerahnya.`
      ];
    }
    return [
      `Bersihkan ${main}, lalu potong sesuai ukuran saji.`,
      `Tumis ${spice} bersama bawang sampai harum dan matang.`,
      `Masukkan ${main} dan ${companion}, aduk sampai bumbu melapisi bahan.`,
      "Tuang air, kaldu, atau santan, lalu masak dengan api sedang sampai matang.",
      `Koreksi rasa, angkat, dan sajikan ${name} selagi hangat.`
    ];
  }

  /* Menyediakan tips praktis yang aman untuk setiap resep. */
  function buildTips(seed) {
    const [name, province, origin, category, main] = seed;
    const baseTips = [
      `Gunakan ${main} yang segar agar rasa ${name} lebih bersih dan kuat.`,
      "Masak bumbu sampai benar-benar harum supaya tidak langu.",
      `Sesuaikan pedas, asin, dan asam dengan kebiasaan makan keluarga.`
    ];
    if (category === "Rendang") baseTips.push("Gunakan api kecil dan aduk berkala agar santan tidak pecah.");
    if (category === "Soto" || category === "Sup") baseTips.push("Rebus kaldu perlahan agar kuah bening dan gurih.");
    if (category === "Kue Tradisional") baseTips.push("Panaskan cetakan lebih dulu agar kue matang merata.");
    if (category === "Seafood" || category === "Ikan") baseTips.push("Jangan memasak ikan terlalu lama agar teksturnya tetap lembut.");
    return baseTips;
  }

  /* Mengubah seed ringkas menjadi objek resep lengkap sesuai kebutuhan website. */
  function buildRecipe(seed, index) {
    const [nama, provinsi, daerahAsal, kategori, main, companion, spice, prep, cook, difficulty, rating] = seed;
    const nutrition = nutritionByCategory[kategori] || nutritionByCategory["Makanan Utama"];
    const adjustedNutrition = nutrition.map((value, i) => value + ((index % 5) - 2) * [12, 1, 1, 2][i]);
    const id = slugify(nama);
    return {
      id,
      nama,
      provinsi,
      daerahAsal,
      kategori,
      deskripsi: `${nama} adalah hidangan khas yang identik dengan ${daerahAsal}, ${provinsi}. Hidangan ini memakai ${main} dan ${spice}, sehingga mencerminkan karakter rasa daerahnya.`,
      sejarahSingkat: `${nama} dikenal luas dalam tradisi kuliner ${provinsi}. Informasi asal-usulnya dirangkum secara hati-hati sebagai hidangan daerah yang hidup dalam kebiasaan makan masyarakat setempat, tanpa klaim tanggal atau tokoh pencipta yang tidak pasti.`,
     gambar: {
  alt: nama,
  src: `assets/images/${slugify(nama)}.jpg`,

  // dipakai oleh images.js
  fallback: "assets/images/placeholder.jpg",
  placeholder: "assets/images/placeholder.jpg",

  gallery: [
    `assets/images/${slugify(nama)}.jpg`,
    `assets/images/${slugify(nama)}.jpg`,
    `assets/images/${slugify(nama)}.jpg`
  ],

  galleryFallback: [
    "assets/images/placeholder.jpg",
    "assets/images/placeholder.jpg",
    "assets/images/placeholder.jpg"
  ],

  style: ""
},
      video: {
        placeholder: true,
        title: `Video placeholder resep ${nama}`,
        src: "assets/videos/placeholder.mp4"
      },
      waktuPersiapan: minutesToText(prep),
      waktuMemasak: minutesToText(cook),
      waktuMemasakMenit: cook,
      totalWaktu: minutesToText(prep + cook),
      tingkatKesulitan: difficulty,
      porsi: 4,
      kalori: Math.max(80, adjustedNutrition[0]),
      protein: Math.max(1, adjustedNutrition[1]),
      lemak: Math.max(1, adjustedNutrition[2]),
      karbohidrat: Math.max(1, adjustedNutrition[3]),
      bahan: ingredientSet(seed),
      langkahMemasak: buildSteps(seed),
      tipsMemasak: buildTips(seed),
      rating,
      kataKunci: [nama, provinsi, daerahAsal, kategori, main, companion, spice].join(" ").toLowerCase(),
      sumberCatatan: referenceNotes
    };
  }

  window.recipeCategories = categories;
  window.recipeReferences = referenceNotes;
  window.recipes = recipeSeeds.map(buildRecipe);
})();

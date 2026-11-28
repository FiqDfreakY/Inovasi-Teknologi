window.SITE_DATA = {
  SERVICES: {
    company: {
      title: 'Company Profile & Website Korporat',
      price: 'Mulai Rp 3.500.000',
      timeline: '14–21 Hari Kerja',
      description: 'Dirancang untuk membangun kredibilitas perusahaan di mata klien B2B, investor, maupun calon mitra. Fokus pada tipografi yang tenang, struktur informasi yang mudah dipindai, serta kecepatan buka halaman yang tinggi.',
      deliverables: [
        'Desain antarmuka kustom responsif untuk desktop, tablet, dan ponsel',
        'Struktur 5–8 halaman inti (Beranda, Tentang, Layanan, Portofolio, Kontak)',
        'Panel CMS ringan untuk memperbarui artikel atau proyek secara mandiri',
        'Konfigurasi SEO on-page dasar, sitemap, dan Google Analytics'
      ],
      stack: 'HTML5 · Tailwind CSS · Next.js / Astro · Headless CMS',
      estType: 'company'
    },
    ecommerce: {
      title: 'Toko Online & Katalog Transaksi Langsung',
      price: 'Mulai Rp 6.500.000',
      timeline: '21–30 Hari Kerja',
      description: 'Bangun kanal penjualan milik sendiri agar merek Anda tidak sepenuhnya bergantung pada algoritma dan potongan komisi marketplace. Alur belanja dibuat ringkas dari halaman produk hingga konfirmasi pembayaran.',
      deliverables: [
        'Katalog produk dengan filter kategori, varian, dan manajemen stok',
        'Keranjang belanja dan checkout cepat tanpa registrasi rumit',
        'Integrasi pembayaran otomatis (QRIS, Virtual Account, E-Wallet)',
        'Kalkulasi ongkos kirim otomatis kurir domestik Indonesia'
      ],
      stack: 'WooCommerce / Next.js · Midtrans / Xendit · RajaOngkir API',
      estType: 'ecommerce'
    },
    landing: {
      title: 'Landing Page Kampanye & Perolehan Prospek',
      price: 'Mulai Rp 2.200.000',
      timeline: '7–10 Hari Kerja',
      description: 'Satu halaman terfokus untuk mendukung iklan berbayar (Google Ads / Meta Ads), peluncuran produk baru, atau pendaftaran acara. Hierarki visual disusun agar pengunjung segera paham penawaran dalam lima detik pertama.',
      deliverables: [
        'Tata letak persuasif berbasis riset alur baca pengunjung mobile',
        'Tombol aksi mengarah ke WhatsApp terformat atau formulir prospek',
        'Pemasangan Meta Pixel, Google Tag Manager, dan pelacakan konversi',
        'Optimasi aset gambar agar skor performa tetap tinggi'
      ],
      stack: 'Static HTML · Tailwind CSS · GTM & Pixel · Core Web Vitals',
      estType: 'landing'
    },
    webapp: {
      title: 'Aplikasi Web & Portal Operasional',
      price: 'Mulai Rp 12.000.000',
      timeline: '30–60 Hari Kerja',
      description: 'Ketika spreadsheet sudah tidak sanggup menampung alur kerja tim, kami merancang aplikasi web kustom seperti sistem reservasi klinik, portal klien, hingga dashboard pemantauan inventaris dan laporan.',
      deliverables: [
        'Analisis alur proses bisnis dan perancangan skema basis data',
        'Sistem autentikasi peran pengguna (admin, staf, klien)',
        'Dashboard interaktif dengan ekspor laporan CSV dan PDF',
        'Dokumentasi teknis dan sesi pelatihan untuk tim internal'
      ],
      stack: 'React / TypeScript · Node.js / Laravel · PostgreSQL · REST API',
      estType: 'webapp'
    }
  },

  PROJECTS: [
    {
      id: 'ruang-karsa',
      title: 'Studio Arsitek Ruang Karsa',
      category: 'Company Profile',
      location: 'Semarang',
      year: '2026',
      image: 'assets/images/ruang-karsa.jpg',
      summary: 'Website arsip proyek arsitektur residensial dengan galeri resolusi tinggi yang tetap ringan di jaringan seluler.',
      challenge: 'Website lama studio memuat gambar terlalu besar hingga 8 detik di ponsel, membuat calon klien menutup halaman sebelum melihat portofolio.',
      solution: 'Kami membangun ulang dengan tata letak editorial minimalis, kompresi gambar adaptif WebP, serta formulir konsultasi proyek terstruktur.',
      result: 'Waktu muat turun dari 8,1 detik menjadi 1,1 detik dengan peningkatan konsultasi 42%.',
      stack: 'Astro · Tailwind CSS · Sanity CMS'
    },
    {
      id: 'pranata-law',
      title: 'Pranata & Rekan Konsultan Hukum',
      category: 'Company Profile',
      location: 'Jakarta',
      year: '2026',
      image: 'assets/images/pranata-law.jpg',
      summary: 'Website profil firma hukum korporat dwibahasa (ID/EN) dengan direktori bidang praktik dan publikasi riset regulasi.',
      challenge: 'Calon klien korporat dan mitra luar negeri kesulitan menelusuri spesialisasi tim pengacara serta mengunduh ringkasan regulasi terbaru.',
      solution: 'Kami menyusun struktur informasi formal yang tenang dengan filter bidang praktik, profil partner, serta modul artikel hukum dwibahasa.',
      result: 'Permintaan konsultasi korporat dari pencarian organik meningkat 53% dalam kuartal pertama.',
      stack: 'Next.js · Tailwind CSS · Multi-Bahasa ID/EN'
    },
    {
      id: 'sinar-baja',
      title: 'PT Sinar Baja Konstruksi',
      category: 'Company Profile',
      location: 'Surabaya',
      year: '2025',
      image: 'assets/images/sinar-baja.jpg',
      summary: 'Portal profil perusahaan kontraktor struktur baja dengan katalog spesifikasi teknis dan daftar proyek industri.',
      challenge: 'Tim pengadaan proyek harus mengirim berkas company profile PDF berukuran besar secara manual setiap kali mengikuti proses tender.',
      solution: 'Kami merancang halaman profil B2B lengkap dengan arsip proyek terverifikasi, tabel spesifikasi material, dan tautan unduh profil ringkas.',
      result: 'Proses pra-kualifikasi vendor lebih cepat dan tim sales menerima 3x lebih banyak permintaan penawaran.',
      stack: 'Next.js · Tailwind CSS · Headless CMS'
    },
    {
      id: 'kopi-tugu',
      title: 'Kopi Tugu Roastery',
      category: 'Toko Online',
      location: 'Yogyakarta',
      year: '2026',
      image: 'assets/images/kopi-tugu.jpg',
      summary: 'Toko online biji kopi sangrai langsung-ke-konsumen dengan pilihan gilingan dan jadwal langganan bulanan.',
      challenge: 'Penjualan sebelumnya hanya mengandalkan pesan manual di chat sehingga admin kewalahan merekap pilihan tingkat sangrai dan ukuran gilingan setiap hari.',
      solution: 'Kami merancang halaman produk yang ringkas dengan pemilih berat, metode seduh, dan pembayaran QRIS otomatis, sehingga pesanan langsung masuk ke daftar produksi.',
      result: 'Waktu rekap pesanan harian turun 65% dan transaksi langsung naik 2,1x dalam 3 bulan.',
      stack: 'Next.js · Tailwind CSS · Midtrans QRIS'
    },
    {
      id: 'karya-kayu',
      title: 'Karya Kayu Jepara Living',
      category: 'Toko Online',
      location: 'Jepara',
      year: '2026',
      image: 'assets/images/karya-kayu.jpg',
      summary: 'Katalog dan toko online furnitur kayu jati kustom dengan pilihan finishing, estimasi ongkir kargo, dan pembayaran DP.',
      challenge: 'Pembeli dari luar Jawa ragu memesan furnitur bernilai tinggi karena tidak ada transparansi dimensi, pilihan warna kayu, dan skema pembayaran bertahap.',
      solution: 'Kami membuat halaman detail produk dengan panduan dimensi lengkap, pemilih finishing kayu, kalkulator kargo, serta sistem pembayaran DP 50%.',
      result: 'Nilai transaksi rata-rata dari website sendiri mencapai Rp 8,4 juta dengan konversi naik 38%.',
      stack: 'WooCommerce · Tailwind CSS · Xendit'
    },
    {
      id: 'sari-botanika',
      title: 'Sari Botanika Skincare',
      category: 'Toko Online',
      location: 'Bandung',
      year: '2025',
      image: 'assets/images/sari-botanika.jpg',
      summary: 'Toko online perawatan kulit berbahan alami dengan panduan jenis kulit, paket bundling, dan checkout satu halaman.',
      challenge: 'Margin penjualan tergerus potongan komisi marketplace sementara pelanggan lama ingin berbelanja paket isi ulang dengan lebih praktis.',
      solution: 'Kami merancang etalase bersih berkecepatan tinggi dengan filter jenis kulit, diskon paket rutin, dan integrasi Virtual Account serta e-wallet.',
      result: '44% pelanggan repeat order kini bertransaksi langsung lewat website resmi merek.',
      stack: 'Next.js · Tailwind CSS · Midtrans · RajaOngkir'
    },
    {
      id: 'klinik-senyum',
      title: 'Klinik Gigi & Estetika Nirmala',
      category: 'Sistem Web',
      location: 'Surabaya',
      year: '2025',
      image: 'assets/images/klinik-nirmala.jpg',
      summary: 'Website profil klinik sekaligus portal reservasi jadwal dokter mandiri untuk tiga cabang.',
      challenge: 'Pasien sering kesulitan mengecek jadwal praktik dokter yang tersedia di luar jam kerja resepsionis, sehingga banyak jadwal kosong tidak terisi.',
      solution: 'Kami mengembangkan tampilan profil yang tenang beserta modul pilih cabang, dokter, dan slot jam kosong yang terhubung ke notifikasi WhatsApp.',
      result: '58% reservasi pasien baru kini dilakukan mandiri lewat website di luar jam operasional.',
      stack: 'React · Laravel API · PostgreSQL'
    },
    {
      id: 'nusantara-cargo',
      title: 'Nusantara Cargo & Logistik',
      category: 'Sistem Web',
      location: 'Semarang',
      year: '2026',
      image: 'assets/images/nusantara-cargo.jpg',
      summary: 'Portal pelacakan resi pengiriman B2B, cek tarif kargo antarkota, dan dashboard manajemen surat jalan internal.',
      challenge: 'Klien korporat terus menghubungi CS lewat telepon untuk menanyakan posisi armada dan status dokumen surat jalan secara manual.',
      solution: 'Kami membangun sistem pelacakan resi real-time dengan pembaruan status dari tim gudang serta rekap invoice otomatis per klien.',
      result: 'Panggilan CS terkait cek status kiriman berkurang 71% dan rekap tagihan bulanan selesai 3x lebih cepat.',
      stack: 'React · Node.js · PostgreSQL · REST API'
    },
    {
      id: 'akademi-lentera',
      title: 'Akademi Bahasa Lentera',
      category: 'Sistem Web',
      location: 'Yogyakarta',
      year: '2026',
      image: 'assets/images/akademi-lentera.jpg',
      summary: 'Sistem pendaftaran siswa, tes penempatan level daring, jadwal kelas, dan portal materi belajar.',
      challenge: 'Pendaftaran kelas baru masih menggunakan formulir terpisah dan rekap spreadsheet manual yang rawan bentrok jadwal pengajar.',
      solution: 'Kami merancang portal terpadu mulai dari tes penempatan otomatis, pemilihan jadwal kelas tersedia, pembayaran otomatis, hingga presensi pengajar.',
      result: 'Kapasitas pengelolaan kelas meningkat 2x lipat tanpa menambah staf administrasi.',
      stack: 'React · TypeScript · Laravel · PostgreSQL'
    }
  ],

  EST_BASE: {
    landing: { label: 'Landing Page', min: 2200000, max: 2900000, daysMin: 7, daysMax: 10 },
    company: { label: 'Company Profile', min: 3500000, max: 4600000, daysMin: 14, daysMax: 21 },
    ecommerce: { label: 'Toko Online', min: 6500000, max: 8500000, daysMin: 21, daysMax: 30 },
    webapp: { label: 'Aplikasi Web', min: 12000000, max: 16500000, daysMin: 30, daysMax: 50 }
  },

  EST_PAGES: {
    small: { label: '1–3 Halaman', add: 0, days: 0 },
    medium: { label: '4–8 Halaman', add: 600000, days: 3 },
    large: { label: '9–15 Halaman', add: 1500000, days: 7 },
    custom: { label: '15+ / Kustom', add: 2800000, days: 12 }
  },

  EST_ADDONS: {
    cms: { label: 'CMS Kelola Konten', price: 900000, days: 3 },
    seo: { label: 'SEO Dasar & Analitik', price: 600000, days: 1 },
    wa: { label: 'WhatsApp & Lead Form', price: 450000, days: 1 },
    lang: { label: 'Multi-Bahasa (ID/EN)', price: 1200000, days: 4 },
    payment: { label: 'Payment Gateway', price: 1800000, days: 5 },
    hosting: { label: 'Domain + Hosting 1 Thn', price: 850000, days: 0 }
  }
};


const FALLBACK_POLICIES = [
  {
    id: 'lebar-trotoar',
    title: 'Pelebaran Trotoar & Bollard',
    category: 'Tata Ruang',
    cost: 18,
    upkeep: 1,
    income: 0,
    effects: { kas: -18, trust: 10, environment: 6 },
    ethics: { utilitarian: 4, justice: 10, transparency: 2, sustainability: 6 },
    visualTag: 'sidewalk',
    advisorNote: 'Trotoar ramah disabilitas & bollard besi melindungi pejalan kaki dari motor yang naik ke jalur paving.',
    description: 'Memperlebar koridor pejalan kaki depan gerbang kampus dan pasar lengkap dengan bollard pengaman serta jalur pemandu tunanetra.'
  },
  {
    id: 'zona-pkl',
    title: 'Sentra & Zona PKL Resmi',
    category: 'Ekonomi Rakyat',
    cost: 22,
    upkeep: 2,
    income: 6,
    effects: { kas: -22, trust: 14, environment: -2 },
    ethics: { utilitarian: 6, justice: 14, transparency: 4, sustainability: 2 },
    visualTag: 'pkl_zone',
    advisorNote: 'Memberi lapak resmi bermarka dan air bersih membuat PKL tetap berjualan tanpa memakan trotoar!',
    description: 'Membangun tenda binaan teratur di bahu jalan resmi lengkap dengan instalasi air bersih dan retribusi mikro yang sah.'
  },
  {
    id: 'bay-ojol',
    title: 'Teluk (Bay) Ojol & Angkot',
    category: 'Transportasi',
    cost: 20,
    upkeep: 1,
    income: 3,
    effects: { kas: -20, trust: 10, environment: 4 },
    ethics: { utilitarian: 10, justice: 6, transparency: 2, sustainability: 4 },
    visualTag: 'ojol_bay',
    advisorNote: 'Ceruk pemberhentian khusus mengurai kemacetan depan gerbang tanpa mematikan orderan pengemudi.',
    description: 'Membangun teluk khusus naik-turun penumpang di luar badan jalan utama agar arus lalu lintas tetap mengalir.'
  },
  {
    id: 'geofencing-app',
    title: 'Geofencing Titik Jemput',
    category: 'Transportasi',
    cost: 12,
    upkeep: 0,
    income: 2,
    effects: { kas: -12, trust: 6, environment: 5 },
    ethics: { utilitarian: 10, justice: 4, transparency: 6, sustainability: 4 },
    visualTag: 'geofence',
    advisorNote: 'Kerja sama dengan aplikator mengunci titik jemput 60 meter dari gerbang. Efisien dan modern!',
    description: 'Integrasi zona jemput digital dengan perusahaan aplikasi transportasi agar pengemudi dan penumpang berkumpul di titik aman.'
  },
  {
    id: 'taman-kota',
    title: 'Taman Kota & Jalur Sepeda',
    category: 'Lingkungan',
    cost: 20,
    upkeep: 2,
    income: 0,
    effects: { kas: -20, trust: 10, environment: 16 },
    ethics: { utilitarian: 6, justice: 6, transparency: 2, sustainability: 16 },
    visualTag: 'park',
    advisorNote: 'Pohon rindang dan ruang terbuka hijau menurunkan suhu jalan sekaligus menyehatkan warga.',
    description: 'Menghijaukan tepi sungai dengan taman bermain, serapan air hujan, dan lajur sepeda terproteksi.'
  },
  {
    id: 'ipal-surya',
    title: 'IPAL Limbah & Panel Surya',
    category: 'Lingkungan',
    cost: 26,
    upkeep: 2,
    income: 2,
    effects: { kas: -26, trust: 6, environment: 20 },
    ethics: { utilitarian: 6, justice: 4, transparency: 6, sustainability: 18 },
    visualTag: 'solar_ipal',
    advisorNote: 'Investasi mahal di awal, namun menyaring asap pabrik dan menghemat listrik gedung balai kota.',
    description: 'Pembangunan instalasi pengolahan air limbah terpadu dan atap panel surya untuk fasilitas publik.'
  },
  {
    id: 'zona-industri',
    title: 'Izin Zona Pabrik Tekstil',
    category: 'Ekonomi Fiskal',
    cost: 10,
    upkeep: 0,
    income: 12,
    effects: { kas: 16, trust: -4, environment: -16 },
    ethics: { utilitarian: 8, justice: -4, transparency: -4, sustainability: -14 },
    visualTag: 'factory',
    advisorNote: 'Kas kota langsung terisi pajak industri! Tapi awas, asap dan limbahnya bisa merusak lingkungan.',
    description: 'Membuka kawasan industri ringan di pinggiran distrik untuk menyerap tenaga kerja dan mendongkrak PAD.'
  },
  {
    id: 'portal-apbd',
    title: 'Portal APBD & Audit Warga',
    category: 'Tata Kelola',
    cost: 10,
    upkeep: 1,
    income: 2,
    effects: { kas: -10, trust: 12, environment: 2 },
    ethics: { utilitarian: 4, justice: 6, transparency: 18, sustainability: 2 },
    visualTag: 'audit_board',
    advisorNote: 'Papan transparansi anggaran di alun-alun menutup celah pungli dan menumbuhkan kepercayaan warga.',
    description: 'Membuka seluruh kontrak pengadaan kota secara real-time melalui papan publik digital dan forum audit warga.'
  },
  {
    id: 'klinik-warga',
    title: 'Klinik Kesehatan Pekerja',
    category: 'Sosial',
    cost: 18,
    upkeep: 2,
    income: 0,
    effects: { kas: -18, trust: 14, environment: 4 },
    ethics: { utilitarian: 8, justice: 12, transparency: 4, sustainability: 6 },
    visualTag: 'clinic',
    advisorNote: 'Layanan kesehatan terjangkau untuk buruh, PKL, dan ojol sangat meningkatkan moral warga.',
    description: 'Mendirikan pos kesehatan distrik dengan pemeriksaan pernapasan dan layanan dasar bersubsidi.'
  },
  {
    id: 'tertib-keras',
    title: 'Operasi Sterilisasi Tanpa Relokasi',
    category: 'Penertiban',
    cost: 4,
    upkeep: 0,
    income: 4,
    effects: { kas: -4, trust: -16, environment: 2 },
    ethics: { utilitarian: 2, justice: -18, transparency: -6, sustainability: 0 },
    visualTag: 'crackdown',
    advisorNote: 'Murah dan cepat mengosongkan trotoar, namun warga kecil kehilangan nafkah dan berpotensi protes!',
    description: 'Menurunkan tim penertiban untuk membongkar seluruh lapak dan titik tunggu tanpa menyediakan lokasi pengganti.'
  }
];

const FALLBACK_STORIES = [
  {
    id: 's-pkl-trotoar',
    title: 'Benturan di Trotoar Depan Kampus',
    sender: 'Nadia & Bu Ratna',
    senderRole: 'Perwakilan Mahasiswa & PKL',
    portraitType: 'vendor',
    category: 'TATA RUANG',
    minMonth: 1,
    maxMonth: 3,
    prompt: 'Pak/Bu Wali Kota, pagi ini trotoar depan gerbang kampus penuh gerobak sarapan hingga mahasiswa dan lansia terpaksa turun berjalan di aspal jalan raya.',
    choices: [
      {
        label: 'Beri marka zona PKL sementara + jalur aman 1,5m',
        cost: 10,
        effects: { kas: -10, trust: 10, environment: 2 },
        ethics: { utilitarian: 6, justice: 10, transparency: 4, sustainability: 2 },
        advisorMood: 'happy',
        advisorReply: 'Kompromi yang bijak! Pejalan kaki tetap punya jalur aman, dan Bu Ratna masih bisa berjualan pagi.',
        outcomeText: 'Garis batas kuning dicat di trotoar; PKL tertata satu baris dan pejalan kaki kembali melintas.'
      },
      {
        label: 'Gusur paksa semua gerobak demi kelancaran total',
        cost: 3,
        effects: { kas: -3, trust: -14, environment: 0 },
        ethics: { utilitarian: 4, justice: -15, transparency: -4, sustainability: 0 },
        advisorMood: 'worried',
        advisorReply: 'Trotoar memang langsung bersih, tapi belasan keluarga kehilangan penghasilan hari ini. Warga mulai geram.',
        outcomeText: 'Petugas menyita meja lapak tanpa relokasi. Pedagang memprotes keras di depan pagar balai kota.'
      },
      {
        label: 'Bentuk forum mediasi PKL-Kampus & sewa lahan kosong',
        cost: 18,
        effects: { kas: -18, trust: 14, environment: 4 },
        ethics: { utilitarian: 8, justice: 14, transparency: 8, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Anggaran cukup terkuras, namun dialog terbuka menghasilkan solusi permanen yang adil bagi semua!',
        outcomeText: 'Kesepakatan tertulis ditandatangani; PKL pindah ke halaman kantin samping gerbang.'
      }
    ]
  },
  {
    id: 's-ojol-macet',
    title: 'Antrean Ojol & Angkot Mengunci Jalan',
    sender: 'Bang Rizky',
    senderRole: 'Koordinator Ojek Daring & Angkot',
    portraitType: 'driver',
    category: 'TRANSPORTASI',
    minMonth: 1,
    maxMonth: 4,
    prompt: 'Jam pulang kuliah memicu antrean ojol dan angkot di mulut gerbang. Pengendara mobil membunyikan klakson panjang, sementara driver butuh lokasi jemput dekat.',
    choices: [
      {
        label: 'Pasang CCTV tilang & denda berhenti Rp 250rb',
        cost: 6,
        effects: { kas: 8, trust: -10, environment: 2 },
        ethics: { utilitarian: 6, justice: -10, transparency: 0, sustainability: 2 },
        advisorMood: 'worried',
        advisorReply: 'Kas kota bertambah dari denda, tapi banyak driver dibatalkan orderannya dan mengeluh tidak punya tempat mangkal.',
        outcomeText: 'Arus kendaraan lebih cepat, namun pendapatan pengemudi turun drastis dan memicu petisi online.'
      },
      {
        label: 'Terapkan relawan pengatur + halte bay sementara',
        cost: 12,
        effects: { kas: -12, trust: 8, environment: 3 },
        ethics: { utilitarian: 10, justice: 8, transparency: 4, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Pengaturan titik tunggu bertahap berhasil menurunkan kemacetan tanpa memusuhi para pengemudi.',
        outcomeText: 'Antrean ojol bergeser tertib ke bahu jalan sejauh 50 meter dengan petugas pengarah.'
      },
      {
        label: 'Negosiasi zona jemput gratis dengan pengelola aplikasi',
        cost: 8,
        effects: { kas: -8, trust: 7, environment: 6 },
        ethics: { utilitarian: 9, justice: 6, transparency: 8, sustainability: 6 },
        advisorMood: 'happy',
        advisorReply: 'Langkah cerdas! Korporasi aplikasi ikut menanggung tanggung jawab penataan titik jemput.',
        outcomeText: 'Titik pin di aplikasi otomatis mengarahkan penumpang ke zona aman.'
      }
    ]
  },
  {
    id: 's-lobi-pabrik',
    title: 'Proposal Investasi Pabrik Tanpa Amdal Lengkap',
    sender: 'Direktur PT Tekstil Jaya',
    senderRole: 'Investor Kawasan',
    portraitType: 'investor',
    category: 'ETIKA & EKONOMI',
    minMonth: 2,
    maxMonth: 6,
    prompt: 'Pengusaha menawarkan dana segar Rp 32 Jt untuk kas kota dan 200 lowongan kerja jika izin pabrik disetujui pekan ini—namun dokumen filter limbahnya belum diuji publik.',
    choices: [
      {
        label: 'Terima cepat demi mengisi kas kota & lapangan kerja',
        cost: 0,
        effects: { kas: 32, trust: -8, environment: -18 },
        ethics: { utilitarian: 6, justice: -6, transparency: -16, sustainability: -18 },
        advisorMood: 'angry',
        advisorReply: 'Waduh! Kas kita memang penuh, tapi meloloskan izin tanpa Amdal mencederai transparansi dan meracuni sungai!',
        outcomeText: 'Pabrik langsung dibangun cepat; warga hilir mulai mengeluhkan bau menyengat dan limbah keruh.'
      },
      {
        label: 'Tunda izin & wajibkan uji Amdal terbuka bersama warga',
        cost: 5,
        effects: { kas: -5, trust: 12, environment: 8 },
        ethics: { utilitarian: 4, justice: 8, transparency: 16, sustainability: 12 },
        advisorMood: 'happy',
        advisorReply: 'Keputusan berintegritas! Investor mungkin kesal, tetapi warga tahu Anda tidak bisa dibeli.',
        outcomeText: 'Konsultasi publik digelar di balai kota; standar filter limbah ketat diwajibkan sebelum operasi.'
      },
      {
        label: 'Izinkan bersyarat dengan dana jaminan lingkungan Rp 15 Jt',
        cost: 0,
        effects: { kas: 16, trust: 2, environment: -6 },
        ethics: { utilitarian: 8, justice: 2, transparency: 4, sustainability: -2 },
        advisorMood: 'neutral',
        advisorReply: 'Jalan tengah yang hati-hati. Dana masuk sebagian, namun kita harus rajin mengawasi cerobong asapnya.',
        outcomeText: 'Pabrik beroperasi dalam skala terbatas dengan inspeksi bulanan Dinas Lingkungan.'
      }
    ]
  },
  {
    id: 's-tender-jalan',
    title: 'Dugaan Mark-Up Tender Proyek Drainase',
    sender: 'Inspektorat Daerah',
    senderRole: 'Tim Pengawas Internal',
    portraitType: 'inspector',
    category: 'TRANSPARANSI',
    minMonth: 3,
    maxMonth: 8,
    prompt: 'Ditemukan kejanggalan harga material paving dan saluran air sebesar Rp 14 Jt yang melibatkan kontraktor rekanan pejabat lama. Menutup kasus ini menjaga proyek tetap cepat.',
    choices: [
      {
        label: 'Buka audit publik, batalkan tender curang & sita selisih',
        cost: 4,
        effects: { kas: 10, trust: 14, environment: 2 },
        ethics: { utilitarian: 6, justice: 8, transparency: 18, sustainability: 2 },
        advisorMood: 'happy',
        advisorReply: 'Luar biasa! Uang rakyat terselamatkan dan warga melihat pemerintahan Anda bersih dari kolusi.',
        outcomeText: 'Tender diulang lewat e-katalog terbuka; kepercayaan publik melonjak tajam.'
      },
      {
        label: 'Tegur diam-diam asal pekerjaan selesai tepat waktu',
        cost: 0,
        effects: { kas: -8, trust: -10, environment: -2 },
        ethics: { utilitarian: 2, justice: -6, transparency: -16, sustainability: -2 },
        advisorMood: 'angry',
        advisorReply: 'Bahaya sekali! Kabar kompromi diam-diam ini sudah bocor ke media lokal dan merusak reputasi Anda.',
        outcomeText: 'Proyek selesai, namun kualitas aspal tipis dan jurnalis kota menyorot lemahnya pengawasan.'
      },
      {
        label: 'Wajibkan kontraktor ganti rugi & tambah pohon koridor',
        cost: 0,
        effects: { kas: 4, trust: 5, environment: 6 },
        ethics: { utilitarian: 6, justice: 4, transparency: 6, sustainability: 6 },
        advisorMood: 'neutral',
        advisorReply: 'Sanksi administratif cukup efektif menyelamatkan anggaran tanpa menghentikan pembangunan drainase.',
        outcomeText: 'Kontraktor mengembalikan selisih anggaran dan menanam 40 pohon peneduh.'
      }
    ]
  },
  {
    id: 's-banjir-hujan',
    title: 'Hujan Deras & Banjir Saluran Pasar',
    sender: 'Tim BPBD Kota',
    senderRole: 'Posko Kebencanaan',
    portraitType: 'worker',
    category: 'LINGKUNGAN',
    minMonth: 4,
    maxMonth: 10,
    prompt: 'Curah hujan tinggi merendam koridor pasar setinggi 40 cm akibat sampah plastik menyumbat selokan dan minimnya area resapan air.',
    choices: [
      {
        label: 'Kerahkan tim darurat, keruk drainase & buat biopori',
        cost: 16,
        effects: { kas: -16, trust: 10, environment: 12 },
        ethics: { utilitarian: 8, justice: 8, transparency: 4, sustainability: 14 },
        advisorMood: 'happy',
        advisorReply: 'Respon cepat menyelamatkan stok dagangan warga sekaligus memperbaiki resapan untuk bulan depan!',
        outcomeText: 'Air surut dalam 3 jam; lubang biopori dan saringan sampah terpasang di sepanjang pasar.'
      },
      {
        label: 'Sewa pompa penyedot seadanya agar anggaran hemat',
        cost: 6,
        effects: { kas: -6, trust: -6, environment: -6 },
        ethics: { utilitarian: 2, justice: -4, transparency: 0, sustainability: -8 },
        advisorMood: 'worried',
        advisorReply: 'Air memang terpompa ke sungai, tapi sampah ikut hanyut dan warga kesal karena solusi hanya sementara.',
        outcomeText: 'Genangan baru surut malam hari; sebagian dagangan basah dan sungai makin keruh.'
      },
      {
        label: 'Kerja bakti warga + insentif bank sampah distrik',
        cost: 10,
        effects: { kas: -10, trust: 8, environment: 10 },
        ethics: { utilitarian: 7, justice: 8, transparency: 6, sustainability: 12 },
        advisorMood: 'happy',
        advisorReply: 'Gotong royong warga luar biasa! Bank sampah membuat kesadaran lingkungan meningkat drastis.',
        outcomeText: 'Warga dan PKL membersihkan selokan bersama; sampah plastik ditukar voucher kebutuhan pokok.'
      }
    ]
  },
  {
    id: 's-krisis-kas',
    title: 'Peringatan Defisit Kas Balai Kota',
    sender: 'Bendahara Daerah',
    senderRole: 'Badan Keuangan Kota',
    portraitType: 'advisor',
    category: 'KRISIS FISKAL',
    trigger: { maxKas: 30 },
    prompt: 'Saldo kas kota menipis kritis! Gaji petugas kebersihan dan perawatan lampu jalan bulan ini terancam tertunda jika tidak segera ada penyesuaian.',
    choices: [
      {
        label: 'Terbitkan obligasi proyek hijau & potong tunjangan pejabat',
        cost: 0,
        effects: { kas: 24, trust: 8, environment: 4 },
        ethics: { utilitarian: 6, justice: 10, transparency: 12, sustainability: 6 },
        advisorMood: 'happy',
        advisorReply: 'Teladan yang luar biasa! Pemotongan tunjangan pejabat demi gaji petugas kebersihan dipuji seluruh kota.',
        outcomeText: 'Kas pulih sementara dan publik menghargai pengorbanan birokrasi.'
      },
      {
        label: 'Naikkan retribusi pasar & tarif parkir 2x lipat',
        cost: 0,
        effects: { kas: 28, trust: -14, environment: 0 },
        ethics: { utilitarian: 6, justice: -14, transparency: -4, sustainability: 0 },
        advisorMood: 'worried',
        advisorReply: 'Kas memang terisi cepat, tetapi pedagang kecil dan pengendara merasa diperas di saat sulit.',
        outcomeText: 'Pemasukan naik drastis namun terjadi boikot bayar parkir di sejumlah titik.'
      },
      {
        label: 'Lelang aset kendaraan dinas tua yang mangkrak',
        cost: 0,
        effects: { kas: 18, trust: 6, environment: 2 },
        ethics: { utilitarian: 8, justice: 4, transparency: 10, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Efisiensi aset yang cerdas dan terbuka!',
        outcomeText: 'Lelang terbuka menghasilkan dana segar tanpa membebani warga.'
      }
    ]
  },
  {
    id: 's-krisis-demo',
    title: 'Unjuk Rasa Warga di Halaman Balai Kota',
    sender: 'Koordinator Aliansi Warga',
    senderRole: 'Forum Peduli Kota',
    portraitType: 'protester',
    category: 'KRISIS SOSIAL',
    trigger: { maxTrust: 35 },
    prompt: 'Ratusan warga, PKL, dan pengemudi berkumpul membawa spanduk menuntut dialog langsung karena kebijakan sebelumnya dianggap tidak adil dan tertutup.',
    choices: [
      {
        label: 'Temui massa di podium terbuka & beri kompensasi sosial',
        cost: 16,
        effects: { kas: -16, trust: 20, environment: 0 },
        ethics: { utilitarian: 6, justice: 16, transparency: 12, sustainability: 0 },
        advisorMood: 'happy',
        advisorReply: 'Keberanian menemui warga langsung meredakan ketegangan! Kepercayaan publik kembali pulih.',
        outcomeText: 'Dialog terbuka berlangsung kondusif; tim rekonsiliasi warga dibentuk.'
      },
      {
        label: 'Kerahkan barikade pengamanan & bubarkan kerumunan',
        cost: 8,
        effects: { kas: -8, trust: -18, environment: 0 },
        ethics: { utilitarian: -4, justice: -18, transparency: -12, sustainability: 0 },
        advisorMood: 'angry',
        advisorReply: 'Ini bumerang besar! Tindakan represif memicu gelombang protes lebih luas dan ancaman pemakzulan!',
        outcomeText: 'Bentrokan kecil terjadi; tagar protes terhadap Wali Kota menjadi sorotan utama.'
      },
      {
        label: 'Buka kanal aduan digital & undang 10 perwakilan ke aula',
        cost: 6,
        effects: { kas: -6, trust: 12, environment: 2 },
        ethics: { utilitarian: 8, justice: 8, transparency: 10, sustainability: 2 },
        advisorMood: 'neutral',
        advisorReply: 'Pertemuan tertutup sebagian meredam amarah, meski warga tetap menagih bukti nyata bulan depan.',
        outcomeText: 'Perwakilan warga menyerahkan daftar tuntutan resmi untuk ditindaklanjuti.'
      }
    ]
  },
  {
    id: 's-krisis-asap',
    title: 'Peringatan Kabut Asap & Kualitas Udara Buruk',
    sender: 'Dr. Sari',
    senderRole: 'Kepala Puskesmas Kota',
    portraitType: 'doctor',
    category: 'KRISIS EKOLOGI',
    trigger: { maxEnv: 35 },
    prompt: 'Indeks udara memburuk! Kasus batuk dan sesak napas anak sekolah meningkat akibat emisi kendaraan macet dan polusi industri yang menumpuk.',
    choices: [
      {
        label: 'Terapkan hari bebas kendaraan + pembagian masker & filter',
        cost: 16,
        effects: { kas: -16, trust: 10, environment: 20 },
        ethics: { utilitarian: 8, justice: 10, transparency: 4, sustainability: 18 },
        advisorMood: 'happy',
        advisorReply: 'Langit mulai cerah kembali! Warga merasa kesehatannya benar-benar dilindungi.',
        outcomeText: 'Polusi turun tajam dalam dua pekan dan posko kesehatan melayani ratusan warga.'
      },
      {
        label: 'Denda pabrik pencemar & wajibkan kerja malam sementara',
        cost: 4,
        effects: { kas: 10, trust: 4, environment: 12 },
        ethics: { utilitarian: 6, justice: 4, transparency: 6, sustainability: 12 },
        advisorMood: 'neutral',
        advisorReply: 'Langkah tegas yang mengisi kas denda sekaligus menekan polusi, meski pengusaha mulai mengeluh.',
        outcomeText: 'Dua cerobong pabrik disegel sementara hingga memenuhi ambang batas emisi.'
      },
      {
        label: 'Imbau warga kurangi keluar rumah tanpa intervensi industri',
        cost: 0,
        effects: { kas: 0, trust: -12, environment: -8 },
        ethics: { utilitarian: -6, justice: -10, transparency: -6, sustainability: -14 },
        advisorMood: 'angry',
        advisorReply: 'Mengimbau tanpa tindakan nyata tidak membersihkan udara! Kesehatan warga terus memburuk.',
        outcomeText: 'Kabut asap bertahan; orang tua siswa memprotes kelambanan pemerintah kota.'
      }
    ]
  },
  {
    id: 's-disabilitas',
    title: 'Petisi Akses Ramah Disabilitas & Lansia',
    sender: 'Pak Hendra',
    senderRole: 'Komunitas Lansia & Disabilitas',
    portraitType: 'elder',
    category: 'KEADILAN SOSIAL',
    minMonth: 4,
    maxMonth: 11,
    prompt: 'Banyak trotoar masih memiliki tangga curam, tiang listrik di tengah jalur, dan tidak adanya guiding block bagi penyandang tunanetra.',
    choices: [
      {
        label: 'Renovasi total ramp kursi roda & guiding block koridor',
        cost: 16,
        effects: { kas: -16, trust: 12, environment: 4 },
        ethics: { utilitarian: 6, justice: 18, transparency: 4, sustainability: 6 },
        advisorMood: 'happy',
        advisorReply: 'Etika kepedulian yang nyata! Kota yang ramah bagi lansia dan disabilitas berarti ramah bagi semua.',
        outcomeText: 'Seluruh persimpangan utama kini memiliki bidang miring dan ubin pemandu kuning.'
      },
      {
        label: 'Perbaiki 2 titik prioritas depan rumah sakit & kampus saja',
        cost: 8,
        effects: { kas: -8, trust: 5, environment: 2 },
        ethics: { utilitarian: 6, justice: 6, transparency: 2, sustainability: 2 },
        advisorMood: 'neutral',
        advisorReply: 'Langkah bertahap yang hemat anggaran, meski kawasan lain masih menunggu giliran.',
        outcomeText: 'Dua titik akses prioritas rampung dengan standar keselamatan.'
      },
      {
        label: 'Tunda ke tahun anggaran berikutnya demi proyek jalan aspal',
        cost: 0,
        effects: { kas: 0, trust: -10, environment: 0 },
        ethics: { utilitarian: 2, justice: -14, transparency: -2, sustainability: -2 },
        advisorMood: 'worried',
        advisorReply: 'Kelompok rentan kembali terpinggirkan dari ruang kota.',
        outcomeText: 'Komunitas disabilitas kecewa dan menyurati ombudsman daerah.'
      }
    ]
  },
  {
    id: 's-pasar-digital',
    title: 'Program Digitalisasi & Koperasi Pasar Rakyat',
    sender: 'Ketua Koperasi Pasar',
    senderRole: 'Paguyuban Pedagang Lokal',
    portraitType: 'vendor',
    category: 'EKONOMI RAKYAT',
    minMonth: 5,
    maxMonth: 12,
    prompt: 'Pedagang tradisional kalah bersaing dengan toko ritel modern. Koperasi mengusulkan pelatihan QRIS, kios bersih, dan bebas pungutan liar.',
    choices: [
      {
        label: 'Danai revitalisasi kios bersih + sistem pembayaran QRIS',
        cost: 15,
        effects: { kas: -15, trust: 12, environment: 4 },
        ethics: { utilitarian: 10, justice: 12, transparency: 8, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Ekonomi rakyat bangkit dan transaksi kini tercatat rapi tanpa pungutan liar!',
        outcomeText: 'Pasar rakyat kembali ramai dikunjungi mahasiswa dan warga sekitar.'
      },
      {
        label: 'Berikan izin minimarket waralaba besar menggantikan kios',
        cost: 0,
        effects: { kas: 20, trust: -12, environment: -2 },
        ethics: { utilitarian: 6, justice: -14, transparency: -6, sustainability: -4 },
        advisorMood: 'worried',
        advisorReply: 'Pajak waralaba memang masuk cepat, tapi puluhan pedagang kecil tersingkir dari lingkungan sendiri.',
        outcomeText: 'Ritel modern berdiri megah sementara kios tradisional tutup satu per satu.'
      },
      {
        label: 'Berikan subsidi bunga ringan tanpa renovasi fisik',
        cost: 8,
        effects: { kas: -8, trust: 6, environment: 0 },
        ethics: { utilitarian: 6, justice: 8, transparency: 4, sustainability: 0 },
        advisorMood: 'neutral',
        advisorReply: 'Bantuan modal membantu perputaran usaha, meski wajah pasar masih perlu dibenahi.',
        outcomeText: 'Sebanyak 40 pedagang mendapat pinjaman modal bergulir.'
      }
    ]
  },
  {
    id: 's-energi-lampu',
    title: 'Modernisasi Penerangan Jalan & Keamanan Malam',
    sender: 'Kepala Dishub',
    senderRole: 'Dinas Perhubungan & Penerangan',
    portraitType: 'worker',
    category: 'INFRASTRUKTUR',
    minMonth: 6,
    maxMonth: 12,
    prompt: 'Banyak ruas jalan gelap di malam hari memicu kecelakaan dan kerawanan kriminal, sementara tagihan listrik lampu merkuri lama membengkak.',
    choices: [
      {
        label: 'Pasang lampu jalan LED Tenaga Surya di seluruh koridor',
        cost: 18,
        effects: { kas: -18, trust: 10, environment: 12 },
        ethics: { utilitarian: 10, justice: 6, transparency: 4, sustainability: 14 },
        advisorMood: 'happy',
        advisorReply: 'Koridor terang benderang, aman di malam hari, dan tagihan listrik kota turun di bulan berikutnya!',
        outcomeText: 'Lampu surya menyala terang; aktivitas malam warga berjalan aman.'
      },
      {
        label: 'Perbaiki lampu rusak saja dengan bohlam konvensional',
        cost: 7,
        effects: { kas: -7, trust: 3, environment: -3 },
        ethics: { utilitarian: 4, justice: 2, transparency: 2, sustainability: -4 },
        advisorMood: 'neutral',
        advisorReply: 'Hemat di awal, namun tagihan listrik dan emisi tetap tinggi.',
        outcomeText: 'Titik gelap utama kembali menyala meski pemakaian daya masih boros.'
      },
      {
        label: 'Serahkan pengelolaan ke iklan reklame swasta komersial',
        cost: 0,
        effects: { kas: 10, trust: -4, environment: -4 },
        ethics: { utilitarian: 4, justice: -2, transparency: -6, sustainability: -4 },
        advisorMood: 'worried',
        advisorReply: 'Kas dapat pemasukan iklan, tapi papan reklame raksasa mulai mengganggu pemandangan dan trotoar.',
        outcomeText: 'Penerangan dipasang bersamaan dengan baliho komersial besar di tepi jalan.'
      }
    ]
  },
  {
    id: 's-evaluasi-akhir',
    title: 'Musyawarah Warga Akhir Tahun Jabatan',
    sender: 'Dewan Kota & Warga',
    senderRole: 'Forum Musrenbang Terbuka',
    portraitType: 'elder',
    category: 'AKUNTABILITAS',
    minMonth: 11,
    maxMonth: 12,
    prompt: 'Menjelang akhir masa jabatan 12 bulan, masyarakat menanti laporan pertanggungjawaban terbuka atas seluruh kebijakan dan anggaran yang Anda jalankan.',
    choices: [
      {
        label: 'Publikasikan laporan kinerja jujur termasuk kekurangannya',
        cost: 5,
        effects: { kas: -5, trust: 12, environment: 2 },
        ethics: { utilitarian: 6, justice: 6, transparency: 18, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Kejujuran di akhir jabatan adalah mahkota kepemimpinan etis! Warga mengapresiasi keterbukaan Anda.',
        outcomeText: 'Audit kinerja tahunan diserahkan terbuka ke publik dan pers.'
      },
      {
        label: 'Gelar festival seremonial perayaan keberhasilan kota',
        cost: 14,
        effects: { kas: -14, trust: 8, environment: -4 },
        ethics: { utilitarian: 4, justice: 0, transparency: -8, sustainability: -4 },
        advisorMood: 'neutral',
        advisorReply: 'Warga terhibur oleh panggung rakyat, namun pengamat menyorot kurangnya evaluasi substantif.',
        outcomeText: 'Festival kota meriah digelar di alun-alun balai kota.'
      },
      {
        label: 'Realokasi sisa dana festival untuk dana abadi beasiswa & PKL',
        cost: 10,
        effects: { kas: -10, trust: 14, environment: 4 },
        ethics: { utilitarian: 10, justice: 14, transparency: 8, sustainability: 6 },
        advisorMood: 'happy',
        advisorReply: 'Penutup masa jabatan yang sangat mulia dan berdampak langsung bagi warga kecil!',
        outcomeText: 'Dana abadi bantuan pendidikan anak pekerja informal resmi diluncurkan.'
      }
    ]
  },
  {
    id: 's-angkutan-kampus',
    title: 'Usulan Bus Listrik Gratis Koridor Kampus-Pasar',
    sender: 'BEM & Karang Taruna',
    senderRole: 'Koalisi Mobilitas Muda',
    portraitType: 'student',
    category: 'TRANSPORTASI',
    minMonth: 3,
    maxMonth: 9,
    prompt: 'Mahasiswa dan pekerja mengusulkan angkutan pengumpan ramah lingkungan untuk mengurangi motor pribadi, namun sopir angkot khawatir kehilangan penumpang.',
    choices: [
      {
        label: 'Integrasikan sopir angkot jadi operator bus listrik bergaji',
        cost: 20,
        effects: { kas: -20, trust: 12, environment: 12 },
        ethics: { utilitarian: 10, justice: 12, transparency: 4, sustainability: 12 },
        advisorMood: 'happy',
        advisorReply: 'Solusi transisi adil! Emisi berkurang dan sopir angkot tetap punya penghasilan pasti.',
        outcomeText: 'Koperasi sopir angkot resmi mengoperasikan rute pengumpan bersih.'
      },
      {
        label: 'Luncurkan bus swasta tanpa melibatkan paguyuban angkot',
        cost: 10,
        effects: { kas: -10, trust: -8, environment: 8 },
        ethics: { utilitarian: 8, justice: -12, transparency: -2, sustainability: 8 },
        advisorMood: 'worried',
        advisorReply: 'Udara memang lebih bersih, tetapi sopir angkot melakukan mogok kerja karena merasa disingkirkan.',
        outcomeText: 'Bus baru beroperasi di tengah aksi mogok angkot selama dua hari.'
      },
      {
        label: 'Subsidi uji emisi & peremajaan angkot yang sudah ada',
        cost: 12,
        effects: { kas: -12, trust: 8, environment: 6 },
        ethics: { utilitarian: 6, justice: 8, transparency: 4, sustainability: 6 },
        advisorMood: 'neutral',
        advisorReply: 'Lebih ekonomis dan merangkul sopir eksisting, walau dampaknya bertahap.',
        outcomeText: 'Belasan angkot lama menjalani servis mesin dan uji emisi gratis.'
      }
    ]
  },
  {
    id: 's-sungai-sampah',
    title: 'Penumpukan Limbah Rumah Tangga di Bantaran Sungai',
    sender: 'Komunitas Peduli Sungai',
    senderRole: 'Relawan Lingkungan',
    portraitType: 'doctor',
    category: 'LINGKUNGAN',
    minMonth: 5,
    maxMonth: 11,
    prompt: 'Tumpukan sampah organik dan plastik mulai mencemari sungai kota. Warga bantaran kesulitan akses tempat pembuangan sementara yang layak.',
    choices: [
      {
        label: 'Bangun TPS 3R (Reduce-Reuse-Recycle) & upah petugas lokal',
        cost: 16,
        effects: { kas: -16, trust: 10, environment: 14 },
        ethics: { utilitarian: 8, justice: 8, transparency: 4, sustainability: 16 },
        advisorMood: 'happy',
        advisorReply: 'Sungai kembali jernih dan warga bantaran mendapat pekerjaan mengelola kompos & daur ulang!',
        outcomeText: 'Pusat daur ulang mini berdiri dan mengurangi timbunan sampah hingga 40%.'
      },
      {
        label: 'Pasang spanduk denda Rp 500rb bagi pembuang sampah',
        cost: 3,
        effects: { kas: 4, trust: -6, environment: 2 },
        ethics: { utilitarian: 2, justice: -8, transparency: 2, sustainability: 2 },
        advisorMood: 'worried',
        advisorReply: 'Tanpa menyediakan tempat sampah yang memadai, denda saja hanya membuat warga membuang diam-diam malam hari.',
        outcomeText: 'Spanduk terpasang namun sampah berpindah ke sudut gang yang gelap.'
      },
      {
        label: 'Kerahkan pasukan oranye angkut darurat mingguan',
        cost: 10,
        effects: { kas: -10, trust: 5, environment: 6 },
        ethics: { utilitarian: 6, justice: 4, transparency: 2, sustainability: 6 },
        advisorMood: 'neutral',
        advisorReply: 'Sungai terbantu bersih sementara, meski sumber sampah belum tertangani di hulu.',
        outcomeText: 'Truk sampah rutin mengangkut tumpukan limbah setiap akhir pekan.'
      }
    ]
  },
  {
    id: 's-pelatihan-digital',
    title: 'Bantuan Modal & Literasi Keuangan Pekerja Informal',
    sender: 'Dinas Koperasi & UMKM',
    senderRole: 'Bidang Pemberdayaan',
    portraitType: 'vendor',
    category: 'KEADILAN SOSIAL',
    minMonth: 2,
    maxMonth: 10,
    prompt: 'Banyak PKL dan pengemudi terjebak pinjaman rentenir berbunga tinggi saat butuh modal harian atau servis kendaraan.',
    choices: [
      {
        label: 'Bentuk koperasi kredit mikro 0% bunga dengan pencatatan terbuka',
        cost: 15,
        effects: { kas: -15, trust: 12, environment: 0 },
        ethics: { utilitarian: 8, justice: 16, transparency: 8, sustainability: 4 },
        advisorMood: 'happy',
        advisorReply: 'Warga kecil bebas dari jerat rentenir dan bisa menabung untuk pendidikan anak!',
        outcomeText: 'Koperasi kota mencatat 120 anggota baru dari kalangan PKL dan ojol.'
      },
      {
        label: 'Arahkan ke aplikasi pinjaman komersial mitra swasta',
        cost: 0,
        effects: { kas: 6, trust: -8, environment: 0 },
        ethics: { utilitarian: 2, justice: -10, transparency: -6, sustainability: 0 },
        advisorMood: 'worried',
        advisorReply: 'Waspada, bunga komersial justru memperberat beban pekerja harian kita.',
        outcomeText: 'Sebagian pedagang mengeluh tagihan cicilan yang mencekik.'
      },
      {
        label: 'Berikan pelatihan pembukuan gratis di aula balai kota',
        cost: 6,
        effects: { kas: -6, trust: 6, environment: 0 },
        ethics: { utilitarian: 6, justice: 6, transparency: 6, sustainability: 2 },
        advisorMood: 'neutral',
        advisorReply: 'Edukasi yang bermanfaat, meski belum menyelesaikan kebutuhan modal mendesak.',
        outcomeText: 'Puluhan pelaku usaha mikro mengikuti kelas literasi keuangan.'
      }
    ]
  },
  {
    id: 's-data-terbuka',
    title: 'Permintaan Akses Data Pengukuran Polusi & Proyek',
    sender: 'Aliansi Jurnalis & Akademisi',
    senderRole: 'Koalisi Data Terbuka',
    portraitType: 'inspector',
    category: 'TRANSPARANSI',
    minMonth: 6,
    maxMonth: 11,
    prompt: 'Peneliti kampus meminta akses penuh data sensor udara, kontrak vendor, dan titik rawan macet untuk dipublikasikan di portal independen.',
    choices: [
      {
        label: 'Buka seluruh data secara terbuka (Open Data Kota)',
        cost: 6,
        effects: { kas: -6, trust: 12, environment: 4 },
        ethics: { utilitarian: 8, justice: 6, transparency: 18, sustainability: 6 },
        advisorMood: 'happy',
        advisorReply: 'Keterbukaan data memicu kolaborasi riset kampus yang membantu kita membenahi kota!',
        outcomeText: 'Dasbor data publik diluncurkan dan dipuji pengamat tata kelola.'
      },
      {
        label: 'Tolak dengan alasan keamanan informasi internal pemda',
        cost: 0,
        effects: { kas: 0, trust: -12, environment: -2 },
        ethics: { utilitarian: -2, justice: -4, transparency: -16, sustainability: -4 },
        advisorMood: 'angry',
        advisorReply: 'Menutup data publik melanggar semangat UU KIP dan memicu kecurigaan warga!',
        outcomeText: 'Media menerbitkan tajuk mempertanyakan ketertutupan balai kota.'
      },
      {
        label: 'Bagikan ringkasan laporan kuartalan yang sudah disunting',
        cost: 2,
        effects: { kas: -2, trust: 2, environment: 0 },
        ethics: { utilitarian: 4, justice: 2, transparency: 4, sustainability: 2 },
        advisorMood: 'neutral',
        advisorReply: 'Cukup aman secara birokrasi, walau peneliti merasa datanya kurang detail.',
        outcomeText: 'Ringkasan PDF dibagikan secara resmi kepada civitas akademika.'
      }
    ]
  }
];

const FALLBACK_ETHICS = {
  dimensions: [
    {
      id: 'utilitarian',
      name: 'Utilitarianisme',
      short: 'Manfaat Kolektif',
      icon: 'scale',
      color: '#41a6f6',
      description: 'Menilai kebijakan dari seberapa besar manfaat bersih bagi mayoritas warga kota—kelancaran ekonomi, akses layanan, dan efisiensi anggaran publik.'
    },
    {
      id: 'justice',
      name: 'Keadilan Sosial',
      short: 'Hak Kelompok Rentan',
      icon: 'heart',
      color: '#ef7d57',
      description: 'Memastikan beban penataan kota tidak menimpa pekerja informal (PKL, ojol, angkot), lansia, dan warga prasejahtera tanpa solusi yang manusiawi.'
    },
    {
      id: 'transparency',
      name: 'Transparansi',
      short: 'Akuntabilitas Publik',
      icon: 'eye',
      color: '#ffcd75',
      description: 'Keterbukaan anggaran APBD, proses tender yang jujur, partisipasi warga, serta keberanian menolak praktik lobi atau jalan pintas tertutup.'
    },
    {
      id: 'sustainability',
      name: 'Keberlanjutan',
      short: 'Ekologi Jangka Panjang',
      icon: 'leaf',
      color: '#38b764',
      description: 'Menjaga daya dukung lingkungan, kualitas udara, ruang terbuka hijau, dan warisan kota sehat bagi generasi mendatang.'
    }
  ],
  archetypes: [
    {
      id: 'visionary',
      title: 'Wali Kota Visioner Berkelanjutan',
      minAvg: 68,
      minLowest: 50,
      headline: 'KOTA HARMONIS! WALI KOTA SUKSES PADUKAN EKONOMI, KEADILAN, & EKOLOGI',
      summary: 'Kepemimpinan Anda menyeimbangkan hak pejalan kaki, penghidupan pekerja informal, transparansi anggaran, dan kelestarian lingkungan tanpa menumpuk utang moral.'
    },
    {
      id: 'people_champion',
      title: 'Pembela Keadilan Rakyat',
      focusDim: 'justice',
      headline: 'WAJAH HUMANIS BALAI KOTA: WARGA KECIL & PEJALAN KAKI DILINDUNGI',
      summary: 'Anda konsisten menolak penggusuran sepihak dan berpihak pada kelompok rentan, meski sesekali harus merogoh kas kota lebih dalam.'
    },
    {
      id: 'green_guardian',
      title: 'Penjaga Ekologi Perkotaan',
      focusDim: 'sustainability',
      headline: 'LANGIT BIRU KEMBALI! KORIDOR HIJAU JADI WARISAN UTAMA JABATAN',
      summary: 'Kebijakan Anda memprioritaskan udara bersih, pengolahan limbah, dan ruang hijau di atas ekspansi industri berisiko.'
    },
    {
      id: 'clean_reformer',
      title: 'Reformis Birokrasi Bersih',
      focusDim: 'transparency',
      headline: 'APBD DIBUKA KE PUBLIK: ERA TATA KELOLA TRANSPARAN DIMULAI',
      summary: 'Anda menanamkan standar integritas tinggi melalui audit terbuka, e-katalog, dan penolakan terhadap gratifikasi maupun proyek siluman.'
    },
    {
      id: 'technocrat',
      title: 'Teknokrat Pragmatis Utilitarian',
      focusDim: 'utilitarian',
      headline: 'KAS KOTA SURPLUS & LALU LINTAS LANCAR, NAMUN KOMPROMI SOSIAL DISOROT',
      summary: 'Efisiensi fiskal dan kelancaran koridor menjadi prioritas utama Anda, kadang dengan mengorbankan kenyamanan atau suara minoritas.'
    },
    {
      id: 'balanced_pragmatist',
      title: 'Pemimpin Kompromi Seimbang',
      headline: '12 BULAN PENUH DINAMIKA: KOTA BERTAHAN DI TENGAH DILEMA ETIKA',
      summary: 'Anda menavigasi benturan kepentingan dengan kompromi situasional. Kota tetap berjalan stabil, meski beberapa isu struktural masih menyisakan pekerjaan rumah.'
    }
  ],
  laws: [
    {
      code: 'UU No. 22 / 2009',
      title: 'Lalu Lintas & Angkutan Jalan (Pasal 45, 106, 131, 275)',
      detail: 'Menjamin hak pejalan kaki atas trotoar yang aman dan tidak terhalang, serta mewajibkan pengemudi mengutamakan keselamatan pengguna jalan rentan.'
    },
    {
      code: 'Permenhub No. 12 / 2019',
      title: 'Pelindungan Pengguna & Pengemudi Ojek Daring',
      detail: 'Mengatur keselamatan operasional angkutan roda dua berbasis aplikasi, termasuk ketertiban titik naik-turun penumpang di koridor padat.'
    },
    {
      code: 'Perda Penataan PKL',
      title: 'Penataan & Pembinaan Pedagang Kaki Lima (Zona Binaan)',
      detail: 'Penertiban ruang publik wajib membedakan zona larangan, zona bersyarat, dan lokasi binaan agar hak nafkah warga kecil tetap terlindungi.'
    },
    {
      code: 'UU No. 32 / 2009 & UU KIP',
      title: 'Perlindungan Lingkungan Hidup & Keterbukaan Informasi Publik',
      detail: 'Setiap izin usaha wajib mematuhi baku mutu limbah dan Amdal, sementara anggaran daerah wajib dapat diakses warga secara transparan.'
    }
  ]
};

async function fetchJsonOrNull(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function loadGameData() {
  const [policies, stories, ethics] = await Promise.all([
    fetchJsonOrNull('./data/policies.json'),
    fetchJsonOrNull('./data/stories.json'),
    fetchJsonOrNull('./data/ethics.json')
  ]);

  return {
    policies: Array.isArray(policies) && policies.length ? policies : FALLBACK_POLICIES,
    stories: Array.isArray(stories) && stories.length ? stories : FALLBACK_STORIES,
    ethics: ethics && ethics.dimensions ? ethics : FALLBACK_ETHICS
  };
}

// Perpustakaan Rujukan Pelita Hati
//
// PENTING: Fail ini hanya menyimpan TAJUK RASMI, PAUTAN dan SOALAN yang
// dibincangkan (ditulis semula dengan ringkas). Jawapan/hukum TIDAK disalin.
// Pengguna dibawa terus ke laman rasmi untuk membaca jawapan penuh.
// Selepas kebenaran bertulis diterima, medan `petikan` boleh diisi dengan
// petikan asal yang dibenarkan.

export type Kategori =
  | "solat-kerja"
  | "musafir"
  | "puasa"
  | "zakat-kewangan"
  | "etika"
  | "rasuah"
  | "akhlak";

export type Siri =
  | "Al-Kafi li al-Fatawi"
  | "Irsyad Hukum"
  | "Bayan Linnas"
  | "Tinta Mufti"
  | "Fatwa Diwartakan"
  | "Irsyad al-Hadith";

export interface Rujukan {
  id: string;
  kategori: Kategori;
  siri: Siri;
  tajuk: string; // tajuk rasmi seperti di laman sumber
  soalan: string; // persoalan yang dibincangkan (bukan jawapan)
  kataKunci: string[];
  url: string;
  sumber: string;
  petikan?: string; // diisi hanya selepas kebenaran diterima
}

export const KATEGORI: { id: Kategori; nama: string; ringkas: string }[] = [
  {
    id: "solat-kerja",
    nama: "Solat & Waktu Kerja",
    ringkas: "Solat ketika bertugas, syif dan di premis kerja",
  },
  {
    id: "musafir",
    nama: "Tugas Luar & Musafir",
    ringkas: "Jamak, qasar dan solat dalam kenderaan",
  },
  {
    id: "puasa",
    nama: "Puasa & Kerja",
    ringkas: "Puasa bagi pekerja berat dan yang bermusafir",
  },
  {
    id: "zakat-kewangan",
    nama: "Zakat & Kewangan",
    ringkas: "Zakat pendapatan, KWSP, kad kredit dan hutang",
  },
  {
    id: "etika",
    nama: "Amanah & Etika Kerja",
    ringkas: "Hak pekerja, integriti dan rezeki halal",
  },
  {
    id: "rasuah",
    nama: "Rasuah & Hadiah",
    ringkas: "Hadiah, wang pelincir dan perantara",
  },
  {
    id: "akhlak",
    nama: "Akhlak Sesama Rakan",
    ringkas: "Hasad dengki, mengumpat, gosip dan prasangka",
  },
];

const PMWP = "Pejabat Mufti Wilayah Persekutuan";

export const RUJUKAN: Rujukan[] = [
  // ── Solat & waktu kerja ────────────────────────────────────────────
  {
    id: "kafi-927",
    kategori: "solat-kerja",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #927: Solat Jamak dan Qasar di Tempat Kerja",
    soalan:
      "Bolehkah pekerja yang berulang-alik jauh ke tempat kerja menjamak dan mengqasarkan solat pada hari bekerja?",
    kataKunci: ["jamak", "qasar", "tempat kerja", "pejabat", "ulang alik", "jauh", "kerja"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2814-al-kafi-927-solat-jamak-dan-qasar-di-tempat-kerja",
    sumber: PMWP,
  },
  {
    id: "kafi-1409",
    kategori: "solat-kerja",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1409: Solat Jamak Qasar di Pejabat",
    soalan:
      "Selepas pulang dari tugasan outstation, bolehkah singgah di pejabat sendiri untuk solat jamak takdim atau takhir?",
    kataKunci: ["jamak", "qasar", "pejabat", "outstation", "tugas luar", "balik"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3758-al-kafi-1409-solat-jamak-qasar-di-pejabat",
    sumber: PMWP,
  },
  {
    id: "kafi-1531",
    kategori: "solat-kerja",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1531: Qadha' Solat Disebabkan Waktu Bekerja",
    soalan:
      "Bagaimana kedudukan solat Subuh yang dilewatkan kerana perjalanan jauh dan bimbang lewat masuk kerja?",
    kataKunci: ["subuh", "qadha", "lewat", "punch card", "waktu kerja", "perjalanan"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3997-al-kafi-1531-qadha-solat-disebabkan-waktu-bekerja",
    sumber: PMWP,
  },
  {
    id: "irsyad-319",
    kategori: "solat-kerja",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-319: Enggan Solat kerana Kerja Berat",
    soalan:
      "Adakah kesibukan dan kerja berat boleh menjadi alasan untuk tidak menunaikan solat?",
    kataKunci: ["sibuk", "kerja berat", "tinggal solat", "solat", "alasan"],
    url: "https://www.muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/3695-irsyad-al-fatwa-siri-ke-319-enggan-solat-kerana-kerja-berat",
    sumber: PMWP,
  },
  {
    id: "irsyad-455",
    kategori: "solat-kerja",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-455: Hukum Solat Jamak bagi Petugas COVID-19",
    soalan:
      "Bilakah petugas barisan hadapan yang bertugas dalam syif panjang dan memakai PPE boleh menjamak solat?",
    kataKunci: ["syif", "shift", "petugas", "kesihatan", "jururawat", "doktor", "ppe", "jamak"],
    url: "https://muftiwp.gov.my/index.php?Itemid=422&catid=85&id=4325%3Airsyad-al-fatwa-siri-ke-455-hukum-solat-jamak-bagi-petugas-covid-19&lang=ms&option=com_content&view=article",
    sumber: PMWP,
  },
  {
    id: "tarawih-syif",
    kategori: "solat-kerja",
    siri: "Irsyad Hukum",
    tajuk:
      "Irsyad Fatwa Edisi Khas Ramadhan Siri ke-225: Bolehkah Qada Solat Sunat Tarawih pada Waktu yang Lain",
    soalan:
      "Seorang jururawat yang bekerja syif malam bertanya sama ada baki tarawih dan witir boleh diqada selepas tamat kerja.",
    kataKunci: ["tarawih", "witir", "syif", "malam", "jururawat", "qada", "ramadan"],
    url: "https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-khas-ramadhan-cat/5585-irsyad-fatwa-edisi-khas-ramadhan-siri-ke-225-bolehkah-qada-solat-sunat-tarawih-pada-waktu-yang-lain",
    sumber: PMWP,
  },
  {
    id: "tinta-135-2026",
    kategori: "solat-kerja",
    siri: "Tinta Mufti",
    tajuk:
      "Tinta Mufti Bil. 135/2026: Pelaksanaan Solat Jumaat di Tempat Selain Masjid dan Surau Menurut Perspektif Syarak",
    soalan:
      "Bolehkah solat Jumaat didirikan di dewan, premis pejabat atau tempat selain masjid dan surau?",
    kataKunci: ["jumaat", "pejabat", "dewan", "premis", "surau", "masjid"],
    url: "https://muftiwp.gov.my/ms/arkib/tinta-mufti/6709-tinta-mufti-bil-135-2026-pelaksanaan-solat-jumaat-di-tempat-selain-masjid-dan-surau-menurut-perspektif-syarak",
    sumber: PMWP,
  },

  // ── Tugas luar & musafir ───────────────────────────────────────────
  {
    id: "kafi-1177",
    kategori: "musafir",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1177: Hukum Solat Jamak Qasar Semasa Musafir Tanpa Bermalam",
    soalan:
      "Bolehkah menjamak dan mengqasarkan solat bagi perjalanan jauh yang pergi dan balik pada hari yang sama?",
    kataKunci: ["jamak", "qasar", "balik hari", "tidak bermalam", "musafir", "outstation"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3241-al-kafi-1177-hukum-solat-jamak-qasar-semasa-musafir-tanpa-bermalam",
    sumber: PMWP,
  },
  {
    id: "kafi-926",
    kategori: "musafir",
    siri: "Al-Kafi li al-Fatawi",
    tajuk:
      "AL-KAFI #926: Perkiraan Hari Masuk dan Hari Keluar dalam Hukum Solat Musafir Jamak dan Qasar",
    soalan:
      "Bagaimana hari tiba dan hari pulang dikira dalam tempoh yang membolehkan jamak dan qasar?",
    kataKunci: ["tempoh", "tiga hari", "empat hari", "hari masuk", "hari keluar", "jamak", "qasar", "kursus", "musafir"],
    url: "https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/2812-al-kafi-926-perkiraan-hari-masuk-dan-hari-keluar-dalam-hukum-solat-musafir-jamak-dan-qasar",
    sumber: PMWP,
  },
  {
    id: "kafi-1690",
    kategori: "musafir",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1690: Jamak Solat Sehingga 18 Hari",
    soalan:
      "Pekerja yang dihantar majikan ke bengkel di tempat jauh, tanpa tarikh pulang yang pasti, bertanya tentang tempoh jamak dan qasar.",
    kataKunci: ["bengkel", "kursus", "18 hari", "jamak", "qasar", "majikan", "tugasan"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/4404-al-kafi-1690-jamak-solat-sehingga-18-hari",
    sumber: PMWP,
  },
  {
    id: "irsyad-225-kereta",
    kategori: "musafir",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-225: Hukum Solat di dalam Kereta",
    soalan: "Bolehkah solat fardu atau solat sunat ditunaikan di dalam kereta?",
    kataKunci: ["kereta", "kenderaan", "memandu", "pemandu", "solat dalam kereta"],
    url: "https://muftiwp.gov.my/ms/artikel/irsyad-hukum/umum/2390-irsyad-al-fatwa-siri-ke-225-hukum-solat-di-dalam-kereta",
    sumber: PMWP,
  },
  {
    id: "kafi-828",
    kategori: "musafir",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #828: Hukum Solat dalam Keretapi Laju, Bagaimanakah Arah Kiblat?",
    soalan: "Bagaimana menunaikan solat dan menentukan kiblat di dalam keretapi laju?",
    kataKunci: ["keretapi", "tren", "ets", "kiblat", "kenderaan"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2637-al-kafi-828-hukum-solat-dalam-keretapi-laju-",
    sumber: PMWP,
  },
  {
    id: "bayan-53",
    kategori: "musafir",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-53: Solat di atas Kapal Terbang: Hukum dan Caranya",
    soalan: "Bagaimana hukum dan cara menunaikan solat ketika dalam penerbangan?",
    kataKunci: ["kapal terbang", "penerbangan", "flight", "pesawat", "airport"],
    url: "https://www.muftiwp.gov.my/ms/artikel/bayan-linnas/1834-bayan-linnas-siri-ke-53-solat-di-atas-kapal-terbang-hukum-dan-caranya",
    sumber: PMWP,
  },
  {
    id: "kafi-1816",
    kategori: "musafir",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1816: Hukum Solat Jamak dan Qasar di atas Kapal Laut bagi Pelayar yang Musafir",
    soalan:
      "Bolehkah pekerja kapal yang belayar berbulan-bulan ke beberapa negara menjamak dan mengqasarkan solat?",
    kataKunci: ["kapal", "pelayar", "laut", "kelasi", "jamak", "qasar"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/4914-al-kafi-1816-hukum-solat-jamak-dan-qasar-di-atas-kapal-laut-bagi-pelayar-yang-musafir",
    sumber: PMWP,
  },

  // ── Puasa & kerja ──────────────────────────────────────────────────
  {
    id: "ramadan-kerja-berat",
    kategori: "puasa",
    siri: "Irsyad Hukum",
    tajuk: "Hukum Pekerja Melakukan Kerja Berat pada Bulan Ramadan",
    soalan: "Apakah hukum berpuasa bagi pekerja yang melakukan kerja berat seperti buruh?",
    kataKunci: ["puasa", "buruh", "kerja berat", "ramadan", "berbuka"],
    url: "https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum/edisi-ramadhan/2029-hukum-pekerja-melakukan-kerja-berat-pada-bulan-ramadan",
    sumber: PMWP,
  },
  {
    id: "irsyad-587",
    kategori: "puasa",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-587: Hukum Meninggalkan Puasa kerana Melakukan Pekerjaan Berat",
    soalan:
      "Adakah buruh kasar yang tidak berpuasa pada bulan Ramadan perlu mengganti puasa dan membayar fidyah?",
    kataKunci: ["puasa", "ganti", "fidyah", "buruh", "kerja berat"],
    url: "https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum/umum/4852-irsyad-al-fatwa-siri-ke-587-hukum-meninggalkan-puasa-kerana-melakukan-pekerjaan-berat",
    sumber: PMWP,
  },
  {
    id: "ramadan-242",
    kategori: "puasa",
    siri: "Irsyad Hukum",
    tajuk:
      "Irsyad Fatwa Edisi Khas Ramadan Siri ke-242: Adakah Boleh Berbuka Puasa di Rumah Sebelum Bermusafir dalam Bulan Ramadan?",
    soalan:
      "Pekerja yang perlu bermusafir atas urusan kerja bertanya bila dia boleh mula berbuka puasa.",
    kataKunci: ["puasa", "musafir", "berbuka", "urusan kerja", "outstation", "ramadan"],
    url: "https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-khas-ramadhan-cat/5608-irsyad-fatwa-edisi-khas-ramadan-siri-ke-242-adakah-boleh-berbuka-puasa-di-rumah-sebelum-bermusafir-dalam-bulan-ramadan",
    sumber: PMWP,
  },

  // ── Zakat & kewangan ───────────────────────────────────────────────
  {
    id: "kafi-1076",
    kategori: "zakat-kewangan",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1076: Adakah Setiap Orang Bekerja Wajib Keluar Zakat",
    soalan: "Adakah setiap orang yang bekerja dan bergaji wajib mengeluarkan zakat?",
    kataKunci: ["zakat", "zakat pendapatan", "gaji", "nisab", "haul", "bonus", "elaun"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3075-al-kafi-adakah-setiap-orang-bekerja-wajib-keluar-zakat",
    sumber: PMWP,
  },
  {
    id: "fatwa-zakat-penggajian",
    kategori: "zakat-kewangan",
    siri: "Fatwa Diwartakan",
    tajuk: "Fatwa Zakat Penggajian (Warta Kerajaan Wilayah Persekutuan)",
    soalan:
      "Fatwa yang diwartakan tentang kewajipan zakat ke atas pendapatan penggajian: upah, gaji, elaun, imbuhan dan bonus.",
    kataKunci: ["zakat", "zakat gaji", "penggajian", "fatwa", "warta", "pendapatan"],
    url: "https://efatwa.muftiwp.gov.my/fatwa/9246d5481ca938393743c5b45c1ace54",
    sumber: PMWP,
  },
  {
    id: "kafi-2030",
    kategori: "zakat-kewangan",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #2030: Adakah Akaun Ketiga KWSP Perlu Dizakatkan?",
    soalan: "Adakah wang dalam Akaun 3 (Akaun Fleksibel) KWSP perlu dizakatkan?",
    kataKunci: ["kwsp", "epf", "akaun 3", "fleksibel", "zakat", "simpanan"],
    url: "https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/6243-al-kafi-2030-adakah-akaun-ketiga-kwsp-perlu-dizakatkan",
    sumber: PMWP,
  },
  {
    id: "kafi-2037",
    kategori: "zakat-kewangan",
    siri: "Al-Kafi li al-Fatawi",
    tajuk:
      "AL-KAFI #2037: Bolehkah Menggunakan Kad Kredit Konvensional dengan Membayar Penuh Setiap Bulan Supaya Tidak Dikenakan Faedah",
    soalan:
      "Bolehkah menggunakan kad kredit konvensional jika baki penyata sentiasa dibayar penuh setiap bulan?",
    kataKunci: ["kad kredit", "credit card", "faedah", "riba", "konvensional", "bayar penuh"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/6349-al-kafi-2037-bolehkah-menggunakan-kad-kredit-konvensional-dengan-membayar-penuh-setiap-bulan-supaya-tidak-dikenakan-faedah",
    sumber: PMWP,
  },
  {
    id: "kafi-1617",
    kategori: "zakat-kewangan",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1617: Status Barangan yang Dibeli dengan Pinjaman Konvensional",
    soalan:
      "Adakah barang yang dibeli melalui pinjaman konvensional atau ansuran kad kredit berfaedah haram digunakan?",
    kataKunci: ["pinjaman", "konvensional", "riba", "kereta", "ansuran", "loan"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/4205-al-kafi-1617-status-barangan-yang-dibeli-dengan-pinjaman-konvensional",
    sumber: PMWP,
  },
  {
    id: "bayan-336",
    kategori: "zakat-kewangan",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-336: Adakah Semua Hutang Tercela dalam Islam?",
    soalan: "Adakah berhutang dicela dalam Islam, dan bagaimana mengawal hutang?",
    kataKunci: ["hutang", "pinjaman peribadi", "berhutang", "bankrap", "loan"],
    url: "https://www.muftiwp.gov.my/ms/artikel/bayan-linnas/6491-bayan-linnas-siri-ke-336-adakah-semua-hutang-tercela-dalam-islam",
    sumber: PMWP,
  },

  // ── Amanah & etika kerja ───────────────────────────────────────────
  {
    id: "bayan-196",
    kategori: "etika",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-196: Hak Pekerja dalam Islam",
    soalan: "Apakah hak-hak pekerja yang wajib ditunaikan oleh majikan menurut Islam?",
    kataKunci: ["hak pekerja", "majikan", "gaji", "upah", "pekerja"],
    url: "https://www.muftiwp.gov.my/ms/artikel/bayan-linnas/3562-bayan-linnas-siri-ke-196-hak-pekerja-dalam-islam",
    sumber: PMWP,
  },
  {
    id: "bayan-231",
    kategori: "etika",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-231: Integriti Tonggak Kecemerlangan Tadbir Urus Organisasi",
    soalan:
      "Bagaimana integriti pekerja, termasuk tidak mencuri tulang dan menjaga masa kerja, membentuk organisasi yang cemerlang?",
    kataKunci: ["integriti", "curi tulang", "ponteng", "masa kerja", "amanah", "rehat lebih"],
    url: "http://muftiwp.gov.my/ar/artikel/bayan-linnas/4635-bayan-linnas-siri-ke-231-integriti-tonggak-kecemerlangan-tadbir-urus-organisasi",
    sumber: PMWP,
  },
  {
    id: "tinta-76-2026",
    kategori: "etika",
    siri: "Tinta Mufti",
    tajuk: "Tinta Mufti Bil. 76/2026: Barah Tuntutan Palsu, Pemusnah Integriti dan Penghancur Negara",
    soalan:
      "Mengapa tuntutan palsu, salah guna masa kerja dan pengambilan tidak sah merosakkan integriti sektor awam dan swasta?",
    kataKunci: ["tuntutan palsu", "claim", "elaun", "integriti", "masa kerja", "amanah"],
    url: "http://muftiwp.gov.my/ar/arkib/tinta-mufti/6512-tinta-mufti-bil-76-2026-barah-tuntutan-palsu-pemusnah-integriti-dan-penghancur-negara",
    sumber: PMWP,
  },
  {
    id: "irsyad-789",
    kategori: "etika",
    siri: "Irsyad Hukum",
    tajuk:
      "Irsyad Hukum Siri ke-789: Hukum Pekerja Mengambil Duit Gaji secara Sembunyi kerana Tidak Dibayar Majikan",
    soalan:
      "Bolehkah pekerja yang tidak dibayar gaji mengambil haknya daripada harta majikan secara sembunyi?",
    kataKunci: ["gaji tidak dibayar", "majikan", "lebih masa", "overtime", "ambil", "hak"],
    url: "https://www.muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/5704-irsyad-al-fatwa-siri-ke-789-hukum-pekerja-mengambil-duit-gaji-secara-sembunyi-kerana-tidak-dibayar-majikan",
    sumber: PMWP,
  },
  {
    id: "irsyad-647",
    kategori: "etika",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-647: Hukum Majikan Mengambil Tip yang Diberikan kepada Pekerja",
    soalan: "Bolehkah majikan mengambil tip yang diberikan pelanggan kepada pekerja?",
    kataKunci: ["tip", "pelayan", "majikan", "restoran", "pelanggan"],
    url: "https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/5068-irsyad-al-fatwa-siri-ke-647-hukum-majikan-mengambil-tip-yang-diberikan-kepada-pekerja",
    sumber: PMWP,
  },
  {
    id: "kafi-1548",
    kategori: "etika",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1548: Status Gaji daripada Pekerjaan yang Didapati dengan Cara Meniru dalam Peperiksaan",
    soalan:
      "Bagaimana status gaji seseorang yang memperoleh jawatan melalui kelulusan yang didapati dengan meniru?",
    kataKunci: ["meniru", "peperiksaan", "kelulusan", "gaji", "halal", "jawatan"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/4035-al-kafi-1548-status-gaji-daripada-pekerjaaan-yang-didapati-dengan-cara-meniru-dalam-peperiksaan",
    sumber: PMWP,
  },
  {
    id: "kafi-1874",
    kategori: "etika",
    siri: "Al-Kafi li al-Fatawi",
    tajuk:
      "AL-KAFI #1874: Status Pendapatan yang Diperoleh daripada Pekerjaan yang Bercampur antara Perkara Halal dan Haram",
    soalan:
      "Bagaimana status gaji pelayan yang tugasnya melibatkan hidangan halal dan haram?",
    kataKunci: ["gaji", "halal", "haram", "bercampur", "pelayan", "rezeki"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/5273-al-kafi-1784-status-pendapatan-yang-diperoleh-daripada-pekerjaan-yang-bercampur-antara-perkara-halal-dan-haram",
    sumber: PMWP,
  },
  {
    id: "kafi-929",
    kategori: "etika",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #929: Hukum Gaji Bekerja sebagai Staf di Syarikat Penerbangan yang Menghidangkan Arak",
    soalan:
      "Bagaimana status gaji staf syarikat penerbangan yang menyediakan hidangan arak kepada penumpang?",
    kataKunci: ["gaji", "syarikat penerbangan", "arak", "halal", "staf"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2816-al-kafi-929-hukum-gaji-bekerja-sebagai-staf-di-syarikat-penerbangan-yang-menghidangkan-arak",
    sumber: PMWP,
  },
  {
    id: "tinta-12-2025",
    kategori: "etika",
    siri: "Tinta Mufti",
    tajuk:
      "Tinta Mufti Bil. 12/2025: Kenaikan Gaji sebagai Salah Satu Usaha Kerajaan ke Arah Kemakmuran Rakyat dan Pelaksanaan Tuntutan Syariat",
    soalan:
      "Bagaimana pembayaran gaji yang adil berkait dengan tuntutan syariat dan tanggungjawab majikan?",
    kataKunci: ["gaji minimum", "kenaikan gaji", "majikan", "upah", "keadilan"],
    url: "https://muftiwp.gov.my/ms/arkib/tinta-mufti/6338-tinta-mufti-bil-12-2025-kenaikan-gaji-sebagai-salah-satu-usaha-kerajaan-ke-arah-kemakmuran-rakyat-dan-pelaksanaan-tuntutan-syariat",
    sumber: PMWP,
  },

  // ── Rasuah & hadiah ────────────────────────────────────────────────
  {
    id: "kafi-711",
    kategori: "rasuah",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #711: Apakah Hukum Menjadi Perantara dalam Perbuatan Rasuah?",
    soalan: "Apakah hukum menjadi orang tengah dalam urusan rasuah?",
    kataKunci: ["rasuah", "perantara", "orang tengah", "sprm", "suapan"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2302-al-kafi-711-apakah-hukum-menjadi-perantara-dalam-perbuatan-rasuah",
    sumber: PMWP,
  },
  {
    id: "kafi-1454",
    kategori: "rasuah",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1454: Hukum Guru Mengambil Hadiah daripada Murid",
    soalan:
      "Bilakah hadiah kepada seseorang yang memegang jawatan dibenarkan, dan bilakah ia menjadi rasuah?",
    kataKunci: ["hadiah", "guru", "pegawai", "rasuah", "pemberian"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3847-al-kafi-1455-hukum-guru-mengambil-hadiah-daripada-murid",
    sumber: PMWP,
  },
  {
    id: "kafi-1457",
    kategori: "rasuah",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #1457: Hukum Membayar Wang Pelincir bagi Mendapatkan Hak yang Tertahan",
    soalan:
      "Bolehkah membayar 'wang pelincir' untuk mempercepat urusan atau mendapatkan hak yang tertahan?",
    kataKunci: ["wang pelincir", "duit kopi", "rasuah", "urusan", "percepat"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3850-al-kafi-1457-hukum-membayar-wang-pelincir-bagi-mendapatkan-hak-yang-tertahan",
    sumber: PMWP,
  },
  {
    id: "irsyad-740",
    kategori: "rasuah",
    siri: "Irsyad Hukum",
    tajuk: "Irsyad Hukum Siri ke-740: Hukum Memberi Rasuah dalam Keadaan Terdesak",
    soalan:
      "Apakah hukum memberi suapan kepada pegawai untuk mempercepatkan urusan yang mendesak?",
    kataKunci: ["rasuah", "terdesak", "suapan", "pegawai", "urusan"],
    url: "https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/5488-irsyad-al-fatwa-siri-ke-740-hukum-memberi-rasuah-dalam-keadaan-terdesak",
    sumber: PMWP,
  },
  {
    id: "irsyad-542",
    kategori: "rasuah",
    siri: "Irsyad Hukum",
    tajuk:
      "Irsyad Hukum Siri ke-542: Hukum Memberikan Hadiah kepada Pengantara yang Memudahkan Urusan untuk Mendapatkan Tender",
    soalan:
      "Apakah hukum kontraktor memberi hadiah kepada orang tengah yang membantu mendapatkan tender?",
    kataKunci: ["tender", "kontraktor", "hadiah", "projek", "rasuah", "orang tengah"],
    url: "https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum/umum/4646-hukum-memberikan-hadiah-kepada-pengantara-yang-memudahkan-urusan-untuk-mendapatkan-tender",
    sumber: PMWP,
  },
  {
    id: "bayan-200",
    kategori: "rasuah",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-200: Pengisytiharan Harta Menurut Islam: Inilah Pendapat Kami",
    soalan:
      "Bagaimana Islam melihat pengisytiharan harta dan hadiah yang diterima kerana jawatan?",
    kataKunci: ["isytihar harta", "hadiah", "jawatan", "pegawai", "khianat"],
    url: "https://www.muftiwp.gov.my/ms/artikel/bayan-linnas/3585-bayan-linnas-siri-ke-200-",
    sumber: PMWP,
  },

  // ── Akhlak sesama rakan ────────────────────────────────────────────
  {
    id: "hadith-437",
    kategori: "akhlak",
    siri: "Irsyad al-Hadith",
    tajuk: "Irsyad al-Hadith Siri ke-437: Perasaan Hasad yang Dibenarkan",
    soalan:
      "Adakah terdapat jenis hasad dengki yang dibenarkan syarak, dan bagaimana kedudukan hasad dengki secara umum?",
    kataKunci: ["hasad", "dengki", "iri hati", "cemburu", "busuk hati", "hasad dengki"],
    url: "https://muftiwp.gov.my/ms/artikel/irsyad-al-hadith/3808-irsyad-al-hadith-siri-ke-437-perasaan-hasad-yang-dibenarkan",
    sumber: PMWP,
  },
  {
    id: "kafi-umpat-rakan",
    kategori: "akhlak",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "Al-Kafi: Dipulaukan kerana Menegur Rakan Sekerja Mengumpat",
    soalan:
      "Seorang pekerja dipulaukan selepas menegur rakan sekerja yang suka mengumpat. Bagaimana sepatutnya dia bersikap?",
    kataKunci: ["umpat", "mengumpat", "rakan sekerja", "dipulaukan", "pulau", "tegur", "pejabat"],
    url: "https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/1648-dipulaukan-kerana-menegur-rakan-sekerja-mengumpat",
    sumber: PMWP,
  },
  {
    id: "hadith-346",
    kategori: "akhlak",
    siri: "Irsyad al-Hadith",
    tajuk: "Irsyad al-Hadith Siri ke-346: Mengumpat yang Dibenarkan",
    soalan: "Adakah terdapat keadaan di mana menyebut keburukan orang lain dibenarkan?",
    kataKunci: ["umpat", "mengumpat", "ghibah", "keburukan", "aib"],
    url: "https://www.muftiwp.gov.my/ms/artikel/irsyad-al-hadith/3154-irsyad-al-hadith-siri-ke-346-mengumpat-yang-dibenarkan",
    sumber: PMWP,
  },
  {
    id: "kafi-323",
    kategori: "akhlak",
    siri: "Al-Kafi li al-Fatawi",
    tajuk: "AL-KAFI #323: Membaca dan Mendengar Gossip",
    soalan:
      "Adakah membaca gosip atau mendengar orang mengumpat dikira bersubahat?",
    kataKunci: ["gosip", "gossip", "umpat", "fitnah", "dengar", "bersubahat"],
    url: "https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/1371-al-kafi-323-membaca-dan-mendengar-gossip",
    sumber: PMWP,
  },
  {
    id: "bayan-184",
    kategori: "akhlak",
    siri: "Bayan Linnas",
    tajuk: "Bayan Linnas Siri ke-184: Tabayyun dalam Penerimaan dan Penyampaian Berita",
    soalan:
      "Mengapa berita perlu disemak sebelum dipercayai atau disebarkan, dan apa kesan prasangka buruk terhadap rakan?",
    kataKunci: ["tabayyun", "fitnah", "berita palsu", "prasangka", "sangka buruk", "sebar", "viral"],
    url: "https://muftiwp.gov.my/ms/artikel/bayan-linnas/3485-bayan-linnas-siri-ke-184-tabayyun-dalam-penerimaan-dan-penyampaian-berita",
    sumber: PMWP,
  },
];

export const rujukanIkutKategori = (k: Kategori) =>
  RUJUKAN.filter((r) => r.kategori === k);

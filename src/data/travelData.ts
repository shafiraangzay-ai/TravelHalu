import {
  AddonOption,
  CityOption,
  JasaSultanItem,
  PaymentMethodOption,
  PromoBannerItem,
  SearchCategory,
  SeatItem,
  SeatMapMode,
  ThemeOption,
  TravelListing,
} from '../types';

export const LOCKED_CUSTOMER_EMAIL = 'orangkaya@travelhalu.id';
export const LOCKED_CUSTOMER_PHONE = '0812-9999-8888';
export const LOCKED_CUSTOMER_ADDRESS = 'Jln. ImajinasiKu No. 67';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'biru-healing',
    name: 'Biru Healing',
    swatch: '#0194F3',
    accentSwatch: '#FF5E1F',
    desc: 'Biru cerah menyegarkan untuk mood liburan & aksen oranye',
  },
  {
    id: 'emerald-sultan',
    name: 'Emerald Sultan',
    swatch: '#059669',
    accentSwatch: '#D97706',
    desc: 'Zamrud eksklusif & aksen emas',
  },
  {
    id: 'royal-violet',
    name: 'Royal Violet',
    swatch: '#6D28D9',
    accentSwatch: '#F59E0B',
    desc: 'Ungu ningrat kerajaan modern',
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    swatch: '#0F172A',
    accentSwatch: '#D4AF37',
    desc: 'Hitam elegan berbalut emas 24K',
  },
];

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'kris-pay',
    group: 'qris',
    name: 'KRIS-Pay Nasional (QRIS Parodi)',
    shortName: 'KRIS-Pay QRIS',
    subtitle: 'Scan QR dari semua aplikasi keuangan imajinasi · Bebas biaya admin',
    ctaLabel: 'Bayar via KRIS-Pay (QRIS)',
    badgeColor: '#DC2626',
  },
  {
    id: 'stoppay',
    group: 'ewallet',
    name: 'StopPay',
    shortName: 'StopPay',
    subtitle: 'Pelesetan dompet hijau · Saldo imajinasi terhubung otomatis',
    ctaLabel: 'Bayar Pakai StopPay',
    badgeColor: '#00AA13',
  },
  {
    id: 'opo',
    group: 'ewallet',
    name: 'OPO Cash',
    shortName: 'OPO',
    subtitle: 'Dompet digital ungu (OPO? Opo wae iso!) · Cashback poin fiktif',
    ctaLabel: 'Bayar Pakai OPO Cash',
    badgeColor: '#4C3494',
  },
  {
    id: 'danau',
    group: 'ewallet',
    name: 'DANAU',
    shortName: 'DANAU',
    subtitle: 'Dompet biru sedalam danau Toba · Bebas potongan transfer',
    ctaLabel: 'Bayar Pakai DANAU',
    badgeColor: '#118EEA',
  },
  {
    id: 'shopipay',
    group: 'ewallet',
    name: 'ShopiPay Later (0% Selamanya)',
    shortName: 'ShopiPay Later',
    subtitle: 'Beli sekarang, bayarnya kapan-kapan di alam mimpi',
    ctaLabel: 'Bayar Pakai ShopiPay Later',
    badgeColor: '#EE4D2D',
  },
  {
    id: 'bcw',
    group: 'bank',
    name: 'BCW (Bank Central Wacana)',
    shortName: 'BCW',
    subtitle: 'Transfer bank parodi instan · Antrean teller nol detik',
    ctaLabel: 'Bayar via Transfer BCW',
    badgeColor: '#0060AF',
  },
  {
    id: 'minderi',
    group: 'bank',
    name: 'Bank Minderi Sejahtera',
    shortName: 'Bank Minderi',
    subtitle: 'Bank pelesetan berlogo pita emas · Verifikasi otomatis simulasi',
    ctaLabel: 'Bayar via Transfer Bank Minderi',
    badgeColor: '#003D79',
  },
  {
    id: 'bkn',
    group: 'bank',
    name: 'BKN (Bank Kurang Nyata)',
    shortName: 'BKN',
    subtitle: 'Transfer m-Banking cepat khusus transaksi berhalu ria',
    ctaLabel: 'Bayar via Transfer BKN',
    badgeColor: '#F15A23',
  },
  {
    id: 'bru',
    group: 'bank',
    name: 'BRU (Bank Rakyat Uang-Uangan)',
    shortName: 'BRU',
    subtitle: 'Jaringan satelit desa sampai ke Paris · Gratis biaya admin',
    ctaLabel: 'Bayar via Transfer BRU',
    badgeColor: '#00529C',
  },
  {
    id: 'halupay',
    group: 'wallet',
    name: 'Saldo Virtual HaluPay',
    shortName: 'Saldo HaluPay',
    subtitle: 'Menggunakan saldo triliunan di akun Orang Kaya Anda',
    ctaLabel: 'Bayar Pakai Saldo HaluPay',
    badgeColor: '#0194F3',
  },
  {
    id: 'blackcard',
    group: 'card',
    name: 'Black Card Unlimited (Opsional)',
    shortName: 'Black Card Unlimited',
    subtitle: 'Kartu logam hitam tanpa limit bagi yang ingin gaya konglomerat',
    ctaLabel: 'Bayar Pakai Black Card Unlimited',
    badgeColor: '#0F172A',
  },
];

export const ORIGIN_CITIES: CityOption[] = [
  {
    code: 'CGK',
    name: 'Jakarta',
    country: 'Indonesia',
    airport: 'Bandara Internasional Soekarno-Hatta',
    terminalDepart: 'Terminal 3 Eksekutif',
    terminalArrive: 'Terminal 3 Kedatangan',
    region: 'indonesia',
    tagline: 'Keberangkatan utama dari gerbang ibu kota',
    isPopular: true,
  },
  {
    code: 'SUB',
    name: 'Surabaya',
    country: 'Indonesia',
    airport: 'Bandara Internasional Juanda',
    terminalDepart: 'Terminal 2 Internasional',
    terminalArrive: 'Terminal 2 Kedatangan',
    region: 'indonesia',
    tagline: 'Jalur penerbangan eksekutif Jawa Timur',
    isPopular: true,
  },
  {
    code: 'DPS',
    name: 'Bali / Denpasar',
    country: 'Indonesia',
    airport: 'Bandara Internasional I Gusti Ngurah Rai',
    terminalDepart: 'Terminal Internasional VIP',
    terminalArrive: 'Terminal Kedatangan VIP',
    region: 'indonesia',
    tagline: 'Berangkat langsung dari terminal pulau dewata',
    isPopular: true,
  },
  {
    code: 'BDO',
    name: 'Bandung',
    country: 'Indonesia',
    airport: 'Bandara Husein Sastranegara',
    terminalDepart: 'Terminal Charter 1',
    terminalArrive: 'Terminal Kedatangan',
    region: 'indonesia',
    tagline: 'Akses terbang cepat dari udara sejuk Bandung',
  },
  {
    code: 'KNO',
    name: 'Medan',
    country: 'Indonesia',
    airport: 'Bandara Internasional Kualanamu',
    terminalDepart: 'Terminal Utama Wing A',
    terminalArrive: 'Terminal Kedatangan',
    region: 'indonesia',
    tagline: 'Hub penerbangan internasional Sumatra Utara',
  },
  {
    code: 'YIA',
    name: 'Yogyakarta',
    country: 'Indonesia',
    airport: 'Bandara Internasional Yogyakarta',
    terminalDepart: 'Terminal Eksekutif',
    terminalArrive: 'Terminal Kedatangan',
    region: 'indonesia',
    tagline: 'Keberangkatan modern langsung dari Kulon Progo',
  },
  {
    code: 'UPG',
    name: 'Makassar',
    country: 'Indonesia',
    airport: 'Bandara Internasional Sultan Hasanuddin',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Terminal Kedatangan',
    region: 'indonesia',
    tagline: 'Pintu gerbang penerbangan Indonesia Timur',
  },
];

export const DESTINATION_CITIES: CityOption[] = [
  {
    code: 'CDG',
    name: 'Paris (Champ-de-Mars)',
    country: 'Prancis',
    airport: 'Paris Charles de Gaulle Airport',
    terminalDepart: 'Terminal 2E',
    terminalArrive: 'Terminal 2E (Premier Gate)',
    region: 'internasional',
    tagline: 'Penthouse menghadap Menara Eiffel & belanja di Champs-Élysées',
    isPopular: true,
  },
  {
    code: 'ZRH',
    name: 'Zermatt / Swiss Alps',
    country: 'Swiss',
    airport: 'Zurich Airport',
    terminalDepart: 'Terminal E',
    terminalArrive: 'Terminal E + Alpine Transfer',
    region: 'internasional',
    tagline: 'Chalet kaca hangat di tengah salju abadi Matterhorn',
    isPopular: true,
  },
  {
    code: 'MCM',
    name: 'Monte Carlo',
    country: 'Monako',
    airport: 'Nice Côte d’Azur Airport',
    terminalDepart: 'Terminal 2',
    terminalArrive: 'Monte Carlo Heliport Pier',
    region: 'internasional',
    tagline: 'Pelabuhan superyacht megah & sirkuit tepi laut Riviera',
  },
  {
    code: 'MLE',
    name: 'Maladewa (Private Atoll)',
    country: 'Maladewa',
    airport: 'Velana International Airport',
    terminalDepart: 'Seaplane Terminal',
    terminalArrive: 'Private Atoll Jetty',
    region: 'internasional',
    tagline: 'Villa di atas laguna biru jernih tanpa gangguan tetangga',
    isPopular: true,
  },
  {
    code: 'HND',
    name: 'Tokyo (Ginza & Shibuya)',
    country: 'Jepang',
    airport: 'Tokyo Haneda Airport',
    terminalDepart: 'Terminal 3',
    terminalArrive: 'Terminal 3 (Premier Lane)',
    region: 'internasional',
    tagline: 'Suite pencakar langit Ginza & omakase Wagyu A5 tengah malam',
    isPopular: true,
  },
  {
    code: 'KIX',
    name: 'Kyoto (Arashiyama)',
    country: 'Jepang',
    airport: 'Kansai International Airport',
    terminalDepart: 'Terminal 1',
    terminalArrive: 'Terminal 1 VIP Lane',
    region: 'internasional',
    tagline: 'Ryokan onsen pribadi di tengah hutan bambu yang tenang',
  },
  {
    code: 'ICN',
    name: 'Seoul (Gangnam)',
    country: 'Korea Selatan',
    airport: 'Incheon International Airport',
    terminalDepart: 'Terminal 2',
    terminalArrive: 'Terminal 2 Concourse',
    region: 'internasional',
    tagline: 'Penthouse Lotte Signiel & belanja butik eksklusif Cheongdam',
    isPopular: true,
  },
  {
    code: 'SIN',
    name: 'Singapura (Marina Bay)',
    country: 'Singapura',
    airport: 'Singapore Changi Airport',
    terminalDepart: 'Terminal 3',
    terminalArrive: 'Terminal 3 JetQuay VIP',
    region: 'internasional',
    tagline: 'Kolam renang di langit Marina Bay & jalan santai di Orchard',
  },
  {
    code: 'DXB',
    name: 'Dubai (Palm Jumeirah)',
    country: 'Uni Emirat Arab',
    airport: 'Dubai International Airport',
    terminalDepart: 'Terminal 3',
    terminalArrive: 'Terminal 3 (Concourse A)',
    region: 'internasional',
    tagline: 'Hotel ikonik tepi teluk & tur gurun naik mobil mewah',
  },
  {
    code: 'JED',
    name: 'Makkah / Jeddah',
    country: 'Arab Saudi',
    airport: 'King Abdulaziz International Airport',
    terminalDepart: 'Terminal 1',
    terminalArrive: 'Terminal 1 Eksekutif',
    region: 'internasional',
    tagline: 'Suite pemandangan langsung Masjidil Haram dengan layanan penuh',
  },
  {
    code: 'MXP',
    name: 'Danau Como & Milan',
    country: 'Italia',
    airport: 'Milan Malpensa Airport',
    terminalDepart: 'Terminal 1',
    terminalArrive: 'Terminal 1 Private Lounge',
    region: 'internasional',
    tagline: 'Vila klasik pinggir Danau Como lengkap dengan perahu kayu Riva',
  },
  {
    code: 'JTR',
    name: 'Santorini (Oia Caldera)',
    country: 'Yunani',
    airport: 'Santorini International Airport',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Caldera VIP Arrival',
    region: 'internasional',
    tagline: 'Rumah tebing putih menghadap matahari terbenam Laut Aegea',
  },
  {
    code: 'LHR',
    name: 'London (Mayfair)',
    country: 'Inggris',
    airport: 'London Heathrow Airport',
    terminalDepart: 'Terminal 5',
    terminalArrive: 'Terminal 5 (Windsor Suite)',
    region: 'internasional',
    tagline: 'Townhouse klasik di Mayfair & jamuan teh sore kerajaan',
  },
  {
    code: 'IST',
    name: 'Istanbul (Bosphorus)',
    country: 'Turki',
    airport: 'Istanbul Airport',
    terminalDepart: 'Terminal Internasional',
    terminalArrive: 'CIP Lounge Arrival',
    region: 'internasional',
    tagline: 'Istana pinggir Selat Bosphorus & pelayaran senja dua benua',
  },
  {
    code: 'JFK',
    name: 'New York (Manhattan)',
    country: 'Amerika Serikat',
    airport: 'John F. Kennedy International Airport',
    terminalDepart: 'Terminal 4',
    terminalArrive: 'Terminal 4 VIP Customs',
    region: 'internasional',
    tagline: 'Penthouse Fifth Avenue menghadap Central Park & tur helikopter',
    isPopular: true,
  },
  {
    code: 'BOB',
    name: 'Bora-Bora Lagoon',
    country: 'Polinesia Prancis',
    airport: 'Motu Mute Airport',
    terminalDepart: 'Lagoon Terminal',
    terminalArrive: 'Overwater Boat Dock',
    region: 'internasional',
    tagline: 'Resor di atas air terpencil di tengah Samudra Pasifik Selatan',
  },
  {
    code: 'SYD',
    name: 'Sydney (Harbourfront)',
    country: 'Australia',
    airport: 'Sydney Kingsford Smith Airport',
    terminalDepart: 'Terminal 1',
    terminalArrive: 'Terminal 1 Premier',
    region: 'internasional',
    tagline: 'Berlayar di depan Sydney Opera House & penthouse tepi pelabuhan',
  },
  {
    code: 'DPS',
    name: 'Uluwatu Cliffside, Bali',
    country: 'Indonesia',
    airport: 'Bandara Internasional I Gusti Ngurah Rai',
    terminalDepart: 'Terminal Domestik',
    terminalArrive: 'Terminal Domestik VIP',
    region: 'indonesia',
    tagline: 'Vila tebing Samudra Hindia dengan kolam infinity pribadi',
    isPopular: true,
  },
  {
    code: 'LBJ',
    name: 'Labuan Bajo (Pulau Komodo)',
    country: 'Indonesia',
    airport: 'Bandara Internasional Komodo',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Marina Yacht Pier',
    region: 'indonesia',
    tagline: 'Sewa kapal phinisi mewah mengarungi Taman Nasional Komodo',
    isPopular: true,
  },
  {
    code: 'SOQ',
    name: 'Raja Ampat (Misool & Wayag)',
    country: 'Indonesia',
    airport: 'Bandara Domine Eduard Osok',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Dermaga Speedboat Pribadi',
    region: 'indonesia',
    tagline: 'Resor eko-mewah di tengah gugusan karst & air sebening kristal',
    isPopular: true,
  },
  {
    code: 'TMC',
    name: 'Sumba (Nihi Cliffside)',
    country: 'Indonesia',
    airport: 'Bandara Tambolaka',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Safari Resort Transfer',
    region: 'indonesia',
    tagline: 'Resor terbaik dunia di pesisir liar Sumba dengan pantai pribadi',
  },
  {
    code: 'MDC',
    name: 'Likupang & Bunaken, Manado',
    country: 'Indonesia',
    airport: 'Bandara Internasional Sam Ratulangi',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Jetty Bahari VIP',
    region: 'indonesia',
    tagline: 'Yacht pribadi keliling taman laut Bunaken yang tenang',
  },
  {
    code: 'MLG',
    name: 'Bromo & Batu Highlands',
    country: 'Indonesia',
    airport: 'Bandara Abdul Rachman Saleh',
    terminalDepart: 'Terminal Utama',
    terminalArrive: 'Limo & Jeep VVIP Pickup',
    region: 'indonesia',
    tagline: 'Vila berkabut di puncak pegunungan & tur matahari terbit Bromo',
  },
];

export const TRAIN_ORIGIN_STATIONS: CityOption[] = [
  {
    code: 'GMR',
    name: 'Jakarta (Stasiun Gambir)',
    country: 'Indonesia',
    airport: 'Stasiun Gambir · Peron Eksekutif',
    terminalDepart: 'Peron 1 Eksekutif Gambir',
    terminalArrive: 'Peron Kedatangan Gambir',
    region: 'indonesia',
    tagline: 'Ruang tunggu khusus teh melati & kursi pijat sebelum kereta meluncur',
    isPopular: true,
  },
  {
    code: 'HLM',
    name: 'Jakarta Timur (Stasiun Halim)',
    country: 'Indonesia',
    airport: 'Stasiun Kereta Cepat Halim',
    terminalDepart: 'Peron Kereta Cepat Halim',
    terminalArrive: 'Peron Kedatangan Halim',
    region: 'indonesia',
    tagline: 'Langsung melesat 350 km/jam tanpa kena macet tol Cikampek',
    isPopular: true,
  },
  {
    code: 'BDG',
    name: 'Bandung (Stasiun Bandung)',
    country: 'Indonesia',
    airport: 'Stasiun Bandung · Pintu Selatan',
    terminalDepart: 'Peron Selatan VIP',
    terminalArrive: 'Peron Kedatangan Bandung',
    region: 'indonesia',
    tagline: 'Keberangkatan udara sejuk lengkap dengan bolu susu hangat',
  },
  {
    code: 'YK',
    name: 'Yogyakarta (Stasiun Tugu)',
    country: 'Indonesia',
    airport: 'Stasiun Tugu Yogyakarta',
    terminalDepart: 'Peron 2 Tugu',
    terminalArrive: 'Peron Kedatangan Tugu',
    region: 'indonesia',
    tagline: 'Berangkat elegan tepat di jantung kota budaya Yogyakarta',
  },
  {
    code: 'SGU',
    name: 'Surabaya (Stasiun Gubeng)',
    country: 'Indonesia',
    airport: 'Stasiun Surabaya Gubeng',
    terminalDepart: 'Peron Utama Gubeng',
    terminalArrive: 'Peron Kedatangan Gubeng',
    region: 'indonesia',
    tagline: 'Gerbang kereta sleeper mewah lintas Jawa Timur hingga Eropa',
  },
];

export const TRAIN_DESTINATION_STATIONS: CityOption[] = [
  {
    code: 'BDG',
    name: 'Bandung (Dago & Lembang)',
    country: 'Indonesia',
    airport: 'Stasiun Bandung & Stasiun Padalarang',
    terminalDepart: 'Peron Eksekutif',
    terminalArrive: 'Peron Kedatangan Bandung',
    region: 'indonesia',
    tagline: 'Tiba dalam 30 menit lalu langsung ngopi cantik di Dago Pakar',
    isPopular: true,
  },
  {
    code: 'YK',
    name: 'Yogyakarta (Malioboro & Keraton)',
    country: 'Indonesia',
    airport: 'Stasiun Tugu Yogyakarta',
    terminalDepart: 'Peron 1',
    terminalArrive: 'Peron VVIP Tugu Jogja',
    region: 'indonesia',
    tagline: 'Kereta panoramic kaca lebar menyusuri sawah & gagahnya Merapi',
    isPopular: true,
  },
  {
    code: 'SGU',
    name: 'Surabaya (Pusat Kota)',
    country: 'Indonesia',
    airport: 'Stasiun Surabaya Gubeng Baru',
    terminalDepart: 'Peron 2',
    terminalArrive: 'Lounge Kedatangan Gubeng',
    region: 'indonesia',
    tagline: 'Tidur nyenyak di gerbong sleeper 180° lengkap makan malam steik',
  },
  {
    code: 'SLO',
    name: 'Solo (Stasiun Solo Balapan)',
    country: 'Indonesia',
    airport: 'Stasiun Solo Balapan',
    terminalDepart: 'Peron 1',
    terminalArrive: 'Peron Utama Solo Balapan',
    region: 'indonesia',
    tagline: 'Mampir kuliner tengkleng bintang lima dengan pengawalan nyaman',
  },
  {
    code: 'PAR',
    name: 'Paris (Gare du Nord)',
    country: 'Prancis',
    airport: 'Gare du Nord Station, Paris',
    terminalDepart: 'Track 8',
    terminalArrive: 'Peron Premier Gare du Nord',
    region: 'internasional',
    tagline: 'Kereta lintas Eropa penuh layanan kaviar & pemandangan pedesaan Prancis',
    isPopular: true,
  },
  {
    code: 'ZRM',
    name: 'Zermatt (Glacier Alpine)',
    country: 'Swiss',
    airport: 'Zermatt Bahnhof Station',
    terminalDepart: 'Alpine Track 1',
    terminalArrive: 'Zermatt Village Station',
    region: 'internasional',
    tagline: 'Gerbong kaca 360° menembus jembatan es & salju Pegunungan Alpen',
    isPopular: true,
  },
  {
    code: 'TYO',
    name: 'Tokyo – Kyoto (Shinkansen)',
    country: 'Jepang',
    airport: 'Tokyo Station (Shinkansen Hall)',
    terminalDepart: 'Track 19 Nozomi',
    terminalArrive: 'Kyoto Station VIP Exit',
    region: 'internasional',
    tagline: 'Meluncur 320 km/jam tanpa guncangan sambil makan bento Wagyu A5',
    isPopular: true,
  },
  {
    code: 'LDN',
    name: 'London (St. Pancras)',
    country: 'Inggris',
    airport: 'St. Pancras International Station',
    terminalDepart: 'Platform 5',
    terminalArrive: 'St. Pancras Eurostar Arrival',
    region: 'internasional',
    tagline: 'Menembus terowongan bawah laut Eropa dengan teh sore hangat di gerbong',
  },
  {
    code: 'VCE',
    name: 'Venesia (Santa Lucia)',
    country: 'Italia',
    airport: 'Stazione di Venezia Santa Lucia',
    terminalDepart: 'Track 1',
    terminalArrive: 'Dermaga Gondola Stasiun',
    region: 'internasional',
    tagline: 'Turun dari kereta klasik kayu mahoni langsung naik speedboat di kanal',
  },
];

export const YACHT_ORIGIN_DOCKS: CityOption[] = [
  {
    code: 'ANC',
    name: 'Jakarta Utara (Marina Ancol)',
    country: 'Indonesia',
    airport: 'Dermaga Marina Ancol',
    terminalDepart: 'Pier 1 Marina Ancol',
    terminalArrive: 'Dermaga Kedatangan Ancol',
    region: 'indonesia',
    tagline: 'Pelabuhan utama superyacht ibu kota dengan karpet merah langsung ke dek',
    isPopular: true,
  },
  {
    code: 'BEN',
    name: 'Bali (Pelabuhan Benoa)',
    country: 'Indonesia',
    airport: 'Pelabuhan Benoa Royal Yacht Pier',
    terminalDepart: 'Dermaga Benoa VVIP',
    terminalArrive: 'Dermaga Kedatangan Benoa',
    region: 'indonesia',
    tagline: 'Berlayar langsung dari marina eksklusif Bali Selatan menuju teluk eksotis',
    isPopular: true,
  },
  {
    code: 'LBJ',
    name: 'Labuan Bajo (Komodo Pier)',
    country: 'Indonesia',
    airport: 'Dermaga Komodo Marina Waterfront',
    terminalDepart: 'Pier Waterfront A',
    terminalArrive: 'Dermaga Kedatangan Bajo',
    region: 'indonesia',
    tagline: 'Titik sandar phinisi mewah & superyacht di gerbang Taman Nasional Komodo',
    isPopular: true,
  },
  {
    code: 'PIK',
    name: 'Jakarta (Pantai Mutiara PIK)',
    country: 'Indonesia',
    airport: 'Dermaga Sultan Pantai Mutiara PIK',
    terminalDepart: 'Jetty Privat PIK 1',
    terminalArrive: 'Jetty Kedatangan PIK',
    region: 'indonesia',
    tagline: 'Berangkat langsung dari dermaga perumahan elit tepi laut Jakarta',
  },
  {
    code: 'PRK',
    name: 'Surabaya (Tanjung Perak)',
    country: 'Indonesia',
    airport: 'Dermaga Perak Eksekutif Samudra',
    terminalDepart: 'Pier Eksekutif Timur',
    terminalArrive: 'Dermaga Kedatangan Perak',
    region: 'indonesia',
    tagline: 'Pelabuhan kapal pesiar mewah keberangkatan Jawa Timur & Karimunjawa',
  },
  {
    code: 'BTM',
    name: 'Batam / Kepri (Nongsa)',
    country: 'Indonesia',
    airport: 'Nongsa Point Luxury Marina Pier',
    terminalDepart: 'Pontoon VVIP Nongsa',
    terminalArrive: 'Dermaga Nongsa',
    region: 'indonesia',
    tagline: 'Marina privat menghadap Selat Singapura untuk rute pesiar lintas negara',
  },
  {
    code: 'MKS',
    name: 'Makassar (Losari Phinisi)',
    country: 'Indonesia',
    airport: 'Dermaga Phinisi Losari Nusantara',
    terminalDepart: 'Pier Phinisi Utama',
    terminalArrive: 'Dermaga Losari',
    region: 'indonesia',
    tagline: 'Keberangkatan tradisi pelaut Nusantara dengan kapal pesiar kelas dunia',
  },
];

export const YACHT_DESTINATION_DOCKS: CityOption[] = [
  {
    code: 'KMD',
    name: 'Pulau Padar & Pink Beach',
    country: 'Indonesia',
    airport: 'Dermaga Teluk Padar & Pink Beach VIP',
    terminalDepart: 'Pier Padar Selatan',
    terminalArrive: 'Dermaga Teluk Padar VIP',
    region: 'indonesia',
    tagline: 'Labuhkan jangkar di depan bukit ikonik Pulau Padar & pantai pasir merah muda',
    isPopular: true,
  },
  {
    code: 'RJA',
    name: 'Raja Ampat (Laguna Wayag)',
    country: 'Indonesia',
    airport: 'Dermaga Laguna Wayag & Misool Resort',
    terminalDepart: 'Jetty Wayag',
    terminalArrive: 'Dermaga Terapung Wayag',
    region: 'indonesia',
    tagline: 'Berlayar di antara gugusan batu karst hijau & terumbu karang terbaik dunia',
    isPopular: true,
  },
  {
    code: 'NSP',
    name: 'Nusa Penida & Lembongan',
    country: 'Indonesia',
    airport: 'Dermaga Crystal Bay Superyacht Mooring',
    terminalDepart: 'Pier Crystal Bay',
    terminalArrive: 'Dermaga Teluk Crystal VIP',
    region: 'indonesia',
    tagline: 'Snorkeling bersama pari manta langsung dari dek belakang superyacht Anda',
    isPopular: true,
  },
  {
    code: 'KRM',
    name: 'Kepulauan Karimunjawa',
    country: 'Indonesia',
    airport: 'Dermaga Pulau Menjangan Besar Privat',
    terminalDepart: 'Pier Menjangan',
    terminalArrive: 'Dermaga Laguna Karimun',
    region: 'indonesia',
    tagline: 'Perairan tenang sebening kaca di Laut Jawa untuk BBQ laut malam hari',
  },
  {
    code: 'SRB',
    name: 'Kepulauan Seribu (Pulau Macan)',
    country: 'Indonesia',
    airport: 'Dermaga Privat Pulau Macan & Bidadari',
    terminalDepart: 'Jetty Macan',
    terminalArrive: 'Dermaga Pulau Pribadi',
    region: 'indonesia',
    tagline: 'Pelayaran santai akhir pekan menikmati matahari terbenam tanpa jauh dari Jakarta',
  },
  {
    code: 'MCO',
    name: 'Monako (Port Hercule)',
    country: 'Monako',
    airport: 'Port Hercule Superyacht Pier',
    terminalDepart: 'Quai des États-Unis',
    terminalArrive: 'Dermaga Utama Port Hercule',
    region: 'internasional',
    tagline: 'Sandar tepat di jantung pelabuhan superyacht paling bergengsi di Laut Mediterania',
    isPopular: true,
  },
  {
    code: 'SEN',
    name: 'Singapura (Sentosa Cove)',
    country: 'Singapura',
    airport: 'ONE°15 Marina Sentosa Cove Pier',
    terminalDepart: 'Sentosa Berth A1',
    terminalArrive: 'Dermaga VVIP Sentosa Cove',
    region: 'internasional',
    tagline: 'Marina privat bertabur restoran mewah menghadap cakrawala Marina Bay',
    isPopular: true,
  },
  {
    code: 'MLE',
    name: 'Atol Maladewa (Lagoon Pier)',
    country: 'Maladewa',
    airport: 'Crossroads Maldives Superyacht Marina',
    terminalDepart: 'Atoll Pier 1',
    terminalArrive: 'Dermaga Laguna Maladewa',
    region: 'internasional',
    tagline: 'Berpindah dari satu pulau resor ke atol tak berpenghuni sesuka hati Anda',
    isPopular: true,
  },
  {
    code: 'IBZ',
    name: 'Ibiza & Formentera',
    country: 'Spanyol',
    airport: 'Marina Ibiza Magallanes VIP Berth',
    terminalDepart: 'Magallanes Pier',
    terminalArrive: 'Dermaga VIP Marina Ibiza',
    region: 'internasional',
    tagline: 'Pesta senja privat di atas dek menghadap laut biru Kepulauan Balearic',
  },
  {
    code: 'STR',
    name: 'Saint-Tropez (French Riviera)',
    country: 'Prancis',
    airport: 'Port de Saint-Tropez Riviera Dock',
    terminalDepart: 'Riviera Pier',
    terminalArrive: 'Dermaga Vieux-Port Saint-Tropez',
    region: 'internasional',
    tagline: 'Pelayaran elegan menyusuri pesisir Côte d’Azur bersama koki bahari pribadi',
  },
  {
    code: 'CAP',
    name: 'Amalfi & Pulau Capri',
    country: 'Italia',
    airport: 'Marina Grande di Capri Yacht Pier',
    terminalDepart: 'Capri Pier',
    terminalArrive: 'Dermaga Marina Grande Capri',
    region: 'internasional',
    tagline: 'Menyusuri tebing penuh lemon Amalfi hingga Gua Biru di atas kapal pesiar',
  },
  {
    code: 'MYK',
    name: 'Mykonos & Laut Aegea',
    country: 'Yunani',
    airport: 'Mykonos New Port Aegean Berth',
    terminalDepart: 'Aegean Pier',
    terminalArrive: 'Dermaga Utama Mykonos',
    region: 'internasional',
    tagline: 'Island hopping dari Mykonos ke Santorini dengan jacuzzi dek atas menyala',
  },
  {
    code: 'PHK',
    name: 'Phuket (Teluk Phang Nga)',
    country: 'Thailand',
    airport: 'Ao Po Grand Marina Pier',
    terminalDepart: 'Ao Po Pier 2',
    terminalArrive: 'Dermaga Ao Po Grand Marina',
    region: 'internasional',
    tagline: 'Menjelajahi tebing kapur hijau zamrud & laguna tersembunyi Laut Andaman',
  },
  {
    code: 'SYD',
    name: 'Sydney Harbourfront',
    country: 'Australia',
    airport: 'Darling Harbour Superyacht Wharf',
    terminalDepart: 'Wharf 7',
    terminalArrive: 'Dermaga Sydney Opera View',
    region: 'internasional',
    tagline: 'Menikmati makan malam di atas kapal tepat di depan Sydney Opera House',
  },
  {
    code: 'DXB',
    name: 'Dubai Marina & Palm',
    country: 'Uni Emirat Arab',
    airport: 'Dubai Harbour Palm Berth VIP',
    terminalDepart: 'Palm Berth 1',
    terminalArrive: 'Dermaga Dubai Harbour VIP',
    region: 'internasional',
    tagline: 'Berlayar mengelilingi pulau Palm Jumeirah & gedung pencakar langit teluk',
  },
];

export const HOTEL_PICKUP_CITIES: CityOption[] = [
  {
    code: 'JKT',
    name: 'Jakarta (Titik Jemput Anda)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi · Jln. ImajinasiKu No. 67',
    terminalDepart: 'Titik Jemput Driver Jakarta',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Driver pribadi bersarung tangan putih menjemput tepat di depan pintu rumah',
    isPopular: true,
  },
  {
    code: 'BDG',
    name: 'Bandung (Dago & Setiabudi)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi Area Bandung Raya',
    terminalDepart: 'Titik Jemput Driver Bandung',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Duduk santai di sedan mewah ber-AC dingin tanpa capek menyetir di tanjakan',
    isPopular: true,
  },
  {
    code: 'SBY',
    name: 'Surabaya (Pusat & Barat)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi Maybach / Alphard Surabaya',
    terminalDepart: 'Titik Jemput Driver Surabaya',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Dijemput tepat waktu dari kediaman langsung menuju hotel tujuan tanpa transit',
    isPopular: true,
  },
  {
    code: 'BAL',
    name: 'Bali (Seminyak & Canggu)',
    country: 'Indonesia',
    airport: 'Jemput Driver VVIP Area Vila & Bandara Bali',
    terminalDepart: 'Titik Jemput Driver Bali',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Bebas macet Canggu karena driver pribadi sudah siaga dengan rute pintas terbaik',
    isPopular: true,
  },
  {
    code: 'JOG',
    name: 'Yogyakarta (Kota & Sleman)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi Area Keraton & Sleman',
    terminalDepart: 'Titik Jemput Driver Jogja',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Penjemputan santai dengan camilan khas & air dingin di kabin belakang',
  },
  {
    code: 'MDN',
    name: 'Medan (Polonia & Pusat)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi Area Kota Medan',
    terminalDepart: 'Titik Jemput Driver Medan',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Antar-jemput eksklusif dengan bagasi lega untuk seluruh koper keluarga',
  },
  {
    code: 'MKS',
    name: 'Makassar (Losari & Pusat)',
    country: 'Indonesia',
    airport: 'Jemput Driver Pribadi Area Pantai Losari',
    terminalDepart: 'Titik Jemput Driver Makassar',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Layanan pengemudi ramah bersertifikat protokol tamu kehormatan',
  },
  {
    code: 'CGK',
    name: 'Bandara Soekarno-Hatta (CGK)',
    country: 'Indonesia',
    airport: 'Driver Pribadi Siaga di Pintu Kedatangan VVIP',
    terminalDepart: 'Gerbang Jemput VVIP CGK',
    terminalArrive: 'Lobby Hotel Tujuan',
    region: 'indonesia',
    tagline: 'Baru mendarat langsung disambut driver memegang papan nama Anda menuju hotel',
  },
];

export const HOTEL_DESTINATIONS: CityOption[] = [
  {
    code: 'CDG',
    name: 'Paris (Champs-Élysées & Eiffel)',
    country: 'Prancis',
    airport: 'Kawasan Hotel Bintang 5 & Penthouse Menara Eiffel',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Resepsionis VVIP Paris',
    region: 'internasional',
    tagline: 'Suite berjendela langsung ke Menara Eiffel lengkap antar-jemput driver pribadi',
    isPopular: true,
  },
  {
    code: 'ZRH',
    name: 'Zermatt / Swiss Alps',
    country: 'Swiss',
    airport: 'Chalet Salju & Resor Lereng Matterhorn',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Chalet Zermatt',
    region: 'internasional',
    tagline: 'Perapian hangat di tengah salju Alpen setelah diantar mobil listrik khusus',
    isPopular: true,
  },
  {
    code: 'MLE',
    name: 'Maladewa (Private Atoll)',
    country: 'Maladewa',
    airport: 'Resor Villa Atas Air & Laguna Privat',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Pavilion Resor Maladewa',
    region: 'internasional',
    tagline: 'Villa laguna biru dengan perosotan langsung ke laut & sarapan terapung',
    isPopular: true,
  },
  {
    code: 'HND',
    name: 'Tokyo (Ginza & Shibuya)',
    country: 'Jepang',
    airport: 'Hotel Pencakar Langit Ginza & Suite Kota',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Sky Lobby Ginza Tokyo',
    region: 'internasional',
    tagline: 'Pemandangan gemerlap Tokyo dari lantai 52 tanpa perlu jalan kaki cari taksi',
    isPopular: true,
  },
  {
    code: 'KIX',
    name: 'Kyoto (Arashiyama)',
    country: 'Jepang',
    airport: 'Ryokan Onsen Mewah Hutan Bambu',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Gerbang Kayu Ryokan Kyoto',
    region: 'internasional',
    tagline: 'Pemadian air panas pribadi di tengah taman zen tradisional Jepang',
  },
  {
    code: 'ICN',
    name: 'Seoul (Gangnam & Lotte)',
    country: 'Korea Selatan',
    airport: 'Penthouse Tertinggi Korea & Distrik Cheongdam',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby VVIP Gangnam Seoul',
    region: 'internasional',
    tagline: 'Menginap di menara tertinggi Seoul dengan akses lift khusus tamu kehormatan',
    isPopular: true,
  },
  {
    code: 'SIN',
    name: 'Singapura (Marina Bay)',
    country: 'Singapura',
    airport: 'Hotel Kolam Langit Marina Bay & Orchard',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Tower Lobby Marina Bay',
    region: 'internasional',
    tagline: 'Berenang di tepian kolam langit tertinggi dengan antar-jemput sedan mewah',
  },
  {
    code: 'DXB',
    name: 'Dubai (Palm Jumeirah)',
    country: 'Uni Emirat Arab',
    airport: 'Resor Tepi Teluk & Suite Bintang Tujuh',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Grand Atrium Palm Jumeirah',
    region: 'internasional',
    tagline: 'Suite berlapis aksen emas lengkap butler pribadi 24 jam penuh',
  },
  {
    code: 'JED',
    name: 'Makkah & Madinah',
    country: 'Arab Saudi',
    airport: 'Hotel Pemandangan Langsung Masjidil Haram',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Menara Zamzam VVIP',
    region: 'internasional',
    tagline: 'Akses lift langsung ke pelataran dengan kenyamanan penuh bagi keluarga',
  },
  {
    code: 'MXP',
    name: 'Danau Como, Italia',
    country: 'Italia',
    airport: 'Vila Klasik Tepi Danau & Resor Bellagio',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Taman Vila Danau Como',
    region: 'internasional',
    tagline: 'Resor klasik pinggir danau dengan taman bunga & teras sarapan menghadap air',
  },
  {
    code: 'JTR',
    name: 'Santorini (Oia Caldera)',
    country: 'Yunani',
    airport: 'Hotel Tebing Putih Menghadap Laut Aegea',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Terrace Lobby Oia Caldera',
    region: 'internasional',
    tagline: 'Kamar tebing putih dengan kolam gua hangat menghadap matahari terbenam',
  },
  {
    code: 'LHR',
    name: 'London (Mayfair)',
    country: 'Inggris',
    airport: 'Townhouse Kerajaan & Hotel Klasik Mayfair',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Mayfair London',
    region: 'internasional',
    tagline: 'Menginap elegan di pusat distrik bangsawan London dengan layanan teh sore',
  },
  {
    code: 'JFK',
    name: 'New York (Manhattan)',
    country: 'Amerika Serikat',
    airport: 'Hotel Fifth Avenue Menghadap Central Park',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Central Park Lobby Manhattan',
    region: 'internasional',
    tagline: 'Penthouse megah di jantung Manhattan dengan driver standby di lobi 24 jam',
    isPopular: true,
  },
  {
    code: 'BOB',
    name: 'Bora-Bora Lagoon',
    country: 'Polinesia Prancis',
    airport: 'Bungalo Atas Air Terpencil Pasifik Selatan',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Resepsionis Laguna Bora-Bora',
    region: 'internasional',
    tagline: 'Lantai kaca bening di ruang tamu melihat ikan tropis berenang di bawah kaki',
  },
  {
    code: 'DPS',
    name: 'Bali (Uluwatu & Seminyak)',
    country: 'Indonesia',
    airport: 'Resor Tebing Samudra Hindia & Vila Kolam Privat',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Tebing Uluwatu Bali',
    region: 'indonesia',
    tagline: 'Vila privat di atas tebing Uluwatu dengan kolam infinity & sunset sempurna',
    isPopular: true,
  },
  {
    code: 'LBJ',
    name: 'Labuan Bajo (Komodo Waterfront)',
    country: 'Indonesia',
    airport: 'Resor Tepi Pantai & Marina Pulau Komodo',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Resor Labuan Bajo',
    region: 'indonesia',
    tagline: 'Resor tepi laut dengan dermaga privat & pemandangan gugusan pulau Flores',
    isPopular: true,
  },
  {
    code: 'SOQ',
    name: 'Raja Ampat (Misool)',
    country: 'Indonesia',
    airport: 'Resor Eko-Mewah Atas Laut Gugusan Karst',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Pavilion Resor Misool',
    region: 'indonesia',
    tagline: 'Bangun tidur langsung disambut air laguna toska sejernih kristal',
    isPopular: true,
  },
  {
    code: 'TMC',
    name: 'Sumba (Nihi Cliffside)',
    country: 'Indonesia',
    airport: 'Resor Pantai Pribadi Terbaik Dunia di Sumba',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Resor Nihi Sumba',
    region: 'indonesia',
    tagline: 'Penginapan tepi pantai liar berkelas dunia dengan privasi mutlak',
  },
  {
    code: 'MLG',
    name: 'Bromo & Batu Highlands',
    country: 'Indonesia',
    airport: 'Vila Berkabut Pegunungan & Akses Matahari Terbit',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Vila Puncak Bromo',
    region: 'indonesia',
    tagline: 'Vila dingin dengan selimut tebal & driver pribadi pengantar ke penanjakan',
  },
  {
    code: 'BDG',
    name: 'Bandung (Lembang & Dago Pakar)',
    country: 'Indonesia',
    airport: 'Resor Hutan Pinus Sejuk & Vila Kabin Estetik',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Lobby Resor Dago Pakar',
    region: 'indonesia',
    tagline: 'Staycation adem di lereng hutan pinus tanpa perlu capek menyetir sendiri',
  },
  {
    code: 'JOG',
    name: 'Yogyakarta (Magelang & Keraton)',
    country: 'Indonesia',
    airport: 'Resor Mewah Menghadap Candi & Menoreh',
    terminalDepart: 'Check-in Hotel',
    terminalArrive: 'Pavilion Resor Yogyakarta',
    region: 'indonesia',
    tagline: 'Suite arsitektur Jawa klasik dengan layanan spa & butler penuh ketenangan',
  },
];

export function getOriginPool(category: SearchCategory): CityOption[] {
  if (category === 'kereta') return TRAIN_ORIGIN_STATIONS;
  if (category === 'yacht') return YACHT_ORIGIN_DOCKS;
  if (category === 'hotel') return HOTEL_PICKUP_CITIES;
  return ORIGIN_CITIES;
}

export function getDestinationPool(category: SearchCategory): CityOption[] {
  if (category === 'kereta') return TRAIN_DESTINATION_STATIONS;
  if (category === 'yacht') return YACHT_DESTINATION_DOCKS;
  if (category === 'hotel') return HOTEL_DESTINATIONS;
  return DESTINATION_CITIES;
}

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 'promo-pesawat-1',
    category: 'pesawat',
    categoryLabel: 'Tiket Pesawat',
    kicker: 'Terbang Kelas Atas',
    title: 'Cashback 90% Garuda Di Dadaku & Singa Lapar ke Paris',
    subtitle: 'Nikmati kabin suite pribadi, kursi rebah 180°, dan bonus tambah selimut sepuasnya.',
    code: 'LHAUTERBANG',
    badgeText: 'Hemat s.d. Rp 180 Miliar',
    image: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
  },
  {
    id: 'promo-hotel-1',
    category: 'hotel',
    categoryLabel: 'Hotel & Villa',
    kicker: 'Staycation Fantasi',
    title: 'Gratis Upgrade ke Penthouse Eiffel & Villa Maladewa',
    subtitle: 'Bayar pakai StopPay, OPO, atau KRIS-Pay. Kamar sudah ready sebelum Anda mendarat.',
    code: 'NGINEPMANTAP',
    badgeText: 'Bonus 2 Malam Gratis',
    image: '/src/assets/images/dest_maldives_villa_1796199200577.jpg',
  },
  {
    id: 'promo-xp-1',
    category: 'xperience',
    categoryLabel: 'Xperience',
    kicker: 'Akses Privat Tertutup',
    title: 'Sewa Tur Eksklusif Swiss Alps & Makan Malam di Paris',
    subtitle: 'Bebas antre wisatawan lain karena seluruh area disewa khusus hanya untuk rombongan Anda.',
    code: 'PRIVATETOUR',
    badgeText: 'Diskon 75% Paket VVIP',
    image: '/src/assets/images/dest_paris_penthouse_1796199199784.jpg',
  },
  {
    id: 'promo-jet-1',
    category: 'jet',
    categoryLabel: 'Sewa Jet',
    kicker: 'Charter Udara Tanpa Antre',
    title: 'Sewa Gulfstream G700 & Bombardier Gratis Avtur Sepuasnya',
    subtitle: 'Atur jadwal lepas landas sesuka hati dari apron FBO VVIP. Bebas antre imigrasi umum.',
    code: 'CHARTERJET',
    badgeText: 'Gratis Avtur & Catering',
    image: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
  },
  {
    id: 'promo-yacht-1',
    category: 'yacht',
    categoryLabel: 'Sewa Yacht',
    kicker: 'Pelayaran Samudra Privat',
    title: 'Sewa Superyacht Monako & Phinisi Labuan Bajo Gratis Biaya Sandar',
    subtitle: 'Lengkap dengan jacuzzi dek atas, jet ski, dan koki barbeque laut sepanjang pelayaran.',
    code: 'YACHTMEWAH',
    badgeText: 'Bonus Wahana Jet Ski',
    image: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
  },
  {
    id: 'promo-hotel-2',
    category: 'hotel',
    categoryLabel: 'Hotel & Villa',
    kicker: 'Liburan Musim Dingin',
    title: 'Chalet Salju Zermatt Diskon s.d. Rp 250 Miliar',
    subtitle: 'Lengkap dengan perapian pribadi dan pemandangan langsung Pegunungan Matterhorn.',
    code: 'ALPSCHALET',
    badgeText: 'Gratis Helikopter Ski',
    image: '/src/assets/images/dest_swiss_alps_1796199201268.jpg',
  },
  {
    id: 'promo-pesawat-2',
    category: 'pesawat',
    categoryLabel: 'Tiket Pesawat',
    kicker: 'Rute Domestik Mewah',
    title: 'Terbang Ndesolink & Kucing Air ke Bali Tanpa Delay',
    subtitle: 'Check-in langsung lewat ruang tunggu eksekutif dan gratis bawa oleh-oleh sekoper penuh.',
    code: 'NDESOVIP',
    badgeText: 'Gratis Bagasi 500 kg',
    image: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
  },
  {
    id: 'promo-kereta-1',
    category: 'kereta',
    categoryLabel: 'Kereta Api',
    kicker: 'Rel Panoramic & Sleeper',
    title: 'Naik Wushhh & Orient Halu Express Gratis 1 Gerbong Restorasi',
    subtitle: 'Nikmati pemandangan salju Swiss hingga sawah Jawa dari balik kaca panoramic tanpa desak-desakan.',
    code: 'RELMEWAH',
    badgeText: 'Bonus Menu Restorasi Sepuasnya',
    image: '/src/assets/images/dest_swiss_alps_1796199201268.jpg',
  },
];

export const FANCY_RECOMMENDATIONS = [
  {
    id: 'rec-paris',
    title: 'Le Royal Eiffel Penthouse',
    location: 'Paris, Prancis',
    destinationCode: 'CDG',
    category: 'hotel' as SearchCategory,
    rating: '5.0 · 4.820 Ulasan',
    priceMiliar: 185,
    unit: 'per malam',
    highlight: 'Sarapan croissant hangat dengan pemandangan langsung Menara Eiffel.',
    image: '/src/assets/images/dest_paris_penthouse_1796199199784.jpg',
  },
  {
    id: 'rec-maldives',
    title: 'Atoll Private Overwater Villa',
    location: 'Maladewa',
    destinationCode: 'MLE',
    category: 'hotel' as SearchCategory,
    rating: '5.0 · Pulau Utuh Tanpa Tetangga',
    priceMiliar: 420,
    unit: 'per malam',
    highlight: 'Villa di atas laut jernih dengan kolam pribadi dan dermaga seaplane.',
    image: '/src/assets/images/dest_maldives_villa_1796199200577.jpg',
  },
  {
    id: 'rec-swiss',
    title: 'Zermatt Matterhorn Glass Chalet',
    location: 'Zermatt, Swiss',
    destinationCode: 'ZRH',
    category: 'hotel' as SearchCategory,
    rating: '4.99 · Akses Helipad Pribadi',
    priceMiliar: 310,
    unit: 'per malam',
    highlight: 'Kolam infinity hangat di tengah pemandangan salju Pegunungan Alpen.',
    image: '/src/assets/images/dest_swiss_alps_1796199201268.jpg',
  },
  {
    id: 'rec-monaco',
    title: 'Superyacht Aurora 98m Charter',
    location: 'Monte Carlo, Monako',
    destinationCode: 'MCM',
    category: 'yacht' as SearchCategory,
    rating: '5.0 · Termasuk Helipad di Dek',
    priceMiliar: 890,
    unit: 'per pelayaran',
    highlight: 'Berlabuh eksklusif di Pelabuhan Monte Carlo dengan kru penuh.',
    image: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
  },
];

export const PARODY_AIRLINES = [
  {
    name: 'Garuda Di Dadaku Airlines',
    code: 'LHAU',
    flightNum: 'LHAU-892',
    aircraft: 'Boeing 777-300ER',
    color: '#0B5394',
    baggage: 'Kabin 14 kg + Bagasi 500 kg',
    cabinClass: 'First Class Suite',
    mealNote: 'Sate Maranggi & Kaviar Beluga + Gratis Tambah Mi Instan Jam 2 Pagi',
    comedyNote: 'Pramugari tetap tersenyum tulus walau Anda cuma minta air putih 6 kali.',
  },
  {
    name: 'Singa Lapar Airlines',
    code: 'LHAU',
    flightNum: 'LHAU-308',
    aircraft: 'Airbus A350-900 ULR',
    color: '#1E3A8A',
    baggage: 'Kabin 14 kg + Walk-in Closet',
    cabinClass: 'Diamond Sky Suite',
    mealNote: 'Nasi Lemak Wagyu A5 & Es Teh Manis Gelas Kristal',
    comedyNote: 'Wi-Fi kabin kencang khusus buat unggah foto jendela pesawat ke Story.',
  },
  {
    name: 'Ndesolink',
    code: 'LHAU',
    flightNum: 'LHAU-705',
    aircraft: 'Airbus A330-900neo',
    color: '#059669',
    baggage: 'Kabin 10 kg + Bagasi 300 kg',
    cabinClass: 'Executive Comfort Pod',
    mealNote: 'Ayam Geprek Sambal Matah Plating Bintang 5',
    comedyNote: 'Kursi dijamin dekat jendela biar puas lihat awan dan pura-pura merenung.',
  },
  {
    name: 'Emirit Airways',
    code: 'LHAU',
    flightNum: 'LHAU-411',
    aircraft: 'Airbus A380-800',
    color: '#7F1D1D',
    baggage: 'Brankas Kabin + Bagasi 450 kg',
    cabinClass: 'Private Shower Residence',
    mealNote: 'Kambing Muda Panggang & Mocktail Kurma Emas',
    comedyNote: 'Boleh mandi air hangat di ketinggian 38.000 kaki sambil dengar lagu galau.',
  },
  {
    name: 'Daster Batik Air',
    code: 'LHAU',
    flightNum: 'LHAU-624',
    aircraft: 'Boeing 787-9 Dreamliner',
    color: '#991B1B',
    baggage: 'Kabin 12 kg + Bagasi 250 kg',
    cabinClass: 'Presidential Sleeper',
    mealNote: 'Rendang Daging Empuk + Puding Mangga Segar',
    comedyNote: 'Dapat piyama katun adem berdesain daster agar tidur makin pulas di udara.',
  },
  {
    name: 'Kucing Air',
    code: 'LHAU',
    flightNum: 'LHAU-119',
    aircraft: 'Boeing 737 MAX VIP',
    color: '#B45309',
    baggage: 'Kabin 10 kg + Bagasi 200 kg',
    cabinClass: 'Meong Priority Cabin',
    mealNote: 'Ikan Salmon Panggang & Croissant Hangat',
    comedyNote: 'Berangkat tepat waktu karena pilotnya tidak suka menunggu terlalu lama.',
  },
];

export const FACILITIES_BY_CATEGORY: Record<SearchCategory, string[]> = {
  pesawat: [
    'Jemputan Helikopter ke Bandara',
    'Menu Kaviar & Mi Instan Tengah Malam',
    'Kursi Rebah 180° Dekat Jendela',
    'Wi-Fi Satelit Buat Story Lancar',
    'Akses Hanggar VVIP Anti-Antre',
  ],
  hotel: [
    'Kamar Ready Sebelum Kedatangan',
    'Jemputan Helikopter dari Bandara',
    'Kolam Renang Pribadi Air Hangat',
    'Koki Sarapan di Balkon 24 Jam',
    'Layanan Butler Pribadi',
  ],
  xperience: [
    'Lokasi Ditutup Khusus (Privasi Total)',
    'Jemputan Helikopter & Limousine',
    'Fotografer Editorial Profesional',
    'Pawang Cuaca Cerah Pribadi',
    'Akses Masuk Tanpa Antre',
  ],
  jet: [
    'Pilot & Kru Kabin Siaga 24 Jam',
    'Akses Apron & Hanggar FBO Privat',
    'Kamar Tidur Utama di Udara',
    'Rute & Jam Lepas Landas Bebas Atur',
    'Wi-Fi Satelit Berkecepatan Tinggi',
  ],
  yacht: [
    'Kapten & Kru Kapal Pesiar Penuh',
    'Helipad Dek & Speedboat Tender',
    'Kolam Jacuzzi & Barbeque Laut',
    'Garasi Jet Ski, Seabob & Kapal Selam',
    'Izin Sandar Dermaga Utama VVIP',
  ],
  kereta: [
    'Gerbong Panoramic Kaca 360°',
    'Kabin Sleeper Ranjang Datar 180°',
    'Menu Restorasi Kereta Bintang 5',
    'Wi-Fi Cepat Sepanjang Rel',
    'Jemputan Helikopter di Stasiun Tujuan',
  ],
};

export const ADDONS_BY_CATEGORY: Record<SearchCategory, AddonOption[]> = {
  pesawat: [
    {
      id: 'flight-heli',
      name: 'Jemputan Helikopter Menuju Hanggar',
      description: 'Dijemput helikopter pribadi dari lapangan terdekat agar bebas macet menuju bandara.',
      priceMiliar: 18,
    },
    {
      id: 'flight-caviar',
      name: 'Paket Kaviar Beluga & Wagyu A5 di Udara',
      description: 'Hidangan 7 menu kelas Michelin yang dimasak langsung di dapur pesawat.',
      priceMiliar: 12,
    },
    {
      id: 'flight-carpet',
      name: 'Karpet Merah & 12 Pengawal di Tangga Pesawat',
      description: 'Penyambutan resmi saat naik dan turun pesawat di terminal kedatangan VVIP.',
      priceMiliar: 15,
    },
    {
      id: 'flight-lounge',
      name: 'Sewa 1 Ruang Tunggu Terminal Privat',
      description: 'Ruangan kedap suara lengkap dengan spa dan pijat refleksi sebelum lepas landas.',
      priceMiliar: 9,
    },
  ],
  hotel: [
    {
      id: 'hotel-ready',
      name: 'Persiapan Kamar VVIP & Suhu 18°C Sebelum Tiba',
      description: 'Kamar disterilkan, bak mandi air hangat terisi penuh, dan bunga segar siap menyambut.',
      priceMiliar: 10,
    },
    {
      id: 'hotel-chef',
      name: 'Private Chef Sarapan & Makan Malam di Balkon',
      description: 'Koki profesional memasak langsung hidangan favorit Anda di teras kamar.',
      priceMiliar: 22,
    },
    {
      id: 'hotel-late',
      name: 'Bebas Jam Check-out Seminggu Penuh',
      description: 'Santai tanpa terburu-buru berkemas meski jadwal check-out sudah lewat.',
      priceMiliar: 14,
    },
    {
      id: 'hotel-heli',
      name: 'Transfer Helikopter Bandara Langsung ke Atap Hotel',
      description: 'Mendarat mulus di helipad hotel tanpa perlu melewati lobi umum.',
      priceMiliar: 25,
    },
  ],
  xperience: [
    {
      id: 'xp-lockdown',
      name: 'Tutup Lokasi Wisata Khusus Untuk Anda Saja',
      description: 'Tidak ada pengunjung lain yang melintas saat Anda berfoto dan menikmati suasana.',
      priceMiliar: 45,
    },
    {
      id: 'xp-photo',
      name: 'Tim Fotografer & Videografer Editorial Harian',
      description: 'Dokumentasi sinematik 4K dan foto majalah siap unggah ke media sosial.',
      priceMiliar: 8,
    },
    {
      id: 'xp-weather',
      name: 'Jasa Pawang Cuaca Cerah & Langit Biru',
      description: 'Menjaga cuaca tetap teduh dan estetik sepanjang sesi wisata berlangsung.',
      priceMiliar: 11,
    },
    {
      id: 'xp-limo',
      name: 'Limousine Rolls-Royce Standby di Pintu Keluar',
      description: 'Kendaraan dingin siap mengantar Anda pulang atau berpindah lokasi kapan saja.',
      priceMiliar: 16,
    },
  ],
  jet: [
    {
      id: 'jet-heli',
      name: 'Transfer Helikopter Langsung ke Tangga Jet di Apron',
      description: 'Terbang dari titik jemput rumah langsung ke apron hanggar jet pribadi.',
      priceMiliar: 28,
    },
    {
      id: 'jet-chef',
      name: 'Koki Bintang Michelin & Kaviar Bar di Ketinggian 45.000 Kaki',
      description: 'Masakan panas dimasak langsung selama penerbangan berlangsung.',
      priceMiliar: 19,
    },
    {
      id: 'jet-limo',
      name: 'Iring-iringan Limousine di Bandara Tujuan',
      description: 'Konvoi kendaraan mewah sudah menanti di samping roda pesawat saat mendarat.',
      priceMiliar: 22,
    },
    {
      id: 'jet-cargo',
      name: 'Asuransi & Kabin Khusus Koleksi Tas & Jam Mewah',
      description: 'Ruang simpan anti-guncangan dengan pengawasan suhu optimal.',
      priceMiliar: 14,
    },
  ],
  yacht: [
    {
      id: 'yacht-heli',
      name: 'Pendaratan Helikopter Langsung di Dek Atas Yacht',
      description: 'Menghubungkan rute darat langsung menuju geladak kapal di tengah laut.',
      priceMiliar: 32,
    },
    {
      id: 'yacht-toys',
      name: 'Paket Jet Ski, Seabob & Kapal Selam Mini',
      description: 'Seluruh wahana permainan laut siap diturunkan kapan pun kapal buang sauh.',
      priceMiliar: 35,
    },
    {
      id: 'yacht-bbq',
      name: 'Pesta Barbeque Lobster & Bartender Dek Malam',
      description: 'Jamuan makan malam di bawah bintang diiringi musik akustik di tengah samudra.',
      priceMiliar: 20,
    },
    {
      id: 'yacht-dock',
      name: 'Izin Sandar Posisi Terdepan Pelabuhan Monako / Bajo',
      description: 'Mendapatkan slot sandar paling bergengsi dan strategis di dermaga utama.',
      priceMiliar: 25,
    },
  ],
  kereta: [
    {
      id: 'ka-restorasi',
      name: 'Sewa 1 Gerbong Restorasi Kaca Penuh Privat',
      description: 'Gerbong makan khusus untuk rombongan Anda lengkap dengan pramusaji dan barista.',
      priceMiliar: 16,
    },
    {
      id: 'ka-heli',
      name: 'Jemputan Helikopter Tepat di Samping Peron Stasiun',
      description: 'Begitu kereta berhenti, langsung pindah ke helikopter menuju hotel tanpa lewat jalan macet.',
      priceMiliar: 21,
    },
    {
      id: 'ka-suite',
      name: 'Upgrade ke Kamar Tidur Utama & Bak Mandi Hangat di Gerbong',
      description: 'Gerbong pribadi kedap suara dengan kasur king size sepanjang perjalanan.',
      priceMiliar: 19,
    },
    {
      id: 'ka-music',
      name: 'Pemain Biola Akustik Live di Lorong Gerbong',
      description: 'Mengiringi waktu santap sore sambil memandang pemandangan gunung dan sawah.',
      priceMiliar: 9,
    },
  ],
};

export const JASA_ADDONS: AddonOption[] = [
  {
    id: 'jasa-uniform',
    name: 'Seragam Protokoler Bordir Inisial Pemesan',
    description: 'Seluruh kru bertugas mengenakan jas khusus berlogo pribadi keluarga Anda.',
    priceMiliar: 7,
  },
  {
    id: 'jasa-overtime',
    name: 'Jaminan Siaga Lembur 24 Jam Tanpa Batas',
    description: 'Kru tetap siaga penuh walau Anda mendadak meminta layanan pukul 03.00 dini hari.',
    priceMiliar: 14,
  },
  {
    id: 'jasa-heli',
    name: 'Transportasi Helikopter Pribadi Untuk Kru & Anda',
    description: 'Memastikan seluruh tim dan Anda bergerak cepat tanpa terkena macet di jalan raya.',
    priceMiliar: 22,
  },
  {
    id: 'jasa-nda',
    name: 'Kontrak Kerahasiaan Tingkat Diplomatik (NDA)',
    description: 'Seluruh aktivitas dan gaya hidup mewah Anda dijamin aman dari sorotan publik.',
    priceMiliar: 10,
  },
];

export const JASA_SULTAN_LIST: JasaSultanItem[] = [
  {
    id: 'jasa-pilot',
    name: 'Pilot Jet Pribadi Siaga 24 Jam',
    personName: 'Kapten Hendra Wijaya',
    companyName: 'PT. Terbang Santai Dirgantara Tbk.',
    companyReg: 'AHU-008812.LHAU.2026',
    category: 'Aviasi & Penerbangan Privat',
    experience: '18.400 Jam Terbang Internasional',
    rating: '5.0 (420 Klien)',
    description:
      'Pilot senior bersertifikat lintas benua yang siap menerbangkan jet pribadi Anda kapan pun dibutuhkan, termasuk permintaan mendadak tengah malam.',
    highlights: [
      'Menguasai jalur udara Eropa, Timur Tengah & Asia Pasifik',
      'Koordinasi izin mendarat VVIP tanpa antre menara',
      'Laporan kesiapan pesawat 2 jam sebelum berangkat',
    ],
    serviceScope: [
      'Menyiapkan rencana terbang dan inspeksi kesiapan pesawat sebelum keberangkatan.',
      'Melaksanakan penerbangan antar-negara sesuai jadwal yang ditentukan Pihak Pemesan.',
      'Menjamin kenyamanan pendaratan mulus dan koordinasi penjemputan darat/helikopter.',
    ],
    priceMiliar: 65,
    unitLabel: 'per hari',
    accentColor: '#0194F3',
  },
  {
    id: 'jasa-butler',
    name: 'Kepala Butler & Asisten Rumah Tangga VIP',
    personName: 'Sebastian Santoso',
    companyName: 'Konsorsium Butler Anggun Parodi Ltd.',
    companyReg: 'REG-BKL-99104-PARODI',
    category: 'Tata Graha & Protokoler',
    experience: '15 Tahun Mengelola Villa & Penthouse Eropa',
    rating: '5.0 (812 Klien)',
    description:
      'Memastikan seluruh kamar hotel, villa, koper, hingga jadwal makan dan teh sore Anda tertata rapi dengan standar layanan istana.',
    highlights: [
      'Mengecek kesiapan kamar & suhu ruangan sebelum Anda tiba',
      'Menata koper & menyetrika pakaian secara profesional',
      'Fasih bahasa Inggris, Prancis, dan Jawa halus',
    ],
    serviceScope: [
      'Melakukan inspeksi menyeluruh terhadap kamar hotel atau villa sebelum kedatangan pemesan.',
      'Mengelola penataan bagasi, reservasi restoran privat, dan kebutuhan harian selama masa tugas.',
      'Menjaga tata krama dan kerahasiaan penuh lingkungan pribadi pemesan.',
    ],
    priceMiliar: 32,
    unitLabel: 'per hari',
    accentColor: '#059669',
  },
  {
    id: 'jasa-pawang',
    name: 'Spesialis Pawang Cuaca & Langit Cerah',
    personName: 'Raden Rara Atmosfer',
    companyName: 'Biro Geser Awan Global Corp.',
    companyReg: 'CERT-CUACA-007-LHAU',
    category: 'Pengendalian Cuaca Acara & Liburan',
    experience: 'Berpengalaman di Pernikahan & Yacht Mediterania',
    rating: '4.99 (1.024 Klien)',
    description:
      'Mengondisikan cuaca cerah berawan dan angin sepoi-sepoi di sekitar villa, pantai pribadi, maupun dek kapal pesiar selama Anda berlibur.',
    highlights: [
      'Pemantauan awan hujan radius 25 km secara berkala',
      'Menjaga cahaya senja tetap estetik untuk sesi foto',
      'Siaga jarak jauh maupun hadir langsung di lokasi',
    ],
    serviceScope: [
      'Menjaga kondisi langit cerah di area penugasan yang disepakati.',
      'Melaporkan prakiraan cuaca eksklusif setiap pagi kepada pemesan.',
      'Mengantisipasi hujan mendadak saat acara makan malam terbuka berlangsung.',
    ],
    priceMiliar: 28,
    unitLabel: 'per hari',
    accentColor: '#6D28D9',
  },
  {
    id: 'jasa-chef',
    name: 'Koki Bintang 5 Michelin Pribadi',
    personName: 'Chef Junaedi Pradana',
    companyName: 'Dapur Megabintang Culinary Pte. Ltd.',
    companyReg: 'CUL-MICHELIN-7741',
    category: 'Tata Boga & Kuliner Privat',
    experience: 'Mantan Kepala Dapur Restoran Paris & Tokyo',
    rating: '5.0 (650 Klien)',
    description:
      'Menghadirkan hidangan kelas dunia langsung di dapur villa, kamar penthouse, atau dek superyacht menggunakan bahan segar pilihan setiap pagi.',
    highlights: [
      'Spesialis Wagyu A5, Lobster Mediterania & Masakan Nusantara',
      'Penataan meja makan formal bergaya fine dining',
      'Menyesuaikan menu sesuai selera pribadi & alergi',
    ],
    serviceScope: [
      'Berbelanja bahan pangan premium langsung dari pemasok terbaik setempat.',
      'Menyiapkan sarapan, makan siang, dan makan malam fine dining di lokasi penugasan.',
      'Membersihkan kembali area dapur secara steril setelah jam makan selesai.',
    ],
    priceMiliar: 40,
    unitLabel: 'per hari',
    accentColor: '#D97706',
  },
  {
    id: 'jasa-bodyguard',
    name: 'Pasukan 20 Pengawal Eksekutif Berjas Hitam',
    personName: 'Komandan Bima Pratama & Tim',
    companyName: 'PT. Garda Pengawal Elit Sentosa Tbk.',
    companyReg: 'SEC-GARDA-2026-VIP',
    category: 'Keamanan & Pengawalan Khusus',
    experience: 'Pengawalan Tamu Negara & Selebritas Dunia',
    rating: '4.98 (530 Klien)',
    description:
      'Tim pengawalan profesional berformasi rapi untuk menjaga privasi dan kenyamanan Anda saat keluar-masuk bandara, butik mewah, dan hotel.',
    highlights: [
      '20 personel berjas hitam dengan komunikasi nirkabel',
      'Pengamanan jalur keluar-masuk dari kerumunan',
      'Koordinasi langsung dengan keamanan hotel setempat',
    ],
    serviceScope: [
      'Menyediakan 20 personel pengamanan berseragam jas hitam lengkap selama durasi kontrak.',
      'Melakukan pengawalan rute perjalanan dari kediaman hingga titik tujuan.',
      'Menjaga sterilitas area publik sekitar pemesan dengan pendekatan humanis namun tegas.',
    ],
    priceMiliar: 55,
    unitLabel: 'per hari',
    accentColor: '#0F172A',
  },
  {
    id: 'jasa-limo',
    name: 'Pengemudi Limousine Rolls-Royce & Protokol',
    personName: 'Haryanto Kusuma',
    companyName: 'Armada Eksekutif Roda Emas Sdn. Bhd.',
    companyReg: 'LIMO-EMAS-3319',
    category: 'Transportasi Darat Mewah',
    experience: '20 Tahun Pengemudi Diplomatik Tanpa Kecelakaan',
    rating: '5.0 (710 Klien)',
    description:
      'Layanan antar-jemput darat menggunakan Rolls-Royce Phantom bertirai privasi lengkap dengan minuman dingin dan pengemudi bersarung tangan putih.',
    highlights: [
      'Pembukaan pintu otomatis dengan protokol kesopanan',
      'Pengetahuan rute bebas macet di kota tujuan',
      'Interior kabin wangi & suhu terjaga 18°C',
    ],
    serviceScope: [
      'Menyiapkan unit kendaraan limousine dalam kondisi bersih, prima, dan penuh bahan bakar.',
      'Mengantar-jemput pemesan sesuai jadwal harian yang ditentukan.',
      'Membantu pengangkutan barang belanjaan serta bagasi ringan selama perjalanan darat.',
    ],
    priceMiliar: 25,
    unitLabel: 'per hari',
    accentColor: '#0284C7',
  },
];

function getRouteFlightProfile(_originCode: string, destinationCode: string) {
  const europeOrUk = ['CDG', 'ZRH', 'MCM', 'LHR', 'JTR', 'MXP', 'IST'].includes(destinationCode);
  const middleEast = ['DXB', 'JED'].includes(destinationCode);
  const eastAsia = ['HND', 'KIX', 'ICN'].includes(destinationCode);
  const singapore = destinationCode === 'SIN';
  const australia = destinationCode === 'SYD';
  const newYork = destinationCode === 'JFK';
  const maldives = destinationCode === 'MLE';
  const bora = destinationCode === 'BOB';
  const domestic = ['DPS', 'LBJ', 'MLG'].includes(destinationCode);
  const easternIndonesia = ['SOQ', 'TMC', 'MDC'].includes(destinationCode);

  if (singapore) {
    return [
      { depart: '08:05', arrive: '10:55', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Langsung ke Changi · Sampai sebelum jam makan siang.', mult: 0.72 },
      { depart: '13:30', arrive: '16:20', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Langsung · Langsung check-in Marina Bay Sands.', mult: 0.85 },
      { depart: '19:15', arrive: '22:05', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Penerbangan malam lihat gemerlap lampu pelabuhan.', mult: 0.78 },
    ];
  }

  if (domestic) {
    return [
      { depart: '07:15', arrive: '09:05', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Penerbangan langsung tanpa berhenti.', mult: 1.0 },
      { depart: '10:30', arrive: '12:25', offset: 0, dur: '1j 55mnt', transit: 'Langsung', transitDetail: 'Penerbangan langsung tanpa berhenti.', mult: 1.15 },
      { depart: '14:45', arrive: '16:35', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Penerbangan langsung tanpa berhenti.', mult: 1.35 },
      { depart: '18:20', arrive: '20:15', offset: 0, dur: '1j 55mnt', transit: 'Langsung', transitDetail: 'Bonus pemandangan senja dari jendela kiri.', mult: 1.08 },
      { depart: '20:50', arrive: '22:40', offset: 0, dur: '1j 50mnt', transit: 'Langsung', transitDetail: 'Tiba malam langsung dijemput sopir villa.', mult: 0.92 },
    ];
  }

  if (easternIndonesia) {
    return [
      { depart: '00:25', arrive: '06:30', offset: 0, dur: '4j 05mnt', transit: 'Langsung', transitDetail: 'Penerbangan langsung pagi buta · Sampai langsung lihat laut biru.', mult: 1.12 },
      { depart: '09:10', arrive: '15:40', offset: 0, dur: '4j 30mnt', transit: '1x Transit (UPG)', transitDetail: 'Transit singkat 45 menit di Makassar sambil ngopi.', mult: 0.96 },
      { depart: '11:50', arrive: '17:55', offset: 0, dur: '4j 05mnt', transit: 'Langsung', transitDetail: 'Langsung · Speedboat resor sudah bersiap di dermaga.', mult: 1.28 },
    ];
  }

  if (maldives) {
    return [
      { depart: '08:10', arrive: '11:25', offset: 0, dur: '5j 15mnt', transit: 'Langsung', transitDetail: 'Langsung ke Male + Seaplane Atoll.', mult: 1.0 },
      { depart: '11:45', arrive: '17:30', offset: 0, dur: '7j 45mnt', transit: '1x Transit (SIN)', transitDetail: 'Transit 1j 25m di Singapura (cukup buat beli kopi mahal).', mult: 1.25 },
      { depart: '16:15', arrive: '19:35', offset: 0, dur: '5j 20mnt', transit: 'Langsung', transitDetail: 'Langsung · Tiba pas makan malam tepi pantai.', mult: 1.4 },
      { depart: '21:10', arrive: '00:30', offset: 1, dur: '5j 20mnt', transit: 'Langsung', transitDetail: 'Penerbangan malam tenang tanpa tangisan bayi.', mult: 0.94 },
    ];
  }

  if (australia) {
    return [
      { depart: '20:15', arrive: '06:45', offset: 1, dur: '7j 30mnt', transit: 'Langsung', transitDetail: 'Penerbangan malam langsung ke Sydney Harbour.', mult: 1.08 },
      { depart: '09:40', arrive: '21:55', offset: 0, dur: '9j 15mnt', transit: '1x Transit (DPS)', transitDetail: 'Transit santai di Bali sebelum menyeberang ke Australia.', mult: 0.95 },
      { depart: '23:10', arrive: '09:35', offset: 1, dur: '7j 25mnt', transit: 'Langsung', transitDetail: 'Sarapan hangat sebelum melihat Sydney Opera House dari udara.', mult: 1.24 },
    ];
  }

  if (eastAsia) {
    return [
      { depart: '06:40', arrive: '16:05', offset: 0, dur: '7j 25mnt', transit: 'Langsung', transitDetail: 'Langsung · Tiba sore pas waktu makan malam hangat.', mult: 1.05 },
      { depart: '10:15', arrive: '21:50', offset: 0, dur: '9j 35mnt', transit: '1x Transit (SIN)', transitDetail: 'Transit 1j 30m di Changi (sempat foto air terjun mal).', mult: 0.96 },
      { depart: '23:25', arrive: '08:50', offset: 1, dur: '7j 25mnt', transit: 'Langsung', transitDetail: 'Penerbangan malam tidur pulas, bangun-bangun sudah sampai.', mult: 1.22 },
      { depart: '21:55', arrive: '07:15', offset: 1, dur: '7j 20mnt', transit: 'Langsung', transitDetail: 'Langsung · Sarapan spesial sebelum pesawat mendarat.', mult: 1.38 },
    ];
  }

  if (middleEast) {
    return [
      { depart: '00:15', arrive: '05:30', offset: 0, dur: '9j 15mnt', transit: 'Langsung', transitDetail: 'Langsung tanpa henti · Kabin luas serasa kamar hotel.', mult: 1.05 },
      { depart: '17:50', arrive: '23:10', offset: 0, dur: '9j 20mnt', transit: 'Langsung', transitDetail: 'Langsung · Pemandangan cakrawala gurun dari jendela.', mult: 1.28 },
      { depart: '12:30', arrive: '22:45', offset: 0, dur: '12j 15mnt', transit: '1x Transit (SIN)', transitDetail: 'Transit santai 2 jam di Singapura.', mult: 0.94 },
    ];
  }

  if (newYork) {
    return [
      { depart: '18:20', arrive: '07:15', offset: 1, dur: '23j 55mnt', transit: '1x Transit (DXB)', transitDetail: 'Transit 2j 15m di Dubai · Bisa mandi air hangat di lounge.', mult: 1.48 },
      { depart: '22:40', arrive: '11:05', offset: 1, dur: '23j 25mnt', transit: '1x Transit (HND)', transitDetail: 'Transit di Haneda Tokyo sebelum melintasi Samudra Pasifik.', mult: 1.35 },
      { depart: '00:15', arrive: '13:40', offset: 1, dur: '24j 25mnt', transit: '1x Transit (DOH)', transitDetail: 'Transit di Doha · Menu santapan tanpa batas sepanjang terbang.', mult: 1.25 },
    ];
  }

  if (bora) {
    return [
      { depart: '19:40', arrive: '16:20', offset: 1, dur: '21j 40mnt', transit: '1x Transit (AKL)', transitDetail: 'Transit 2j 10m di Auckland sambil luruskan kaki.', mult: 1.35 },
      { depart: '22:15', arrive: '18:50', offset: 1, dur: '20j 35mnt', transit: '1x Transit (HND)', transitDetail: 'Transit di Tokyo (sempat beli oleh-oleh mochi).', mult: 1.18 },
      { depart: '08:00', arrive: '05:10', offset: 1, dur: '22j 10mnt', transit: '1x Transit (SYD)', transitDetail: 'Transit di Sydney · Lanjut seaplane ke laguna.', mult: 1.0 },
    ];
  }

  if (europeOrUk) {
    return [
      { depart: '21:40', arrive: '07:25', offset: 1, dur: '14j 45mnt', transit: 'Langsung', transitDetail: 'Langsung ke Eropa · Tidur nyenyak di ranjang datar.', mult: 1.32 },
      { depart: '18:25', arrive: '06:50', offset: 1, dur: '16j 25mnt', transit: '1x Transit (SIN)', transitDetail: 'Transit 1j 35m di Singapura · Lounge buka 24 jam.', mult: 1.0 },
      { depart: '00:10', arrive: '13:45', offset: 0, dur: '16j 35mnt', transit: '1x Transit (DOH)', transitDetail: 'Transit 1j 50m di Doha · Sempat beli cokelat pistachio.', mult: 1.12 },
      { depart: '17:55', arrive: '07:10', offset: 1, dur: '17j 15mnt', transit: '1x Transit (DXB)', transitDetail: 'Transit 2j 05m di Dubai · Bebas beli parfum mahal.', mult: 1.24 },
      { depart: '23:50', arrive: '14:10', offset: 1, dur: '17j 20mnt', transit: '1x Transit (SIN)', transitDetail: 'Rute santai dengan waktu istirahat nyaman di lounge.', mult: 0.92 },
    ];
  }

  return [
    { depart: '08:15', arrive: '19:45', offset: 0, dur: '11j 30mnt', transit: 'Langsung', transitDetail: 'Penerbangan langsung VVIP.', mult: 1.0 },
  ];
}

export const PARODY_TRAINS = [
  {
    name: 'KA-HALU Argo Sultan Panoramic',
    code: 'LHAU',
    trainNum: 'LHAU-KA101',
    fleet: 'Gerbong Kaca Panoramic 360°',
    color: '#0D9488',
    baggage: 'Koper Unlimited + Lemari Baju Kabin',
    cabinClass: 'Priority Panoramic Suite',
    mealNote: 'Nasi Goreng Kambing Restorasi KA & Es Kopi Susu Gula Aren',
    comedyNote: 'Jendela kaca besar bikin foto pemandangan gunung tanpa terhalang tiang listrik.',
  },
  {
    name: 'Wushhh Kereta Kilat Sultan',
    code: 'LHAU',
    trainNum: 'LHAU-WSH88',
    fleet: 'Rangkaian Cepat 350 km/jam',
    color: '#DC2626',
    baggage: 'Kabin 20 kg + Bagasi Rak VVIP',
    cabinClass: 'First Class Velocity Pod',
    mealNote: 'Sushi Bento Wagyu Hangat & Matcha Latte Dingin',
    comedyNote: 'Saking cepatnya sampai tujuan, baru sempat buka bungkus camilan sudah disuruh turun.',
  },
  {
    name: 'Orient Halu Express',
    code: 'LHAU',
    trainNum: 'LHAU-OE777',
    fleet: 'Gerbong Klasik Kayu Mahoni',
    color: '#78350F',
    baggage: '3 Peti Bagasi Klasik + Pelayan Kabin',
    cabinClass: 'Royal Imperial Sleeper',
    mealNote: 'Sup Buntut Klasik & Steak Tenderloin Jamur Truffle',
    comedyNote: 'Suasana kabin klasik mewah serasa tokoh utama film misteri tapi bebas masalah.',
  },
  {
    name: 'Tokaido Shinkansen Ndeso VIP',
    code: 'LHAU',
    trainNum: 'LHAU-SHK99',
    fleet: 'Shinkansen N700S Gran Class',
    color: '#1D4ED8',
    baggage: 'Bagasi Eksekutif + Pengantar Stasiun',
    cabinClass: 'Gran Class Recliner',
    mealNote: 'Ramen Kaldu Kental & Ekiben Spesial Stasiun',
    comedyNote: 'Berangkat tepat ke detik ke-00 sehingga jam tangan Anda ikut terlihat lebih disiplin.',
  },
];

export function generateSearchResults(
  category: SearchCategory,
  originCode: string,
  destinationCode: string
): TravelListing[] {
  const originPool = getOriginPool(category);
  const destPool = getDestinationPool(category);
  const origin =
    originPool.find((c) => c.code === originCode) ??
    ORIGIN_CITIES.find((c) => c.code === originCode) ??
    originPool[0];
  const dest =
    destPool.find((d) => d.code === destinationCode) ??
    DESTINATION_CITIES.find((d) => d.code === destinationCode) ??
    destPool[0];
  const isDomestic = dest.region === 'indonesia';

  if (category === 'kereta') {
    const isIntlTrain = ['PAR', 'ZRM', 'TYO', 'LDN', 'VCE', 'CDG', 'ZRH', 'HND', 'LHR'].includes(
      destinationCode
    );
    const trainSchedules = isIntlTrain
      ? [
          { depart: '07:45', arrive: '11:20', offset: 0, dur: '3j 35mnt', transit: 'Langsung Antar-Stasiun', transitDetail: 'Melintasi jalur lembah salju & pedesaan tanpa berhenti lama.' },
          { depart: '12:15', arrive: '16:05', offset: 0, dur: '3j 50mnt', transit: '1x Transit (Peron VIP)', transitDetail: 'Singgah 10 menit di stasiun penghubung sambil isi ulang teh hangat.' },
          { depart: '20:30', arrive: '07:15', offset: 1, dur: '10j 45mnt', transit: 'Overnight Sleeper', transitDetail: 'Kereta malam beranjang datar, bangun pagi langsung lihat pemandangan tujuan.' },
        ]
      : [
          { depart: '06:30', arrive: '07:05', offset: 0, dur: '35 mnt (Kilat)', transit: 'Langsung Tanpa Henti', transitDetail: 'Kereta cepat non-stop langsung ke peron VVIP tujuan.' },
          { depart: '09:15', arrive: '14:40', offset: 0, dur: '5j 25mnt', transit: 'Langsung Panoramic', transitDetail: 'Melewati jembatan lembah hijau dan hamparan sawah.' },
          { depart: '19:45', arrive: '05:10', offset: 1, dur: '9j 25mnt', transit: 'Luxury Sleeper Malam', transitDetail: 'Tidur pulas dengan selimut bulu angsa sepanjang perjalanan rel.' },
        ];

    return trainSchedules.map((ts, idx) => {
      const tr = PARODY_TRAINS[idx % PARODY_TRAINS.length];
      const basePrice = isIntlTrain ? 95 : 42;
      const priceMiliar = basePrice + idx * 19;
      return {
        id: `train-${originCode}-${destinationCode}-${idx}`,
        category: 'kereta',
        providerName: tr.name,
        providerCode: tr.code,
        flightNumber: tr.trainNum,
        aircraftType: tr.fleet,
        originTerminal: origin.terminalDepart,
        destinationTerminal: dest.terminalArrive,
        transitDetail: ts.transitDetail,
        cabinBaggage: 'Kabin Gerbong VVIP',
        checkedBaggage: tr.baggage,
        mealNote: tr.mealNote,
        comedyNote: tr.comedyNote,
        arrivalDayOffset: ts.offset,
        providerColor: tr.color,
        title: `${tr.name} · ${tr.trainNum}`,
        subtitle: `${tr.cabinClass} (${tr.fleet}) menuju ${dest.name}`,
        originCode,
        destinationCode,
        departTime: ts.depart,
        arriveTime: ts.arrive,
        duration: ts.dur,
        transitLabel: ts.transit,
        baggage: tr.baggage,
        cabinClass: tr.cabinClass,
        priceMiliar,
        promoTag: "'RELMEWAH' Bonus Restorasi",
        guaranteeTag: 'Jaminan Gerbong Senyap',
        facilities: FACILITIES_BY_CATEGORY.kereta.filter((_, fIdx) => (idx + fIdx) % 2 === 0 || idx === 0),
      };
    });
  }

  if (category === 'pesawat') {
    const schedules = getRouteFlightProfile(originCode, destinationCode);

    return schedules.map((s, idx) => {
      const airline = PARODY_AIRLINES[idx % PARODY_AIRLINES.length];
      const basePrice = isDomestic ? 65 : 145;
      const priceMiliar = Math.round(basePrice * s.mult + idx * 21);
      const allFacs = FACILITIES_BY_CATEGORY.pesawat;
      const flightNo = `LHAU-${810 + idx * 37}`;

      return {
        id: `flight-${originCode}-${destinationCode}-${idx}`,
        category: 'pesawat',
        providerName: airline.name,
        providerCode: airline.code,
        flightNumber: flightNo,
        aircraftType: airline.aircraft,
        originTerminal: origin.terminalDepart,
        destinationTerminal: dest.terminalArrive,
        transitDetail: s.transitDetail,
        cabinBaggage: 'Kabin 14 kg',
        checkedBaggage: airline.baggage,
        mealNote: airline.mealNote,
        comedyNote: airline.comedyNote,
        arrivalDayOffset: s.offset,
        providerColor: airline.color,
        title: `${airline.name} · ${flightNo}`,
        subtitle: `${airline.cabinClass} (${airline.aircraft}) menuju ${dest.name}`,
        originCode,
        destinationCode,
        departTime: s.depart,
        arriveTime: s.arrive,
        duration: s.dur,
        transitLabel: s.transit,
        baggage: airline.baggage,
        cabinClass: airline.cabinClass,
        priceMiliar,
        promoTag: "'LHAUTERBANG' Hanya di Aplikasi",
        guaranteeTag: 'Best Price Guarantee',
        facilities: allFacs.filter((_, fIdx) => (idx + fIdx) % 2 === 0 || idx === 2),
      };
    });
  }

  if (category === 'hotel') {
    const cityShort = dest.name.split('(')[0].trim();
    const hotels = [
      {
        name: `Grand Palais Imperial ${cityShort}`,
        code: 'LHAU',
        color: '#0F172A',
        cabinClass: 'Penthouse 1 Lantai Penuh (950 m²)',
        price: isDomestic ? 110 : 285,
        img: '/src/assets/images/dest_paris_penthouse_1796199199784.jpg',
        comedyNote: 'Bantal selembut awan, sampai lupa jadwal pulang ke kenyataan.',
      },
      {
        name: `The Azure Overwater Sanctuary ${cityShort}`,
        code: 'LHAU',
        color: '#0194F3',
        cabinClass: 'Villa Privat dengan Kolam Infinity Hangat',
        price: isDomestic ? 165 : 410,
        img: '/src/assets/images/dest_maldives_villa_1796199200577.jpg',
        comedyNote: 'Air kolam hangat sepanjang hari biar tidak menggigil pas bikin konten.',
      },
      {
        name: `Chateau Royale & Helipad Retreat ${cityShort}`,
        code: 'LHAU',
        color: '#059669',
        cabinClass: 'Residence Suite + Layanan Butler 24 Jam',
        price: isDomestic ? 140 : 340,
        img: '/src/assets/images/dest_swiss_alps_1796199201268.jpg',
        comedyNote: 'Sabun dan sampo hotel ukuran 1 liter, bebas dibawa pulang tanpa rasa bersalah.',
      },
      {
        name: `Seven-Star Crown Hotel ${cityShort}`,
        code: 'LHAU',
        color: '#6D28D9',
        cabinClass: 'Royal Crown Suite · Pemandangan Panorama 360°',
        price: isDomestic ? 220 : 520,
        img: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
        comedyNote: 'Sarapan bisa diantar ke ranjang atau di atas pelampung kolam renang.',
      },
    ];

    const allFacs = FACILITIES_BY_CATEGORY.hotel;

    const originShort = origin.name.split('(')[0].trim();
    return hotels.map((h, idx) => ({
      id: `hotel-${originCode}-${destinationCode}-${idx}`,
      category: 'hotel',
      providerName: h.name,
      providerCode: h.code,
      flightNumber: `LHAU-HTL${10 + idx}`,
      aircraftType: 'Suite + Driver Pribadi',
      originTerminal: `Jemput Driver di ${originShort}`,
      destinationTerminal: `Lobby VVIP ${h.name}`,
      transitDetail: `Dijemput driver pribadi langsung dari ${origin.name} menuju lobi hotel di ${cityShort} — duduk manis tanpa capek-capek.`,
      cabinBaggage: '2 Butler 24 Jam',
      checkedBaggage: 'Driver Pribadi Standby',
      mealNote: 'Sarapan prasmanan & menu kamar 24 jam',
      comedyNote: h.comedyNote,
      arrivalDayOffset: 0,
      providerColor: h.color,
      title: h.name,
      subtitle: `${h.cabinClass} · Jemput Driver dari ${originShort} ke ${dest.name}`,
      originCode,
      destinationCode,
      departTime: '14:00 Check-in',
      arriveTime: '12:00 Check-out',
      duration: 'Jemputan Driver Pribadi',
      transitLabel: `Jemput Driver Pribadi dari ${originShort}`,
      baggage: 'Termasuk Sarapan & Driver Pribadi',
      cabinClass: h.cabinClass,
      priceMiliar: h.price,
      promoTag: "'NGINEPMANTAP' Kamar Ready Awal",
      guaranteeTag: 'Gratis Driver Pribadi & Upgrade Suite',
      facilities: allFacs.filter((_, fIdx) => (idx + fIdx) % 2 === 0 || idx === 1),
      image: h.img,
    }));
  }

  if (category === 'xperience') {
    const cityShort = dest.name.split('(')[0].trim();
    const xps = [
      {
        name: `Akses Tertutup Landmark Utama ${cityShort} Saat Senja`,
        code: 'LHAU',
        color: '#6D28D9',
        price: isDomestic ? 190 : 550,
        dur: '5 Jam Eksklusif',
        img: '/src/assets/images/dest_paris_penthouse_1796199199784.jpg',
        comedyNote: 'Tidak akan ada orang asing lewat di belakang foto estetik Anda.',
      },
      {
        name: `Tur Helikopter Panorama & Makan Siang Kaviar di ${cityShort}`,
        code: 'LHAU',
        color: '#D97706',
        price: isDomestic ? 145 : 320,
        dur: '3 Jam Panorama Udara',
        img: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
        comedyNote: 'Pilot siap berputar ulang di spot bagus kalau rekaman videonya belum pas.',
      },
      {
        name: `Belanja Privat Setelah Jam Tutup di Distrik Mewah ${cityShort}`,
        code: 'LHAU',
        color: '#0194F3',
        price: isDomestic ? 210 : 480,
        dur: '4 Jam Bebas Antre',
        img: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
        comedyNote: 'Penjaga toko bertepuk tangan setiap kali Anda menunjuk barang tanpa lihat harga.',
      },
    ];

    return xps.map((x, idx) => ({
      id: `xp-${destinationCode}-${idx}`,
      category: 'xperience',
      providerName: 'TravelHalu Xperience Curated',
      providerCode: x.code,
      flightNumber: `LHAU-XP${20 + idx}`,
      aircraftType: 'Akses Privat',
      originTerminal: origin.terminalDepart,
      destinationTerminal: `Lokasi Privat ${cityShort}`,
      transitDetail: 'Dijemput tepat di depan pintu penginapan.',
      cabinBaggage: 'Termasuk Fotografer',
      checkedBaggage: 'Privasi Total',
      mealNote: 'Jamuan makanan ringan & minuman dingin premium',
      comedyNote: x.comedyNote,
      arrivalDayOffset: 0,
      providerColor: x.color,
      title: x.name,
      subtitle: `Pengalaman tertutup khusus untuk rombongan Anda di ${dest.name}`,
      originCode,
      destinationCode,
      departTime: '17:30 VIP Access',
      arriveTime: '22:30 Selesai',
      duration: x.dur,
      transitLabel: 'Steril Pengunjung Umum',
      baggage: 'Termasuk Dokumentasi',
      cabinClass: 'VVIP Private Pass',
      priceMiliar: x.price,
      promoTag: "'PRIVATETOUR' Akses Tertutup",
      guaranteeTag: 'Jaminan Privasi Penuh',
      facilities: FACILITIES_BY_CATEGORY.xperience,
      image: x.img,
    }));
  }

  if (category === 'jet') {
    const jets = [
      {
        name: 'Gulfstream G700 Executive Charter',
        code: 'LHAU',
        flightNumber: 'LHAU-JET700',
        color: '#B48A28',
        price: isDomestic ? 480 : 1150,
        dur: 'Charter Pulang-Pergi',
        cabin: 'Kabin Kayu Mahoni + Kamar Tidur Utama',
        img: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
        comedyNote: 'Berangkat jam berapa saja terserah suasana hati, pesawat menunggu Anda.',
      },
      {
        name: 'Bombardier Global 8000 Royal Charter',
        code: 'LHAU',
        flightNumber: 'LHAU-JET800',
        color: '#0194F3',
        price: isDomestic ? 550 : 1420,
        dur: 'Charter Jarak Ultra-Jauh',
        cabin: '4 Zona Kabin + Ruang Rapat & Lounge',
        img: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
        comedyNote: 'Boleh ajak satu RT atau seluruh teman nongkrong biar kabin terasa ramai.',
      },
      {
        name: 'Dassault Falcon 10X Sky Penthouse',
        code: 'LHAU',
        flightNumber: 'LHAU-JET10X',
        color: '#0F172A',
        price: isDomestic ? 610 : 1580,
        dur: 'Charter Fleksibel 24 Jam',
        cabin: 'Jendela Panorama Kabin Terbesar + Bar Pribadi',
        img: '/src/assets/images/hero_sultan_jet_1796199199606.jpg',
        comedyNote: 'Pilot siap putar balik kalau ada barang belanjaan yang ketinggalan di hotel.',
      },
    ];

    return jets.map((j, idx) => ({
      id: `jet-${originCode}-${destinationCode}-${idx}`,
      category: 'jet',
      providerName: 'PT. Terbang Santai Aviasi Privat',
      providerCode: j.code,
      flightNumber: j.flightNumber,
      aircraftType: j.name,
      originTerminal: 'Apron Jet Pribadi (FBO VVIP)',
      destinationTerminal: dest.terminalArrive,
      transitDetail: 'Terbang langsung antar-FBO tanpa antre imigrasi umum.',
      cabinBaggage: 'Kargo Kabin Unlimited',
      checkedBaggage: 'Bebas Koper Belanja',
      mealNote: 'Menu pesanan khusus dimasak oleh koki pribadi di pesawat',
      comedyNote: j.comedyNote,
      arrivalDayOffset: 0,
      providerColor: j.color,
      title: j.name,
      subtitle: `${j.cabin} · Rute ${originCode} ⇄ ${destinationCode}`,
      originCode,
      destinationCode,
      departTime: 'Bebas Atur Jam',
      arriveTime: 'Sesuai Jadwal Anda',
      duration: j.dur,
      transitLabel: 'Langsung · Apron Khusus Jet',
      baggage: 'Kargo Unlimited',
      cabinClass: 'Private Jet Charter',
      priceMiliar: j.price,
      promoTag: "'CHARTERJET' Gratis Avtur",
      guaranteeTag: 'Pilot Siaga 24 Jam',
      facilities: FACILITIES_BY_CATEGORY.jet,
      image: j.img,
    }));
  }

  const cityShort = dest.name.split('(')[0].trim();
  const yachts = [
    {
      name: `Superyacht Aurora 98m · ${cityShort}`,
      code: 'LHAU',
      flightNumber: 'LHAU-YCT98',
      color: '#0F172A',
      price: isDomestic ? 690 : 1850,
      dur: 'Pelayaran Privat Samudra',
      cabin: '6 Dek · Kolam Air Hangat, Helipad & Ruang Sinema',
      img: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
      comedyNote: 'Tersedia obat anti mabuk laut rasa stroberi apabila ombak agak bersemangat.',
    },
    {
      name: `Oceanco Royal Explorer 110m · ${cityShort}`,
      code: 'LHAU',
      flightNumber: 'LHAU-YCT110',
      color: '#0194F3',
      price: isDomestic ? 820 : 2250,
      dur: 'Pelayaran Ekspedisi Mewah',
      cabin: 'Beach Club Terbuka + Garasi Jet Ski & Kapal Selam',
      img: '/src/assets/images/dest_monaco_yacht_1796199200138.jpg',
      comedyNote: 'Kapten kapal siap memarkir yacht di sudut terbaik agar latar foto matahari terbenam pas.',
    },
    {
      name: `Phinisi Nusantara Sultan 65m · ${cityShort}`,
      code: 'LHAU',
      flightNumber: 'LHAU-YCT65',
      color: '#B45309',
      price: isDomestic ? 450 : 1290,
      dur: 'Island Hopping Privat',
      cabin: 'Kabin Kayu Jati Ukir + Spa Dek Terbuka',
      img: '/src/assets/images/dest_maldives_villa_1796199200577.jpg',
      comedyNote: 'Angin laut sepoi-sepoi dijamin bikin lupa cicilan dunia nyata.',
    },
  ];

  return yachts.map((y, idx) => ({
    id: `yacht-${originCode}-${destinationCode}-${idx}`,
    category: 'yacht',
    providerName: 'PT. Samudra Sultan Yachting',
    providerCode: y.code,
    flightNumber: y.flightNumber,
    aircraftType: y.name,
    originTerminal: origin.airport,
    destinationTerminal: dest.airport,
    transitDetail: `Berlayar privat dari ${origin.airport} langsung menuju ${dest.airport} sesuai rute teluk pilihan Anda.`,
    cabinBaggage: '12 Suite Kabin Laut',
    checkedBaggage: 'Garasi Jet Ski & Tender',
    mealNote: 'Barbeque seafood segar & hidangan bahari oleh koki kapal pribadi',
    comedyNote: y.comedyNote,
    arrivalDayOffset: 0,
    providerColor: y.color,
    title: y.name,
    subtitle: `${y.cabin} · ${origin.name.split('(')[0].trim()} → ${dest.name}`,
    originCode,
    destinationCode,
    departTime: 'Bebas Atur Berlayar',
    arriveTime: 'Sesuai Rute Teluk',
    duration: y.dur,
    transitLabel: `${origin.code} → ${dest.code} · Dermaga VIP`,
    baggage: 'Wahana Air Lengkap',
    cabinClass: 'Superyacht Charter',
    priceMiliar: y.price,
    promoTag: "'YACHTMEWAH' Bonus Jet Ski",
    guaranteeTag: 'Kapten & Kru Bersertifikat',
    facilities: FACILITIES_BY_CATEGORY.yacht,
    image: y.img,
  }));
}

export function getAgentBriefing(params: {
  category: SearchCategory | 'jasa';
  providerName: string;
  destinationName: string;
  clientName: string;
}): { agentName: string; agencyTitle: string; message: string; helicopterStatus: string } {
  const { category, providerName, destinationName, clientName } = params;
  const cleanName = clientName.trim() || 'Orang Kaya';

  if (category === 'hotel') {
    return {
      agentName: 'Raka Pratama (Agen Akomodasi TravelHalu)',
      agencyTitle: 'Koordinator Hotel & Driver Pribadi',
      message: `Halo ${cleanName}, kamar dan suite pilihan Anda di ${providerName} (${destinationName}) sudah ready 100% dengan suhu 18°C. Driver pribadi kami juga siap menjemput langsung dari kota keberangkatan Anda sampai depan lobi—tinggal duduk santai tanpa capek-capek.`,
      helicopterStatus: 'Kamar Ready · Driver Pribadi & Sedan Mewah Siaga',
    };
  }

  if (category === 'pesawat') {
    return {
      agentName: 'Nadia Kusuma (Agen Tiket TravelHalu)',
      agencyTitle: 'Koordinator Penerbangan LHAU',
      message: `Halo ${cleanName}, armada ${providerName} tujuan ${destinationName} sudah siap di hanggar khusus. Jalur fast-track dan helikopter jemputan di imajinasi Anda sudah terhubung langsung ke tangga pesawat.`,
      helicopterStatus: 'Pesawat Siap Terbang · Helikopter Standby',
    };
  }

  if (category === 'xperience') {
    return {
      agentName: 'Dimas Mahendra (Kurator TravelHalu Xperience)',
      agencyTitle: 'Koordinator Akses Privat',
      message: `Halo ${cleanName}, lokasi eksklusif di ${destinationName} telah disterilkan untuk rombongan Anda. Tim dokumentasi dan helikopter penjemputan di imajinasi Anda sudah siaga di titik temu.`,
      helicopterStatus: 'Lokasi Steril · Kru Dokumentasi & Helikopter Siap',
    };
  }

  if (category === 'jet') {
    return {
      agentName: 'Bagas Wiratama (Manajer Aviasi TravelHalu)',
      agencyTitle: 'Koordinator Armada Jet Pribadi',
      message: `Halo ${cleanName}, unit jet pribadi ${providerName} tujuan ${destinationName} telah terisi penuh avturnya dan pilot siaga di apron FBO. Helikopter transfer dari Jln. ImajinasiKu No. 67 siap mengantar Anda ke tangga pesawat.`,
      helicopterStatus: 'Jet Full Avtur · Apron VVIP Siap Lepas Landas',
    };
  }

  if (category === 'yacht') {
    return {
      agentName: 'Capt. Bintang Samudra (Manajer Maritim TravelHalu)',
      agencyTitle: 'Koordinator Pelayaran Superyacht',
      message: `Halo ${cleanName}, kapal pesiar ${providerName} di perairan ${destinationName} sudah bersandar rapi di dermaga utama. Jacuzzi hangat menyala, wahana jet ski siap turun ke laut, dan helikopter jemputan siap menuju dek kapal.`,
      helicopterStatus: 'Yacht Siap Berlayar · Helipad Dek & Kru Laut Siaga',
    };
  }

  if (category === 'kereta') {
    return {
      agentName: 'Arman Darmawan (Kepala Peron TravelHalu)',
      agencyTitle: 'Koordinator Kereta Panoramic & Sleeper',
      message: `Halo ${cleanName}, gerbong VVIP ${providerName} menuju ${destinationName} sudah dibersihkan wangi, jendela kaca panoramic sudah mengilap, dan helikopter jemputan di imajinasi Anda siap mengantar ke peron tanpa antre.`,
      helicopterStatus: 'Gerbong VVIP Siap · Jalur Rel Bebas Hambatan',
    };
  }

  return {
    agentName: 'Sinta Wijaya (Koordinator SDM TravelHalu)',
    agencyTitle: 'Divisi Kontrak & Penugasan Jasa Resmi',
    message: `Halo ${cleanName}, kontrak resmi dengan ${providerName} untuk lokasi ${destinationName} sudah disiapkan. Personel sudah berseragam rapi, perlengkapan lengkap, dan siap meluncur ke lokasi penugasan.`,
    helicopterStatus: 'Surat Tugas Terverifikasi · Kru Siap Meluncur',
  };
}

export function getConciergeCallScript(params: {
  type: 'ticket' | 'contract';
  category: SearchCategory | 'jasa';
  clientName: string;
  providerName: string;
  destinationOrLocation: string;
}): string {
  const cleanName = params.clientName.trim() || 'Orang Kaya';

  if (params.type === 'contract') {
    return `Halo selamat siang ${cleanName}, saya dari tim agen TravelHalu. Mengabarkan bahwa kontrak resmi bersama ${params.providerName} telah terbit, seluruh kru sudah siap berangkat menuju ${params.destinationOrLocation}, dan helikopter pengantar di imajinasi Anda sudah parkir di depan jalan rumah Anda.`;
  }

  if (params.category === 'hotel') {
    return `Halo selamat siang ${cleanName}, saya dari tim agen TravelHalu. Kami mengabarkan bahwa kamar di ${params.providerName} daerah ${params.destinationOrLocation} sudah ready dan tertata rapi, serta driver pribadi kami sudah bersiap di titik jemput pilihan Anda agar perjalanan sampai lobi hotel bebas capek.`;
  }

  if (params.category === 'xperience') {
    return `Halo selamat siang ${cleanName}, kami dari tim agen TravelHalu. Area wisata privat di ${params.destinationOrLocation} sudah steril dan siap menyambut Anda. Helikopter jemputan di imajinasi Anda sudah menyala di depan gang, silakan bawa kacamata hitam terbaik Anda.`;
  }

  if (params.category === 'jet') {
    return `Halo selamat siang ${cleanName}, kami dari tim agen TravelHalu. Jet pribadi ${params.providerName} menuju ${params.destinationOrLocation} sudah full avtur di apron FBO, dan helikopter jemputan siap menuju Jln. ImajinasiKu No. 67 sekarang juga.`;
  }

  if (params.category === 'yacht') {
    return `Halo selamat siang ${cleanName}, saya Kapten Bintang dari TravelHalu. Kapal pesiar ${params.providerName} di ${params.destinationOrLocation} sudah menyalakan mesin, kolam jacuzzi dek atas sudah hangat, dan helikopter siap menjemput Anda ke dermaga.`;
  }

  if (params.category === 'kereta') {
    return `Halo selamat siang ${cleanName}, saya dari tim agen TravelHalu. Mengabarkan bahwa gerbong khusus ${params.providerName} menuju ${params.destinationOrLocation} sudah siap di peron karpet merah, dan helikopter pengantar di imajinasi Anda siap terbang ke stasiun.`;
  }

  return `Halo selamat siang ${cleanName}, kami dari tim agen TravelHalu mengabarkan bahwa pesawat ${params.providerName} menuju ${params.destinationOrLocation} sudah siap, dan helikopter jemputan di imajinasi Anda sudah parkir di depan Jln. ImajinasiKu No. 67. Mohon siapkan koper karena landasan pacu sudah siap.`;
}

export function getSeatLayoutForMode(
  mode: SeatMapMode,
  minAvailableNeeded = 16
): {
  title: string;
  subtitle: string;
  cabinLabel: string;
  seats: SeatItem[];
} {
  const occupiedMap: Record<SeatMapMode, string[]> = {
    pesawat: ['1C', '2B', '3D', '4A'],
    kereta: ['1B', '2D', '3A', '4C'],
    jet: ['2C', '3B'],
    yacht: ['1D', '2B', '3C'],
  };

  const titleMap: Record<SeatMapMode, string> = {
    pesawat: 'Kabin First Class Suite (Boeing 777 / A380)',
    kereta: 'Gerbong Panoramic & Sleeper VVIP',
    jet: 'Kabin Privat Gulfstream G700 Executive',
    yacht: 'Lounge & Suite Dek Utama Superyacht Aurora',
  };

  const subtitleMap: Record<SeatMapMode, string> = {
    pesawat: 'Kursi rebah 180° dengan pintu geser privat dan layar bioskop 4K',
    kereta: 'Jendela kaca lengkung raksasa bebas tiang listrik sepanjang perjalanan',
    jet: 'Sofa kulit Italia menghadap meja rapat kayu mahoni dan bar pribadi',
    yacht: 'Kabin kaca menghadap samudra lepas dengan akses langsung jacuzzi dek',
  };

  const cabinLabelMap: Record<SeatMapMode, string> = {
    pesawat: 'Kokpit & Dapur Kaviar di Depan',
    kereta: 'Lokomotif & Gerbong Restorasi di Depan',
    jet: 'Kokpit Jet & Galley di Depan',
    yacht: 'Anjungan Kapten & Helipad Dek di Depan',
  };

  const cols: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const baseRows = mode === 'jet' ? 4 : 5;
  const neededRows = Math.ceil((Math.max(1, minAvailableNeeded) + occupiedMap[mode].length) / 4);
  const totalRows = Math.min(130, Math.max(baseRows, neededRows));
  const seats: SeatItem[] = [];

  for (let row = 1; row <= totalRows; row++) {
    for (const col of cols) {
      const id = `${row}${col}`;
      const isWindow = col === 'A' || col === 'D';
      const side = col === 'A' || col === 'B' ? 'Kiri' : 'Kanan';
      const pos = isWindow ? `Jendela ${side}` : `Lorong ${side}`;
      const note =
        row === 1
          ? 'Baris terdepan paling luas · Ruang kaki lega dan dilayani pertama kali.'
          : isWindow
            ? 'Paling pas buat rekam pemandangan awan atau gunung untuk Story tanpa silau.'
            : 'Akses mudah jalan ke ruang santai atau dapur camilan tengah malam.';

      seats.push({
        id,
        row,
        col,
        positionLabel: pos,
        cabinNote: note,
        occupied: occupiedMap[mode].includes(id),
      });
    }
  }

  return {
    title: titleMap[mode],
    subtitle: subtitleMap[mode],
    cabinLabel: cabinLabelMap[mode],
    seats,
  };
}

export function parseSeatIds(seatText?: string): string[] {
  if (!seatText) return [];
  const matches = seatText.toUpperCase().match(/\b\d+[A-D]\b/g);
  if (!matches) return [];
  return Array.from(new Set(matches));
}

export function formatSeatSummary(
  seatIds: string[],
  seatsCatalog: SeatItem[]
): string {
  if (seatIds.length === 0) return '1A (Jendela Kiri)';
  if (seatIds.length === 1) {
    const found = seatsCatalog.find((s) => s.id === seatIds[0]);
    return found ? `${found.id} (${found.positionLabel})` : seatIds[0];
  }
  if (seatIds.length <= 24) {
    return seatIds.join(', ');
  }
  return `${seatIds.slice(0, 16).join(', ')} (+${seatIds.length - 16} kursi lainnya)`;
}

export function resolveSeatsForPassengers(
  mode: SeatMapMode,
  passengers: number,
  preferredSeatText?: string
): string {
  const count = Math.max(1, Math.min(500, Math.floor(passengers || 1)));
  const layout = getSeatLayoutForMode(mode, count);
  const availableIds = layout.seats.filter((s) => !s.occupied).map((s) => s.id);

  const requested = parseSeatIds(preferredSeatText).filter((id) =>
    availableIds.includes(id)
  );

  const selected: string[] = requested.slice(0, count);
  for (const id of availableIds) {
    if (selected.length >= count) break;
    if (!selected.includes(id)) {
      selected.push(id);
    }
  }

  return formatSeatSummary(selected, layout.seats);
}


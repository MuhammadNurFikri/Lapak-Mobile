import { Product, Testimonial, FAQItem } from './types';

export const WHATSAPP_NUMBER = "6281290006080"; // Nomor admin LapakMobile

export const GAMES: Product[] = [
  {
    id: 'ml',
    name: 'Mobile Legends',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/ML_A-01.webp',
    isBestSeller: true,
    packages: [
      { name: '86 Diamonds', price: 'Rp 20.000' },
      { name: '172 Diamonds', price: 'Rp 40.000' },
      { name: '257 Diamonds', price: 'Rp 60.000' },
      { name: '706 Diamonds', price: 'Rp 160.000' },
    ]
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/honor-of-kings.webp',
    isBestSeller: true,
    packages: [
      { name: '80 Tokens', price: 'Rp 15.000' },
      { name: '240 Tokens', price: 'Rp 45.000' },
      { name: '400 Tokens', price: 'Rp 75.000' },
    ]
  },
  {
    id: 'pb',
    name: 'Point Blank',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/pointblank.jpg',
    packages: [
      { name: '1.200 PB Cash', price: 'Rp 10.000' },
      { name: '2.400 PB Cash', price: 'Rp 20.000' },
      { name: '6.000 PB Cash', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'pubg',
    name: 'PUBG Mobile',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/pubgm-a-icon.jpg',
    packages: [
      { name: '60 UC', price: 'Rp 15.000' },
      { name: '325 UC', price: 'Rp 75.000' },
      { name: '660 UC', price: 'Rp 150.000' },
    ]
  },
  {
    id: 'ff',
    name: 'Free Fire',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/free-fire.webp',
    isBestSeller: true,
    packages: [
      { name: '70 Diamonds', price: 'Rp 10.000' },
      { name: '140 Diamonds', price: 'Rp 20.000' },
      { name: '355 Diamonds', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'valorant',
    name: 'Valorant',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/valorant-new.jpg',
    packages: [
      { name: '475 Points', price: 'Rp 50.000' },
      { name: '1000 Points', price: 'Rp 100.000' },
    ]
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/genshin-impact.webp',
    packages: [
      { name: '60 Genesis Crystals', price: 'Rp 15.000' },
      { name: '300 Genesis Crystals', price: 'Rp 75.000' },
      { name: 'Blessing of the Welkin Moon', price: 'Rp 75.000' },
    ]
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    category: 'Game',
    image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/codmobile_tile.jpg',
    packages: [
      { name: '31 CP', price: 'Rp 5.000' },
      { name: '62 CP', price: 'Rp 10.000' },
      { name: '127 CP', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'hsr',
    name: 'Honkai Star Rail',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/honkai-impact-3.png',
    packages: [
      { name: '60 Oneiric Shards', price: 'Rp 15.000' },
      { name: '300 Oneiric Shards', price: 'Rp 75.000' },
    ]
  },
  {
    id: 'fc-mobile',
    name: 'FC Mobile / FIFA',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/fc-mobile.jpg',
    packages: [
      { name: '100 FC Points', price: 'Rp 15.000' },
      { name: '500 FC Points', price: 'Rp 75.000' },
    ]
  },
  {
    id: 'magic-chess',
    name: 'Magic Chess',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/magic-chess.png',
    packages: [
      { name: 'Pass', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'blood-strike',
    name: 'Blood Strike',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/blood-strike.jpg',
    packages: [
      { name: '100 Gold', price: 'Rp 15.000' },
      { name: '500 Gold', price: 'Rp 70.000' },
    ]
  },
  {
    id: 'castle-duels',
    name: 'Castle Duels',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/castle-duels.webp',
    packages: [
      { name: 'Small Pack', price: 'Rp 15.000' },
    ]
  },
  {
    id: 'chimeraland',
    name: 'Chimeraland',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/chimeraland.jpg',
    packages: [
      { name: 'Sage Petals', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'clash-of-clans',
    name: 'Clash of Clans',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/clash-of-clans.jpg',
    packages: [
      { name: '80 Gems', price: 'Rp 15.000' },
      { name: '500 Gems', price: 'Rp 75.000' },
      { name: 'Gold Pass', price: 'Rp 120.000' },
    ]
  },
  {
    id: 'conquer-online',
    name: 'Conquer Online',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/conquer-online-point-card.webp',
    packages: [
      { name: 'Point Card', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'delta-force',
    name: 'Delta Force',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/delta-force.png',
    packages: [
      { name: 'Credits', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'dragon-raja',
    name: 'Dragon Raja',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/dragon-raja.jpg',
    packages: [
      { name: 'Coupons', price: 'Rp 30.000' },
    ]
  },
  {
    id: 'dragonheir',
    name: 'Dragonheir: Silent Gods',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/dragonheir.jpg',
    packages: [
      { name: 'Dragon Crystals', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'dynasty-warriors',
    name: 'Dynasty Warriors: Overlords',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/dynasty-warriors-overlords.png',
    packages: [
      { name: 'Ingots', price: 'Rp 25.000' },
    ]
  },
  {
    id: 'eggy-party',
    name: 'Eggy Party',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/eggy-party.webp',
    packages: [
      { name: '60 Egg Coins', price: 'Rp 15.000' },
    ]
  },
  {
    id: 'farlight-84',
    name: 'Farlight 84',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/farlight-84.webp',
    packages: [
      { name: 'Diamonds', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'football-master',
    name: 'Football Master 2',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/football-master-2.jpg',
    packages: [
      { name: 'Tokens', price: 'Rp 30.000' },
    ]
  },
  {
    id: 'growtopia',
    name: 'Growtopia',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/Growtopia.webp',
    packages: [
      { name: 'Gems', price: 'Rp 15.000' },
    ]
  },
  {
    id: 'hay-day',
    name: 'Hay Day',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/hayday.jpg',
    packages: [
      { name: 'Diamonds', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'honkai-impact',
    name: 'Honkai Impact 3',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/honkai-impact-3.png',
    packages: [
      { name: 'Crystals', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'identity-v',
    name: 'Identity V',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/identity-v.jpg',
    packages: [
      { name: 'Echoes', price: 'Rp 25.000' },
    ]
  },
  {
    id: 'lords-mobile',
    name: 'Lords Mobile',
    category: 'Game',
    image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/lords_mobile_tile.png',
    packages: [
      { name: 'Diamonds', price: 'Rp 30.000' },
    ]
  },
  {
    id: 'love-deepspace',
    name: 'Love and Deepspace',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/love-and-deepspace.png',
    packages: [
      { name: 'Crystals', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'hyper-front',
    name: 'Hyper Front',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/game/hyper-front.png',
    packages: [
      { name: 'Star Quartz', price: 'Rp 30.000' },
    ]
  },
  {
    id: 'infinite-borders',
    name: 'Infinite Borders',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/infinite-border.jpg',
    packages: [
      { name: 'Jade', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'king-of-avalon',
    name: 'King of Avalon',
    category: 'Game',
    image: 'https://vip-reseller.co.id/library/assets/images/product/king-of-valon.webp',
    packages: [
      { name: 'Gold', price: 'Rp 75.000' },
    ]
  },
  {
    id: 'league-of-legends',
    name: 'League of Legends',
    category: 'Game',
    image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/lolwildrift_tile.png',
    packages: [
      { name: 'Wild Cores', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'lifeafter',
    name: 'LifeAfter',
    category: 'Game',
    image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/lifeafter_tile.jpeg',
    packages: [
      { name: 'Credits', price: 'Rp 40.000' },
    ]
  },
  {
    id: 'light-of-thel',
    name: 'Light of Thel',
    category: 'Game',
    image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/LightofThel_tile.png',
    packages: [
      { name: 'Crystals', price: 'Rp 30.000' },
    ]
  },
  {
    id: 'likee',
    name: 'Likee',
    category: 'Sosmed',
    image: 'https://vip-reseller.co.id/library/assets/images/product/Likee.png',
    packages: [
      { name: 'Diamonds', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'lita',
    name: 'Lita',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/game/lita-icon.webp',
    packages: [
      { name: 'Coins', price: 'Rp 15.000' },
    ]
  }
];

export const DIGITAL_PRODUCTS: Product[] = [
  {
    id: 'pulsa',
    name: 'Isi Pulsa All Operator',
    category: 'Digital',
    image: 'https://vip-reseller.co.id/library/assets/images/menu/013-5g.svg',
    packages: [
      { name: 'Pulsa 5K', price: 'Rp 7.000' },
      { name: 'Pulsa 10K', price: 'Rp 12.000' },
      { name: 'Pulsa 20K', price: 'Rp 22.000' },
      { name: 'Pulsa 50K', price: 'Rp 52.000' },
      { name: 'Pulsa 100K', price: 'Rp 102.000' },
    ]
  },
  {
    id: 'paket-data',
    name: 'Paket Data Internet',
    category: 'Digital',
    image: 'https://vip-reseller.co.id/library/assets/images/menu/013-5g.svg',
    packages: [
      { name: 'Data 1GB', price: 'Rp 10.000' },
      { name: 'Data 5GB', price: 'Rp 45.000' },
      { name: 'Data 10GB', price: 'Rp 85.000' },
    ]
  },
  {
    id: 'token-listrik',
    name: 'Token Listrik',
    category: 'Digital',
    image: 'https://vip-reseller.co.id/library/assets/images/menu/015-wireless.svg',
    packages: [
      { name: '20K', price: 'Rp 21.500' },
      { name: '50K', price: 'Rp 51.500' },
      { name: '100K', price: 'Rp 101.500' },
      { name: '200K', price: 'Rp 201.500' },
    ]
  },
  {
    id: 'ig-followers',
    name: 'Followers Instagram',
    category: 'Sosmed',
    image: 'https://vip-reseller.co.id/library/assets/images/menu/016-chatting.svg',
    packages: [
      { name: '100 Followers', price: 'Rp 5.000' },
      { name: '500 Followers', price: 'Rp 20.000' },
      { name: '1000 Followers', price: 'Rp 35.000' },
    ]
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    category: 'Apps',
    image: 'https://th-live-05.slatic.net/p/eb6e9b42a3ee41f31451c7bc6d29e86e.jpg_720x720q80.jpg_.webp',
    isBestSeller: true,
    packages: [
      { name: 'Canva Pro 1 Bulan', price: 'Rp 10.000' },
      { name: 'Canva Pro 1 Tahun', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'capcut-pro',
    name: 'Capcut Pro',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/product/capcut-logo.jpg',
    packages: [
      { name: 'Capcut Pro 1 Bulan', price: 'Rp 15.000' },
      { name: 'Capcut Pro 1 Tahun', price: 'Rp 80.000' },
    ]
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT Plus',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/product/chatgpt.webp',
    packages: [
      { name: 'ChatGPT Plus Sharing', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/product/perplexity.webp',
    packages: [
      { name: 'Perplexity Pro 1 Bulan', price: 'Rp 60.000' },
    ]
  },
  {
    id: 'getcontact',
    name: 'Getcontact Premium',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/product/get-contact.png',
    packages: [
      { name: 'Getcontact Premium 1 Bulan', price: 'Rp 15.000' },
    ]
  },
  {
    id: 'gemini-ai',
    name: 'Gemini AI Pro',
    category: 'Apps',
    image: 'https://vip-reseller.co.id/library/assets/images/product/gemini.webp',
    packages: [
      { name: 'Gemini Advanced 1 Bulan', price: 'Rp 50.000' },
    ]
  },
  {
    id: 'netflix',
    name: 'Netflix Premium',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/game/netflix.jpg',
    isBestSeller: true,
    packages: [
      { name: 'Sharing 1 Akun 1 User (1P1U)', price: 'Rp 35.000' },
      { name: 'Private Full Akun', price: 'Rp 150.000' },
    ]
  },
  {
    id: 'spotify',
    name: 'Spotify Premium',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/game/spotify.jpg',
    packages: [
      { name: '1 Bulan Individual', price: 'Rp 15.000' },
      { name: '3 Bulan Individual', price: 'Rp 40.000' },
    ]
  },
  {
    id: 'disney-hotstar',
    name: 'Disney+ Hotstar',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/game/disney-hotstar-icon.jpg',
    packages: [
      { name: 'Disney+ 1 Bulan', price: 'Rp 25.000' },
    ]
  },
  {
    id: 'iqiyi',
    name: 'iQIYI Premium',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/product/iqiyi-icon.webp',
    packages: [
      { name: 'iQIYI VIP 1 Bulan', price: 'Rp 20.000' },
    ]
  },
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/game/youtube-new.jpg',
    isBestSeller: true,
    packages: [
      { name: 'YouTube Premium 1 Bulan', price: 'Rp 10.000' },
      { name: 'YouTube Premium 4 Bulan', price: 'Rp 35.000' },
    ]
  },
  {
    id: 'vision-plus',
    name: 'Vision+',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/product/vision-plus.png',
    packages: [
      { name: 'Vision+ Premium 1 Bulan', price: 'Rp 15.000' },
    ]
  },
  {
    id: 'vidio',
    name: 'Vidio Premiere',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/game/vidio-premier.jpg',
    packages: [
      { name: 'Vidio Platinum 1 Bulan', price: 'Rp 25.000' },
      { name: 'Vidio Diamond (EPL) 1 Bulan', price: 'Rp 79.000' },
    ]
  },
  {
    id: 'rcti-plus',
    name: 'RCTI+',
    category: 'Streaming',
    image: 'https://vip-reseller.co.id/library/assets/images/product/rcti-plus.webp',
    packages: [
      { name: 'RCTI+ Premium', price: 'Rp 10.000' },
    ]
  },
  {
    id: 'sewa-grup-fb',
    name: 'Sewa Grup Facebook',
    category: 'Jasa',
    image: 'grup-facebook.png',
    packages: [
      { name: 'Paid Promote (1 Post)', price: 'Rp 25.000' },
      { name: 'Sewa Mingguan (Affiliate)', price: 'Rp 100.000' },
      { name: 'Sewa Bulanan (Affiliate)', price: 'Rp 350.000' },
      { name: 'Paket Shopee/Tokopedia/Lazada', price: 'Mulai Rp 50.000' },
    ]
  },
  {
    id: 'rekber-fb',
    name: 'Jasa Rekber Facebook',
    category: 'Jasa',
    image: 'rekber_rekening_bersama.jpg',
    isBestSeller: true,
    packages: [
      { name: 'Transaksi s/d 100rb', price: 'Fee Rp 5.000' },
      { name: 'Transaksi 101rb - 500rb', price: 'Fee Rp 10.000' },
      { name: 'Transaksi 501rb - 1jt', price: 'Fee Rp 20.000' },
      { name: 'Transaksi > 1jt', price: 'Fee 2.5%' },
    ]
  }
];

export const ALL_PRODUCTS = [...GAMES, ...DIGITAL_PRODUCTS];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Andi', text: 'Proses cepet banget, gak sampe 5 menit diamond udah masuk!', rating: 5 },
  { id: '2', name: 'Budi', text: 'Langganan di sini terus, harganya paling murah dibanding yang lain.', rating: 5 },
  { id: '3', name: 'Citra', text: 'Admin ramah, fast respon pas tanya-tanya paket streaming.', rating: 4 },
];

export const FAQS: FAQItem[] = [
  { question: 'Berapa lama proses top-up?', answer: 'Proses top-up biasanya memakan waktu 1-10 menit setelah pembayaran dikonfirmasi.' },
  { question: 'Apakah layanan ini aman?', answer: '100% aman dan legal. Kami menggunakan jalur resmi untuk setiap produk digital.' },
  { question: 'Bagaimana cara ordernya?', answer: 'Pilih produk, pilih paket, lalu klik tombol WhatsApp untuk diarahkan ke admin kami.' },
];

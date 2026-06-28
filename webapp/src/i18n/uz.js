// O'zbek tili — barcha UI matnlar shu yerda
const uz = {
  // App
  appName: 'StarShop',

  // Bottom Nav
  nav: {
    home: 'Asosiy',
    referral: 'Referral',
    wallet: 'Hamyon',
    history: 'Tarix',
  },

  // Home
  home: {
    stars: 'Stars',
    premium: 'Premium',
    cashBanner: 'Naqd pul bilan ham to\'lash mumkin!',
    cashBannerSub: 'Paynet terminali orqali',
    heroTitle: 'Telegram Stars',
    heroSub: 'Stars — do\'stlar va kanallarga yuboring',
    heroPremiumTitle: 'Telegram Premium',
    heroPremiumSub: 'Barcha premium imkoniyatlar bir joyda',
    buyStars: 'Stars olish',
    buyPremium: 'Premium olish',
  },

  // Buy Stars
  buyStars: {
    title: 'Telegram Stars olish',
    subtitle: 'Stars balansini to\'ldiring — qulay to\'lov usullari, hatto naqd pul bilan ham.',
    recipient: 'Kimga?',
    recipientPlaceholder: '@username yoki telefon raqam',
    allPackages: 'Barcha to\'plamlar',
    customAmount: 'Boshqa miqdor',
    mostPopular: 'Mashhur',
    continue: 'Davom etish',
    stars: 'Stars',
  },

  // Buy Premium
  buyPremium: {
    title: 'Telegram Premium olish',
    subtitle: 'Premium — Telegram\'ning barcha imkoniyatlarini oching',
    recipient: 'Kimga?',
    recipientPlaceholder: '@username',
    duration: 'Muddat tanlang',
    months: 'oy',
    gift: 'Premium sovg\'a qilish',
    features: [
      'Fayl hajmi 4 GB gacha',
      'Reklamasiz Telegram',
      'Maxsus stiker va emoji',
      'Tezkor yuklab olish',
    ],
  },

  // Confirm Order
  confirmOrder: {
    title: 'Buyurtmani tasdiqlang',
    recipient: 'Qabul qiluvchi',
    package: 'To\'plam',
    amount: 'Summa',
    confirm: 'Tasdiqlash',
    cancel: 'Bekor qilish',
    gift: 'Sovg\'a',
    stars: 'Stars',
    premium: 'Premium',
  },

  // Payment Method
  paymentMethod: {
    title: 'To\'lov usuli',
    subtitle: 'Qulay usulni tanlang',
    continue: 'Davom etish',
  },

  // Order Created
  orderCreated: {
    title: 'Buyurtma muvaffaqiyatli yaratildi',
    subtitle: 'To\'lovni amalga oshiring',
    orderId: 'Buyurtma #',
    amount: 'To\'lov summasi',
    recipient: 'Qabul qiluvchi',
    payNow: 'To\'lov qilish',
    payMock: 'To\'lov (Test)',
    processing: 'Qayta ishlanmoqda...',
  },

  // Wallet
  wallet: {
    title: 'Hamyon',
    balance: 'MAVJUD BALANS',
    topup: 'Paynet orqali to\'ldirish',
    telegramIdInfo: 'Sizning Telegram ID\'ingiz — Paynet terminaliga kiriting',
    noTransactions: 'Tranzaksiyalar yo\'q',
    noTransactionsSub: 'Hamyoningizni to\'ldiring yoki xarid qiling',
    transactions: 'Tranzaksiyalar',
  },

  // Referral
  referral: {
    title: 'Referral',
    headline: 'Referral dasturi',
    subtitle: 'Do\'stlaringizni taklif qiling va ularning har bir xarididan bonus oling',
    rules: [
      { icon: 'star', text: 'Har bir do\'stdan +15 Stars bonus' },
      { icon: 'group', text: '2-darajali do\'stlardan +5 Stars' },
      { icon: 'trending_up', text: '50+ do\'st — Influencer status' },
    ],
    invite: 'Do\'stlarni taklif qilish',
    copyLink: 'Havolani nusxalash',
    linkCopied: 'Nusxalandi!',
    noFriends: 'Hali do\'stlar yo\'q',
    noFriendsSub: 'Havolani ulashing va bonus StarS oling',
    friends: 'Do\'stlar',
  },

  // History
  history: {
    title: 'Buyurtmalar tarixi',
    all: 'Hammasi',
    stars: 'Stars',
    premium: 'Premium',
    empty: 'Buyurtmalar yo\'q',
    emptySub: 'Stars yoki Premium sotib oling',
    status: {
      CREATED: 'TO\'LANMAGAN',
      PAID: 'TO\'LANGAN',
      DELIVERED: 'YETKAZILDI',
      FAILED: 'XATOLIK',
      CANCELLED: 'BEKOR',
    },
  },

  // Profile
  profile: {
    title: 'Profil',
    language: 'Til',
    currentLang: 'O\'zbek',
    paymentMethod: 'To\'lov usuli',
    help: 'Yordam',
    news: 'Yangiliklar kanali',
    offer: 'Ommaviy oferta',
    bonusStars: 'Bonus Stars',
    friends: 'Do\'stlar',
    edit: 'Tahrirlash',
  },

  // Public Offer
  publicOffer: {
    title: 'Ommaviy oferta',
    version: 'v2.0',
    effectiveDate: '2026-yil 1-yanvar',
    contact: 'Bog\'lanish',
    contactSub: '@starshop_support',
  },

  // Common
  common: {
    loading: 'Yuklanmoqda...',
    error: 'Xatolik yuz berdi',
    retry: 'Qayta urinish',
    back: 'Orqaga',
    sum: 'so\'m',
    uzs: 'UZS',
  },
};

export default uz;

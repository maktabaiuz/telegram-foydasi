// Stars va Premium narxlari (UZS). Fragment bilan sinxronlashtiring.
const STARS_PACKAGES = [
  { id: 'stars_50',   quantity: 50,   price_uzs: 12900,  label: '50 Stars',   popular: false },
  { id: 'stars_100',  quantity: 100,  price_uzs: 24900,  label: '100 Stars',  popular: true  },
  { id: 'stars_250',  quantity: 250,  price_uzs: 59900,  label: '250 Stars',  popular: false },
  { id: 'stars_500',  quantity: 500,  price_uzs: 114900, label: '500 Stars',  popular: false },
  { id: 'stars_1000', quantity: 1000, price_uzs: 219900, label: '1000 Stars', popular: false },
  { id: 'stars_2500', quantity: 2500, price_uzs: 529900, label: '2500 Stars', popular: false },
];

const PREMIUM_PACKAGES = [
  {
    id: 'premium_3m',
    duration_months: 3,
    label: '3 oy',
    price_uzs: 129900,
    discount_pct: 0,
    badge: null
  },
  {
    id: 'premium_6m',
    duration_months: 6,
    label: '6 oy',
    price_uzs: 229900,
    discount_pct: 12,
    badge: '-12%'
  },
  {
    id: 'premium_12m',
    duration_months: 12,
    label: '12 oy',
    price_uzs: 399900,
    discount_pct: 23,
    badge: '-23%'
  }
];

const PAYMENT_METHODS = [
  { id: 'wallet',  label: 'Ichki hamyon',   icon: 'account_balance_wallet' },
  { id: 'uzum',    label: 'Uzum Bank',      icon: 'credit_card'            },
  { id: 'paynet',  label: 'Paynet',         icon: 'store'                  },
  { id: 'click',   label: 'Click',          icon: 'touch_app'              },
  { id: 'payme',   label: 'Payme',          icon: 'payments'               },
  { id: 'alif',    label: 'Alif',           icon: 'account_balance'        },
];

module.exports = { STARS_PACKAGES, PREMIUM_PACKAGES, PAYMENT_METHODS };

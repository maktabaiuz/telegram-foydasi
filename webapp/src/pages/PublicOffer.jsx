import { useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';

const SECTIONS = [
  {
    num: '1',
    title: 'Umumiy qoidalar',
    text: 'Mazkur Ommaviy oferta "StarShop" platformasidan foydalanish bo\'yicha huquqiy kelishuv hisoblanadi. Xizmatlardan foydalanishni boshlash orqali foydalanuvchi ushbu shartlarga to\'liq va so\'zsiz rozilik bildiradi.',
  },
  {
    num: '2',
    title: 'Xizmatlar',
    text: 'StarShop platformasi Telegram Stars va Telegram Premium xizmatlarini sotib olish imkoniyatini taqdim etadi. Barcha xaridlar Telegram\'ning rasmiy Fragment API orqali amalga oshiriladi.',
  },
  {
    num: '3',
    title: 'To\'lov shartlari',
    text: 'To\'lovlar O\'zbekiston so\'mida (UZS) qabul qilinadi. Qo\'llab-quvvatlanadigan to\'lov tizimlari: Paynet, Click, Payme, Uzum Bank, Alif. To\'lov amalga oshirilgandan keyin mablag\' qaytarilmaydi.',
  },
  {
    num: '4',
    title: 'Yetkazib berish',
    text: 'Stars va Premium xizmatlari to\'lov tasdiqlangandan so\'ng 5 daqiqa ichida yetkazib beriladi. Kechikish yuz bergan taqdirda @starshop_support manziliga murojaat qiling.',
  },
  {
    num: '5',
    title: 'Foydalanuvchi ma\'lumotlari',
    text: 'Biz faqat xizmatni ko\'rsatish uchun zarur bo\'lgan Telegram ma\'lumotlarini saqlaymiz (ID, ism). Uchinchi tomonlarga ma\'lumot berilmaydi. O\'zbekiston Respublikasining "Shaxsiy ma\'lumotlar to\'g\'risida"gi qonuniga rioya qilinadi.',
  },
  {
    num: '6',
    title: 'Mas\'uliyat chegarasi',
    text: 'StarShop Telegram platformasida sodir bo\'lgan texnik uzilishlar uchun javobgar emas. Fors-major holatlarida xizmat ko\'rsatish kechikishi mumkin.',
  },
  {
    num: '7',
    title: 'Nizolarni hal qilish',
    text: 'Barcha nizolar muzokaralar yo\'li bilan hal etiladi. Kelishuv bo\'lmagan taqdirda O\'zbekiston Respublikasi qonunchiligi asosida ko\'rib chiqiladi.',
  },
];

export default function PublicOffer() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <AppBar
        title={t.publicOffer.title}
        showBack
        right={
          <span style={{
            fontSize: 12, fontWeight: 600,
            background: 'var(--color-surface-container-high)',
            color: 'var(--color-outline)',
            padding: '3px 8px', borderRadius: 8,
          }}>
            {t.publicOffer.version}
          </span>
        }
      />

      <div className="page-content fade-in" style={{ paddingBottom: 32 }}>
        {/* Header */}
        <div style={{ marginBottom: 16, paddingLeft: 4 }}>
          <div style={{ fontSize: 13, color: 'var(--color-outline)' }}>Kuchga kirish sanasi:</div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{t.publicOffer.effectiveDate}</div>
        </div>

        {/* Document */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {SECTIONS.map(s => (
            <section key={s.num}>
              <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
                {s.num}. {s.title}
              </h2>
              <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', lineHeight: 1.65 }}>
                {s.text}
              </p>
            </section>
          ))}
        </div>

        {/* Contact card */}
        <div className="card" style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: 'var(--color-primary-container)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span className="material-symbols-outlined" style={{ color: 'white', fontSize: 22 }}>support_agent</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{t.publicOffer.contact}</div>
            <div style={{ fontSize: 14, color: 'var(--color-primary-container)' }}>{t.publicOffer.contactSub}</div>
          </div>
          <button
            className="btn btn-secondary"
            style={{ fontSize: 13, padding: '10px 16px' }}
            onClick={() => {
              if (window.Telegram?.WebApp?.openTelegramLink) {
                window.Telegram.WebApp.openTelegramLink('https://t.me/starshop_support');
              }
            }}
          >
            Ochish
          </button>
        </div>
      </div>
    </div>
  );
}

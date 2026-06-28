import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav.jsx';
import t from '../i18n/uz.js';
import { getMe } from '../api/client.js';

export default function Home() {
  const [tab, setTab] = useState('stars');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getMe().then(setUser).catch(() => {});
  }, []);

  return (
    <div className="page">
      {/* Top Bar */}
      <header className="app-bar" style={{ backdropFilter: 'blur(8px)' }}>
        {/* Avatar */}
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'var(--color-surface-container-high)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1.5px solid var(--color-outline-variant)',
          fontSize: 16, fontWeight: 700, color: 'var(--color-primary)',
          flexShrink: 0,
        }}>
          {user?.first_name?.[0] || '👤'}
        </div>

        {/* Segmented Control */}
        <div className="segmented" style={{ width: 192 }}>
          <button
            className={`seg-btn${tab === 'stars' ? ' active' : ''}`}
            onClick={() => setTab('stars')}
          >
            ⭐ {t.home.stars}
          </button>
          <button
            className={`seg-btn${tab === 'premium' ? ' active' : ''}`}
            onClick={() => setTab('premium')}
          >
            💎 {t.home.premium}
          </button>
        </div>

        {/* Language icon */}
        <button className="icon-btn" style={{ color: 'var(--color-on-surface-variant)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22 }}>language</span>
        </button>
      </header>

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Naqd pul banneri */}
        <div className="banner-green" onClick={() => {}}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>💵 {t.home.cashBanner}</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>{t.home.cashBannerSub}</div>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: 20, opacity: 0.85 }}>chevron_right</span>
        </div>

        {tab === 'stars' ? <StarsHero navigate={navigate} /> : <PremiumHero navigate={navigate} />}

      </div>

      <BottomNav />
    </div>
  );
}

function StarsHero({ navigate }) {
  return (
    <>
      {/* Hero Card */}
      <div className="card" style={{ textAlign: 'center', padding: '32px 20px' }}>
        {/* Star illustration */}
        <div style={{
          fontSize: 72, marginBottom: 16,
          filter: 'drop-shadow(0 4px 12px rgba(255, 215, 0, 0.5))',
          lineHeight: 1,
        }}>⭐</div>
        <h2 className="text-headline-lg" style={{ marginBottom: 8 }}>{t.home.heroTitle}</h2>
        <p style={{ color: 'var(--color-on-surface-variant)', fontSize: 15, marginBottom: 24 }}>
          {t.home.heroSub}
        </p>
        <button
          className="btn btn-primary-container btn-full btn-lg"
          onClick={() => navigate('/buy-stars')}
        >
          ⭐ {t.home.buyStars}
        </button>
      </div>

      {/* Quick packages preview */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { qty: 50,  price: '12 900' },
          { qty: 100, price: '24 900', hot: true },
          { qty: 500, price: '114 900' },
        ].map(pkg => (
          <div
            key={pkg.qty}
            className="card"
            style={{
              textAlign: 'center', padding: '14px 10px', cursor: 'pointer',
              border: pkg.hot ? '2px solid var(--color-primary-container)' : '2px solid transparent',
              position: 'relative', transition: 'transform 0.15s',
            }}
            onClick={() => navigate('/buy-stars')}
          >
            {pkg.hot && (
              <div style={{
                position: 'absolute', top: -8, right: -8,
                background: 'var(--color-primary-container)',
                color: 'white', fontSize: 10, fontWeight: 700,
                padding: '2px 6px', borderRadius: 999,
              }}>🔥</div>
            )}
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-on-surface)' }}>
              {pkg.qty}
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-on-surface-variant)', margin: '2px 0' }}>Stars</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-primary)' }}>{pkg.price}</div>
          </div>
        ))}
      </div>

      <button
        className="btn btn-secondary btn-full"
        onClick={() => navigate('/buy-stars')}
        style={{ marginBottom: 8 }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>grid_view</span>
        {t.buyStars.allPackages}
      </button>
    </>
  );
}

function PremiumHero({ navigate }) {
  return (
    <>
      {/* Hero Card */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #24A1DE 0%, #8E44AD 100%)',
        color: 'white', textAlign: 'center', padding: '32px 20px',
      }}>
        {/* Phone mockup */}
        <div style={{
          width: 80, height: 110,
          background: 'rgba(0,0,0,0.3)', borderRadius: 14,
          margin: '0 auto 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36,
        }}>
          💎
        </div>
        <h2 className="text-headline-lg" style={{ marginBottom: 8, color: 'white' }}>
          {t.home.heroPremiumTitle}
        </h2>
        <p style={{ opacity: 0.85, fontSize: 15, marginBottom: 24 }}>
          {t.home.heroPremiumSub}
        </p>
        <button
          className="btn btn-full btn-lg"
          style={{ background: 'rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(8px)' }}
          onClick={() => navigate('/buy-premium')}
        >
          💎 {t.home.buyPremium}
        </button>
      </div>

      {/* Premium features */}
      <div className="card">
        {[
          { icon: 'folder', text: 'Fayl hajmi 4 GB gacha' },
          { icon: 'block', text: 'Reklamasiz Telegram' },
          { icon: 'emoji_emotions', text: 'Maxsus stiker va emoji' },
          { icon: 'speed', text: 'Tezkor yuklab olish' },
        ].map(f => (
          <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '0.5px solid var(--color-surface-container-high)' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary-container)', fontSize: 20 }}>{f.icon}</span>
            <span style={{ fontSize: 15, color: 'var(--color-on-surface)' }}>{f.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getConfig } from '../api/client.js';

export default function BuyPremium() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [recipient, setRecipient] = useState('');

  useEffect(() => {
    getConfig().then(cfg => {
      setPackages(cfg.premium || []);
      if (cfg.premium?.length) setSelected(cfg.premium[0]);
    }).catch(() => {});
  }, []);

  function handleGift() {
    if (!selected || !recipient.trim()) return;
    navigate('/confirm-order', {
      state: {
        type: 'premium',
        package: selected,
        recipient: recipient.trim(),
      }
    });
  }

  return (
    <div className="page">
      <AppBar title={t.buyPremium.title} showBack />

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 120 }}>

        {/* Premium Hero */}
        <div style={{
          borderRadius: 20,
          background: 'linear-gradient(135deg, #24A1DE 0%, #8E44AD 100%)',
          padding: '28px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          color: 'white',
        }}>
          {/* Phone mockup */}
          <div style={{
            width: 72, height: 100,
            background: 'rgba(0,0,0,0.25)',
            borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, marginBottom: 16,
          }}>💎</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Telegram Premium</h2>
          <p style={{ fontSize: 14, opacity: 0.85 }}>{t.buyPremium.subtitle}</p>
        </div>

        {/* Kimga */}
        <section>
          <div className="text-label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 8, marginLeft: 4 }}>
            {t.buyPremium.recipient}
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg, #24A1DE, #8E44AD)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 18, flexShrink: 0,
            }}>👤</div>
            <input
              className="input"
              style={{ background: 'transparent', padding: 0, border: 'none', flex: 1, fontSize: 16 }}
              placeholder={t.buyPremium.recipientPlaceholder}
              value={recipient}
              onChange={e => setRecipient(e.target.value)}
            />
          </div>
        </section>

        {/* Muddat */}
        <section>
          <div className="text-label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 8, marginLeft: 4 }}>
            {t.buyPremium.duration}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {packages.map(pkg => (
              <div
                key={pkg.id}
                className={`pkg-card${selected?.id === pkg.id ? ' selected' : ''}`}
                onClick={() => setSelected(pkg)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div className="premium-icon">
                    <span className="material-symbols-outlined icon-fill" style={{ fontSize: 22, color: 'white' }}>star</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 16 }}>{pkg.duration_months} {t.buyPremium.months}</span>
                      {pkg.badge && (
                        <span style={{
                          background: 'var(--color-tertiary-container)',
                          color: 'white',
                          fontSize: 11, fontWeight: 700,
                          padding: '2px 8px', borderRadius: 999,
                        }}>{pkg.badge}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>
                      Premium imkoniyatlar
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--color-primary)' }}>
                      {pkg.price_uzs.toLocaleString('uz')}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>so'm</div>
                  </div>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: selected?.id === pkg.id
                      ? '6px solid var(--color-primary-container)'
                      : '2px solid var(--color-outline-variant)',
                    transition: 'border 0.2s', flexShrink: 0,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Xususiyatlar */}
        <div className="card">
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12 }}>Premium nima beradi?</div>
          {t.buyPremium.features.map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '0.5px solid var(--color-surface-container-high)' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-success)', fontSize: 18 }}>check_circle</span>
              <span style={{ fontSize: 14 }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky button */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '14px 16px',
        background: 'var(--color-surface-container-lowest)',
        borderTop: '0.5px solid var(--color-outline-variant)',
        boxShadow: '0 -4px 16px rgba(0,0,0,0.06)',
      }}>
        <button
          className="btn btn-full btn-lg"
          style={{ background: 'linear-gradient(135deg, #24A1DE, #8E44AD)', color: 'white' }}
          disabled={!selected || !recipient.trim()}
          onClick={handleGift}
        >
          💎 {t.buyPremium.gift}
          {selected ? ` — ${selected.price_uzs.toLocaleString('uz')} so'm` : ''}
        </button>
      </div>
    </div>
  );
}

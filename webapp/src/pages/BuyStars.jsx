import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getConfig } from '../api/client.js';

export default function BuyStars() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [recipient, setRecipient] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getConfig().then(cfg => {
      setPackages(cfg.stars || []);
      if (cfg.stars?.length) setSelected(cfg.stars[1]); // 100 Stars default
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function handleContinue() {
    if (!selected || !recipient.trim()) return;
    navigate('/confirm-order', {
      state: {
        type: 'stars',
        package: selected,
        recipient: recipient.trim(),
      }
    });
  }

  return (
    <div className="page">
      <AppBar title={t.buyStars.title} showBack />

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 120 }}>

        <p style={{ color: 'var(--color-on-surface-variant)', fontSize: 15 }}>
          {t.buyStars.subtitle}
        </p>

        {/* Kimga? */}
        <section>
          <div className="text-label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 8, marginLeft: 4 }}>
            {t.buyStars.recipient}
          </div>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg, #24A1DE, #00658f)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 18, flexShrink: 0,
            }}>
              👤
            </div>
            <input
              className="input"
              style={{ background: 'transparent', padding: '0', border: 'none', flex: 1, fontSize: 16 }}
              placeholder={t.buyStars.recipientPlaceholder}
              value={recipient}
              onChange={e => setRecipient(e.target.value)}
            />
          </div>
        </section>

        {/* Paketlar */}
        <section>
          <div className="text-label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 8, marginLeft: 4 }}>
            {t.buyStars.allPackages}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 24, color: 'var(--color-outline)' }}>
              <div className="loader" style={{ margin: '0 auto', borderTopColor: 'var(--color-primary)' }} />
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {packages.map(pkg => (
                <div
                  key={pkg.id}
                  className={`pkg-card${selected?.id === pkg.id ? ' selected' : ''}`}
                  onClick={() => setSelected(pkg)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div className="star-icon">
                      <span className="material-symbols-outlined icon-fill" style={{ fontSize: 22, color: 'white' }}>star</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{pkg.quantity} Stars</div>
                      {pkg.popular && (
                        <div style={{ fontSize: 12, color: 'var(--color-primary-container)', fontWeight: 600 }}>
                          🔥 {t.buyStars.mostPopular}
                        </div>
                      )}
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
                      transition: 'border 0.2s',
                      flexShrink: 0,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Boshqa miqdor */}
          <button
            className="btn btn-secondary btn-full"
            style={{ marginTop: 12 }}
            onClick={() => {}}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>edit</span>
            {t.buyStars.customAmount}
          </button>
        </section>

      </div>

      {/* Sticky bottom button */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '14px 16px',
        background: 'var(--color-surface-container-lowest)',
        borderTop: '0.5px solid var(--color-outline-variant)',
        boxShadow: '0 -4px 16px rgba(0,0,0,0.06)',
      }}>
        <button
          className="btn btn-primary-container btn-full btn-lg"
          disabled={!selected || !recipient.trim()}
          onClick={handleContinue}
        >
          ⭐ {selected ? `${selected.quantity} Stars — ${selected.price_uzs.toLocaleString('uz')} so'm` : t.buyStars.continue}
        </button>
      </div>
    </div>
  );
}

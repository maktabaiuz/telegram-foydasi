import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getConfig, createOrder } from '../api/client.js';

// To'lov tizimi ikonlari (emoji + rang)
const METHOD_ICONS = {
  wallet: { emoji: '💼', color: '#00658f' },
  uzum:   { emoji: '🟠', color: '#FF6B00' },
  paynet: { emoji: '🏪', color: '#0066CC' },
  click:  { emoji: '💙', color: '#003A9C' },
  payme:  { emoji: '💚', color: '#00C9A7' },
  alif:   { emoji: '🔵', color: '#1A56DB' },
};

export default function PaymentMethod() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [methods, setMethods] = useState([]);
  const [selected, setSelected] = useState('paynet');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getConfig().then(cfg => setMethods(cfg.payment_methods || [])).catch(() => {});
  }, []);

  if (!state) { navigate('/'); return null; }

  async function handleContinue() {
    setLoading(true);
    try {
      const order = await createOrder({
        type: state.type,
        recipient: state.recipient,
        package_id: state.package.id,
        payment_method: selected,
      });
      navigate('/order-created', { state: { order, paymentMethod: selected } });
    } catch (err) {
      alert('Xatolik: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <AppBar title={t.paymentMethod.title} showBack />

      <div className="page-content fade-in" style={{ paddingBottom: 120 }}>
        <p style={{ color: 'var(--color-on-surface-variant)', fontSize: 15, marginBottom: 20 }}>
          {t.paymentMethod.subtitle}
        </p>

        {/* Order summary mini */}
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>
              {state.type === 'stars' ? `${state.package.quantity} Stars` : `Premium ${state.package.duration_months} oy`}
            </div>
            <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--color-primary)' }}>
              {state.package.price_uzs.toLocaleString('uz')} so'm
            </div>
          </div>
          <div style={{ fontSize: 32 }}>
            {state.type === 'stars' ? '⭐' : '💎'}
          </div>
        </div>

        {/* To'lov usullari */}
        <div className="card">
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>To'lov usuli</div>
          {methods.map(m => {
            const meta = METHOD_ICONS[m.id] || { emoji: '💳', color: '#999' };
            return (
              <div
                key={m.id}
                className="pay-row"
                onClick={() => setSelected(m.id)}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: meta.color + '20',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, flexShrink: 0,
                }}>
                  {meta.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{m.label}</div>
                  {m.id === 'paynet' && (
                    <div style={{ fontSize: 12, color: 'var(--color-success)', fontWeight: 600 }}>
                      ✓ Naqd pul (terminal)
                    </div>
                  )}
                </div>
                <div className={`pay-radio${selected === m.id ? ' checked' : ''}`} />
              </div>
            );
          })}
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
          className="btn btn-primary-container btn-full btn-lg"
          onClick={handleContinue}
          disabled={loading}
        >
          {loading ? (
            <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Yuklanmoqda...</>
          ) : (
            <>{t.paymentMethod.continue} →</>
          )}
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { payMock } from '../api/client.js';

export default function OrderCreated() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);

  if (!state?.order) { navigate('/'); return null; }

  const { order, paymentMethod } = state;

  async function handlePayMock() {
    setPaying(true);
    try {
      await payMock(order.id);
      setDone(true);
      // 1.5s kutib, tarixga o'tkazamiz
      setTimeout(() => navigate('/history'), 1500);
    } catch (err) {
      alert('Xatolik: ' + err.message);
    } finally {
      setPaying(false);
    }
  }

  if (done) {
    return (
      <div className="page" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
          <h2 className="text-headline-lg" style={{ marginBottom: 8, color: 'var(--color-success)' }}>
            To'lov qabul qilindi!
          </h2>
          <p style={{ color: 'var(--color-on-surface-variant)' }}>
            Buyurtma yetkazildi. Tarixga o'tilmoqda...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <AppBar centerLogo />

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 120 }}>

        {/* Success icon with pulse */}
        <div style={{ position: 'relative', width: 120, height: 120, margin: '16px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'rgba(0, 101, 143, 0.1)',
            animation: 'pulse 2s ease infinite',
          }} />
          <span className="material-symbols-outlined icon-fill" style={{ fontSize: 64, color: 'var(--color-primary)' }}>
            celebration
          </span>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 className="text-headline-lg-m" style={{ marginBottom: 6 }}>
            {t.orderCreated.title}
          </h2>
          <p style={{ color: 'var(--color-on-surface-variant)' }}>
            {t.orderCreated.subtitle}
          </p>
        </div>

        {/* Order details card */}
        <div className="card" style={{ width: '100%', marginBottom: 16 }}>
          {[
            { label: t.orderCreated.orderId, value: `#${order.id}`, icon: 'tag' },
            { label: t.orderCreated.recipient, value: order.recipient, icon: 'person' },
            {
              label: 'Mahsulot',
              value: order.type === 'stars'
                ? `${order.quantity} Stars ⭐`
                : `Premium ${order.duration_months} oy 💎`,
              icon: 'inventory',
            },
            {
              label: t.orderCreated.amount,
              value: `${order.amount_uzs.toLocaleString('uz')} so'm`,
              icon: 'payments',
              highlight: true,
            },
          ].map(row => (
            <div key={row.label} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 0',
              borderBottom: '0.5px solid var(--color-surface-container-high)',
            }}>
              <div className="list-icon" style={{ width: 36, height: 36 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{row.icon}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>{row.label}</div>
                <div style={{
                  fontWeight: 600, fontSize: 15,
                  color: row.highlight ? 'var(--color-primary-container)' : 'var(--color-on-surface)',
                }}>
                  {row.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment method info */}
        {paymentMethod === 'paynet' && (
          <div className="card" style={{ width: '100%', background: '#f0f9ff', border: '1.5px solid #24a1de30' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-primary-container)', fontSize: 24, flexShrink: 0 }}>
                store
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Paynet terminali</div>
                <div style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', lineHeight: 1.5 }}>
                  Yaqin Paynet terminaliga boring va buyurtma ID <strong>#{order.id}</strong> ni kiriting
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pay button */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '14px 16px',
        background: 'var(--color-surface-container-lowest)',
        borderTop: '0.5px solid var(--color-outline-variant)',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        {/* Mock to'lov tugmasi */}
        <button
          className="btn btn-primary-container btn-full btn-lg"
          onClick={handlePayMock}
          disabled={paying}
        >
          {paying ? (
            <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> {t.orderCreated.processing}</>
          ) : (
            <>💳 {t.orderCreated.payMock}</>
          )}
        </button>
        <button
          className="btn btn-secondary btn-full"
          onClick={() => navigate('/history')}
          style={{ fontSize: 14 }}
        >
          Keyinroq to'layman
        </button>
      </div>
    </div>
  );
}

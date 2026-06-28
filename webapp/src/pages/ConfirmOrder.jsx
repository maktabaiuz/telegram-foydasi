import { useLocation, useNavigate } from 'react-router-dom';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';

export default function ConfirmOrder() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate('/');
    return null;
  }

  const { type, package: pkg, recipient } = state;
  const isStars = type === 'stars';

  function handleConfirm() {
    navigate('/payment-method', { state });
  }

  return (
    <div className="page">
      <AppBar title={t.confirmOrder.title} showBack />

      {/* Dimmed overlay effect — screen below is visible through blur */}
      <div className="page-content fade-in" style={{ paddingBottom: 120 }}>

        {/* Preview card */}
        <div className="card" style={{ textAlign: 'center', padding: '32px 20px', marginBottom: 16 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: isStars
              ? 'linear-gradient(135deg, #FFD700, #FFA500)'
              : 'linear-gradient(135deg, #24A1DE, #8E44AD)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 38,
          }}>
            {isStars ? '⭐' : '💎'}
          </div>

          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-on-surface)', marginBottom: 4 }}>
            {isStars ? `${pkg.quantity} Stars` : `Premium ${pkg.duration_months} oy`}
          </div>
          <div style={{ fontSize: 15, color: 'var(--color-on-surface-variant)' }}>
            {t.confirmOrder.gift}
          </div>
        </div>

        {/* Order details */}
        <div className="card" style={{ marginBottom: 16 }}>
          {[
            {
              label: t.confirmOrder.recipient,
              value: recipient,
              icon: 'person',
            },
            {
              label: t.confirmOrder.package,
              value: isStars ? `${pkg.quantity} Stars` : `${pkg.duration_months} oy Premium`,
              icon: isStars ? 'star' : 'workspace_premium',
            },
            {
              label: t.confirmOrder.amount,
              value: `${pkg.price_uzs.toLocaleString('uz')} so'm`,
              icon: 'payments',
              highlight: true,
            },
          ].map(row => (
            <div key={row.label} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 0',
              borderBottom: '0.5px solid var(--color-surface-container-high)',
            }}>
              <div className="list-icon">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{row.icon}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>{row.label}</div>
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

        <p style={{ fontSize: 13, color: 'var(--color-on-surface-variant)', textAlign: 'center', lineHeight: 1.6 }}>
          "Tasdiqlash" tugmasini bosib, siz ommaviy oferta shartlariga rozilik bildirasiz
        </p>
      </div>

      {/* Buttons */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '14px 16px',
        background: 'var(--color-surface-container-lowest)',
        borderTop: '0.5px solid var(--color-outline-variant)',
        display: 'flex', gap: 10,
      }}>
        <button
          className="btn btn-secondary"
          style={{ flex: 1 }}
          onClick={() => navigate(-1)}
        >
          {t.confirmOrder.cancel}
        </button>
        <button
          className="btn btn-primary-container"
          style={{ flex: 2 }}
          onClick={handleConfirm}
        >
          ✓ {t.confirmOrder.confirm}
        </button>
      </div>
    </div>
  );
}

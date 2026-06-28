import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav.jsx';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getOrders } from '../api/client.js';

const STATUS_STYLE = {
  CREATED:   { label: t.history.status.CREATED,   className: 'chip chip-warning' },
  PAID:      { label: t.history.status.PAID,      className: 'chip chip-success' },
  DELIVERED: { label: t.history.status.DELIVERED, className: 'chip chip-success' },
  FAILED:    { label: t.history.status.FAILED,    className: 'chip chip-error'   },
  CANCELLED: { label: t.history.status.CANCELLED, className: 'chip chip-error'   },
};

const FILTERS = [
  { id: 'all',     label: t.history.all     },
  { id: 'stars',   label: t.history.stars   },
  { id: 'premium', label: t.history.premium },
];

export default function History() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getOrders().then(setOrders).catch(() => []).finally(() => setLoading(false));
  }, []);

  const filtered = orders.filter(o => filter === 'all' || o.type === filter);

  function formatDate(str) {
    if (!str) return '';
    const d = new Date(str);
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div className="page">
      <AppBar title={t.history.title} />

      <div className="page-content fade-in" style={{ paddingBottom: 90 }}>

        {/* Filter chips */}
        <div style={{
          display: 'flex', gap: 8, overflowX: 'auto',
          margin: '0 -16px', padding: '4px 16px 12px',
        }} className="scroll-hide">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '8px 20px',
                borderRadius: 999, border: 'none',
                fontWeight: 600, fontSize: 13,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
                background: filter === f.id
                  ? 'var(--color-primary-container)'
                  : 'var(--color-surface-container-high)',
                color: filter === f.id
                  ? 'white'
                  : 'var(--color-on-surface-variant)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <div className="loader" style={{ margin: '0 auto', borderTopColor: 'var(--color-primary)' }} />
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-on-surface-variant)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 52, display: 'block', marginBottom: 12, opacity: 0.35 }}>
              receipt_long
            </span>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>{t.history.empty}</div>
            <div style={{ fontSize: 14 }}>{t.history.emptySub}</div>
            <button
              className="btn btn-primary-container"
              style={{ marginTop: 20 }}
              onClick={() => navigate('/')}
            >
              ⭐ Xarid qilish
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map(order => {
              const status = STATUS_STYLE[order.status] || STATUS_STYLE.CREATED;
              const isStars = order.type === 'stars';
              return (
                <div key={order.id} className="card" style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {/* Icon */}
                    <div style={{
                      width: 48, height: 48, borderRadius: '50%',
                      background: isStars
                        ? 'linear-gradient(135deg, #FFD70020, #FFA50020)'
                        : 'linear-gradient(135deg, #24A1DE20, #8E44AD20)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 22, flexShrink: 0,
                    }}>
                      {isStars ? '⭐' : '💎'}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>
                        {isStars ? `${order.quantity} Stars` : `Premium ${order.duration_months} oy`}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>
                        → {order.recipient} · {formatDate(order.created_at)}
                      </div>
                    </div>

                    {/* Amount + Status */}
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                        {order.amount_uzs.toLocaleString('uz')} so'm
                      </div>
                      <span className={status.className} style={{ fontSize: 11 }}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* To'lash tugmasi — faqat CREATED holat */}
                  {order.status === 'CREATED' && (
                    <button
                      className="btn btn-primary-container btn-full"
                      style={{ marginTop: 12, padding: '10px', fontSize: 14 }}
                      onClick={() => navigate('/order-created', {
                        state: { order, paymentMethod: order.payment_method || 'paynet' }
                      })}
                    >
                      💳 To'lash
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

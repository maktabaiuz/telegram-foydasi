import { useState, useEffect } from 'react';
import BottomNav from '../components/BottomNav.jsx';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getWallet } from '../api/client.js';

export default function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWallet().then(setWallet).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function formatDate(str) {
    if (!str) return '';
    const d = new Date(str);
    return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' });
  }

  function formatTxType(type) {
    const map = { topup: 'To\'ldirish', payment: 'To\'lov', bonus: 'Bonus', refund: 'Qaytarish' };
    return map[type] || type;
  }

  return (
    <div className="page">
      <AppBar title={t.wallet.title} />

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 90 }}>

        {/* Yashil balans kartasi */}
        <div className="wallet-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
            <div>
              <div className="text-label-caps" style={{ opacity: 0.9, letterSpacing: 1 }}>
                {t.wallet.balance}
              </div>
              <div className="text-display-currency" style={{ marginTop: 6 }}>
                {loading ? '...' : (wallet?.balance || 0).toLocaleString('uz')} so'm
              </div>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: 14, borderRadius: 14,
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 30 }}>account_balance_wallet</span>
            </div>
          </div>

          {/* Top up button */}
          <button
            className="btn btn-full"
            style={{
              background: 'rgba(255,255,255,0.18)',
              color: 'white',
              backdropFilter: 'blur(8px)',
              marginTop: 16,
              position: 'relative', zIndex: 1,
              border: '1px solid rgba(255,255,255,0.25)',
            }}
            onClick={() => {}}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add_circle</span>
            {t.wallet.topup}
          </button>
        </div>

        {/* Telegram ID bloki */}
        <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
          <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', marginBottom: 10 }}>
            {t.wallet.telegramIdInfo}
          </p>
          <div style={{
            fontSize: 24, fontWeight: 800,
            letterSpacing: 4,
            color: 'var(--color-on-surface)',
            background: 'var(--color-surface-container-low)',
            padding: '12px 20px',
            borderRadius: 12,
            fontFamily: 'monospace',
          }}>
            {loading ? '...' : wallet?.telegram_id || '—'}
          </div>
          <button
            className="btn btn-secondary"
            style={{ marginTop: 12, fontSize: 14 }}
            onClick={() => {
              if (wallet?.telegram_id) {
                navigator.clipboard?.writeText(wallet.telegram_id);
              }
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>content_copy</span>
            ID nusxalash
          </button>
        </div>

        {/* Tranzaksiyalar */}
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
            {t.wallet.transactions}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 20 }}>
              <div className="loader" style={{ margin: '0 auto', borderTopColor: 'var(--color-primary)' }} />
            </div>
          ) : !wallet?.transactions?.length ? (
            <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--color-on-surface-variant)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 40, marginBottom: 8, display: 'block', opacity: 0.4 }}>
                receipt_long
              </span>
              <div style={{ fontWeight: 600 }}>{t.wallet.noTransactions}</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>{t.wallet.noTransactionsSub}</div>
            </div>
          ) : (
            wallet.transactions.map(tx => (
              <div key={tx.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 0',
                borderBottom: '0.5px solid var(--color-surface-container-high)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: tx.type === 'payment' ? '#fff1f0' : '#e6f9f0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <span className="material-symbols-outlined" style={{
                    fontSize: 18,
                    color: tx.type === 'payment' ? 'var(--color-error)' : 'var(--color-success)',
                  }}>
                    {tx.type === 'payment' ? 'arrow_upward' : 'arrow_downward'}
                  </span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{formatTxType(tx.type)}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
                    {tx.description || formatDate(tx.created_at)}
                  </div>
                </div>
                <div style={{
                  fontWeight: 700, fontSize: 15,
                  color: tx.type === 'payment' ? 'var(--color-on-surface)' : 'var(--color-success)',
                }}>
                  {tx.type === 'payment' ? '-' : '+'}{tx.amount.toLocaleString('uz')} so'm
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

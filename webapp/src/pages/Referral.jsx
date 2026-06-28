import { useState, useEffect } from 'react';
import BottomNav from '../components/BottomNav.jsx';
import AppBar from '../components/AppBar.jsx';
import t from '../i18n/uz.js';
import { getMe } from '../api/client.js';

export default function Referral() {
  const [user, setUser] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getMe().then(setUser).catch(() => {});
  }, []);

  const referralLink = user
    ? `https://t.me/StarShop_bot?start=ref_${user.referral_code}`
    : '';

  function handleCopy() {
    if (!referralLink) return;
    navigator.clipboard?.writeText(referralLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleShare() {
    if (window.Telegram?.WebApp?.openTelegramLink) {
      window.Telegram.WebApp.openTelegramLink(
        `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent("StarShop orqali Telegram Stars va Premium arzonroq oling!")}`
      );
    } else {
      handleCopy();
    }
  }

  const rules = [
    { icon: 'star', color: '#FFD700', bg: '#FFF9E6', text: t.referral.rules[0].text },
    { icon: 'group', color: '#24A1DE', bg: '#E6F4FF', text: t.referral.rules[1].text },
    { icon: 'trending_up', color: '#28C76F', bg: '#E6FAF0', text: t.referral.rules[2].text },
  ];

  return (
    <div className="page">
      <AppBar title={t.referral.title} />

      <div className="page-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 90 }}>

        {/* Hero illustration */}
        <div style={{ textAlign: 'center', paddingTop: 8 }}>
          <div style={{ fontSize: 80, marginBottom: 12 }}>👥</div>
          <h2 className="text-headline-lg-m" style={{ marginBottom: 8 }}>
            {t.referral.headline}
          </h2>
          <p style={{ color: 'var(--color-on-surface-variant)', fontSize: 15, maxWidth: 280, margin: '0 auto' }}>
            {t.referral.subtitle}
          </p>
        </div>

        {/* Qoidalar */}
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Bonus qoidalari</div>
          {rules.map(rule => (
            <div key={rule.text} className="referral-rule">
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: rule.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: rule.color }}>
                  {rule.icon}
                </span>
              </div>
              <div style={{ fontSize: 14, color: 'var(--color-on-surface)', fontWeight: 500, lineHeight: 1.4 }}>
                {rule.text}
              </div>
            </div>
          ))}
        </div>

        {/* Havola */}
        {user && (
          <div className="card">
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Sizning havolangiz</div>
            <div style={{
              background: 'var(--color-surface-container-low)',
              borderRadius: 12, padding: '12px 14px',
              fontFamily: 'monospace', fontSize: 13,
              color: 'var(--color-primary)',
              wordBreak: 'break-all',
              marginBottom: 12,
            }}>
              {referralLink}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="btn btn-secondary"
                style={{ flex: 1 }}
                onClick={handleCopy}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                  {copied ? 'check' : 'content_copy'}
                </span>
                {copied ? t.referral.linkCopied : t.referral.copyLink}
              </button>
              <button
                className="btn btn-primary-container"
                style={{ flex: 1 }}
                onClick={handleShare}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>share</span>
                {t.referral.invite}
              </button>
            </div>
          </div>
        )}

        {/* Do'stlar bo'sh holat */}
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>{t.referral.friends}</div>
          <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--color-on-surface-variant)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 44, marginBottom: 8, display: 'block', opacity: 0.35 }}>
              group_add
            </span>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{t.referral.noFriends}</div>
            <div style={{ fontSize: 13 }}>{t.referral.noFriendsSub}</div>
          </div>
        </div>

        {/* Referral kodi */}
        {user?.referral_code && (
          <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--color-on-surface-variant)' }}>
            Sizning kod: <strong style={{ color: 'var(--color-primary)' }}>{user.referral_code}</strong>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav.jsx';
import AppBar from '../components/AppBar.jsx';
import ListRow from '../components/ListRow.jsx';
import t from '../i18n/uz.js';
import { getMe } from '../api/client.js';

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getMe().then(setUser).catch(() => {});
  }, []);

  const fullName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(' ')
    : '...';

  const menuGroups = [
    {
      title: 'Sozlamalar',
      items: [
        { icon: 'language',     label: t.profile.language,      right: t.profile.currentLang, color: '#24A1DE' },
        { icon: 'credit_card',  label: t.profile.paymentMethod, right: 'Paynet',               color: '#0066CC' },
      ],
    },
    {
      title: 'Ma\'lumot',
      items: [
        { icon: 'help_outline',          label: t.profile.help,   color: '#28C76F',  action: () => {} },
        { icon: 'campaign',              label: t.profile.news,   color: '#FF9500',  action: () => {} },
        { icon: 'description',           label: t.profile.offer,  color: '#8E44AD',  action: () => navigate('/public-offer') },
      ],
    },
    {
      title: 'Bonuslar',
      items: [
        { icon: 'star',   label: t.profile.bonusStars, right: `${user?.bonus_stars || 0} ⭐`, color: '#FFD700' },
        { icon: 'group',  label: t.profile.friends,    right: '0',                            color: '#24A1DE', action: () => navigate('/referral') },
      ],
    },
  ];

  return (
    <div className="page">
      <AppBar
        title={t.profile.title}
        right={
          <button className="icon-btn" onClick={() => {}}>
            <span className="material-symbols-outlined">edit</span>
          </button>
        }
      />

      <div className="page-content fade-in" style={{ paddingBottom: 90 }}>
        {/* Profile header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 12, paddingBottom: 24 }}>
          {/* Avatar */}
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: 'linear-gradient(135deg, #24A1DE, #00658f)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36, color: 'white', fontWeight: 700,
            border: '3px solid var(--color-primary-container)',
            marginBottom: 12, position: 'relative',
          }}>
            {user?.first_name?.[0] || '👤'}
            <div style={{
              position: 'absolute', bottom: 0, right: 0,
              background: 'var(--color-primary)',
              borderRadius: '50%', width: 26, height: 26,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid white',
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'white' }}>edit</span>
            </div>
          </div>

          <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{fullName}</div>
          {user?.username && (
            <div style={{ fontSize: 14, color: 'var(--color-primary-container)' }}>@{user.username}</div>
          )}
          <div style={{ fontSize: 13, color: 'var(--color-on-surface-variant)', marginTop: 4 }}>
            ID: {user?.telegram_id || '...'}
          </div>
        </div>

        {/* Menu groups */}
        {menuGroups.map(group => (
          <div key={group.title} style={{ marginBottom: 20 }}>
            <div className="text-label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 6, marginLeft: 4 }}>
              {group.title}
            </div>
            <div className="card" style={{ padding: '0 16px' }}>
              {group.items.map(item => (
                <ListRow
                  key={item.label}
                  icon={item.icon}
                  iconBg={item.color + '20'}
                  title={item.label}
                  onClick={item.action || undefined}
                  right={
                    item.right ? (
                      <span style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', fontWeight: 500 }}>
                        {item.right}
                      </span>
                    ) : null
                  }
                />
              ))}
            </div>
          </div>
        ))}

        {/* Version */}
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--color-outline)', marginTop: 8 }}>
          StarShop v1.0.0 · MVP
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

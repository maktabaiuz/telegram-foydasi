import { NavLink } from 'react-router-dom';
import t from '../i18n/uz.js';

const NAV_ITEMS = [
  { to: '/',         icon: 'home',                label: t.nav.home     },
  { to: '/referral', icon: 'group',               label: t.nav.referral },
  { to: '/wallet',   icon: 'account_balance_wallet', label: t.nav.wallet },
  { to: '/history',  icon: 'receipt_long',        label: t.nav.history  },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 22 }}>
            {item.icon}
          </span>
          <span className="label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

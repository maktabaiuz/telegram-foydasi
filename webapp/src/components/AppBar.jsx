import { useNavigate } from 'react-router-dom';

export default function AppBar({ title, showBack = false, right = null, centerLogo = false }) {
  const navigate = useNavigate();

  return (
    <header className="app-bar">
      {showBack ? (
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
      ) : (
        <div style={{ width: 40 }} />
      )}

      {centerLogo ? (
        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-primary)' }}>
          ⭐ StarShop
        </span>
      ) : (
        <h1 className="app-bar-title">{title}</h1>
      )}

      {right || <div style={{ width: 40 }} />}
    </header>
  );
}

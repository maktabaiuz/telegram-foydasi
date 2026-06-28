import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/', { replace: true }), 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-logo">⭐</div>
      <div className="splash-title">StarShop</div>
      <div className="splash-sub">Telegram Stars & Premium</div>
      <div className="loader" />
    </div>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';

// Pages
import Splash        from './pages/Splash.jsx';
import Home          from './pages/Home.jsx';
import BuyStars      from './pages/BuyStars.jsx';
import BuyPremium    from './pages/BuyPremium.jsx';
import ConfirmOrder  from './pages/ConfirmOrder.jsx';
import PaymentMethod from './pages/PaymentMethod.jsx';
import OrderCreated  from './pages/OrderCreated.jsx';
import Wallet        from './pages/Wallet.jsx';
import Referral      from './pages/Referral.jsx';
import History       from './pages/History.jsx';
import Profile       from './pages/Profile.jsx';
import PublicOffer   from './pages/PublicOffer.jsx';

export default function App() {
  useEffect(() => {
    // Telegram Mini App sozlamalari
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      // Telegram tema ranglarini qo'llash
      if (tg.themeParams?.bg_color) {
        document.body.style.background = '#f8f9fd'; // Har doim oq tema
      }
    }
  }, []);

  return (
    <Routes>
      <Route path="/splash"          element={<Splash />} />
      <Route path="/"                element={<Home />} />
      <Route path="/buy-stars"       element={<BuyStars />} />
      <Route path="/buy-premium"     element={<BuyPremium />} />
      <Route path="/confirm-order"   element={<ConfirmOrder />} />
      <Route path="/payment-method"  element={<PaymentMethod />} />
      <Route path="/order-created"   element={<OrderCreated />} />
      <Route path="/wallet"          element={<Wallet />} />
      <Route path="/referral"        element={<Referral />} />
      <Route path="/history"         element={<History />} />
      <Route path="/profile"         element={<Profile />} />
      <Route path="/public-offer"    element={<PublicOffer />} />
      <Route path="*"                element={<Navigate to="/" replace />} />
    </Routes>
  );
}

# StarShop — Telegram Mini App (MVP)

Telegram Stars va Telegram Premium sotib olish platformasi.

---

## O'rnatish

### 1. Bot tokenini sozlash

`.env` faylini oching va qiymatlarni to'ldiring:

```
BOT_TOKEN=your_bot_token_here     # @BotFather dan olgan token
WEBAPP_URL=https://xxxx.ngrok.io  # HTTPS tunnel manzili (pastda ko'rsatilgan)
PORT=3001
NODE_ENV=development
```

### 2. Barcha paketlarni o'rnatish

```bash
npm run install:all
```

### 3. HTTPS Tunnel (Telegram Mini App uchun zarur)

Telegram Mini App faqat HTTPS URL bilan ishlaydi. Mahalliy testlash uchun tunnel kerak:

**Variant A — ngrok:**
```bash
ngrok http 5173
# Hosil bo'lgan https://xxxx.ngrok.io manzilini WEBAPP_URL ga qo'ying
```

**Variant B — cloudflared:**
```bash
cloudflared tunnel --url http://localhost:5173
```

> **Brauzerda test:** UI ni to'g'ridan-to'g'ri brauzerda ham ochish mumkin: `http://localhost:5173`
> Bot funksiyalari ishlash uchun Telegram ilovasida ochish kerak.

### 4. Ishga tushirish

```bash
npm run dev
```

Bu server (port 3001) va webapp (port 5173) ni bir vaqtda ishga tushiradi.

---

## Test qilish (Mock Flow)

1. `http://localhost:5173` ni brauzerda oching
2. **Home** → Stars/Premium tugmasini bosing
3. **Buy Stars** → paket tanlang → "Davom etish"
4. **Confirm Order** → "Tasdiqlash"
5. **Payment Method** → usul tanlang → "Davom etish"
6. **Order Created** → "To'lov qilish (Mock)" tugmasini bosing
7. **History** sahifasida buyurtma `TO'LANGAN` holatida ko'rinadi

### API orqali mock to'lov:
```bash
curl -X POST http://localhost:3001/api/orders/1/pay-mock
```

---

## Papka tuzilmasi

```
/server      — Express API + Telegraf bot + SQLite
/webapp      — React + Vite Mini App
package.json — root (ikkalasini birga ishga tushiradi)
```

---

## Texnologiyalar

- **Frontend:** React + Vite (JavaScript/JSX), React Router, Telegram WebApp SDK
- **Backend:** Node.js + Express + Telegraf
- **Ma'lumotlar bazasi:** SQLite (better-sqlite3) yoki JSON (lowdb fallback)
- **Autentifikatsiya:** Telegram initData HMAC-SHA256

---

## Keyingi bosqich (TODO)

- [ ] Payme integratsiyasi (`server/src/integrations/payme.js`)
- [ ] Paynet integratsiyasi (`server/src/integrations/paynet.js`)
- [ ] Fragment API (Stars/Premium yetkazish) (`server/src/integrations/fragment.js`)
- [ ] TON Connect (`server/src/integrations/tonconnect.js`)
- [ ] Referral tizimi to'liq implementatsiyasi

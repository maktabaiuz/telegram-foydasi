const crypto = require('crypto');

/**
 * Telegram initData ni HMAC-SHA256 bilan tekshiradi.
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
function verifyInitData(initDataRaw, botToken) {
  if (!initDataRaw) return null;

  const params = new URLSearchParams(initDataRaw);
  const hash = params.get('hash');
  if (!hash) return null;

  // data-check-string: hash ni olib tashlab, qolgan parametrlarni saralash
  params.delete('hash');
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');

  // Maxfiy kalit: HMAC-SHA256("WebAppData", botToken)
  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(botToken)
    .digest();

  // Hisoblangan hash
  const computedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  if (computedHash !== hash) return null;

  // Vaqt tekshirish: 24 soatdan eski bo'lmasa qabul qilamiz
  const authDate = parseInt(params.get('auth_date') || '0', 10);
  const age = Math.floor(Date.now() / 1000) - authDate;
  if (age > 86400) return null; // 24 soat

  // User ma'lumotlarini qaytarish
  try {
    return JSON.parse(params.get('user') || 'null');
  } catch {
    return null;
  }
}

/**
 * Express middleware: har so'rovda initData tekshiradi va req.telegramUser ni o'rnatadi
 */
function requireAuth(req, res, next) {
  // Development rejimida: initData yo'q bo'lsa, test user ishlatamiz
  if (process.env.NODE_ENV === 'development') {
    const initData = req.headers['x-telegram-init-data'];
    if (!initData) {
      // Browser testlash uchun mock user
      req.telegramUser = {
        id: 123456789,
        first_name: 'Test',
        last_name: 'User',
        username: 'testuser',
        language_code: 'uz'
      };
      return next();
    }
  }

  const initData = req.headers['x-telegram-init-data'];
  if (!initData) {
    return res.status(401).json({ error: 'initData taqdim etilmadi' });
  }

  const user = verifyInitData(initData, process.env.BOT_TOKEN);
  if (!user) {
    return res.status(401).json({ error: "initData noto'g'ri yoki muddati o'tgan" });
  }

  req.telegramUser = user;
  next();
}

module.exports = { requireAuth, verifyInitData };

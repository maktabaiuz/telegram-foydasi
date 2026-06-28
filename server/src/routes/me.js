const router = require('express').Router();
const { getDb } = require('../db/database');
const crypto = require('crypto');

// GET /api/me — foydalanuvchini topish yoki yaratish
router.get('/', (req, res) => {
  try {
    const tgUser = req.telegramUser;
    const db = getDb();

    let user = db.prepare('SELECT * FROM users WHERE telegram_id = ?').get(String(tgUser.id));

    if (!user) {
      const referralCode = crypto.randomBytes(4).toString('hex').toUpperCase();
      const result = db.prepare(`
        INSERT INTO users (telegram_id, first_name, last_name, username, language_code, referral_code)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        String(tgUser.id),
        tgUser.first_name || '',
        tgUser.last_name || '',
        tgUser.username || '',
        tgUser.language_code || 'uz',
        referralCode
      );

      user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);

      // Agar user topilmasa (JSON store fallback)
      if (!user) {
        user = {
          id: result.lastInsertRowid,
          telegram_id: String(tgUser.id),
          first_name: tgUser.first_name || '',
          last_name: tgUser.last_name || '',
          username: tgUser.username || '',
          language_code: tgUser.language_code || 'uz',
          referral_code: referralCode,
          bonus_stars: 0,
          created_at: new Date().toISOString()
        };
      }
    }

    res.json({
      id: user.id,
      telegram_id: user.telegram_id,
      first_name: user.first_name,
      last_name: user.last_name,
      username: user.username,
      language_code: user.language_code,
      referral_code: user.referral_code,
      bonus_stars: user.bonus_stars || 0,
      created_at: user.created_at
    });
  } catch (err) {
    console.error('[me] Error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

const router = require('express').Router();
const { getDb } = require('../db/database');

// GET /api/wallet — ichki hamyon holati
router.get('/', (req, res) => {
  try {
    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE telegram_id = ?').get(String(req.telegramUser.id));

    if (!user) return res.json({ balance: 0, telegram_id: req.telegramUser.id, transactions: [] });

    const transactions = db.prepare(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 20'
    ).all(user.id);

    // Balansni transactionlardan hisoblash
    const balance = transactions.reduce((sum, t) => {
      return t.type === 'payment' ? sum - t.amount : sum + t.amount;
    }, 0);

    res.json({
      balance: Math.max(0, balance),
      telegram_id: user.telegram_id,
      bonus_stars: user.bonus_stars || 0,
      transactions: transactions.map(t => ({
        id: t.id,
        type: t.type,
        amount: t.amount,
        description: t.description || '',
        created_at: t.created_at
      }))
    });
  } catch (err) {
    console.error('[wallet] Error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

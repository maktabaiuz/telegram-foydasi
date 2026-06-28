const router = require('express').Router();
const { getDb } = require('../db/database');
const { STARS_PACKAGES, PREMIUM_PACKAGES } = require('../config/packages');

// Foydalanuvchini telegram_id orqali topish
function findUser(db, telegramId) {
  return db.prepare('SELECT * FROM users WHERE telegram_id = ?').get(String(telegramId));
}

// POST /api/orders — yangi buyurtma yaratish
router.post('/', (req, res) => {
  try {
    const { type, recipient, package_id, payment_method } = req.body;
    const db = getDb();
    const user = findUser(db, req.telegramUser.id);

    if (!user) return res.status(404).json({ error: 'Foydalanuvchi topilmadi. /api/me ga avval murojaat qiling.' });
    if (!type || !recipient || !package_id) {
      return res.status(400).json({ error: 'type, recipient, package_id majburiy' });
    }

    let quantity = null;
    let duration_months = null;
    let amount_uzs = 0;

    if (type === 'stars') {
      const pkg = STARS_PACKAGES.find(p => p.id === package_id);
      if (!pkg) return res.status(400).json({ error: "Noto'g'ri paket ID" });
      quantity = pkg.quantity;
      amount_uzs = pkg.price_uzs;
    } else if (type === 'premium') {
      const pkg = PREMIUM_PACKAGES.find(p => p.id === package_id);
      if (!pkg) return res.status(400).json({ error: "Noto'g'ri paket ID" });
      duration_months = pkg.duration_months;
      amount_uzs = pkg.price_uzs;
    } else {
      return res.status(400).json({ error: "type 'stars' yoki 'premium' bo'lishi kerak" });
    }

    const result = db.prepare(`
      INSERT INTO orders (user_id, type, recipient, quantity, duration_months, amount_uzs, status, payment_method)
      VALUES (?, ?, ?, ?, ?, ?, 'CREATED', ?)
    `).run(user.id, type, recipient, quantity, duration_months, amount_uzs, payment_method || null);

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(result.lastInsertRowid)
      || {
        id: result.lastInsertRowid,
        user_id: user.id,
        type,
        recipient,
        quantity,
        duration_months,
        amount_uzs,
        status: 'CREATED',
        payment_method: payment_method || null,
        created_at: new Date().toISOString()
      };

    res.status(201).json(order);
  } catch (err) {
    console.error('[orders POST] Error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders — foydalanuvchi buyurtmalari
router.get('/', (req, res) => {
  try {
    const db = getDb();
    const user = findUser(db, req.telegramUser.id);
    if (!user) return res.json([]);

    const orders = db.prepare(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC'
    ).all(user.id);

    res.json(orders);
  } catch (err) {
    console.error('[orders GET] Error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id — bitta buyurtma
router.get('/:id', (req, res) => {
  try {
    const db = getDb();
    const user = findUser(db, req.telegramUser.id);
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);

    if (!order) return res.status(404).json({ error: 'Buyurtma topilmadi' });
    if (user && order.user_id !== user.id) return res.status(403).json({ error: 'Ruxsat yo\'q' });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/orders/:id/pay-mock — mock to'lov (PAID → DELIVERED)
router.post('/:id/pay-mock', (req, res) => {
  try {
    const db = getDb();
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);

    if (!order) return res.status(404).json({ error: 'Buyurtma topilmadi' });
    if (order.status !== 'CREATED') {
      return res.status(400).json({ error: `Buyurtma holati: ${order.status}` });
    }

    // 1-qadam: PAID
    db.prepare("UPDATE orders SET status = 'PAID', updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .run(order.id);

    // 2-qadam: DELIVERED (darhol, mock)
    db.prepare("UPDATE orders SET status = 'DELIVERED', updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .run(order.id);

    // Payment yozuvi
    db.prepare(`
      INSERT INTO payments (order_id, provider, provider_txn_id, amount, status)
      VALUES (?, 'mock', ?, ?, 'completed')
    `).run(order.id, `MOCK-${Date.now()}`, order.amount_uzs);

    const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(order.id)
      || { ...order, status: 'DELIVERED', updated_at: new Date().toISOString() };

    console.log(`[MOCK] Order #${order.id} → DELIVERED`);
    res.json({ success: true, order: updated });
  } catch (err) {
    console.error('[pay-mock] Error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

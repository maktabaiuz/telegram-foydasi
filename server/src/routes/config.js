const router = require('express').Router();
const { STARS_PACKAGES, PREMIUM_PACKAGES, PAYMENT_METHODS } = require('../config/packages');

// GET /api/config — paketlar va narxlar
router.get('/', (req, res) => {
  res.json({
    stars: STARS_PACKAGES,
    premium: PREMIUM_PACKAGES,
    payment_methods: PAYMENT_METHODS,
    currency: 'UZS'
  });
});

module.exports = router;

const router = require('express').Router();
const { requireAuth } = require('./middleware/auth');

router.use(requireAuth);

router.use('/me',     require('./routes/me'));
router.use('/config', require('./routes/config'));
router.use('/orders', require('./routes/orders'));
router.use('/wallet', require('./routes/wallet'));

module.exports = router;

const router = require('express').Router();
const { requireAuth } = require('../middleware/auth');

router.use(requireAuth);

router.use('/me', require('./me'));
router.use('/config', require('./config'));
router.use('/orders', require('./orders'));
router.use('/wallet', require('./wallet'));

module.exports = router;

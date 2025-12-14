const express = require('express');
const router = express.Router();
const { trackUsage, checkDailyLimit } = require('../controllers/usageController');

router.post('/track', trackUsage);
router.get('/check/:userId', checkDailyLimit);

module.exports = router;


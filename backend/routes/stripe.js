const express = require('express');
const router = express.Router();
const stripeController = require('../controllers/stripeController');
const auth = require('../middleware/auth');

router.post('/create-checkout-session', auth, stripeController.createCheckoutSession);
router.post('/webhook', express.raw({ type: 'application/json' }), stripeController.handleWebhook);

module.exports = router;

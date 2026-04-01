const express = require('express')
const router = express.Router();
const { createOrder } = require('../controllers/paymentController');
const { isUser } = require('../middlewares/authMiddleware.js')

router.post('/create-order', isUser , createOrder);

module.exports = router;
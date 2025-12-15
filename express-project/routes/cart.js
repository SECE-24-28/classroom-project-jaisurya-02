const express = require('express');
const auth = require('../middleware/authMiddleware');
const { getCart, updateCart, clearCart } = require('../controller/cartController');
const router = express.Router();

router.get("/", auth, getCart);


router.post("/", auth, updateCart);

router.delete("/", auth, clearCart);

module.exports = router;

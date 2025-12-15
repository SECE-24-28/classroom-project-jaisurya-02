const mongoose = require('mongoose');
const Cart = require('../models/Cart');

// Convert items array to map { productId: quantity }
function itemsToMap(items) {
  const map = {};
  for (const item of items) {
    map[item.product.toString()] = item.quantity;
  }
  return map;
}

// Convert incoming cart map to items array
function mapToItems(cartMap) {
  const items = [];
  for (const [productId, qty] of Object.entries(cartMap || {})) {
    const quantity = Number(qty) || 0;
    if (quantity > 0 && mongoose.Types.ObjectId.isValid(productId)) {
      items.push({ product: new mongoose.Types.ObjectId(productId), quantity });
    }
  }
  return items;
}

module.exports.getCart = async (req, res) => {
  try {
    const userId = req.userdata?.id;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.json({});
    }
    return res.json(itemsToMap(cart.items));
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports.updateCart = async (req, res) => {
  try {
    const userId = req.userdata?.id;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const cartMap = req.body || {};
    const items = mapToItems(cartMap);

    const cart = await Cart.findOneAndUpdate(
      { user: userId },
      { $set: { items } },
      { new: true, upsert: true }
    );

    return res.status(200).json({ message: 'Cart Updated Successfully', cart: itemsToMap(cart.items) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports.clearCart = async (req, res) => {
  try {
    const userId = req.userdata?.id;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    await Cart.findOneAndUpdate(
      { user: userId },
      { $set: { items: [] } },
      { upsert: true }
    );

    return res.status(200).json({ message: 'Cart Cleared Successfully' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

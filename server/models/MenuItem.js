const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  popular: Boolean,
  vegan: Boolean
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);

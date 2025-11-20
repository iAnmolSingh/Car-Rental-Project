const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pricePerDay: { type: Number, required: true },
  image: { type: String, required: true },
  rented: { type: Boolean, default: false }
});

module.exports = mongoose.model('Car', carSchema);
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
  carName: String,
  days: { type: Number, required: true },
  totalPrice: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
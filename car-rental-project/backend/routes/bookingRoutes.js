const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Car = require('../models/Car');

// Create booking
router.post('/', async (req, res) => {
  try {
    const { customerName, email, carId, days } = req.body;
    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: 'Car not found' });

    const totalPrice = car.pricePerDay * Number(days);

    const booking = new Booking({
      customerName,
      email,
      carId,
      carName: car.name,
      days,
      totalPrice
    });

    const saved = await booking.save();
    // optionally mark car as rented
    car.rented = true;
    await car.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
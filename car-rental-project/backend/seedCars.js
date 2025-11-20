const mongoose = require('mongoose');
const Car = require('./models/Car');

mongoose.connect('mongodb://localhost:27017/carRentalDB')
  .then(async () => {
    console.log('Connected to DB');

    const cars = [
      { name: 'BMW X5', pricePerDay: 2500, image: 'car1.jpg' },
      { name: 'Audi A6', pricePerDay: 5000, image: 'car2.jpg' },
      { name: 'Mercedes C Class', pricePerDay: 1800, image: 'car3.jpg' }
    ];

    await Car.deleteMany({});
    await Car.insertMany(cars);
    console.log('✅ Cars inserted successfully!');
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
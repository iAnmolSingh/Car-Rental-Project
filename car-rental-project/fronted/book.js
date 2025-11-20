// populate cars dropdown
fetch('http://localhost:5000/api/cars')
  .then(res => res.json())
  .then(cars => {
    const sel = document.getElementById('carId');
    sel.innerHTML = '<option value="">Select Car</option>';
    cars.forEach(car => {
      sel.innerHTML += `<option value="${car._id}">${car.name} - ₹${car.pricePerDay}/day</option>`;
    });
  })
  .catch(err => console.error('Error fetching cars for booking:', err));

// handle booking
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', function(e){
  e.preventDefault();
  const booking = {
    carId: document.getElementById('carId').value,
    customerName: document.getElementById('customerName').value,
    email: document.getElementById('email').value,
    days: Number(document.getElementById('days').value)
  };

  fetch('http://localhost:5000/api/bookings', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(booking)
  })
  .then(res => res.json())
  .then(data => {
    alert(`✅ Booking Confirmed for ${data.carName}! Total: ₹${data.totalPrice}`);
    bookingForm.reset();
  })
  .catch(err => {
    console.error('Booking error:', err);
    alert('Booking failed.');
  });
});
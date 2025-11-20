fetch('http://localhost:5000/api/cars')
  .then(res => res.json())
  .then(cars => {
    const container = document.getElementById('car-container');
    container.innerHTML = '';
    cars.forEach(car => {
      container.innerHTML += `
        <div class="car-card">
          <img src="images/${car.image}" alt="${car.name}">
          <h3>${car.name}</h3>
          <p>₹${car.pricePerDay}/day</p>
          <a href="book.html">Book Now</a>
        </div>
      `;
    });
  })
  .catch(err => console.error('Error fetching cars:', err));
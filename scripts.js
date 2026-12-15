const cars = [
  { id: 1, make: "Toyota", model: "Axio", dailyRate: 3500, seats: 5, fuel: "Petrol", available: true },
  { id: 2, make: "Toyota", model: "Land Cruiser", dailyRate: 15000, seats: 7, fuel: "Diesel", available: true },
  { id: 3, make: "Nissan", model: "Note", dailyRate: 3000, seats: 5, fuel: "Petrol", available: false },
  { id: 4, make: "Subaru", model: "Forester", dailyRate: 6000, seats: 5, fuel: "Petrol", available: true },
  { id: 5, make: "Mazda", model: "CX-5", dailyRate: 6500, seats: 5, fuel: "Diesel", available: true },
  { id: 6, make: "Toyota", model: "Hiace", dailyRate: 9000, seats: 14, fuel: "Diesel", available: false },
];

// The images live in the Images folder, matched to each car by id
const carImages = {
  1: "./Images/Toyota Axio.jpeg",
  2: "./Images/Toyota Landcruiser.jpeg",
  3: "./Images/Nissan Note.jpeg",
  4: "./Images/Subaru Forester.avif",
  5: "./Images/Mazda Cx5.avif",
  6: "./Images/Toyota Hiace.jpeg",
};

const carList = document.querySelector(".group-container");
const countDisplay = document.getElementById("vehicalsCount");
const message = document.getElementById("message");
const rentForm = document.getElementById("rentForm");
const rentTitle = document.getElementById("rentTitle");
const daysInput = document.getElementById("days");

let rentingCar = null; // the car object currently being rented

// calculates the Total cost for each car
function totalCost(dailyRate, days) {
  return dailyRate * days;
}

// Looks through the array and returns the car with this id
function findCarById(id) {
  for (const car of cars) {
    if (car.id === id) {
      return car;
    }
  }
}

function updateCount() {
  let count = 0;
  for (const car of cars) {
    if (car.available) {
      count = count + 1;
    }
  }
  countDisplay.textContent = count;
}

// Makes one card match its car in the array
function showCar(card, car) {
  const buttons = card.querySelectorAll(".buttons");
  card.querySelector("img").classList.toggle("rented", !car.available);
  buttons[0].classList.toggle("hidden", !car.available); // RENT only when available
  buttons[1].classList.toggle("hidden", car.available); // RETURN only when rented
}

// Event handlers. The button that was clicked tells us which car it belongs to.
function handleRentClick(event) {
  const id = Number(event.currentTarget.dataset.id);
  rentingCar = findCarById(id);
  rentTitle.textContent = "Rent " + rentingCar.make + " " + rentingCar.model;
  message.textContent = "";
  rentForm.classList.remove("hidden");
}

function handleReturnClick(event) {
  const id = Number(event.currentTarget.dataset.id);
  const car = findCarById(id);
  car.available = true;
  message.textContent = car.make + " " + car.model + " has been returned.";
  render();
}

function handleRentSubmit(event) {
  event.preventDefault();

  const days = Number(daysInput.value);
  if (!Number.isInteger(days) || days < 1) {
    message.textContent = "Enter a whole number of days (1 or more).";
    return;
  }

  rentingCar.available = false;
  message.textContent =
    rentingCar.make + " " + rentingCar.model + " rented for " + days +
    " day(s). Total: KES " + totalCost(rentingCar.dailyRate, days);

  rentForm.reset();
  rentForm.classList.add("hidden");
  render();
}

// Builds the card for one car
function createCard(car) {
  const card = document.createElement("div");
  card.classList.add("car");
  card.id = car.id;

  const title = document.createElement("h2");
  title.textContent = car.make + " " + car.model;

  const image = document.createElement("img");
  image.src = carImages[car.id];
  image.alt = "Image of a " + car.make + " " + car.model;

  const seats = document.createElement("p");
  seats.textContent = "Seats " + car.seats;

  const rate = document.createElement("p");
  rate.textContent = "daily rate: " + car.dailyRate;

  const fuel = document.createElement("p");
  fuel.textContent = "fuel: " + car.fuel;

  const rentButton = document.createElement("button");
  rentButton.classList.add("buttons");
  rentButton.textContent = "RENT";
  rentButton.dataset.id = car.id;
  rentButton.addEventListener("click", handleRentClick);

  const returnButton = document.createElement("button");
  returnButton.classList.add("buttons");
  returnButton.textContent = "RETURN";
  returnButton.dataset.id = car.id;
  returnButton.addEventListener("click", handleReturnClick);

  card.append(title, image, seats, rate, fuel, rentButton, returnButton);
  return card;
}

// Clears the container and rebuilds every card from the array
function render() {
  carList.textContent = "";

  for (const car of cars) {
    const card = createCard(car);
    showCar(card, car);
    carList.append(card);
  }

  updateCount();
}

rentForm.addEventListener("submit", handleRentSubmit);

render();
const cars = [
  { id: 1, make: "Toyota", model: "Axio", dailyRate: 3500, seats: 5, fuel: "Petrol", available: true },
  { id: 2, make: "Toyota", model: "Land Cruiser", dailyRate: 15000, seats: 7, fuel: "Diesel", available: true },
  { id: 3, make: "Nissan", model: "Note", dailyRate: 3000, seats: 5, fuel: "Petrol", available: false },
  { id: 4, make: "Subaru", model: "Forester", dailyRate: 6000, seats: 5, fuel: "Petrol", available: true },
  { id: 5, make: "Mazda", model: "CX-5", dailyRate: 6500, seats: 5, fuel: "Diesel", available: true },
  { id: 6, make: "Toyota", model: "Hiace", dailyRate: 9000, seats: 14, fuel: "Diesel", available: false },
];




let vehicalsCount = cars.length
const countDisplay = document.getElementById("vehicalsCount");
countDisplay.textContent =vehicalsCount;



function totalCost(dailyRate, days){

let totalprice = dailyRate*days
cars.splice()
return totalprice



const car = cars.find(function (c) { return c.id === Number(card.id); });}

const countDisplay = document.getElementById("vehicalsCount");
const message = document.getElementById("message");
const rentForm = document.getElementById("rentForm");
const rentTitle = document.getElementById("rentTitle");
const daysInput = document.getElementById("days");

let rentingCar = null;   // the car object currently being rented

function updateCount() {
  countDisplay.textContent = cars.filter(function (c) { return c.available; }).length;
}

// Makes one card match its car in the array
function showCar(card, car) {
  const buttons = card.querySelectorAll(".buttons");
  card.querySelector("img").classList.toggle("rented", !car.available);
  buttons[0].classList.toggle("hidden", !car.available);   // RENT only when available
  buttons[1].classList.toggle("hidden", car.available);    // RETURN only when rented
}

document.querySelectorAll(".car").forEach(function (card) {
  const car = cars.find(function (c) { return c.id === Number(card.id); });
  const buttons = card.querySelectorAll(".buttons");
  const rentButton = buttons[0];
  const returnButton = buttons[1];

  rentButton.addEventListener("click", function () {
    rentingCar = car;
    rentTitle.textContent = "Rent " + car.make + " " + car.model;
    message.textContent = "";
    rentForm.classList.remove("hidden");
  });

  returnButton.addEventListener("click", function () {
    car.available = true;
    showCar(card, car);
    updateCount();
  });

  showCar(card, car);   // sets the starting look from the array
});

rentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const days = Number(daysInput.value);
  if (!Number.isInteger(days) || days < 1) {
    message.textContent = "Enter a whole number of days (1 or more).";
    return;
  }

  rentingCar.available = false;
  message.textContent = rentingCar.make + " " + rentingCar.model + " rented for " +
    days + " day(s). Total: KES " + totalCost(rentingCar.dailyRate, days);

  showCar(document.getElementById(rentingCar.id), rentingCar);
  rentForm.reset();
  rentForm.classList.add("hidden");
  updateCount();
});

updateCount();
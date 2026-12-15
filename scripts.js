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
return totalprice
}
console.log (totalCost(cars[0].dailyRate, 7 ))

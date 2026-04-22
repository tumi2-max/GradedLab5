/* 225113958*/
const cars =  [
    {make :"VW",model : "cabriolet" , img :"vw.jpg"},
    {make: "BMW", model: "3 Series", img:"bmw.jpg" },
    {make: "Benz", model: "190E", img: "Benz190e.jpg"},
    {make: "Audi", model: "Quattro", img:"Audi.jpg"},
    {make: "Ford", model: "Mustang", img:"Mustang.jpg"},
    {make : "Toyota" , model :"2000GT", img:"toyota.jpg"}
]

const makes = ["VW","BMW","Benz", "Ford", "Toyota","Audi"];

let correctCount = 0;
let totalCount = 0;
let currentCar = null;

/* when we load the page the game is then initilized */
window.addEventListener('DOMContentLoaded', () => {
    populateDropdown();
    initGame();
    /* Add event listener to Guess button*/
    const guessBtn = document.getElementById('guess-btn');
    guessBtn.addEventListener('click', handleGuess);
});

/* now we have to populate the drop down list with the options of cars from the array */
function populateDropdown() {
    const makeList = document.getElementById('make-list');
    makes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        option.textContent = make;
        makeList.appendChild(option);
    });
}
/* now we have to select a random car*/

function initGame() {
    /* Select a random car from the array*/
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    /* Update HTML elements*/
    document.getElementById('car-name').textContent = currentCar.name;
    document.getElementById('car-type').textContent = currentCar.type;
    
    const carImg = document.getElementById('car-img');
    carImg.src = currentCar.img;
    
    /* Remove "hidden" class to show the image*/
    carImg.classList.remove('hidden');

    /* Enable the guess button by removing "disabled" class*/
    document.getElementById('guess-btn').classList.remove('disabled');
}

function handleGuess() {
    const guessBtn = document.getElementById('guess-btn');
    const makeList = document.getElementById('make-list');
    
    /* Disable button during processing*/
    guessBtn.classList.add('disabled');

    const selectedMake = makeList.value;
    totalCount++;

    /* Check if correct*/
    if (selectedMake === currentCar.make) {
        correctCount++;
    }

    /* Update the counter displays*/
    document.getElementById('correct').textContent = correctCount;
    document.getElementById('total').textContent = totalCount;

    /*Reset for next round*/
   
    initGame();
}

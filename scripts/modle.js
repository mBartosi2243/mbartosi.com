import { CARS } from "./cars.js";

const NUMBER_OF_GUESSES = 6;
let guessesRemaining = NUMBER_OF_GUESSES;
let currentGuess = [];
let car;


function getRandomCar(id) {
    car = CARS[Math.floor(Math.random() * CARS.length)];
    console.log( `${car.brand} ${car.name} (${car.body_type})`);
    document.getElementById(id).innerHTML =
        `${car.brand} ${car.name} (${car.body_type})`;
}

document.getElementById("guessForm").addEventListener('submit', (event) => {
    event.preventDefault();
    
    if (guessesRemaining == 0) {
        return;
    }
    
    const input = document.getElementById("guessBox");
    const guess = input.value.toLowerCase();
    const answer = `${car.brand} ${car.name}`.toLowerCase();
    const res = guess == answer;
    
    if (!res) {
        document.getElementById("result").innerHTML = `Incorrect. you have 
                        ${--guessesRemaining} guesses remaining`;
        if (guessesRemaining == 0) {
            document.getElementById("result").innerHTML = "You lose :(";
        }
    }
    else {
        document.getElementById("result").innerHTML = "Correct!";
    }
});


document.getElementById("randomCar")
    .addEventListener("click", () => getRandomCar("dp"));
    
getRandomCar("dp");

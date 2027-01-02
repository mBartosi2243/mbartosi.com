/* imports */
import { CARS } from "./cars.js";

/* constants */
const NUMBER_OF_GUESSES = 5;
const CHANGE_NOTICE = "changes will take place at the end of this game.";
const AMERICAN = 1;
const EUROPEAN = 2;
const ASIAN = 3;
const INTERNATIONAL = 4;
const EASY = 1;
const MEDIUM = 2;
const HARD = 3;
const americanBrands = ["Buick", "Cadillac", "Chevrolet", "GMC", "Chrysler", "Dodge", "Jeep", "Ram", "Ford", "Lincoln", "Lucid", "Rivian", "Tesla"];
const europeanBrands = ["Mini", "Fiat", "Seat", "Opel", "Vauxhall", "Volvo", "Dacia", "Citroen", "Peugeot", "Audi", "Mercedes", "BMW", "Renault", "Volkswagen"];
const asianBrands = ["Toyota", "Hyundai", "Honda", "BYD", "Kia", "Nissan", "Mazda", "Tata", "Subaru" ,"Mitsubishi" ,"Lexus", "Proton", "Greely", "SsangYong", "Chery"];

/* globals */
let guessesRemaining = NUMBER_OF_GUESSES;
let car;
let nationality;
let difficulty;

/* execution */
gameInit();
/* functions */

// initialize game board
function gameInit() {
    getRandomCar();
    guessesRemaining = NUMBER_OF_GUESSES;
    document.getElementById("bodyLine").innerHTML = `Body Type: `;
    document.getElementById("makeLine").innerHTML = `Make: `;
    document.getElementById("popLine").innerHTML = `Popularity: `;
    document.getElementById("carImage").src = "images/modleBlank.png";
    if (!difficulty) {
        setDifficulty(EASY, "easy-button");
    }
    if (!nationality) {
        setNationality(INTERNATIONAL, "international-button");
    }
    document.getElementById("change-notice").innerHTML = "";
} // gameInit


// pick car from database
function getRandomCar() {
    do {
        car = CARS[Math.floor(Math.random() * CARS.length)];
    } while (!car);
} // getRandomCar

// search wikipedia for car image
async function showImage(car) {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: `${car.brand} ${car.name} car`,
        gsrlimit: "1",
        prop: "pageimages",
        piprop: "thumbnail",
        pithumbsize: "640",
        format: "json",
        origin: "*"
    });

    const img = document.getElementById("carImage");
    img.removeAttribute("src");

    const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`);
    const data = await response.json();
    const page = Object.values(data.query?.pages ?? {})[0];

    if (page?.thumbnail) {
        img.src = page.thumbnail.source;
    }
} // showImage

// nationality button logic
function setNationality(nat, id) {
    if (nationality && nationality != nat) document.getElementById("change-notice").innerHTML = CHANGE_NOTICE;
    nationality = nat;
    document.getElementById("european-button").style = "";
    document.getElementById("asian-button").style = "";
    document.getElementById("international-button").style = "";
    document.getElementById("american-button").style = "";
    document.getElementById(id).style = 
            `color:#777777;background-color: #C3C7C8;`;
} // set nationality

// difficulty button logic
function setDifficulty(diff, id) {
    if (difficulty && difficulty != diff) document.getElementById("change-notice").innerHTML = CHANGE_NOTICE;
    difficulty = diff;
     document.getElementById("easy-button").style = "";
    document.getElementById("medium-button").style = "";
    document.getElementById("hard-button").style = "";
    document.getElementById(id).style = 
            `color:#777777;background-color: #C3C7C8;`;
} // set difficulty

// assign button functions
document.getElementById("american-button").addEventListener('click', () => setNationality(AMERICAN, "american-button"));

document.getElementById("european-button").addEventListener('click', () => setNationality(EUROPEAN, "european-button"));

document.getElementById("asian-button").addEventListener('click', () => setNationality(ASIAN, "asian-button"));

document.getElementById("international-button").addEventListener('click', () => setNationality(INTERNATIONAL, "international-button"));

document.getElementById("easy-button").addEventListener('click', () => setDifficulty(EASY, "easy-button"));

document.getElementById("medium-button").addEventListener('click', () => setDifficulty(MEDIUM, "medium-button"));

document.getElementById("hard-button").addEventListener('click', () => setDifficulty(HARD, "hard-button"));

// submission logic
document.getElementById("guessForm").addEventListener('submit', (event) => {
    event.preventDefault();
    
    // generic answer to allow for answers such as
    // "bolt" instead of "bolt ev"
    const genAnswer = car.name.substring(0, car.name.indexOf(" ")).toLowerCase();
    const answer = `${car.brand} ${car.name}`;
    
    const input = document.getElementById("guessBox");
    const guess = input.value.toLowerCase();
    let res = false;
    if (guess == answer.toLowerCase()) res = true;
    else if (guess == car.name.toLowerCase()) res = true;
    else if (guess == genAnswer) res = true;
    else if (guess == `${car.brand.toLowerCase()} ${genAnswer}`) res = true;
    if (guess == "") res = false;
    
    if (!res) {
        document.getElementById("result").innerHTML = `Incorrect. you have ${--guessesRemaining} guesses remaining`;
                        
        switch (guessesRemaining) {
            case 4:
                document.getElementById("bodyLine")
                        .innerHTML +=car.body_type;
                break;
            case 3:
                document.getElementById("makeLine")
                        .innerHTML += car.brand;
                break;
            case 2:
                document.getElementById("popLine")
                        .innerHTML += car.popularity_decile;
                break;
            case 1:
                showImage(car);
                break;
            case 0:
                playAgain(false);
                break;
            default:
            
        }
    }
    else {
        playAgain(true);
    }
}); // addEventListener

// prompt player if they want to play the game again
function playAgain(res) {
    let txt = res ? `Correct! Play again?` : `Sorry, it was a ${car.brand} ${car.name}. play again?`;
    if (confirm(txt)) {
        gameInit();
    } else {
        alert(`Thanks for playing!`);
        document.location.href = "tools.html";
    }
} //playAgain

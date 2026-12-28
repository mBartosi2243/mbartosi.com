import { CARS } from "./cars.js";

const NUMBER_OF_GUESSES = 5;
let guessesRemaining = NUMBER_OF_GUESSES;
let car;


// initialize game board
function gameInit() {
    getRandomCar("dp");
    guessesRemaining = NUMBER_OF_GUESSES;
    document.getElementById("bodyLine").innerHTML = `Body Type: `;
    document.getElementById("makeLine").innerHTML = `Make: `;
    document.getElementById("popLine").innerHTML = `Popularity: `;
    document.getElementById("carImage").src = "images/modleBlank.png";
} // gameInit


// pick car from database
function getRandomCar(id) {
    car = CARS[Math.floor(Math.random() * CARS.length)];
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

// submission logic
document.getElementById("guessForm").addEventListener('submit', (event) => {
    event.preventDefault();
    
    // generic answer to allow for answers such as
    // "bolt" instead of "bolt ev"
    const genAnswer = car.name.substring(0, car.name.indexOf(" ")).toLowerCase();
    const answer = `${car.brand} ${car.name}`;
    
    const input = document.getElementById("guessBox");
    const guess = input.value.toLowerCase();
    console.log(guess);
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

function playAgain(res) {
    let txt = res ? `Correct! Play again?` : `Sorry, it was a ${car.brand} ${car.name}. play again?`;
    if (confirm(txt)) {
        gameInit();
    } else {
        alert(`Thanks for playing!`);
        document.location.href = "tools.html";
    }
}
gameInit();

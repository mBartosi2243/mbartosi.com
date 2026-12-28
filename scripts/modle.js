import { CARS } from "./cars.js";

const NUMBER_OF_GUESSES = 6;
let guessesRemaining = NUMBER_OF_GUESSES;
let car;



function getRandomCar(id) {
    car = CARS[Math.floor(Math.random() * CARS.length)];
    
    //For debugging, remove upon completion
    console.log( `${car.brand} ${car.name} (${car.body_type})`);
    document.getElementById(id).innerHTML =
        `${car.brand} ${car.name} (${car.body_type}) ${car.popularity_decile}`;
    //end debugging

    document.getElementById("bodyLine").innerHTML = `Body Type: ${car.body_type}`;
    document.getElementById("makeLine").innerHTML = `Make ${car.brand}`;
    document.getElementById("popLine").innerHTML = `Popularity: ${car.popularity_decile}`;
    showImage(car);
    
}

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
}

document.getElementById("guessForm").addEventListener('submit', (event) => {
    event.preventDefault();
    
    if (guessesRemaining == 0) {
        return;
    }
    
    const input = document.getElementById("guessBox");
    const guess = input.value.toLowerCase();
    const answer = `${car.brand} ${car.name}`;
    const res = (guess == answer.toLowerCase()) ? true : (guess == car.name.toLowerCase()) ? true : false;
    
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

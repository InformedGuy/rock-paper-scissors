const ROCK = "rock";
const PAPER = "paper";
const SCISSORS = "scissors";

function getComputerChoice() {

    let randomNumber = Math.random().toFixed(2);

    if (randomNumber <= 0.33) {
        return ROCK;
    } else if (randomNumber <= 0.67) {
        return PAPER;
    } else {
        return SCISSORS;
    }

}

console.log(`Computer chose: ${getComputerChoice()}!`);
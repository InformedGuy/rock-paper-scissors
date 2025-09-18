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

function getHumanChoice() {

    let humanChoice = prompt("Choose rock, paper or scissors");

    if (humanChoice === ROCK) {
        return ROCK;
    } else if (humanChoice === PAPER) {
        return PAPER;
    } else {
        return SCISSORS;
    }

}

for (let i = 0; i < 3; i++) {
    console.log(`ROUND ${i + 1}`);
    console.log(`Computer chose: ${getComputerChoice()}!`);
    console.log(`Human chose: ${getHumanChoice()}`);
}
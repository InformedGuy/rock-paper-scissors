const ROCK = "rock";
const PAPER = "paper";
const SCISSORS = "scissors";

const rockButton = document.getElementById("rock-button");
const paperButton = document.getElementById("paper-button");
const scissorsButton = document.getElementById("scissors-button");

rockButton.addEventListener("click", () => {
    playRound(ROCK, getComputerChoice());
});

paperButton.addEventListener("click", () => {
    playRound(PAPER, getComputerChoice());
});

scissorsButton.addEventListener("click", () => {
    playRound(SCISSORS, getComputerChoice());
});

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

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log(`Tie! You both chose ${humanChoice}`);
        return "Tie";
    } else if (humanChoice === ROCK && computerChoice === SCISSORS || humanChoice === PAPER && computerChoice === ROCK || 
                humanChoice === SCISSORS && computerChoice === PAPER) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        return "Human";
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        return "Computer";
    }

}
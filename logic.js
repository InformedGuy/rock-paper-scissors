const ROCK = "rock";
const PAPER = "paper";
const SCISSORS = "scissors";

let humanScore = 0;
let computerScore = 0;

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

    let humanChoice = prompt("Choose rock, paper or scissors").toLowerCase();

    if (humanChoice === ROCK) {
        return ROCK;
    } else if (humanChoice === PAPER) {
        return PAPER;
    } else {
        return SCISSORS;
    }

}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log(`Tie! You both chose ${humanChoice}`);
    } else if (humanChoice === ROCK && computerChoice === SCISSORS || humanChoice === PAPER && computerChoice === ROCK || humanChoice === SCISSORS && computerChoice === PAPER) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }

}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
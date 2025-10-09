const ROCK = "rock";
const PAPER = "paper";
const SCISSORS = "scissors";

const rockButton = document.getElementById("rock-button");
const paperButton = document.getElementById("paper-button");
const scissorsButton = document.getElementById("scissors-button");

rockButton.addEventListener("click", () => {
    if (!isGameOver()) {
        playRound(ROCK, getComputerChoice());
    } else {
        showWinner();
    }
});

paperButton.addEventListener("click", () => {
    if (!isGameOver()) {
        playRound(PAPER, getComputerChoice());
    } else {
        showWinner();
    }
});

scissorsButton.addEventListener("click", () => {
    if (!isGameOver()) {
        playRound(SCISSORS, getComputerChoice());
    } else {
        showWinner();
    }
});

const scoreBoard = document.getElementById("score-board");

let playerScoreBoard = document.createElement("div");
let computerScoreBoard = document.createElement("div");

scoreBoard.append(playerScoreBoard, computerScoreBoard);

let playerPoints = 0;
let computerPoints = 0;

const roundWinner = document.getElementById("round-winner");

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
        roundWinner.textContent = `Tie! You both chose ${humanChoice}`;
    } else if (humanChoice === ROCK && computerChoice === SCISSORS || humanChoice === PAPER && computerChoice === ROCK || 
                humanChoice === SCISSORS && computerChoice === PAPER) {
        roundWinner.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        playerPoints++;
    } else {
        roundWinner.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerPoints++;
    }

    playerScoreBoard.textContent = playerPoints;
    computerScoreBoard.textContent = computerPoints;

}

function isGameOver() {
    return playerPoints === 5 || computerPoints === 5;
}

function showWinner() {
    if (playerPoints === 5) {
        alert("You won!");
    } else {
        alert("You lost!");
    }
}
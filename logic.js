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

function playGame() {

    let humanScore = 0;
    let computerScore = 0;  

    for (let i = 0; i < 5; i++) {
        let roundWinner = playRound(getHumanChoice(), getComputerChoice());

        if (roundWinner === "Human") {
            humanScore++;
        } else if (roundWinner === "Computer") {
            computerScore++;
        }
    }

    if (humanScore > computerScore) {
        console.log(`You win! You scored ${humanScore} points against the computer's ${computerScore} points`);
    } else if (humanScore < computerScore) {
        console.log(`You lose! You scored ${humanScore} points against the computer's ${computerScore} points`);
    } else {
        console.log(`Tie! You both scored ${humanScore} points`);
    }

}

playGame();
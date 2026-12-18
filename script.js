let getComputerChoice = () => {
    let n = Math.random();
    return n < 1/3 
        ? "rock"
        : n < 2/3
        ? "paper"
        : "scissors";
};

let determineWinner = (humanChoice, computerChoice) => {
    if (humanChoice === computerChoice) {
        return "Draw!";
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "You lose! Paper beats Rock.";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return "You win! Rock beats scissors.";
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You win! Paper beats Rock.";
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You lose! Scissors beats Paper.";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors.";
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You win! Scissors beats Paper.";
    }
    else {
        return "ERROR";
    }
};

let declareTotalWinner = () => 
    humanScore > computerScore
    ? "YOU WIN!"
    : humanScore < computerScore
    ? "YOU LOSE!"
    : "DRAW!";

let playRound = (humanChoice, computerChoice) => {
    let winner = determineWinner(humanChoice.toLowerCase(), computerChoice.toLowerCase());
    roundResultTab.textContent = winner;
    humanScoreView.textContent = humanScore;
    computerScoreView.textContent = computerScore;
    if (humanScore === 5 || computerScore === 5) {
	roundResultTab.textContent = declareTotalWinner();
    }
};

// sorry for this global shit
let computerScore = 0;
let humanScore = 0;

let humanScoreView = document.querySelector(".human-score");
humanScoreView.textContent = humanScore;
let computerScoreView = document.querySelector(".computer-score");
computerScoreView.textContent = computerScore;
let roundResultTab = document.querySelector(".round-result");

let rockChoiceBtn = document.querySelector(".choice-rock");
let paperChoiceBtn = document.querySelector(".choice-paper");
let scissorsChoiceBtn = document.querySelector(".choice-scissors");

document.addEventListener("click", e => {
    if ((e.target === rockChoiceBtn || e.target === paperChoiceBtn || e.target === scissorsChoiceBtn)
	&& (humanScore < 5) && (computerScore < 5)) {
	let humanChoice;
	switch (e.target) {
	case rockChoiceBtn:
	    humanChoice = "rock";
	    break;
	case paperChoiceBtn:
	    humanChoice = "paper";
	    break;
	case scissorsChoiceBtn:
	    humanChoice = "scissors";
	    break;
	};
	playRound(humanChoice, getComputerChoice());
    }
});

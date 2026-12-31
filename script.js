// Logic to get computer choice
function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice === 0) {
        return "rock";
    } else if (computerChoice === 1) {
        return "paper";
    } else { 
        return "scissors";
    }
}

// Logic to get human choice
function getHumanChoice() {
    let humanChoice = prompt("Choose Rock, Paper, or Scissors: ");
    return humanChoice;
}

// Declaration of score variables
let humanScore = 0
let computerScore = 0

//Logic to play multiple rounds
function playgame() {
    // Logic to play a single round
    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (humanChoice == "rock") {
            if (computerChoice == "scissors") {
                console.log("You win! Rock beats scissors.");
                humanScore++;
            } else if (computerChoice == "paper") {
                console.log("You lose! Paper beats rock.");
                computerScore++;
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                console.log("You win! Paper beats rock.");
                humanScore++;
            } else if (computerChoice == "scissors") {
                console.log("You lose! Scissors beats paper.");
                computerScore++;
            }
        } else if (humanChoice == "scissors") {
            if (computerChoice == "paper") {
                console.log("You win! Scissors beats paper.");
                humanScore++;
            } else if (computerChoice == "rock") {
                console.log("You lose! Rock beats scissors.");
                computerScore++;
            }
        }
    }

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
}

playgame();
playgame();
playgame();
playgame();
playgame();

console.log(`Human Score: ${humanScore} Computer Score: ${computerScore}`);
// Logic to get computer choice
function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice === 0) {
        return "Rock"
    } else if (computerChoice === 1) {
        return "Paper"
    } else { 
        return "Scissors"
    }
}

// Logic to get human choice
function getHumanChoice() {
    let humanChoice = prompt("Choose Rock, Paper, or Scissors: ");
    return humanChoice;
}
console.log(getHumanChoice());
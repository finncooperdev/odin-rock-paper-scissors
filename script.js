// Logic to get computer choice
// Write function to generate random number under 3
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
console.log(getComputerChoice());
// Write conditional to assign string to number
// Test function works with console.log 
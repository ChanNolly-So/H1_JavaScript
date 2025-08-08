let RPS = ["Rock", "Paper", "Scissors"];
let randomIndex = Math.floor(Math.random() * RPS.length);
let computerChoice = RPS[randomIndex];
console.log("Computer chose:", computerChoice);
let userChoice = RPS[Math.floor(Math.random() * RPS.length)];
console.log("User chose:", userChoice);

if (computerChoice === userChoice) {
    console.log("It's a tie!");
} else if (
    (computerChoice === "Rock" && userChoice === "Scissors") ||
    (computerChoice === "Paper" && userChoice === "Rock") ||
    (computerChoice === "Scissors" && userChoice === "Paper")
) {
    console.log("Computer wins!");
} else {
    console.log("User wins!");
}
let grade=["A", "B", "C", "D", "F"];
let randomIndex = Math.floor(Math.random() * grade.length);
let randomGrade = grade[randomIndex];
console.log("Grade:", randomGrade);

if (randomGrade === "A" ) {
    console.log("Excellent");
} else if (randomGrade === "B") {
    console.log("Good");
} else if (randomGrade === "C") {
    console.log("Average");
} else {
    console.log("Try harder");
}
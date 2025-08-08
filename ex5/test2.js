let fruit=["apple", "banana", "orange", "grape", "dragonfruit"];
let randomIndex = Math.floor(Math.random() * fruit.length);
let selectedFruit = fruit[randomIndex];
console.log("Fruit:", selectedFruit);
if (selectedFruit === "apple") {
    console.log("Red");
} else if (selectedFruit === "banana") {
    console.log("Yellow");
} else if (selectedFruit === "orange") {
    console.log("Orange");
} else if (selectedFruit === "grape") {
    console.log("Purple");
} else if (selectedFruit === "dragonfruit") {
    console.log("Pink");
}
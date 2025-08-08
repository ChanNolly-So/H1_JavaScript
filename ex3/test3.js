const color=["red","green","yellow"];
const randomIndex = Math.floor(Math.random() * color.length);
const selectedColor = color[randomIndex];
console.log("The selected color is: " , selectedColor);
if (selectedColor === "red") {
    console.log("Stop");
} else if (selectedColor === "yellow") {
    console.log("Slow down");
} else if (selectedColor === "green") {
    console.log("Go");
} else {
    console.log("Invalid color.");
}
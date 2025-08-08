let number=Math.floor(Math.random()*100)+1;
console.log("The number is: " + number);
if (number % 3==0 && number % 5==0) {
    console.log("it's divisible by 3 and 5");
} else if (number % 3==0) {
    console.log("it's divisible by 3");
} else if (number % 5==0) {
    console.log("it's divisible by 5");
} else {
    console.log("it's not divisible by 3 or 5");
}
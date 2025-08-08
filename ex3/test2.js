const day =["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]; 

const randomIndex = Math.floor(Math.random() * day.length);
const selectedDay = day[randomIndex];
console.log("The selected day is: " , selectedDay);
if (selectedDay === "monday" || selectedDay === "tuesday" || selectedDay === "wednesday" || selectedDay === "thursday" || selectedDay === "friday") {
    console.log("It's a weekday.");
} else if (selectedDay === "saturday" || selectedDay === "sunday") {
    console.log("It's a weekend.");
} else {
    console.log("Invalid day.");
}
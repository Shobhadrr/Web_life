//!1. genrete a otp
//!2. craete a dice
//!3. compare two dates  and get which one is earlier
//!4 calcaltes diffrence between 2 dates in days
//!5. extraect the random array elements

//! 1. genrate a otp
// let otp = Math.floor(1000+Math.random()*5000)
// console.log("your otp is:"+ otp); 

// //!2. craete a dice
let dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice value:", dice);

//!3. compare two dates  and get which one is earlier
// let date1 = new Date("2026-05-10");
// let date2 = new Date("2026-08-15");

// let earlierDate = Math.min(date1.getTime(), date2.getTime());

// console.log(new Date(earlierDate)); //2026-05-10T00:00:00.000Z

//!4 calcaltes diffrence between 2 dates in days
// let date1 = new Date("2026-04-20");
// let date2 = new Date("2026-05-02");

// let difference = Math.abs(date2.getTime() - date1.getTime());
// let days = difference / (1000 * 60 * 60 * 24);
// console.log("Difference in days:", days); //Difference in days: 12


//!5. extract the random array elements
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
let randomIndex = Math.floor(Math.random() * fruits.length);
console.log("Random Element:", fruits[randomIndex]); //Random Element: Grapes

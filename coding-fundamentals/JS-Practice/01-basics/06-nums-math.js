// ---- Numbers ---- // 

const num = 100
const numNew = new Number(100)

console.log(numNew.toString()); // Convert to string 

const NumAnother = 100.67856456
const numNewAgain = 10000000

console.log(NumAnother.toPrecision(3)); // Sets the number of digits to print , also rounds up 

console.log(numNewAgain.toLocaleString()) // Prints in US number format by default or can use other countries by passing arguments

// --- Math library common functions --- //

console.log(Math.ceil(4.678));
console.log(Math.ceil(4.34));
console.log(Math.round(4.98));
console.log(Math.abs(-453));
console.log(Math.min(4,6,3,6,7));
console.log(Math.max(4,6,3,6,7));

// Random function 

console.log(Math.random()); // Generates a random num bw 0 and 1 
console.log((Math.random()*10) + 1); // * by 10 ensures that numbers are genreated bw 1 and 10 , + 1 means 0 is not generated

// to generate a number bw two values
const min = 20
const max = 40

console.log(Math.floor(Math.random() * (max - min + 1)) + min ); 






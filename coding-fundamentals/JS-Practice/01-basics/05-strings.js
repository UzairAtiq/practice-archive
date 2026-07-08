// ------ Strings ------- //
 
// -- Concatination -- //

const firstName = 'Uzair';
const secondName = 'Atiq'
console.log(firstName + secondName);

// -- Interpolation -- // 
// We use ` for strings here 

console.log(`My name is ${firstName + secondName}`)

// -- String is a prototype or object 
// We can declare a string in this way too as an object directly( other way also decalres as an object ) , then we get shown the prototype functions on console on browser -----$$$ It means to strictly ensure that the variable is the written data type 

const stringNew = new String('Uzair Atiq');
console.log(stringNew)
console.log(stringNew.__proto__); // shows that the string is an object on terminal 
  

// --- String methods --- // 

const stringAnother = 'UzairAtiq'

console.log(stringAnother.toUpperCase()); // creates a copy original string does not change 
console.log(stringAnother.charAt(4)); // char at index
console.log(stringAnother.indexOf('t')); // index of char

// --- A little advanaced methods --- // 

const stringOne = 'Uzair atiq'
const stringTwo = '      Uzair Atiq      '
console.log(stringOne.replace('air' , 'ma')); // searches for value and then replaces it 
console.log(stringTwo.trim()); // trims all whitespaces and line terminators \n
console.log(stringOne.substring(3,5)) // gives character starting at the index and one before the ending index
console.log(stringOne.slice(-8,4)); // can use negative indexes here
console.log(stringOne.includes('air'));
console.log(stringOne.split(' '));



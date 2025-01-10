// Primitive -- Copy of data is handed to you and changes are made in that copy 

// number , boolean , bigint , symbol ---- each value stores in symbol is unqiue  , string , null , undefined 

let id = Symbol('123');
let anotherId = Symbol('123');
console.log(id == anotherId) // even if value is same they are not equal / same 
let bigNumber = 2398923759847598n;

// remeber undefined has type undefined ---- symbol = symbol ---- null = object and value is empty , prints 0


// Non-Primitive -- refrence to the memory of that variable 

// array , functions , Objects 

let array = [2 , 3 , 4];

const myFunction = function(){       // =>  Assigning to a variable 
  console.log("hello world");
};

function anotherFunction(){    //  => Simple defintion 
 console.log("Hi")
}

const alsoAnotherFunction = () => {    // Arrow function 
  console.log("Hi there")
}

let myObj = {  // => Object , stored in key value pairs 
  name : 123,
  class : 'upper',
}
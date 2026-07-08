// let someString = null;
// let valueInString = Number(someString);
// console.log(typeof valueInString);
// console.log(valueInString);
// console.log(typeof null);
// console.log(typeof undefined);

// conversions -- NUMBER
// "33" => 33 string that contains numbers will be converted to number
//  "33abc" => string that does not contain numbers will be converted to Nan i.e. not a number
// true => 1 , false => 0
// when a value has null , null => 0 , it will contain zero as output and type will be object
// when there is undefined then there will be undefined in the value and type will also be undefined

// CONVERSIONS ----- BOOLEAN

// "" => false
// "djsflk" => true i.e. when there is something in the string

// Operations

//  console.log(2+2);
//  console.log(2-2);
//  console.log(2*2);
//  console.log(2/2);

//  console.log(2**4);
//  console.log(4%2);

// string conversions

// console.log("1" + 2 + 3); // during string addition , whenerver the string is before then the while statement is converted to string
// console.log(2 + 3 + "2"); // when the string is in last the addition is carried out as numbers and string is added

// console.log(2 + "3" + 2 + 2 + "4"); // whenever a string comes in bw then whole is considered as a string
 
// FOR BOOLEAN ____________--___
// console.log(+true)
// console.log(+false)
// console.log(+"")
// console.log(+"123")

// INCEREMENT OPERATORS
// Post-Fix ..... Here basically the value before increment is returned first then it is incremented , after that the incremented value is returned everytime 
let x = 4;
let y = x++;
console.log(x , y);
// Pre-Fix ........ Here the value is incremented first then returned
let a = 3;
let b = ++a;
console.log(a , b)
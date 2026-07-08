let someString = null;
let valueInString = Number(someString);
console.log(typeof(valueInString))
console.log(valueInString);

// conversions -- NUMBER
// "33" => 33 string that contains numbers will be converted to string 
//  "33abc" => string that does not contain numbers will be converted to Nan i.e. not a number 
// true => 1 , false => 0
// when a value has null , null => 0 , it will contain zero as output 
// when there is undefined then there will be undefined in the value 



// CONVERSIONS ----- BOOLEAN 

// "" => false
// "djsflk" => true i.e. when there is something in the string 
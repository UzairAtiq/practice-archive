// Data Types
// There are 7 primitive data types , meaning they have no methods and hold primitive values 
/*
1.Number
2.String
3.boolean
4.BigInt
5.Symbol
6.Null
7.Undefined
*/

//Undefined//

//If we declare an variable like this 
let a;
//This will have no value meaning undefined and the type of it will also be undefined 

//------typeof
//this can be used to check the type of any variable 
//for example 
console.log(typeof(a)); // will return undefined 

/* Objects -- can hold any value that is user defined or built in objects
 arrays , objects , dates , promises */

 // --------Array 
const myarray = ["uzair",'asad']; console.log(myarray);
/* Or we can use indexes */ console.log(myarray[1]); // Indexes start from 0

// ---------Object
const myObject = {name:"uzair",age:"50"}; // Key : Value 
console.log(myObject.name," ",myObject.age); // to access a property that is the key value pair we use this 
/* OR */ console.log(myObject["name"]);
/* OR we can assign the key to a variable */ 
let x = 'name';
console.log(myObject[x]); 

// --------- Functions 

function myFunction(a,b){
  console.log(a+b);
}

//Calling the function 
console.log(myFunction); // without paranthesis this will return the function definition 
myFunction(2,3); // using paranthesis will execute the function 

// ------------Object Methods

// Object methods are functions in objects 

const newObject = {name:"Uzair",
  age:56,
  info: function (){
    return this.name + this.age;
  }
};
console.log(newObject.info());

// Adding new methods or properties to an exsisting object 

newObject.infoNew = 'Uzair Atiq';
console.log(newObject.infoNew); // same can be done with properties 

//-------- Object Constructors 


// Can be used to create multiple objects at the same time with same properties 

function newObject2(name,age,cast) {
  this.fullName = name;
  this.age = age;
  this.cast = cast;
}

const uzair = new newObject2("uzair",19,"arain");
const laiba = new newObject2("laiba",20,"kutty")
console.log(uzair.fullName+" "+laiba.fullName+" "+laiba.cast);

// Adding new methods or propeties to an object is easy but to a constructor object we must use the prototype function 

newObject2.prototype.grade = "2nd Semester"; // This can only be done with default values 

const zain = new newObject2("zain",19,'unknown');
console.log(zain.grade);

// Adding a new method can be done in the same way 

newObject2.prototype.info = function () {
  console.log(this.fullName + " " + this.age);
}

const ali = new newObject2("ali",18,"arain");
console.log(ali.info());

// --------- Displaying objects 
// Displaying objects can be done in five ways 
/*
1.As string we used above 
2.Loop 
3.Object.entries    creates an array of key value pairs 
4.Object.values    that creates a array of values 
5.JSON.stringify    that creates all values to strings automatically 
*/

// Using Loops 

const fruits = {
  apple : 300,
  banana : 500,
  mango : 200
};
let text = '';
for(let x in fruits){
   text += fruits[x];
}
console.log(text);

// Using object.values  will create an array of values
let newArray = Object.values(fruits);
let text1 = '';
for(let prices of  newArray){
  text1 += prices;
}

console.log(text1);

// using object.entries   creates an array of both the key and values 

let text2 = '';
for (let [names,prices] of Object.entries(fruits)){
  text2 += names + " " + prices;
}
console.log(text2);

// Using JSON.stringify  converts the object into an string 

const testCaseJson = JSON.stringify(fruits);
console.log(testCaseJson);

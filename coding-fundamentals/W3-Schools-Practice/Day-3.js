// --------------JS Events
// Events are things that happen when a specifig thing is done by the user or browser e.g loading a page or clicking a button 

// Syntax 
/*
<p id = "demo"></p> -- A paragraph with the id demo 
in js we will get the element by id and then specify the event and action to be done 
<button onClick = "document.getElementbyID("demo").innerHtml = "Fuck You!"">

We can also execute a function in the event 

function execute(){
document.getElementByID('demo').innerHtml = "Hi!";
}

<Button onClick="execute()"></button>

*/

//Lets try to do this in a html page in File ---- test.html

//-----------------------------------------------------//

//-- JS Strings 

// Strings are used to hold characters , they have multiple methods and inbuilt functions 

let newString = "This is a string";

// We can also check the length of a string 

let lengthOfString = newString.length;
console.log(lengthOfString);

// We can also add two strings 

let anotherString = "This is string two";
console.log(newString+anotherString);

//----------------------------------------------------------//
// String Templates

let templateString = `This is a string Template`;

// We can also add variables in templates using ${} which is called interpolation 

let interpolation = "With interpolation";
let templateStringWithVariable = `This is a string Template ${interpolation}`;
console.log(templateStringWithVariable);

// String Templates also allow multi line strings 

let multiLineString = `This 
is a 
multi line 
string`;
console.log(multiLineString);

//Variables 
var uzair = 9;
// var variable has global scope 
// can be redecalred again in the same scope i.e. global scope 
var uzair = 8; // like this 
// var variable can be hoisted on top -- meaning it can be used before declraration 
uzair = 70;
var uzair;
// var can be reassigned , redeclared , hoisted on top .

//--Let--//
// it has block scope 
let asad = 9;
// cannot be redeclared again in the same scope 
// --------let asad = 8;---------- // -- error here (refrence error)

// it cannot be hoisted , meaning it has to be declared first before assigning valut to it 
//  ------------zain = 50;  --- this will give refrence error
let zain;

// value can be reassigned

let p1 = 60;
p1 = 67;

// ----const----//

// has global scope , cannot be reassigned , cannot be redecalred in the same scope

const PI = 3.14;
// PI = 78; -- will give error
// const PI = 90; --- will also give error 


//-----Operators----//
//--Types--//
/*
1.Assignment --- = , += , -+ , *= , /= , %= , --- Shift -- <<= , >>= , --- Logical -- &&= , ||= , !=
2.Logical    --- && , || 
3.Arithmetic --- + , - , * , / , % , ** , ++ , --
4.Comparison --- < , > , <= , >= , != , !== , == , === , ? 
5. Bitwise --- % , | , ^ , ~ , >> , << , >>>
*/ 





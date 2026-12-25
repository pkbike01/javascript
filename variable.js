//Java script is a programming language that is commonly used in web development. 
// It allows developers to create interactive and dynamic web pages by manipulating the Document Object Model (DOM) 
// and handling events.

// IT is also dynamically typed, meaning that variables can hold values 
// of different types without explicit type declarations.(It don't need to declare the type of the variable, 
// it automatically assigns the type based on the value assigned to it.)


//variable in javascript:

let fulname = "pankaj kumar have a good day"

console.log("print name : " + fulname);

let r = 34;
console.log("print r : " + r);

// variable are containers for storing data values. 
// In javascript, we use the var, let and const keywords 
// to declare variables.


// var, let, & const are all used to declare variables in javascript. 
// The main difference between them is their scope and mutability.

// var is used to declare variables that have function scope or global scope.
// but currently it is not recommended to use var because it can lead to unexpected behavior due to its function scope.
// it is used before ES6 (ECMAScript 2015) and is still supported in modern browsers for backward compatibility.
//var can be re-declared and updated within its scope.

// let is used to declare variables that have block scope. 
// It was introduced in ES6 and is now the recommended way to declare variables in javascript.
// let can be updated but not re-declared within its scope.

var age1 = 24;
var age1 = 25; // re-declaring the variable age
console.log("print age1 : " + age1); // output: 25



let x = null; // variable declared with let can be reassigned a new value
const y = 10; // variable declared with const cannot be reassigned a new value
console.log("print initial value of x : " + x);
console.log("print initial value of y : " + y);


x = 20; // reassigning a new value to x
console.log("print new value of x : " + x);
//y = 30; // this will throw an error because y is a constant

console.log("print new value of y : " + y);
let z = undefined; // variable declared with let can be reassigned a new value
console.log("print initial value of z : " + z);

let price = 100.41;
console.log("print price : " + price);

is_active = true;
console.log("Active employee : " + is_active);
isFullTime = false;
console.log("Full time employee : " + isFullTime);


let a = 10;
let b = 20;
a = b;
console.log("print value of a : " + a);


for(let i =0;i<6;i++){
    console.log("print value of i : " + i);
    console.log("print multiplication of i : " + i*2);
}

while(is_active){
    console.log("print value of is_active : " + is_active);
    is_active = false;
}


//Variable Rules in javascript:
// 1. Variable names can contain letters, digits, underscores, and dollar signs.
// 2. Variable names must begin with a letter, underscore, or dollar sign.
// 3. Variable names are case-sensitive (age, Age and AGE are three different variables).
// 4. Reserved words (like JavaScript keywords) cannot be used as variable names.

_is_active = true; // valid variable name
$salary = 40000; // valid variable name 
console.log("print value of _is_active : " + _is_active);
console.log("print value of $salary : " + $salary);

//using block scope with let and const:
{
    let blockScopedVariable = "I am block scoped";
    console.log(blockScopedVariable); // Output: I am block scoped
    const blockScopedConstant = "I am also block scoped";   
    console.log("value of blockScopedConstant in first block : "+blockScopedConstant); // Output: I am also block scoped
}  
 
{
    const blockScopedConstant = "I am also block scoped in 2nd block"; 
    console.log("reinitialized value of blockScopedConstant in another block : " + blockScopedConstant); // Output: I am also block scoped  
}

//It is Dynamic Typed Language: In JavaScript, you don't need to declare the data type of a variable explicitly.
//The data type is determined automatically based on the value assigned to the variable. This is known as dynamic 
// typing.


//Data Types in JavaScript:

// There are seven primitive data types in JavaScript: string, number, boolean, null, undefined, bigint, and symbol.
//  All other data types are objects.
// 1. String
let name = "John";
console.log("Name: " + name);
// 2. Number
// we have range of numbers in JavaScript, including integers and floating-point numbers.
//2 to the power of 53 minus 1 (2^53 - 1) is the maximum safe integer in JavaScript, which is 9007199254740991.
let _age = 25;
console.log("Age: " + _age);
// 3. Boolean
let isStudent = true;
console.log("Is Student: " + isStudent);
// 4. Undefined
let undefinedVariable;
console.log("Undefined Variable: " + undefinedVariable);
// 5. Null
let nullVariable = null;
console.log("Null Variable: " + nullVariable);

console.log("Type of nullVariable: " + typeof nullVariable); // output: object

//6. BigInt
let bigIntVariable = 1234567890123456789012345678901234567890n;
console.log("BigInt Variable: " + bigIntVariable);
//7. Symbol
let symbolVariable = Symbol("unique");
console.log("Symbol Variable: " + symbolVariable.toString());

//Non-primitive data types in JavaScript are objects, arrays, and functions.

//objects --> collections of key-value pairs
const person1 = {
    name1: "John",
    age1: 25
};
console.log("Person1 : " + JSON.stringify(person1)); 



const person2 = {
    name2: "John",
    age2: 25
};
console.log("Person: " + JSON.stringify(person2));
console.log("Type of person2: " + typeof person2); // output: object


// alert("Hello, World!");
//Array: Arrays are ordered collections of values. They can hold elements of different data types, including primitive and non-primitive types.
const numbers = [1, 2, 3, 4, 5];
console.log("Numbers: " + numbers);
console.log("Type of numbers: " + typeof numbers); // output: object

console.log("Type of numbers: " + typeof numbers); // output: object 
//Functions: Functions are reusable blocks of code that perform specific tasks. They can take parameters and return values. 
function greet(name) {
    return "Hello, " + name + "!";
}


console.log(greet("Alice"));

const fun = function greet(name) {
    return "Hello, " + name + "!";
}

console.log(fun("Bob"));

console.log("Type of fun: " + typeof fun); // output: function
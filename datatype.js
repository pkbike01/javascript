//Data Types in JavaScript:

// There are seven primitive data types in JavaScript: string, number, boolean, null, undefined, bigint, and symbol.
//  All other data types are objects.
// 1. String
let name = "John";
console.log("Name: " + name);
// 2. Number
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
console.log("Person: " + JSON.stringify(person1)); 



const person2 = {
    name2: "John",
    age2: 25
};
console.log("Person: " + JSON.stringify(person2));
console.log("Type of person2: " + typeof person2); // output: object
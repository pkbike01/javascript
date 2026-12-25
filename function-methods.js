/*function : Block of code that can be called and executed when needed. 
Functions are defined using the function keyword, followed by a name, 
parentheses, and a block of code enclosed in curly braces. Functions can take parameters and return values.*/

function functionName() {
for(let i =0;i<10;i++){
    console.log("value of i is : "+ i);

}
}

console.log("---------------------calling function without parameters------------------------------");
functionName();//function call without parameters

console.log("---------------------calling function with parameters------------------------------");
function functionName1(name) {
    console.log("value of name is : "+ name);
}


functionName1("pankaj");//function call with parameters


function sumTwoNumbers(num1,num2) {
    let sum = num1 + num2;
    console.log("sum of two numbers is : "+sum);
    return sum;
}



let result = sumTwoNumbers(10,20);//function call with parameters

console.log("result of sumTwoNumbers function is : "+result);//undefined because function does not return any value.


//arrow function : Arrow functions are a more concise way to write functions in JavaScript.
// They use the => syntax and have a shorter syntax compared to traditional function expressions. 
// Arrow functions are often used for simple operations or when working with higher-order functions.
console.log("---------------------arrow function------------------------------");
const arrowFunction = (num1, num2) => {
    return num1 + num2;
};  
arrowFunction(5, 10); // Calling the arrow function
console.log("result of arrowFunction is : "+arrowFunction(5, 10));

// get the count of vowels in a string using function
console.log("---------------------get the count of vowels in a string using function------------------------------");
function getCountOfVowels(str) {
    let count = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    for (let char of str.toLowerCase()) {
        console.log("char : "+char);
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}


console.log("Count of vowels in 'Hello, World!' is : "+getCountOfVowels("Hello, World!"));



let string1 = "pankaj";
for(let i of string1){
    // console.log(string1[i]);
    console.log("---------------------------------------------------------");
    console.log("value of i is : "+i);
}   

const getCountOfVowelsArrow = (str) => {
    let count = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    for (let char of str.toLowerCase()) {
        console.log("char : "+char);
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}


console.log("Count of vowels in 'Hello, World!' using arrow function is : "+getCountOfVowelsArrow("aeiou"));


//Array methods: Array methods are built-in functions that can be used to manipulate and perform operations on arrays.
//forEach() - this method executes a provided function once for each array element.
console.log("---------------------forEach() method------------------------------");
let array4 = [1, 2, 3, 4, 5];


// array4.forEach(callbackFunction);
// callbackFunction(1, 0, array4); // Calling the callback function with sample values
//Here, it is a function to be executed for each element in the array. 
// It takes three arguments: the current element, the index of the current element, and the array itself.


array4.forEach((element) => {
    console.log("Element : "+element);
});



array4.forEach((element,index,array4) => {
    console.log("Element : "+element, "Index : "+ index, "Array : "+array4);
});


//Higher-order functions: Higher-order functions are functions that can take other functions as arguments or return functions as their result.
//if any function takes another function as an argument or returns a function, it is considered a higher-order function.



let arrrr = [1, 2, 3, 4, 5];

arrrr.forEach((element) => {
    console.log("Element : "+element**2);
});


//map() - this method creates a new array populated with the results of calling a provided function on every element in the calling array.
console.log("---------------------map() method------------------------------");
let arr5 = [1, 2, 3, 4, 5]; 
let mappedArray = arr5.map((element) => {
    return element ** 2;
});
console.log("Mapped Array : "+mappedArray);



//filter() - this method creates a new array with all elements that pass the test implemented by the provided function.
console.log("---------------------filter() method------------------------------");
let arr6 = [1, 2, 3, 4, 5];
let filteredArray = arr6.filter((element) => {
    return element > 3;
});
console.log("Filtered Array : "+filteredArray); 



//reduce() - this method executes a reducer function on each element of the array, resulting in a single output value.
console.log("---------------------reduce() method------------------------------");
let arr7 = [1, 2, 3, 4, 5];
let reducedValue = arr7.reduce((accumulator, element) => {
    return accumulator + element;
}, 0);
console.log("Reduced Value : "+reducedValue);   

let array = [1,2,3,4,5,6,7,8,9,10];//we can store same data type in array.
console.log(array);

let a = [1,'a',"pankaj",true,null];//we can store multiple data type in array.
console.log(a);

console.log("---------------------------------------------------------");
console.log(a.length);//this will return length of array.

console.log(a[2]);//this will return value of index 2.


let string ="pankaj";
console.log(string[0]);//this will return value of index 0.

console.log("---------------------print array elements------------------------------------");
for(let i of a){
    console.log(i);
}


for(let i in string){
    console.log(string[i]);
}


console.log("---------------------print array elements using for loop------------------------------------");
for(let i =0;i<a.length;i++){
    console.log(a[i]);
}

//array methods
// push() - this will add element at the end of array.
// pop() - this will remove element from the end of array.
// shift() - this will remove element from the start of array.
// unshift() - this will add element at the start of array.
// toString() - this will convert array into string.


console.log("---------------------array methods------------------------------------");
let arr1 = ["pankaj","kumar","singh"];
console.log(arr1);
arr1.push("hello");
console.log(arr1);


arr1.pop();
console.log(arr1);

arr1.shift();
console.log(arr1);

arr1.unshift("world");
console.log(arr1);


console.log(arr1.toString());

// concat() - this will merge two or more arrays and return a new array.
let arr2 = [1,2,3,4,5];

console.log("arr2 : "+arr2);

let arr3 = [6,7,8,9,10];    

console.log("arr3 : "+arr3);

let newarr=arr2.concat(arr3);

console.log("newarr after concatenation: "+newarr);


// slice() - this will return a new array from the start index to end index.
let arr4 = [1,2,3,4,5,6,7,8,9,10];
console.log("arr4 : "+arr4);

console.log("arr4.slice(2,5) : "+arr4.slice(2,5));//this will return a new array from index 2 to index 5.

// splice() - this will remove or replace elements from an array and return the removed elements.
console.log("arr4.splice(2,3) : "+arr4.splice(2,3));//this will remove 3 elements from index 2 and return the removed elements.
console.log("arr4 after splice : "+arr4);//this will return the array after removing the elements.
arr4.splice(2,3,11,12,13);//this will remove 3 elements from index 2 and add 11,12,13 at index 2.
console.log("arr4 after splice : "+arr4);//this will return the array after removing the elements and adding new elements.
// arrr.splice(startindex, number of elements to remove, elements to add) - this will remove or replace elements from an array and return 
// the removed elements.

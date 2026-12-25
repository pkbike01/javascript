
//Java script is dynamically typed programming language.





console.log("Hello world!!!");


console.log("This is the first code in java script!!!");








//variables in java scripts:

// variables are containers for data.


let name = "pankaj";//string
console.log(name);
fullname = name + " kumar";
Fullname = "no name"
console.log("print fullname : "+fullname);

console.log("print Fullname : "+Fullname);

age = 34;//int


console.log("print age : " + age);
address = "MH";//string

console.log("print add : "+address);
sal = 40000.00;//double or float
console.log("print sal : " + sal);


x = null;//null
y = undefined;//undefined
console.log("print null : "+x);

console.log("print undefined : "+y);


let is_active = true;
console.log("Active employee : "+is_active);




// _name = "pankaj";//allowed
// $name = "pankaj";//allowed
// 2name  = "name";//not allowed
// @name = "name";//not allowed

//for loop in js
let n = 10;
for(let i =0;i<n; i++){
    console.log("value of i is : "+ i);
}

console.log("---------------------------------------------------");



//while loop 

let is_Active=true;

while(is_Active){
    console.log("value of is_active : "+ is_active);
    break;
}
console.log("---------------------------------------------------------");

// for of loop (This is used with string and array)

let str = "pankaj";
for(let i of str){
    console.log(i);
}
console.log("---------------------------------------------------------");

let arr = [23,34,5,6,7];
for(let i of arr){
    console.log(i);
}

console.log("-----------------------------------------------");

let student = {
    name: "pankaj",
    age : 78,
    sal : 20000.00,
    city: "bokaro"
}

for (let i in student){//This is used for object and this will return key of that object.
    console.log("The value of " + i + " is : "+ student[i]);
}

console.log("print even no....");


let no = [1,2,3,4,5,6,7,8,9,10];
for(let i of no){
    if(i % 2 ==0){
        console.log(i + " is even number...");
    }
}



const url = "https://catfact.ninja/fact";
let promist = fetch(url);
log.print(promist);
// promist.then((response)=>{
//     log.Fullname
//     return response.json();
// });

//fucntions as first-class citizens pratice

//passing a function as a arguement example
function sayHi(){
    return "Hi yall";
} 

let fn = sayHi;

fn()
sayHi()

//below we are passing a functionas an arguement

function sayHello(){
    return "howdy!"
}

//the function below is taking a functio as parameter - and is called in the consolelog 
function greet(fnMessage) {
    console.log(fnMessage());
}

//now we are going to call the function greet and pass a reference to the sayHello function
greet(sayHello); 
//it is not calling the sayHello function in the greet call, it is just passing a reference

//return a function from another fucntion


// functional composition
let input = " javascript  ";
let output = "<div>" + input.trim() + "</div>";

const trim = str => str.trim();
const wrapInDiv = str => `<div>${str}</div> `;
//steps are:
// trim
// wrap in div
const resut = wrapInDiv(trim(input));  //this is read from right to left





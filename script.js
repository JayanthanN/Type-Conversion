// Task-1

let num =prompt("Enter a number:");
let result = Number(num)+10;
console.log(result);

//  Task-2

let a=Number(prompt("Enter first number:"));
let b=Number(prompt("Enter second number:"));
console.log(a+b);


//  Task-3

let value = prompt("Enter any value:");
console.log(Boolean(value));

// Task-4

let numm = Number("123");
console.log(numm *5);

// Task-5

console.log(Number(true));
console.log(Number(false));

// Task-6

let input = prompt("Enter a string:");
console.log(Boolean(input));

// Task-7

let x = Number("100");
let y =Number("50");
console.log(x-y);


// Task-8

console.log(Number(null));
console.log(Number(undefined));
console.log(Number(""));

// Task-9

console.log("10"+20);

// Task-10

let num1 = Number("25");
console.log(num1 > 20);

// Task-11

let age = Number(prompt("Enter age:"));

if(age >= 18){
  console.log("Eligible to vote");
}else{
  console.log("Not eligible");
}

// Task-12

let num2 = Number(prompt("Enter number"));

if(num2 >= 0){
  console.log("Positive");
}else{
  console.log("Negative");
}

// Task-13

let num3 = Number(prompt("Enter number"));

if(num3 % 2 === 0){
  console.log("Even");
}else{
  console.log("Odd");
}

// Task-14

let a1=10;
let b2=40;
let c=30;

if(a1 > b2 && a1 > c){
    console.log("Largest number is:", a1);
}
else if(b2 > a1 && b2 > c){
    console.log("Largest number is:", b2);
}
else{
    console.log("Largest number is:", c);
}

// Task-15

let temp = Number(prompt("Enter temperature"));

if(temp > 35){
  console.log("Hot day");
}else if(temp < 20){
  console.log("Cold day");
}else{
  console.log("Normal weather");
}

// Task-16

let mark = Number(prompt("Enter marks"));

if(mark >= 35){
  console.log("Pass");
}else{
  console.log("Fail");
}

// Task-17

let username = prompt("Enter username");
let password = prompt("Enter password");

if(username === "admin"){
    
    if(password === "1234"){
        console.log("Login successful");
    }
    else{
        console.log("Wrong password");
    }

}
else{
    console.log("Invalid username");
}

// Task-18

let year = Number(prompt("Enter year"));

if((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0){
  console.log("Leap Year");
}else{
  console.log("Not Leap Year");
}

//  Task-19

let time = Number(prompt("Enter hour (0-23)"));

if(time < 12){
  console.log("Morning");
}else if(time < 16){
  console.log("Afternoon");
}else if(time < 20){
  console.log("Evening");
}else{
  console.log("Night");
}

// Task-20

let salary = Number(prompt("Enter salary"));

if(salary >= 50000){
  console.log("Tax:", salary * 0.20);
}else if(salary >= 30000){
  console.log("Tax:", salary * 0.10);
}else{
  console.log("No tax");
}

// Task-21

for(let i=1;i<=10;i++){
 console.log(i);
}

// Task-22

for(let i=10;i>=1;i--){
 console.log(i);
}

// Task-23

for(let i=1;i<=50;i++){
 if(i % 2 === 0){
  console.log(i);
 }
}

// Task-24

for(let i=1;i<=50;i++){
 if(i % 2 !== 0){
  console.log(i);
 }
}

// Task-25

let num4 = Number(prompt("Enter number"));

for(let i=1;i<=10;i++){
 console.log(num + " x " + i + " = " + (num4*i));
}

// Task-26

let sum1 = 1;

for(let i=1;i<=100;i++){
 sum1 += i;
}

console.log(sum1);

// Task-27

let num5 = Number(prompt("Enter number"));
let fact = 1;

for(let i=1;i<=num5;i++)
    {
 fact *= i;
}

console.log(fact);

// Task -28

let count = 0;

for(let i=1;i<=100;i++){
 if(i % 5 === 0){
  count++;
 }
}

console.log(count);

// Task-29

for(let i=1;i<=10;i++){
 console.log(i*i);
}

// Task-30

let num6 = prompt("Enter number");
let rev = "";

for(let i=num6.length-1;i>=0;i--){
 rev += num6[i];
}


console.log(rev);

// Task-31

let fruits = ["apple","banana","orange"];

for(let fruit of fruits){
 console.log(fruit);
}

// Task-32

let arr = [1,2,3,4,5];
console.log(arr.length);

// Task-33

let arry = [10, 25, 7, 40, 15];

let largest = arry[0];

for(let i = 1; i < arry.length; i++){
    
    if(arry[i] > largest){
        largest = arry[i];
    }

}

console.log("Largest number is:", largest);


// Task-34

let ary = [10,20,30];
let sum = 0;

for(let num of ary){
 sum += num;
}

console.log(sum);

// Task-35

let ay= [2,5,8,11,20];

for(let num of ay){
 if(num % 2 === 0){
  console.log(num);
 }
}

// Task-36

let person = {

 name:"John",
 age:25,
 city:"Chennai"
};

for(let key in person){
 console.log( key,person[key]);

}


// Task-37

let obj = {a:1,b:2,c:3};

console.log(Object.keys(obj).length);

// Task-38

let emp = {name:"Ram",age:30};

console.log("salary" in emp);

// Task-39

let object = {name:"John",age:25,city:"Chennai"};

for(let key in object){
 console.log(object[key]);
}

// Task-40

let employee = {
 name:"Arun",
 role:"Developer",
 salary:40000,
 department:"IT"
};

console.log(employee);
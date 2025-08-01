console.log("Hello, World!");

// let fname = "Kashmir";
// let surname = "Torino";
// document.getElementById("fullname").textContent = `Name: ${fname} ${surname}`;

// let age = 3 + 2 - 76 * (1 + 1);
// document.getElementById("age").textContent = `Age: ${age}`;

// age = 54;
// console.log(`Age is now: ${age}`);

// const pi = 3.14;
// document.getElementById("pi").textContent = `Pi: ${pi}`;

//ASSIGNMENT

document.getElementById("assignment").textContent = "Assignment:";

let item1 = 23 + 97;
document.getElementById("item1").textContent += ` 23 + 97 = ${item1}`;

let item2 = 1 + 1 + 2 + 3 + 5 + 8;
document.getElementById(
  "item2"
).textContent += ` 1 + 1 + 2 + 3 + 5 + 8 = ${item2}`;

let item3 = (4 + 6 + 9) / 77;
document.getElementById("item3").textContent += ` (4 + 6 + 9) / 77 = ${item3}`;

// item 4
let a = 10;
document.getElementById("item4a").textContent += ` a = ${a}`;

a = 14;
document.getElementById("item4b").textContent += ` a = ${a}`;

let b = 7 * a;
document.getElementById("item4c").textContent += ` 7 * a = ${b}`;

// item 5
const max = 57;
const actual = max - 13;
const percentage = (actual / max) * 100;
document.getElementById("item5").textContent += ` Percentage: ${percentage}%`;

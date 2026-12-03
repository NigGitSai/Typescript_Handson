"use strict";
let fruits = ["apple", "banana", "orange"];
console.log(fruits.pop());
console.log(fruits);
fruits.push('orange');
//Immutable
console.log(`Current Array ${fruits}`);
const copyArr = fruits.slice(fruits.length - 1);
console.log(copyArr);

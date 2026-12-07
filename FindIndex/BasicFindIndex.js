"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fruits = ["Apple", "Banana", "Mango", "Orange"];
var mangoIndex = fruits.findIndex(function (ele) { return ele === 'Mango'; });
console.log("Index of mango is ".concat(mangoIndex));

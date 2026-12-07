"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var numbers = [5, 10, 15, 20, 25];
var result = numbers.find(function (num) { return num > 12; });
console.log("First number greater than 12 : ".concat(result));

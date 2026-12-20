"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var prices = [100, 250, 0, 450, 300];
var everyResult = prices.every(function (price) { return price > 0; });
var someResult = prices.some(function (price) { return price === 0; });
console.log("At least one free product exists: ".concat(someResult));
console.log("All products have valid prices: ".concat(everyResult));

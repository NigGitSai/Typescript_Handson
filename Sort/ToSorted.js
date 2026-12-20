"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var prices = [500, 200, 400, 100];
var sortedPrices = prices.toSorted(function (a, b) { return a - b; });
console.log(sortedPrices);

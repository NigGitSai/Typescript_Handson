"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var items = ["apple", "banana", "apple", "orange"];
var count = items.reduce(function (acc, item) {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
}, {});
console.log(count);

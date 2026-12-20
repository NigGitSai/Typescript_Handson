"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 50000, rating: 4.5 },
    { name: "Mobile", price: 20000, rating: 4.8 },
    { name: "Tablet", price: 30000, rating: 4.2 },
    { name: "Monitor", price: 20000, rating: 4.6 }
];
var sortedProducts = __spreadArray([], products, true).sort(function (a, b) { return a.price - b.price || a.rating - b.rating; });
console.log(sortedProducts);

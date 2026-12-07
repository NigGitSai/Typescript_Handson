"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];
var result = products.find(function (ele) { return ele.name === "Keyboard"; });
console.log(result);

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 },
    { name: "Headphones", price: 5000 },
    { name: "Monitor", price: 25000 }
];
var productLabels = products.map(function (ele, index) {
    return {
        pos: index,
        label: ele.name
    };
});
console.log(productLabels);

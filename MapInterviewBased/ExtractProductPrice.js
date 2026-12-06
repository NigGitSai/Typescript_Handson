"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 },
    { name: "Headphones", price: 5000 },
    { name: "Monitor", price: 25000 }
];
var productPrices = products.map(function (product) {
    return {
        price: product.price
    };
});
console.log(productPrices);
console.log("Original array");
console.log(products);

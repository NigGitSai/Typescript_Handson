"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];
var updateProducts = products.filter(function (product) {
    return product.price > 1000;
});
console.log(updateProducts);
console.log("Updated products : ".concat(JSON.stringify(updateProducts)));

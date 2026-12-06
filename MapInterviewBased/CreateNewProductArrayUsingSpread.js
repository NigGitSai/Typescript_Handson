"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var products = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 }
];
var updatedProducts = products.map(function (product) { return (__assign(__assign({}, product), { prices: product.price * 2 })); });
console.log(products);
console.log("updated products");
console.log(updatedProducts);

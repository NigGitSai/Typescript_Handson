"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var prices = [100, 250, 500, 750, 1000];
var newPrices = prices.filter(function (price) {
    return price >= 200 && price <= 800;
});
console.log("Price between 200 and 800 : ".concat(newPrices));

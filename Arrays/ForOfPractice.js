"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var prices = [100, 250, 500, 750, 1000];
console.log("Print all the prices");
for (var _i = 0, prices_1 = prices; _i < prices_1.length; _i++) {
    var price = prices_1[_i];
    console.log(price);
}
console.log("Print the prices greater than 400");
for (var _a = 0, prices_2 = prices; _a < prices_2.length; _a++) {
    var price = prices_2[_a];
    if (price > 400) {
        console.log(price);
    }
}
console.log("Calculate the total price");
var total = 0;
for (var _b = 0, prices_3 = prices; _b < prices_3.length; _b++) {
    var price = prices_3[_b];
    total = total + price;
}
console.log("Total price is ".concat(total));

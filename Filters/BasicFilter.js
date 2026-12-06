"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ages = [12, 18, 25, 15, 30, 17];
var majorAges = ages.filter(function (ele) {
    return ele >= 18;
});
console.log("Major ages are ".concat(majorAges));

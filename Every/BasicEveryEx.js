"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ages = [22, 25, 30, 19, 28];
var major = ages.every(function (age) { return age >= 18; });
console.log("Every person age greater than 18 : ".concat(major));

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var statuses = ["PASS", "pass", "Pass"];
var result = statuses.every(function (ele) { return ele.toUpperCase() === 'PASS'; });
console.log("Are all status PASS? ".concat(result));

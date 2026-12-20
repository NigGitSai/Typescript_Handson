"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var testResults = [
    "PASS",
    "PASS",
    "FAIL",
    "PASS"
];
var final = testResults.every(function (result) { return result === 'PASS'; });
console.log("All test results passed? ".concat(final));

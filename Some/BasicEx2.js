"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var testResults = [
    "PASS",
    "PASS",
    "FAIL",
    "PASS"
];
var finalResult = testResults.some(function (result) { return result === 'FAIL'; });
console.log("Any test failed? ".concat(finalResult));

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var searchTerms = [
    "PC",
    "Book",
    "Computer",
    "TV"
];
var validSearchTerms = searchTerms.filter(function (ele) { return ele.length >= 3; });
console.log(validSearchTerms);
var searchTermsLength = searchTerms.map(function (ele) { return ele.length; });
console.log(searchTermsLength);
var result = searchTerms.every(function (ele) { return ele.length >= 3; });
console.log(result);

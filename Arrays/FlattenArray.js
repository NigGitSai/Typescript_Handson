"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var nested = [[1, 2], [3, 4], [5]];
var concatArr = nested.reduce(function (acc, curr) { return acc.concat(curr); }, []);
console.log(concatArr);

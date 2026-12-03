"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fruits = ["apple", "banana", "cherry", "Guava"];
function searchNum(fruitToSearch, arr) {
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var fruit = arr_1[_i];
        if (fruit === fruitToSearch) {
            return true;
        }
    }
    return false;
}
var result = searchNum("apple", fruits);
console.log(result);
function toUpperCaseStrArr(arr) {
    var result2 = [];
    for (var _i = 0, fruits_1 = fruits; _i < fruits_1.length; _i++) {
        var fruit = fruits_1[_i];
        result2.push(fruit.toUpperCase());
    }
    return result2;
}
var upperCaseChanged = toUpperCaseStrArr(fruits);
console.log(upperCaseChanged);

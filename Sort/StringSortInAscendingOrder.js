"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var names = ["John", "David", "Alex", "Smith"];
names.sort(function (a, b) { return a.localeCompare(b); });
console.log(names);
var namesCopy = __spreadArray([], names, true);
console.log("names Copy ".concat(namesCopy));

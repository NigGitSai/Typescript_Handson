"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var marks = [45, 65, 30, 80, 55];
var result = marks.some(function (mark) { return mark > 75; });
console.log("Marks more than 75 present : ".concat(result));

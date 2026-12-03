"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nums = [1, 2, 2, 3, 4, 4];
const uniquesNums = [...new Set(nums)];
console.log(`Duplicates removed ${uniquesNums}`);

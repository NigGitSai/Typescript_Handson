"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var browsers = ["Chrome", "FIREFOX", "chrome", "Edge"];
var result = browsers.some(function (ele) { return ele.toLowerCase() === 'chrome'; });
console.log("Does Chrome exist in the array? ".concat(result));

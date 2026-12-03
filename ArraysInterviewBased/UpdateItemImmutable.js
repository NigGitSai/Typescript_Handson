"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Janet' }
];
var updatedusers = users.map(function (user) { return user.id === 2 ? __assign(__assign({}, user), { name: 'Jane' }) : user; });
console.log(updatedusers);

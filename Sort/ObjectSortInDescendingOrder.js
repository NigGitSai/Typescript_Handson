"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var employees = [
    { name: "John", salary: 50000 },
    { name: "David", salary: 30000 },
    { name: "Smith", salary: 70000 },
    { name: "Alex", salary: 40000 }
];
employees.sort(function (a, b) { return b.salary - a.salary; });
console.log(employees);

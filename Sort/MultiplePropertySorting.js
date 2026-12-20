"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var employees = [
    { name: "John", department: "Testing" },
    { name: "David", department: "Development" },
    { name: "Alex", department: "Testing" },
    { name: "Smith", department: "Development" }
];
employees.sort(function (a, b) { return a.department.localeCompare(b.department) || a.name.localeCompare(b.name); });
console.log(employees);

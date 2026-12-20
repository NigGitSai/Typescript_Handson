"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var employees = [
    { name: "John", department: "Testing" },
    { name: "David", department: "Development" },
    { name: "Alex", department: "Automation" },
    { name: "Smith", department: "Support" }
];
employees.sort(function (a, b) { return a.department.localeCompare(b.department); });
console.log(employees);

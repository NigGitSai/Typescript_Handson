export {};
let employees = [
    { name: "John", department: "Testing" },
    { name: "David", department: "Development" },
    { name: "Alex", department: "Testing" },
    { name: "Smith", department: "Development" }
];

employees.sort((a,b)=>a.department.localeCompare(b.department) || a.name.localeCompare(b.name));
console.log(employees);
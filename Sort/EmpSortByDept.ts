export {};

let employees = [
    { name: "John", department: "Testing" },
    { name: "David", department: "Development" },
    { name: "Alex", department: "Automation" },
    { name: "Smith", department: "Support" }
];

employees.sort((a,b)=>a.department.localeCompare(b.department));
console.log(employees);
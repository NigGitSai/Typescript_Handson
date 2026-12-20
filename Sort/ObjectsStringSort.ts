export {}
export {};

let employees = [
    { name: "John", department: "Testing" },
    { name: "David", department: "Development" },
    { name: "Alex", department: "Automation" },
    { name: "Smith", department: "Support" }
];

employees.sort((a,b)=>a.name.localeCompare(b.name));
console.log(employees);
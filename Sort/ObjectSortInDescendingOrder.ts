export {};

let employees = [
        { name: "John", salary: 50000 },
    { name: "David", salary: 30000 },
    { name: "Smith", salary: 70000 },
    { name: "Alex", salary: 40000 }
];
employees.sort((a,b)=>b.salary-a.salary);
console.log(employees);
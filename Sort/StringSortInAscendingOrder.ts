export {};

let names = ["John", "David", "Alex", "Smith"];
names.sort((a,b)=>a.localeCompare(b));
console.log(names);

let namesCopy = [...names];
console.log(`names Copy ${namesCopy}`);
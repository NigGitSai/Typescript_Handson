export {};

const names = ["John", "Alexander", "Sam", "Christopher", "Tom"];
const newNames = names.filter(name => name.length > 4);

console.log(`Names greater than 4 ${newNames}`);
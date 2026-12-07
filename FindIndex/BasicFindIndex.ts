export {}
const fruits = ["Apple", "Banana", "Mango", "Orange"];

const mangoIndex = fruits.findIndex(ele => ele === 'Mango');
console.log(`Index of mango is ${mangoIndex}`);
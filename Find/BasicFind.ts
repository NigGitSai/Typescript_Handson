export {}

const numbers = [5, 10, 15, 20, 25];

const result:number | undefined = numbers.find(num => num > 12);
console.log(`First number greater than 12 : ${result}`);
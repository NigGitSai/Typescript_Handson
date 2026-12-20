export {};

let prices: number[] = [100, 250, 0, 450, 300];

const everyResult = prices.every(price => price >0);
const someResult = prices.some(price => price === 0);

console.log(`At least one free product exists: ${someResult}`);
console.log(`All products have valid prices: ${everyResult}`);
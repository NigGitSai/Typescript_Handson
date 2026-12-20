export {};

let prices = [500, 200, 400, 100];
let sortedPrices = prices.toSorted((a,b)=> a-b);
console.log(sortedPrices);
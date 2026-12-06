const prices: string[] = ["100", "250", "350", "450"];

const numPrices = prices.map(price => Number(price));

console.log(numPrices);

const prices1: string[] = ["100.50", "250.75", "350.25"];

 const floatPrices = prices1.map(price => parseFloat(price));
 console.log(floatPrices);
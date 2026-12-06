var prices = ["100", "250", "350", "450"];
var numPrices = prices.map(function (price) { return Number(price); });
console.log(numPrices);
var prices1 = ["100.50", "250.75", "350.25"];
var floatPrices = prices1.map(function (price) { return parseFloat(price); });
console.log(floatPrices);

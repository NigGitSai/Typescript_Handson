var prices = [100, 200, 300, 400, 500];
var newPrice = prices.map(function (price) { return ((price * 10) / 100) + price; });
console.log(newPrice);
var squares = prices.map(function (price) { return price * price; });
console.log(squares);
console.log('Convert number to string');
var strPrices = prices.map(function (price) { return price.toString(); });
console.log(strPrices);

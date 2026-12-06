var prices = [500, 1200, 300, 2500, 800, 4000];
console.log("Print prices greater than 1000.");
prices.forEach(function (price) {
    if (price > 1000) {
        console.log(price);
    }
});
console.log("Count how many prices are greater than 1000");
var count = 0;
prices.forEach(function (price) {
    if (price > 1000) {
        count++;
    }
});
console.log(count);
console.log("Calculate total of all prices");
var sum = 0;
prices.forEach(function (price) {
    sum = sum + price;
});
console.log(sum);

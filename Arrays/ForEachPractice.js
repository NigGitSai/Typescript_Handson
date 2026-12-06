var products = [
    "Laptop",
    "Mobile",
    "Headphones",
    "Monitor"
];
console.log("Print all product names");
products.forEach(function (ele) {
    console.log(ele);
});
console.log("Print the products with its index");
products.forEach(function (ele, index) {
    console.log(index, ele);
});
console.log("Print in uppercase");
products.forEach(function (product) {
    console.log(product.toLocaleUpperCase());
});

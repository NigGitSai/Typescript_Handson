export {};

const products = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 }
];

const updatedProducts = products.map(product => ({
    ...product,
    prices:product.price*2
}));

console.log(products);
console.log("updated products");
console.log(updatedProducts);
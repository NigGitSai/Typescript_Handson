interface Product  {
    name : string;
    price: number;
}

const products: Product[] = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 },
    { name: "Headphones", price: 5000 },
    { name: "Monitor", price: 25000 }
];

const productPrices = products.map(product => {
    return {
        price: product.price
    };
});

console.log(productPrices);
console.log(`Original array`);
console.log(products);
export {};
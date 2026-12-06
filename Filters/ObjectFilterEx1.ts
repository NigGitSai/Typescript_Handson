export {};

interface products {
    name: string,
    price: number
}

const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];

const updateProducts = products.filter(product => 
    product.price > 1000)

console.log(updateProducts);
console.log(`Updated products : ${JSON.stringify(updateProducts)}`);
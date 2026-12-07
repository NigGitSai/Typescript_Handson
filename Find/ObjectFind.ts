export {}

interface Product {
    name: string,
    price: number
}

const products: Product[] = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];

const result = products.find(ele => ele.name === "Keyboard");
console.log(result);
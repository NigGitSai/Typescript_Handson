export {}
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


const mouse = products.filter(ele => ele.name === 'Mouse');
console.log(`Mouse product ${JSON.stringify(mouse)}`);
export {};

interface Product {
    name: string;
    price: number;
}

const products: Product[] = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 },
    { name: "Headphones", price: 5000 },
    { name: "Monitor", price: 25000 }
];

const productLabels = products.map((ele,index) => {
    return {
        pos: index,
        label: ele.name
    }
})

console.log(productLabels);
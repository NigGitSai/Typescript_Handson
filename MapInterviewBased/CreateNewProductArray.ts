export {};

interface Product {
    name: string;
    price: number;
}

const product: Product[] = [
    { name: "Laptop", price: 85000 },
    { name: "Mobile", price: 45000 },
    { name: "Headphones", price: 5000 },
    { name: "Monitor", price: 25000 }
];

const newProductArr = product.map(product => {
    return {
        name: product.name,
        price: product.price,
        discountedPrice: product.price - (product.price*(10/100))

    }
})

console.log(newProductArr);
export {};

let products = [
    { name: "Laptop", price: 50000, rating: 4.5 },
    { name: "Mobile", price: 20000, rating: 4.8 },
    { name: "Tablet", price: 30000, rating: 4.2 },
    { name: "Monitor", price: 20000, rating: 4.6 }
];

let sortedProducts = [...products].sort((a,b)=>a.price - b.price || a.rating-b.rating);
console.log(sortedProducts);
const products: string[] = [
    "Laptop",
    "Mobile",
    "Headphones",
    "Monitor"
];

console.log("Print all product names");
products.forEach((ele)=> {
    console.log(ele);
})

console.log(`Print the products with its index`);
products.forEach((ele,index)=>{
    console.log(index,ele);
})

console.log(`Print in uppercase`);
products.forEach((product)=>{
    console.log(product.toLocaleUpperCase());
})

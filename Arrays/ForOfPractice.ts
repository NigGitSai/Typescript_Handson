import { rootCertificates } from "tls";

const prices: number[] = [100, 250, 500, 750, 1000];

console.log(`Print all the prices`);
for(const price of prices){
    console.log(price);
}
console.log(`Print the prices greater than 400`);
for(const price of prices){
    if(price > 400){
        console.log(price);
    }
}
console.log("Calculate the total price");
let total = 0;
for(const price of prices){
total= total+price;
}
console.log(`Total price is ${total}`);
const fruits = ["apple", "banana", "cherry"];

for(let i=0;i<fruits.length;i++)
{
    console.log(`index ${i} : ${fruits[i]}`);
}
// Iterate values
console.log("For of loops");
for(let fruit of fruits)
{
    console.log(fruit);
}
// Iterate indexes key
console.log("For in loop");
for(let index in fruits)
{
    console.log(index);
    console.log(fruits[index]);
}
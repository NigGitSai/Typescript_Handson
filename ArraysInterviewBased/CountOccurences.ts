export {}
const items: string[] = ["apple", "banana", "apple", "orange"];
 const count = items.reduce((acc,item)=>{
    acc[item] = (acc[item] || 0)+1;
    return acc;
 },{} as Record<string,number>);
 console.log(count)
const scores: number[] = [45, 80, 35, 90, 60, 25, 100];

let highest:number = scores[0];
for(let num of scores){
    if(num>highest){
        highest = num;
    }
}
console.log('highest : '+highest)

console.log(`count how manu scores greater than or equal to 60`)
let count =0;
for(const num of scores){
    if(num >= 60){
        count++;
    }
}
console.log(`count is ${count}`);
let sum = 0; let avg = 0;
for(const num of scores){
    sum = sum + num;
    avg = sum/(scores.length);
}
console.log("Average is :"+avg);
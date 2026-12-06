const numbers: number[] = [12, 25, 30, 45, 50, 65, 70];


let sum = 0;
for(let i=0;i<numbers.length;i++){
    sum = sum+numbers[i];
}
console.log(`Sum of all Elements : ${sum}`)

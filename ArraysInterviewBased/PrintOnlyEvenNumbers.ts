const numbers: number[] = [12, 25, 30, 45, 50, 65, 70];

console.log(`Even numbers`)
for(let i=0;i<numbers.length;i++){
    if(numbers[i] %2 === 0){
        console.log(numbers[i]);
    }
}
let num: number[] = [1,2,3];
num.push(4);
console.log(num);

let numberCopy: number[] = [...num,5];
console.log(numberCopy);
numberCopy.push(6);
console.log(numberCopy);

const arr = Object.freeze([1,2,4])

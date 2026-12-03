export {}
const nested: number[][] = [[1, 2], [3, 4], [5]];
const concatArr: number[] = nested.reduce((acc,curr) => acc.concat(curr), []);
console.log(concatArr);
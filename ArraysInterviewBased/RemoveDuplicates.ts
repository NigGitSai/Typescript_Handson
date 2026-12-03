export {}
const nums: number[] = [1, 2, 2, 3, 4, 4];
const uniquesNums: number[] = [... new Set(nums)];
console.log(`Duplicates removed ${uniquesNums}`);
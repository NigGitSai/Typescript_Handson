export {};

let marks: number[] = [45, 65, 30, 80, 55];
let result = marks.some(mark => mark >75);

console.log(`Marks more than 75 present : ${result}`);
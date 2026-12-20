export {};

let ages: number[] = [22, 25, 30, 19, 28];

let major = ages.every(age => age>= 18);
console.log(`Every person age greater than 18 : ${major}`);

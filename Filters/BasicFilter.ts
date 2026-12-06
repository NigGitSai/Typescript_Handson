export {};

const ages = [12, 18, 25, 15, 30, 17];
const majorAges = ages.filter(ele => 
     ele >= 18
)
console.log(`Major ages are ${majorAges}`);
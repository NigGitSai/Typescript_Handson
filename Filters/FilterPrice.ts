export {};

const prices = [100, 250, 500, 750, 1000]
const newPrices = prices.filter(price => {
   return price >= 200 && price <=800
})
console.log(`Price between 200 and 800 : ${newPrices}`);
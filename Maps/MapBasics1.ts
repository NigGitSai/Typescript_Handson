const prices: number[] = [100, 200, 300, 400, 500];

const newPrice = prices.map(price => ((price*10)/100)+price );
 console.log(newPrice);
 const squares = prices.map(price => price * price);
 console.log(squares);

 console.log('Convert number to string');

 const strPrices = prices.map(price => price.toString());
 console.log(strPrices);
export {};

const actualResults = new Map<string, string>();
actualResults.set("Computer","Yes");
actualResults.set("PC","No");
actualResults.set("Books","No");
console.log(actualResults);

actualResults.set("PC","Yes");
console.log("After updating PC to yes:", actualResults);
console.log("Does actual results has Books? "+ actualResults.has("Books"))

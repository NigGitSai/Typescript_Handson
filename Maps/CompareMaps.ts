export { };

const expectedResults = new Map<string, string>();

expectedResults.set("Computer", "Yes");
expectedResults.set("PC", "No");
expectedResults.set("Books", "Yes");

const actualResults = new Map<string, string>();

actualResults.set("Computer", "Yes");
actualResults.set("PC", "Yes");
actualResults.set("Books", "Yes");

console.log(expectedResults.size === actualResults.size);

if (expectedResults.size === actualResults.size) {
    for (const [key, value] of expectedResults) {
        if (actualResults.get(key) === value) {
            console.log(`Key ${key} has the same value ${value} in expected and actual results`);
        }
        else {
            console.log(`Key ${key} does not have the same value ${value} in expected and actual results`);
        }
    }
}
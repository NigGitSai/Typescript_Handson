export {};

let testResults: string[] = [
    "PASS",
    "PASS",
    "FAIL",
    "PASS"
];

const finalResult = testResults.some(result => result === 'FAIL');
console.log(`Any test failed? ${finalResult}`);
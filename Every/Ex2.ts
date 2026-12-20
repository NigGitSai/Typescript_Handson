export {}

let testResults: string[] = [
    "PASS",
    "PASS",
    "FAIL",
    "PASS"
];
const final = testResults.every(result => result === 'PASS' );
console.log(`All test results passed? ${final}`);
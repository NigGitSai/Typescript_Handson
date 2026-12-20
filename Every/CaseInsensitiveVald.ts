export {};

let statuses: string[] = ["PASS", "pass", "Pass"];
 const result = statuses.every(ele => ele.toUpperCase() === 'PASS');
 console.log(`Are all status PASS? ${result}`);
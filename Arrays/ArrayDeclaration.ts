const num:number[]=[1,2,3];
console.log(num)
const letters: Array<string> = ["a","b"];
console.log(letters);
const fruits:string[] = ["mango","apple"];
const mixed: (number | string)[] = [1,"two",3];
console.log(mixed);

let names:Array<string> =["John","Bob","Elisa"];
console.log(`Using Array type : ${names[0]}`);
let mixedData: Array<any> = [1,"John",null, true];
let data: Array<string | number> = [100,"A",101,"B"];

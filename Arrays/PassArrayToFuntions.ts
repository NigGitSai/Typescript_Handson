export {};
const fruits = ["apple", "banana", "cherry","Guava"];


function searchNum(fruitToSearch:string, arr:string[]): boolean {
    for(let fruit of arr){
        if(fruit===fruitToSearch){
            return true;
        }
    }
    return false;
}

let result:boolean = searchNum("apple",fruits);
console.log(result);
function toUpperCaseStrArr(arr: string[]): string[]{
    let result2:string[] = [];
    for(let fruit of arr){
        result2.push(fruit.toUpperCase());
    }

    return result2;
}
let upperCaseChanged: string[] = toUpperCaseStrArr(fruits);
console.log(upperCaseChanged)

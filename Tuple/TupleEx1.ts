export {};

let tuple1:[string,number] = ["John",101];
for(let i=0;i<tuple1.length;i++){
    console.log(tuple1[i]);
}

//Using for of loop
for(let i of tuple1){
    console.log(i);
}
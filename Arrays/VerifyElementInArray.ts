const programmingLanguages: string[] = ["Java","Javascript","Python","Linux","Typescrip"];

const findPlaywright: number = programmingLanguages.indexOf('playwright');
const doesPlaywrightExist: boolean = findPlaywright != -1;
console.log(`Does playwright exist: ${doesPlaywrightExist}`)

const doesJavaExist = programmingLanguages.includes('Java');

console.log(`Does Java exist : ${doesJavaExist}`)
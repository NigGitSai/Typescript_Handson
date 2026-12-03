const programmingLanguages: string[] = ["Java","Javascript","Java","Python","Shell","Java","Typescrip"];
const pythonIndex = programmingLanguages.indexOf('Python');

programmingLanguages.splice(pythonIndex,1,);
console.log(programmingLanguages);
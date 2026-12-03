const programmingLanguages: string[] = ["Java","Javascript","Python","Linux","Java","Typescrip"];

const javaIndex: number = programmingLanguages.findIndex(lang => lang === 'Java');
console.log(`Java first index ${javaIndex}`);

const indexOfJavascript = programmingLanguages.indexOf('Javascript');
console.log(`Index of Javascript : ${indexOfJavascript}`)
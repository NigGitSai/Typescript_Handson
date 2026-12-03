var programmingLanguages = ["Java", "Javascript", "Python", "Linux", "Typescrip"];
var findPlaywright = programmingLanguages.indexOf('playwright');
var doesPlaywrightExist = findPlaywright != -1;
console.log("Does playwright exist: ".concat(doesPlaywrightExist));
var doesJavaExist = programmingLanguages.includes('Java');
console.log("Does Java exist : ".concat(doesJavaExist));

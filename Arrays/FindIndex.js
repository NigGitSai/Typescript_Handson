var programmingLanguages = ["Java", "Javascript", "Python", "Linux", "Java", "Typescrip"];
var javaIndex = programmingLanguages.findIndex(function (lang) { return lang === 'Java'; });
console.log("Java first index ".concat(javaIndex));
var indexOfJavascript = programmingLanguages.indexOf('Javascript');
console.log("Index of Javascript : ".concat(indexOfJavascript));

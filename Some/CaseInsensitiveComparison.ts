export {}

let browsers: string[] = ["Chrome", "FIREFOX", "chrome", "Edge"];

const result = browsers.some(ele => ele.toLowerCase() === 'chrome');
console.log(`Does Chrome exist in the array? ${result}`);
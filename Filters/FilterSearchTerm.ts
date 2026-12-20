export {};
const searchTerms: string[] = [
    "PC",
    "Book",
    "Computer",
    "TV"
];

const validSearchTerms = searchTerms.filter(ele => ele.length >= 3);
console.log(validSearchTerms);
const searchTermsLength = searchTerms.map(ele => ele.length);
console.log(searchTermsLength);

const result =searchTerms.every(ele => ele.length >=3);
console.log(result);
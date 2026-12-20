import { isArray } from "node:util";

export {};

 const recentSearches: string[] = [
    "Computer",
    "Books",
    "Shoes",
    "computer",
    "Jewelry",
    "Books"
];
const uniqueItems = Array.from(new Set(recentSearches));
 console.log(uniqueItems);
"use strict";
function jsonToMap(json) {
    const parsed = JSON.parse(json);
    if (!Array.isArray(parsed))
        throw new Error("Invalid format: expected array of pairs");
    return new Map(parsed);
}
const jsonA = {
    name: "John",
    age: 28
};
const jsonAString = JSON.stringify(Object.entries(jsonA));
const mapConv = jsonToMap(jsonAString);
console.log(mapConv);
console.log(mapConv.get('name'));

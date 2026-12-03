"use strict";
function mapToJsonString(map) {
    // Array.from(map.entries()) -> [ [k, v], [k, v], ... ]
    return JSON.stringify(Array.from(map.entries()));
}
const m = new Map([["a", 1], ["b", 2]]);
const s = mapToJsonString(m);
console.log(s);

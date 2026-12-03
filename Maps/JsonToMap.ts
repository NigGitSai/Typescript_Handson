function jsonToMap<K,V>(json: string): Map<K,V>{
    const parsed = JSON.parse(json);
     if (!Array.isArray(parsed)) throw new Error("Invalid format: expected array of pairs");
    return new Map(parsed as Iterable<[K,V]>);

}
const jsonA = {
    name: "John",
    age: 28
}
const jsonAString: string = JSON.stringify(Object.entries(jsonA));
const mapConv = jsonToMap(jsonAString);
console.log(mapConv);
console.log(mapConv.get('name'));
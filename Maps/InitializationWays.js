"use strict";
const m1 = new Map();
m1.set("user1", 99);
const m2 = new Map();
let m3 = new Map([['abc', 1], ['asfs', 2]]);
//No types → any keys/values (avoid):
const mAny = new Map();
//Let TypeScript infer types from initializer (most ergonomic):
//Initialize from an array of pairs (most common)
let m4 = new Map([['user1', 21], ['user2', 22], ['user3', 23]]);
//A — Empty map (typed)
const empty = new Map();
const emptyGeneric = new Map();
//Initialize from another Map clone
const original = new Map([['user1', 1], ['user2', 2]]);
const copy = new Map(original);
//Initialize from Object.entries
const obj = { a: 1, b: 2 };
const mapFromObj = new Map(Object.entries(obj));
const typed = new Map(Object.entries(obj));

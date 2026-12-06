var numbers = [10, 20, 30, 40, 50];
console.log("Print all elements");
for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
console.log("Print elements greater than 25");
for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] > 25) {
        console.log(numbers[i]);
    }
}

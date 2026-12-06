var scores = [45, 80, 35, 90, 60, 25, 100];
var highest = scores[0];
for (var _i = 0, scores_1 = scores; _i < scores_1.length; _i++) {
    var num = scores_1[_i];
    if (num > highest) {
        highest = num;
    }
}
console.log('highest : ' + highest);
console.log("count how manu scores greater than or equal to 60");
var count = 0;
for (var _a = 0, scores_2 = scores; _a < scores_2.length; _a++) {
    var num = scores_2[_a];
    if (num >= 60) {
        count++;
    }
}
console.log("count is ".concat(count));
var sum = 0;
var avg = 0;
for (var _b = 0, scores_3 = scores; _b < scores_3.length; _b++) {
    var num = scores_3[_b];
    sum = sum + num;
    avg = sum / (scores.length);
}
console.log("Average is :" + avg);

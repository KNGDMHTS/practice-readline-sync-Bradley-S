const readline = require('readline-sync');

let answer1 = readline.question("What is one of the two possible values of a boolean variable? ");
console.log("You entered: " + answer1);

let answer2 = readline.questionInt("What is 5 + 5? ");
console.log("You entered: " + answer2);

let answer3 = readline.questionInt("What is \"5\" + 5? ");
console.log("You entered: " + answer3);

let answer4 = readline.question("A variable has not been given a value yet. What is it's current data type? ");
console.log("You entered: " + answer4);

let answer5 = readline.question("A variable has intentionally given no value. What is it's data type? ");
console.log("You entered: " + answer5);
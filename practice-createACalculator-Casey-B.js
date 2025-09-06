/*
Scenario: You are building a calculator for an online math game. The
calculator must include functionality to perform the following:

●  Absolute Value Calculation: Given any number, return its absolute
value.
● Power Calculation: Calculate and return the value of a base raised to
a specific power.
● Square Root Finder: Calculate the square root of a number.
● Maximum and Minimum Finder: From a given set of numbers,
determine the largest and smallest values.
● Random Number Generator: Generate a random integer within a
specified range.
● Custom Rounding: Round a number to a specified number of decimal
places.

*/

/*
Step-by-Step Tasks:
1. Write a function for each operation listed above using the Math
module.
2. Test each function with sample inputs to ensure it works as intended.
3. Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values.
4. Test the calculator by performing the following:
● Find the absolute value of -45.67.
● Raise 5 to the power of 3.
● Calculate the square root of 144.
● Determine the largest and smallest values from [3, 78, -12, 0.5, 27].
● Generate a random number between 1 and 50
● Round 23.67891 to 2 decimal places.
*/

const readline = require('readline-sync');

//Now we need the user to be able to choose which operation they'd like to have, and execute that one specifically.
//We can do this by taking inputs from the user and using a large if statement by saying if input == this thing, execute this code.

console.log("You may choose which operation you'd like to perform and on which numbers.");
console.log("You must choose from the following list: Absolute Value(1), Powers(2), Square Root(3), MinMax(4), Random Number Generation(5), and Rounding(6).");
console.log("Please select which operation you'd like to choose by inputting the corresponding number.")
let operation = readline.questionInt("Input the number of your choice below: ");

//Writing all the functions I will need

//Absolute Value

if (operation == 1) {

let absValueInput = readline.questionInt("Please input any number for which you'd like to know the absolute value: ");

function absValueOpp(x) {
    let absValue = Math.abs(x);
    return absValue;
}
console.log(absValueOpp(absValueInput));
}


//Powers
if (operation == 2) {
let base = readline.questionInt("Please input the base number: ");
let power = readline.questionInt("Please input the power to which you'd like that base raised: ");

function powerOpp(x, y) {
    let powerResult = Math.pow(x, y);
    return powerResult;
}
console.log("Youre power result is: " + powerOpp(base, power));
}

//Square Root
if (operation == 3) {
let sqrtInput = readline.questionInt("Please input the number you'd like to find the square root of: ");

function squareOpp(x) {
    let sqrtResult = Math.sqrt(x);
    return sqrtResult;
}
console.log("Your square root is: " + squareOpp(sqrtInput));
}

//min/max finder
//need to get the user input
if (operation == 4) {
let inputNum;
let minMaxArray = [];

gettingInput();

function gettingInput() {
    while (true) {
        console.log("Please enter a number to add to your min/max list or 'end' to stop inputting numbers");
        inputNum = readline.question("Number: ");
        if (inputNum == "end") break;
        inputNumNum = Number(inputNum);
        minMaxArray.push(inputNumNum);
    }

console.log("Your inputted array is: " + minMaxArray);
}
}

//min/max Function
if (operation == 5) {
minMaxOpp(minMaxArray);
function minMaxOpp(array) {
    console.log("The minimum number is: " + Math.min(...array));
    console.log("The maximum number is: " + Math.max(...array));
}

//random number generator
let maxGenerator = readline.questionInt("Enter the max number you'd like to have generated: ");
let minGenerator = readline.questionInt("Enter the minimum number you'd like generated: ");
if (maxGenerator < minGenerator) {
    console.log("Your max is greater than your min. Please start over.");
}
else {

rngOpp(minGenerator, maxGenerator)
function rngOpp(min,max) {
    let diff = max - min; //the difference is the absolute range we have to work with.
    //we will gerate a random number from the difference and then add it to the minimum.
    let random = Math.random();
    let newNum = Math.round(random * diff);
    let result = min + newNum;
    console.log("Your random number wiithin the designated range is: " + result);
}
}
}

//custom rounding
if (operation == 6) {

let numberToBeRounded = readline.questionFloat("Enter the decimal you'd like to have rounded: ");
let decimalPlaces = readline.questionInt("Enter the number of places you'd like to have the decimal rounded to: ");

customRoundOpp(numberToBeRounded, decimalPlaces);
function customRoundOpp(num, places) {
    let multiplyer = Math.pow(10, places);
    let rounededNum = Math.trunc(numberToBeRounded*multiplyer)/multiplyer;
    console.log("Your rounded num is: " + rounededNum);
}

}

if (operation > 6 || operation < 1) {
    console.log("You did not select one of the required inputs.");
}

else {};



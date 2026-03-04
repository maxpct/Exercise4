let num1 = 10;
let num2 = 5;

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

let sum = add(num1, num2);
let difference = subtract(num1, num2);
let product = multiply(num1, num2);
let quotient = divide(num1, num2);

console.log(`The result of ${num1} + ${num2} is ${sum}`);
console.log(`The result of ${num1} - ${num2} is ${difference}`);
console.log(`The result of ${num1} * ${num2} is ${product}`);
console.log(`The result of ${num1} / ${num2} is ${quotient}`);
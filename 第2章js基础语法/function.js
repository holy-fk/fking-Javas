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

console.log(add(5, 3)); // 8
console.log(subtract(5, 3)); // 2
console.log(multiply(5, 3)); // 15
console.log(divide(5, 3)); // 1.6666666666666667
console.log(divide(5, 0)); // "Cannot divide by zero"



function funcArgs() {
    for (let i = 0; i < arguments.length; i++) {
        console.log(arguments[i]);
    }
}

funcArgs(1, 2, 3, "hello"); // 1, 2, 3


console.log(c);
var c = 5;

{
    let d = 10;
    var e = 15;
}

console.log(e); // 15


function test() {
    f = 20;
}

test();
console.log(f); // 20

function calc(operation, a, b) {
    return operation(a, b);
}

console.log(calc(add, 5, 3)); // 8

(function () {
    console.log("hi, software 2521");
}) ();


function outer() {
    let num = 10;
    function inner() {
        num++;
        return num;
    }
    return inner;
}


function sumN(n) {
    if (n === 1) return 1;
    return n + sumN(n - 1);
}

console.log(sumN(5)); // 15

// pascal triangle
function pascal(i, j) {
    if (j === 0 || j === i) return 1;
    return pascal(i - 1, j - 1) + pascal(i - 1, j);
}

console.log(pascal(3, 2)); // 3

function drawPascal(n) {
    for (let i = 0; i < n; i++) {
        let line = '';
        for (let j = 0; j <= i; j++) {
            line += pascal(i, j) + ' ';
        }
        console.log(line);
    }
}

// drawPascal(33);

function drawPascal2(n) {
    let arr = [];
    for (let i = 0; i < n; i++) {
        let line = "";
        arr[i] = [];
        for (let j = 0; j <= i; j++) {
            if (j === 0 || j === i) {
                arr[i][j] = 1;
            } else {
                arr[i][j] = arr[i - 1][j - 1] + arr[i - 1][j];
            }
            line += arr[i][j] + " ";
        }
        console.log(line);
    }
}

drawPascal2(500);

// 1. Variables

const display = document.getElementById("display");
const history = document.getElementById("history");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let newNumber = false;

let calculationHistory = [];



//2. Function: Add Numbers
function addNumber(number) {
    if (newNumber) {
        display.value = "";
        newNumber = false;
    }

    if (number === "." && display.value.includes(".")) {
        return;
    }

    if (display.value === "0" && number !== ".") {
        display.value = number;
    } else {
        display.value += number;
    }

}


// 3. Function: Choose Operator
function chooseOperator(selectedOperator) {

    if (display.value === "" || display.value === "Error") {
        return;
    }

    firstNumber = display.value;
    operator = selectedOperator;
    newNumber = true;

}


//4. Function: Calculate
function calculate() {

    if (firstNumber === "" || operator === "") {
        return;
    }

    secondNumber = display.value;

    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result;

    // If / else statements

    if (operator === "-") {
        result = num1 - num2;
    }

    else if (operator === "+") {
        result = num1 + num2;
    }

    else if (operator === "/") {

        if (num2 === 0) {
            display.value = "Error";
            firstNumber = "";
            operator = "";
            newNumber = true;
            return;
        }

        result = num1 / num2;

    }

    else if (operator === "*") {
        result = num1 * num2;
    }


    // Check Result

    if (!Number.isFinite(result)) {
        display.value = "Error";
        firstNumber = "";
        operator = "";
        newNumber = true;
        return;
    }

    // Round Decimal Results

    result = Number(result.toFixed(10));

    // Display Result

    display.value = result;

    // Save Calculations History

    calculationHistory.push(
        firstNumber + " " + operator + " " +
        secondNumber + " = " + result
    );

    updateHistory();

    firstNumber = "";
    secondNumber = "";
    operator = "";
    newNumber = true;

}


// 5. Function: Clear Display
function clearDisplay() {

    display.value = "0";

    firstNumber = "";
    secondNumber = "";
    operator = "";
    newNumber = false;

}


// 6. Function: Backspace
function backspace() {

    if (newNumber) {
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === "" || display.value === "-") {
        display.value = "0";
    }

}



// 7. Function: Percentage
function percentage() {

    if (display.value === "" || display.value === "Error") {
        return;
    }

    display.value = Number(display.value) / 100;

}


// Update Calc history
function updateHistory() {

    history.innerHTML = "";

    if (calculationHistory.length === 0) {
        history.innerHTML = "<p>No calculations yet.</p>"
        return;
    }

    for (let i = calculationHistory.length -1; i >= 0; i--) {
        let paragraph = document.createElement("p");

        paragraph.textContent = calculationHistory[i];

        history.appendChild(paragraph);

    }

}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {
        addNumber(event.key);
    }

    else if (event.key === ".") {
        addNumber(".");
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Backspace") {
        backspace();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});
// Assignment: Basic Calculator

// Part 1: Separate functions for each operation
function addition(a, b) {
    return a + b;
}

function subtraction(a, b) {
    return a - b;
}

function multiplication(a, b) {
    return a * b;
}

function division(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed";
    }
    return a / b;
}

// Part 2: Main calculator function
function calculator(operation, firstDigit, secondDigit) {
    // Validate number inputs
    if (typeof firstDigit !== "number" || typeof secondDigit !== "number") {
        return "Error: Invalid number input";
    }

    // Conditional logic for operations
    if (operation === "add") {
        return addition(firstDigit, secondDigit);
    } else if (operation === "subtract") {
        return subtraction(firstDigit, secondDigit);
    } else if (operation === "multiply") {
        return multiplication(firstDigit, secondDigit);
    } else if (operation === "divide") {
        return division(firstDigit, secondDigit);
    } else {
        return "Error: Invalid operation";
    }
}

// Part 5: Test cases
console.log(calculator("add", 10, 5));       // 15
console.log(calculator("subtract", 10, 5));  // 5
console.log(calculator("multiply", 4, 3));   // 12
console.log(calculator("divide", 20, 4));    // 5
console.log(calculator("divide", 10, 0));    // Error: Division by zero is not allowed
console.log(calculator("invalid", 5, 3));    // Error: Invalid operation
console.log(calculator("add", "a", 5));      // Error: Invalid number input

// ===========================================
// Declarations (Fixed)
// ===========================================

 historyElement = document.getElementById("history")
displayElement = document.getElementById("display")
// Global State Variables (Calculator Memory)
let firstOperand = null
let operator = null
let shouldClearDisplay = false; 

// ===========================================
// Core Logic Functions
// ===========================================

function InputNumber(num) {
    
    if (shouldClearDisplay) {
        displayElement.innerHTML = '';
        shouldClearDisplay = false; 
    }
    
    if (num ==='.' && displayElement.innerHTML.includes('.')) {
        return;
    }

    if (displayElement.innerHTML === '0' && num !== '.') {
        displayElement.innerHTML = num;
    } 
    else{
        displayElement.innerHTML += num;
    } 

}

function handleOperator(nextOperator) {
    const displayValue = displayElement.innerHTML;
    
    if (displayValue === '0' && displayValue === '=') {
        return;
    }
    
    // OPERATOR REPLACEMENT (Double-Press Fix)
    if (operator) { 
        operator = nextOperator;
        historyElement.innerHTML = firstOperand + operator; 
        return; 
    }

    // Standard Logic (First Operator Press):
    firstOperand = displayValue;
    operator = nextOperator; 
    shouldClearDisplay = true; 
    historyElement.innerHTML = firstOperand + operator
}


function clearScreen() {
    displayElement.innerHTML = '0' // Displaying '0' is better than '' for input logic
    historyElement.innerHTML = ''
    
    firstOperand = null
    operator = null
    // shouldClearDisplay = false;
}

function calc() {
    // Note: It's best practice to declare all variables (secondOperand, firstNum, etc.)
    if (operator === null) {
        return;
    }
    const secondOperand = displayElement.innerHTML
    const firstNum = parseFloat(firstOperand) 
    const secondNum = parseFloat(secondOperand) 

    if (isNaN(firstNum) || isNaN(secondNum)) {
      displayElement.innerHTML = 'Error'
      operator = null;
      firstOperand = null;
      shouldClearDisplay =  true;
      return;
    }

    let result = 0

    switch (operator) {
        case '+':
            result = firstNum + secondNum
            break;
        case '-':
            result = firstNum - secondNum
            break;
        case 'x':
            result = firstNum * secondNum
            break;
        case '/':
            result = firstNum / secondNum
            break;
        case '%':
            result = firstNum % secondNum
            break;
        case '^':
            result = firstNum ** secondNum
            break;
        default:
            break;
    }

    // Update display with result and reset state for next calculation
    historyElement.innerHTML = firstOperand + operator + secondOperand + ' = '; // Show full equation
    displayElement.innerHTML = result;
    
    firstOperand = result; // Allows chaining: result becomes the new first operand
    operator = null;
    // shouldClearDisplay = true;
    return;
}

// ===========================================
// Event Handling
// ===========================================

const buttons = document.querySelectorAll('.calc-btn')

buttons.forEach(function(button) {
    button.addEventListener('click', function handleClick() {
        const value = button.textContent;
        
        if (value === 'Clear') {
            clearScreen()
        }
        
        else if (value === '=') {
            calc();
        }
        
        else if (button.classList.contains('operator')) {
            handleOperator(value);
        } 
        
        else {
            InputNumber(value);
        }

        if (button.textContent === 'off') {
            sayBye();
        }
    })
});

/*----------
Funciones para las operaciones básicas
----------*/
function sum(a, b){
    return a + b;
}

function subtract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
/*----------
Función para operar según el operador seleccionado
----------*/
function operate(operator, a, b){
    switch(operator){
        case '+':
            return sum(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            throw new Error("Invalid operator");
    }
}
/*----------
Variables para almacenar los operandos, el operador actual y el estado de la pantalla
----------*/
let firstOperand = '';
let secondOperand = '';
let currentOperator = null;
let shouldResetScreen = false;

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.number, .operator, #equals, #clear, #decimal, #backspace');





function updateDisplay(value) {
    display.textContent = value;
}

// Agregar eventos a los botones    

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.id === 'clear') {
            clear();
        } else if (button.id === 'equals') {
            if (currentOperator && secondOperand) {
                let result = operate(currentOperator, parseFloat(firstOperand), parseFloat(secondOperand));
                result = Math.round(result * 100) / 100; // Redondear a 2 decimales
                display.textContent = result;
                firstOperand = result.toString();
                secondOperand = '';
                currentOperator = null;
                shouldResetScreen = true;
            }            
        } else if (button.id === 'decimal') {
            if (!currentOperator && firstOperand.includes('.')) return;
            if (currentOperator && secondOperand.includes('.')) return;

            if (!currentOperator) {
                firstOperand += button.textContent;
                display.textContent = firstOperand;
            } else {
                secondOperand += button.textContent;
                display.textContent = secondOperand;
            }
        } else if (button.id === 'backspace') {
            if (!currentOperator) {
                firstOperand = firstOperand.slice(0, -1);
                display.textContent = firstOperand || '0';
            } else {
                secondOperand = secondOperand.slice(0, -1);
                display.textContent = secondOperand || '0';
            }
        } else if (['add', 'subtract', 'multiply', 'divide'].includes(button.id)) {
            if (currentOperator && secondOperand) {
                let result = operate(currentOperator, parseFloat(firstOperand), parseFloat(secondOperand));
                result = Math.round(result * 100) / 100; // Redondear a 2 decimales
                display.textContent = result;
                firstOperand = result.toString();
                secondOperand = '';
            }
            currentOperator = button.textContent;
            shouldResetScreen = true;
        } else {
            if (shouldResetScreen) {
                display.textContent = '';
                shouldResetScreen = false;
            }
            if (!currentOperator) {
                firstOperand += button.textContent;
                display.textContent = firstOperand;
            } else {
                secondOperand += button.textContent;
                display.textContent = secondOperand;
            }
        }
    });
});

function clear() {
    firstOperand = '';
    secondOperand = '';
    currentOperator = null;
    display.textContent = '0';
    shouldResetScreen = false;
}   

addEventListener('keydown', (event) => {
    event.preventDefault();
    const key = event.key;
    if (!isNaN(key)) {
        document.getElementById(key).click();
    } else if (key === '+') {
        document.getElementById('add').click();
    } else if (key === '-') {
        document.getElementById('subtract').click();
    } else if (key === '*') {
        document.getElementById('multiply').click();
    } else if (key === '/') {
        document.getElementById('divide').click();
    } else if (key === '.') {
        document.getElementById('decimal').click();
    }else if (key === 'Enter') {
        document.getElementById('equals').click();
    } else if (key === 'Backspace') {
        document.getElementById('backspace').click();
    } else if (key === 'Escape') {
        document.getElementById('clear').click();
    } else if (shouldResetScreen){
        display.textContent = '';
        shouldResetScreen = false;  
        firstOperand = '';
    }
}); 


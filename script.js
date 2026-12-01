const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let firstNumber = null;
let operator = null;

console.log(buttons.length);

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (!isNaN(value)) {
            if (display.value === '0') {
                display.value = value;
            } else {
                display.value += value;
            }
        } else if (value === 'AC') {
            firstNumber = null;
            operator = null;
            display.value = '0';

        } else if (value === '.') {
            if (!display.value.includes('.')) {
                display.value += ".";
            }

        } else if (value === '%') {
            display.value = Number(display.value)/100;
        
        } else if (value === '+/-') {
             display.value = Number(display.value) * -1;

        } else if (value === '+' || value === '-' || value === '*' || value === '/') {
            firstNumber = Number(display.value);
            operator = value;
            display.value = '0';

        } else if (value === '=') {
            if (operator !== null && firstNumber !== null) {
                let secondNumber = Number(display.value);
                let result;
                if (operator === '+') {
                    result = firstNumber + secondNumber;
                } 
                else if (operator === '-') {
                    result = firstNumber - secondNumber;
                }
                else if (operator === '*') {
                    result = firstNumber * secondNumber;
                }
                else if (operator === '/') {
                    result = firstNumber / secondNumber;
                }
                
                display.value = result;
                firstNumber = null;
                operator = null;
            }
        } 

    });
});

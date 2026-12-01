const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let firstNumber = null;
let operator = null;
let calulationFinished = false;

console.log(buttons.length);

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (display.value === 'Error' && isNaN(value) && value !== 'AC') {
            return;
        }

        if (!isNaN(value)) {
            if (display.value === '0' || display.value === 'Error' || calulationFinished) {
                
                display.value = value;
                calulationFinished = false;

            } else {
                display.value += value;
            }

        } else if (value === 'AC') {
            firstNumber = null;
            operator = null;
            display.value = '0';
            calulationFinished = false;

        } else if (value === '.') {
            if (calulationFinished) {
                display.value = '0.';
                calulationFinished = false;
            }

            if (!display.value.includes('.')) {
                display.value += ".";
            }

        } else if (value === '%') {
            display.value = Number(display.value)/100;
            calulationFinished = true;
        
        } else if (value === '+/-') {
             display.value = Number(display.value) * -1;
             calulationFinished = true;

        } else if (value === '+' || value === '-' || value === '*' || value === '/') {
            firstNumber = Number(display.value);
            operator = value;
            display.value = '0';
            calulationFinished = false;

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
                    if (secondNumber === 0) {
                        result = 'Error';
                    } else {
                        result = firstNumber / secondNumber;
                    }
                }
                
                if (result === 'Error' || !Number.isFinite(result)) {
                    display.value = 'Error';
                } else {
                    display.value = Number(result.toPrecision(12));
                }
                firstNumber = null;
                operator = null;
                calulationFinished = true;
            }
        } 

    });
});

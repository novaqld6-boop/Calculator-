const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let firstNumber = null;
let operator = null;
let calculationFinished = false;
let waitingForNumber = false;

console.log(buttons.length);

function calculate (a, b, op) {
    if (op === '+') {
        return a + b;
    }
    else if (op === '-') {
        return a - b;
    }
    else if (op === '*') {
        return a * b;
    }
    else if (op === '/') {
        if (b === 0) {
            return 'Error';
        } 
        return a / b;
    }
}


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

            waitingForNumber = false;

        } else if (value === 'AC') {
            firstNumber = null;
            operator = null;
            display.value = '0';
            calulationFinished = false;
            waitingForNumber = false;

        } else if (value === '.') {
            if (calulationFinished) {
                display.value = '0.';
                calulationFinished = false;
            }

            if (!display.value.includes('.')) {
                display.value += ".";
            }
            waitingForNumber = false;

        } else if (value === '%') {
            display.value = Number(display.value)/100;
            waitingForNumber = false;
        
        } else if (value === '+/-') {
            display.value = Number(display.value) * -1;
            waitingForNumber = false;

        } else if (value === '+' || value === '-' || value === '*' || value === '/') {
            
            if (waitingForNumber) {
                operator = value;
                return;
            }
            
            if (firstNumber !== null && operator !== null) {
                let result = calculate(firstNumber, 
                    Number(display.value), 
                    operator
                );

                if (result === 'Error' || !Number.isFinite(result)) {
                    display.value = 'Error';
                    firstNumber = null;
                    operator = null;
                    calulationFinished = true;
                    waitingForNumber = false;
                    return;
                }

                firstNumber = Number(result.toPrecision(12));
            } else {
                firstNumber = Number(display.value);
            }
            
            operator = value;
            display.value = "0";
            calulationFinished = false;
            waitingForNumber = true;
        }

        else if (value === '=') {
            if (operator && firstNumber !== null) {
                let secondNumber = Number(display.value);

                let result = calculate(firstNumber, secondNumber, operator);

                if (result === 'Error' || !Number.isFinite(result)) {
                    display.value = 'Error';
                }
                else {
                    display.value = Number(result.toPrecision(12));
                }

                firstNumber = null;
                operator = null;
                calulationFinished = true;
                waitingForNumber = false;
            }

        }            


    });
});

document.addEventListener('keydown', (event) => {
    let key = event.key;
    if (key === 'Enter') {
        key = '=';
    }

    else if (key === 'Escape') {
        key = 'AC';
    }

    buttons.forEach(button => {
        if (button.textContent === key) {
            event.preventDefault();
            button.click();
        }
    });

});



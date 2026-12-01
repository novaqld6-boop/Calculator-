const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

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
            display.value = '0';
        } else if (value === '.') {
            if (!display.value.includes('.')) {
                display.value += ".";
            }
        }
    });
});

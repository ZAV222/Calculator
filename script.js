const input = document.getElementById('text');
const clear = document.getElementById('clear');
const numberButtons = document.querySelectorAll('#numberButton button[data-number]');

// Disable keyboard typing, copy pasting and drag dropping in input field
// Disable keyboard typing
input.addEventListener("keydown", function (e) {
    e.preventDefault();
});

// Disable paste action
input.addEventListener("paste", function (e) {
    e.preventDefault(); // Prevents the default paste behavior
});

// Disable copy action
input.addEventListener("copy", function (e) {
    e.preventDefault(); // Prevents the default copy behavior
});

// Disable cut action
input.addEventListener("cut", function (e) {
    e.preventDefault(); // Prevents the default cut behavior
});

// Disable text drop (drag and drop)
input.addEventListener("drop", function (e) {
    e.preventDefault();
});


let total = null;
let lastOperator = null;
let newInput = true;

// Added number button functionality.
numberButtons.forEach(n => {
    n.addEventListener('click', () => {
        if (newInput) {
            input.value = n.textContent;
            newInput = false;
        }
        else {
            input.value += n.textContent;
        }
    });
});

// Clear functionality
clear.addEventListener('click', () => {
    if (input.value.length <= 1) {
        input.value = "";
        newInput = true;
    } else {
        input.value = input.value.slice(0, -1);
    }

});



// Operation functionality
function handleOperation(operator) {
    const num = Number(input.value);

    if (total === null) {
        // First number entered
        total = num;
    } else {
        // Apply the previous operator
        if (lastOperator === 'add') total += num;
        else if (lastOperator === 'sub') total -= num;
        else if (lastOperator === 'mul') total *= num;
        else if (lastOperator === 'dvd') total /= num;
    }

    input.value = total;
    lastOperator = operator;
    newInput = true;
}

// get operations
const add = document.getElementById('add');
const subtract = document.getElementById('sub');
const multiply = document.getElementById('mul');
const divide = document.getElementById('dvd');
const calc = document.getElementById('calculate');
// Bind operations
add.addEventListener('click', () => handleOperation('add'));
subtract.addEventListener('click', () => handleOperation('sub'));
multiply.addEventListener('click', () => handleOperation('mul'));
divide.addEventListener('click', () => handleOperation('dvd'));
calc.addEventListener('click', () => {
    handleOperation(lastOperator);
    lastOperator = null;
});

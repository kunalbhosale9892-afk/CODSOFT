const displayElement = document.getElementById('display');

// Appends data values to the calculation screen area
function appendValue(value) {
    displayElement.value += value;
}

// Clears the active screen buffer completely
function clearScreen() {
    displayElement.value = '';
}

// Safely evaluates user mathematical inputs from string parameters
function calculateResult() {
    try {
        if (displayElement.value.trim() !== "") {
            // Using Function constructor alternative instead of eval for safer execution parsing
            displayElement.value = Function('"use strict";return (' + displayElement.value + ')')();
        }
    } catch (error) {
        displayElement.value = 'Error';
    }
}
const display = document.getElementById("display");

function appendToString(operator) {
    display.value += operator;
    
    // Scroll to the left
    display.scrollLeft = display.scrollWidth;     
}

function backspace() {
    display.value = display.value.slice(0,-1);
    return display.value;       
}

function clearScreen() {
    display.value = "";       
}

function addPercent() {
    let num = 0;
    let indxOperator = null;
    if ('+'||'-'||'*'||'/' in display.value) {
        indxOperator = display.value.lastIndexOf('+'||'-'||'*'||'/');
        num = display.value.slice( indxOperator + 1);
        num = eval(num/100);
        display.value = display.value.slice(0, indxOperator + 1) + num;
    }  
}

function toNegative() {
    display.value = "(-(" + display.value + "))";
}

function calculate() {
    try {
        display.value = eval(display.value)
    }
    catch(err) {
        display.value = "Syntax Error"
    }
}
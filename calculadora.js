const display = document.querySelector('.display');
const keys = document.querySelectorAll('.key');

let currentInput = "";     
let previousValue = null;  
let operator = null;      
let justCalculated = false;

function updateDisplay(text) {
  
  const maxLen = 12;
  if (text.length > maxLen) {
    
    display.textContent = Number(text).toPrecision(10);
  } else {
    display.textContent = text;
  }
}


function calculate(a, b, op) {
  const x = Number(a);
  const y = Number(b);
  if (isNaN(x) || isNaN(y)) return "0";
  if (op === "+") return String(x + y);
  if (op === "-") return String(x - y);
  if (op === "×") return String(x * y);
  if (op === "÷") {
    if (y === 0) return "Error"; 
    return String(x / y);
  }
  return "0";
}


keys.forEach(key => {
  key.addEventListener('click', () => {
    const keyText = key.textContent.trim();

    
    if (key.classList.contains('clear')) {
      currentInput = "";
      previousValue = null;
      operator = null;
      justCalculated = false;
      updateDisplay("0");
      return;
    }

   
    if (key.classList.contains('equal')) {
      if (operator && previousValue !== null && currentInput !== "") {
        const result = calculate(previousValue, currentInput, operator);
        updateDisplay(result);
       
        previousValue = result === "Error" ? null : result;
        currentInput = "";
        operator = null;
        justCalculated = true;
      }
      return;
    }

   
    if (key.classList.contains('operator')) {
      
      if (justCalculated && previousValue !== null) {
        operator = keyText;
        justCalculated = false;
        return;
      }

      
      if (operator && previousValue !== null && currentInput !== "") {
        const result = calculate(previousValue, currentInput, operator);
        previousValue = (result === "Error" ? null : result);
        updateDisplay(result);
        currentInput = "";
        operator = keyText; 
        return;
      }

      
      if (currentInput !== "") {
        previousValue = currentInput;
        currentInput = "";
      }
      operator = keyText;
      return;
    }

    
    if (keyText === ".") {
      if (currentInput.includes(".")) return;
      if (currentInput === "") currentInput = "0."; 
      else currentInput += ".";
      updateDisplay(currentInput);
      justCalculated = false;
      return;
    }

   
    if (justCalculated) {
      currentInput = keyText;
      previousValue = null;
      operator = null;
      justCalculated = false;
      updateDisplay(currentInput);
      return;
    }

   
    if (currentInput === "0") {
      currentInput = keyText;
    } else {
      currentInput += keyText;
    }

    updateDisplay(currentInput || "0");
  });
});


updateDisplay(display.textContent || "0");
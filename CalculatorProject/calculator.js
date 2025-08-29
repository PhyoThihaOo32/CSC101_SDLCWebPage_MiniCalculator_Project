const display = document.getElementById("display");

function appendToDisplay(input) {
  // Prevent double operators like 5++ or 3+*
  const lastChar = display.value.slice(-1);
  const operators = ['+', '-', '*', '/'];
  if (operators.includes(lastChar) && operators.includes(input)) {
    return; // ignore if double operator
  }

  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  const expression = display.value.trim();

  // Only evaluate if expression ends with number or )
  if (/[\d)]$/.test(expression)) {
    try {
      display.value = eval(expression);
    } catch {
      display.value = "Error";
    }
  } else {
    display.value = "Incomplete";
  }
}

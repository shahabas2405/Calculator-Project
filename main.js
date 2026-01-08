const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let operator = "";
let previousInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.value;

    if (value === "clear") {
      currentInput = "";
      previousInput = "";
      operator = "";
      display.textContent = "0";
      return;
    }

    if (value === "backspace") {
      currentInput = currentInput.slice(0, -1);
      display.textContent = currentInput || "0";
      return;
    }

    if (value === "=") {
      if (previousInput && operator && currentInput) {
        currentInput = calculate(previousInput, operator, currentInput);
        display.textContent = currentInput;
        previousInput = "";
        operator = "";
      }
      return;
    }

    if (["+", "-", "*", "/", "%"].includes(value)) {
      if (currentInput === "") return;
      previousInput = currentInput;
      operator = value;
      currentInput = "";
      return;
    }

    if (value === ".") {
      if (currentInput.includes(".")) return;
    }

    if (value === "+/-") {
      currentInput = currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput;
      display.textContent = currentInput;
      return;
    }

    currentInput += value;
    display.textContent = currentInput;
  });
});

function calculate(a, op, b) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (op) {
    case "+": return (a + b).toString();
    case "-": return (a - b).toString();
    case "*": return (a * b).toString();
    case "/": return b !== 0 ? (a / b).toString() : "Error";
    case "%": return (a % b).toString();
    default: return "";
  }
}

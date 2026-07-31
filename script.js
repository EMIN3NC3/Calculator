const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    let value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } else if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (value === "=") {
      try {
        let result = eval(currentInput);

        if (result === Infinity || result === -Infinity) {
          display.value = "Error";
          currentInput = "";
        } else {
          display.value = result;
          currentInput = result.toString();
        }
      } catch (error) {
        display.value = "Error";
        currentInput = "";
      }
    } else {
      if (value === ".") {
        let lastNumber = currentInput.split(/[\+\-\*\/]/).pop();

        if (lastNumber.includes(".")) {
          return;
        }
      }

      currentInput += value;
      display.value = currentInput;
    }
  });
});

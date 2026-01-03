let form = document.querySelector("form");
let num1 = document.getElementById("inp_1");
let num2 = document.getElementById("inp_2");
let operator = document.getElementById("operator");
let result;
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let InputValue1 = Number(num1.value);
  let InputValue2 = Number(num2.value);

  if (isNaN(InputValue1) || isNaN(InputValue2)) {
    result = "Please enter valid numbers";
  }

  // Addition Operator
  else if (operator.value === "+") {
    result = InputValue1 + InputValue2;
  }

  // Subtraction Operator
  else if (operator.value === "-") {
    result = InputValue1 - InputValue2;
  }

  // Multiplication Operator
  else if (operator.value === "*") {
    result = InputValue1 * InputValue2;
  }

  // Devision Operator
  else if (operator.value === "/") {
    if (InputValue2 === 0) {
      result = "Can't be divided by zero";
    } else {
      result = InputValue1 / InputValue2;
    }
  } else {
    alert("Please enter only mathematical operations.");
    result = "Incorrect Operator";
  }

  // Result
  document.getElementById("result").innerText = "Result: " + result;

  // Optional: reset form (clear inputs)
  form.reset();
});

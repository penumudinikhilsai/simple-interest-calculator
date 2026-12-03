// ---------- Get elements from the page ----------
const form = document.getElementById("interest-form");
const principalInput = document.getElementById("principal");
const rateInput = document.getElementById("rate");
const timeInput = document.getElementById("time");
const errorBox = document.getElementById("error-message");
const resultSection = document.getElementById("result-section");
const simpleInterestEl = document.getElementById("simple-interest");
const totalAmountEl = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset-btn");

// ---------- Helper: format a number to 2 decimal places with ₹ ----------
function formatCurrency(value) {
  return "₹" + value.toFixed(2);
}

// ---------- Helper: show an error message ----------
function showError(message, inputs) {
  errorBox.textContent = message;
  inputs.forEach((input) => input.classList.add("invalid"));
}

// ---------- Helper: clear all error marks ----------
function clearErrors() {
  errorBox.textContent = "";
  [principalInput, rateInput, timeInput].forEach((input) =>
    input.classList.remove("invalid")
  );
}

// ---------- Validate and read one input ----------
function readValue(input, label) {
  const raw = input.value.trim();

  if (raw === "") {
    throw { message: "Please enter " + label + ".", input };
  }

  const value = Number(raw);

  if (Number.isNaN(value)) {
    throw { message: label + " must be a valid number.", input };
  }

  if (value <= 0) {
    throw { message: label + " must be greater than 0.", input };
  }

  return value;
}

// ---------- Calculate when the form is submitted ----------
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  clearErrors();

  let principal, rate, time;

  try {
    principal = readValue(principalInput, "principal amount");
    rate = readValue(rateInput, "interest rate");
    time = readValue(timeInput, "time");
  } catch (error) {
    showError(error.message, [error.input]);
    resultSection.hidden = true; // hide old results
    return; // stop here, do not calculate
  }

  // SI = (P * R * T) / 100
  const simpleInterest = (principal * rate * time) / 100;

  // Total Amount = Principal + Interest
  const totalAmount = principal + simpleInterest;

  // Show results rounded to 2 decimal places
  simpleInterestEl.textContent = formatCurrency(simpleInterest);
  totalAmountEl.textContent = formatCurrency(totalAmount);
  resultSection.hidden = false; // reveal the result box
});

// ---------- Reset everything ----------
resetBtn.addEventListener("click", function () {
  form.reset();            // clear all input fields
  clearErrors();           // remove red borders and message
  resultSection.hidden = true; // hide the result box
  principalInput.focus();  // put cursor back in the first field
});

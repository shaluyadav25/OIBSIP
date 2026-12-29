const form = document.getElementById("form");
const tempInput = document.getElementById("temp");
const unitSelect = document.getElementById("unit");
const errorText = document.getElementById("error");

function showResults(c, f, k) {
  document.getElementById("c").textContent = c + " °C";
  document.getElementById("f").textContent = f + " °F";
  document.getElementById("k").textContent = k + " K";
}

function showError(message) {
  errorText.textContent = message;
  showResults("--", "--", "--");
}

function format(number) {
  return Number(number.toFixed(2)).toString();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = tempInput.value.trim();
  const value = Number(text);

  if (text === "" || !Number.isFinite(value)) {
    showError("Please enter a valid number.");
    return;
  }

  // Pehle input ko Celsius mein badlo
  let celsius = value;
  if (unitSelect.value === "F") {
    celsius = (value - 32) * 5 / 9;
  } else if (unitSelect.value === "K") {
    celsius = value - 273.15;
  }

  // Absolute zero se neeche temperature possible nahi hai
  if (celsius < -273.15 - 1e-9) {
    showError("Not possible: below absolute zero (-273.15 °C).");
    return;
  }

  errorText.textContent = "";
  showResults(
    format(celsius),
    format(celsius * 9 / 5 + 32),
    format(celsius + 273.15)
  );
});

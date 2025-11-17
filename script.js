const allInputs = document.querySelectorAll("input");
const emailInput = document.getElementById("email");
const emailText = document.querySelector(".email-text");
const countrySelect = document.getElementById("country");
const countryText = document.querySelector(".country-text");
const postalCodeInput = document.getElementById("postal-code");
const postalCodeText = document.querySelector(".postal-code-text");
const passwordInput = document.getElementById("password");
const passwordText = document.querySelector(".password-text");
const confirmPasswordInput = document.getElementById("confirm-password");
const confirmPasswordText = document.querySelector(".confirm-password-text");

checkEmail();
emailInput.addEventListener("input", checkEmail);

checkCountry();
countrySelect.addEventListener("change", checkCountry);

checkPostalCode();
countrySelect.addEventListener("change", checkPostalCode);
postalCodeInput.addEventListener("input", checkPostalCode);

checkPassword();
passwordInput.addEventListener("input", checkPassword);

checkConfirmPassword();
confirmPasswordInput.addEventListener("input", checkConfirmPassword);

function checkEmail() {
  if (emailInput.validity.valid) {
    emailText.textContent = "";
  } else if (emailInput.validity.valueMissing) {
    emailText.textContent = "You need to enter an email address";
  } else if (emailInput.validity.typeMismatch) {
    emailText.textContent = "Entered value needs to be an email address";
  }
}

function checkCountry() {
  if (countrySelect.validity.valid) {
    countryText.textContent = "";
  } else if (countrySelect.validity.valueMissing) {
    countryText.textContent = "You need to select a country";
  }
}

function checkPostalCode() {
  if (countrySelect.validity.valueMissing) {
    postalCodeInput.setCustomValidity("You need to select a country first");
    postalCodeText.textContent = "You need to select a country first";
  } else if (postalCodeInput.validity.valueMissing) {
    postalCodeText.textContent = "You need to enter a postal code";
  } else {
    checkPostalCodeFormat();
  }
}

function checkPostalCodeFormat() {
  const constraints = {
    au: [
      "^\\d{4}$",
      "Australia postal codes must have exactly 4 digits: e.g. 1234",
    ],
    br: [
      "^\\d{5}-\\d{3}$",
      "Brazil postal codes must be exactly 8 digits with a hypen after the fifth digit: e.g. 12345-678",
    ],
    za: [
      "^\\d{4}$",
      "South Africa postal codes must have exactly 4 digits: e.g. 1234",
    ],
    de: [
      "^\\d{5}$",
      "Germany postal codes must have exactly 5 digits: e.g. 12345",
    ],
    jp: [
      "^\\d{3}-\\d{4}$",
      "Japan postal codes must be exactly 7 digits with a hypen after the third digit: e.g. 123-4567",
    ],
    us: ["^\\d{5}$", "US postal codes must have exactly 5 digits: e.g. 12345"],
  };

  const country = countrySelect.value;
  const constraint = new RegExp(constraints[country][0], "");

  if (constraint.test(postalCodeInput.value)) {
    postalCodeInput.setCustomValidity("");
    postalCodeText.textContent = "";
  } else {
    postalCodeInput.setCustomValidity(constraints[country][1]);
    postalCodeInput.reportValidity();
  }
}

function checkPassword() {
  if (passwordInput.validity.valueMissing) {
    passwordText.textContent = "You need to enter a password";
  } else if (passwordInput.validity.tooShort) {
    passwordText.textContent = "Your password must have at least 8 characters";
  } else {
    checkPasswordFormat();
  }
}

function checkPasswordFormat() {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const constraint = new RegExp(regex);

  if (constraint.test(passwordInput.value)) {
    passwordInput.setCustomValidity("");
    passwordText.textContent = "";
  } else {
    passwordInput.setCustomValidity(
      "Your password must have at least one of each:\n-Lowercase letter\n-Uppercase letter\n-Digit\n-Special character (@$!%?&)"
    );
    passwordInput.reportValidity();
  }
}

function checkConfirmPassword() {
  if (confirmPasswordInput.validity.valueMissing) {
    confirmPasswordText.textContent = "You need to confirm your password";
  } else if (confirmPasswordInput.value !== passwordInput.value) {
    confirmPasswordInput.setCustomValidity(
      "Confirm password needs to match password"
    );
    confirmPasswordText.textContent =
      "Confirm password needs to match password";
  } else if (!passwordInput.validity.valid) {
    confirmPasswordInput.setCustomValidity("You need a valid password first");
    confirmPasswordText.textContent = "You need a valid password first";
  } else {
    confirmPasswordInput.setCustomValidity("");
    confirmPasswordText.textContent = "";
  }
}

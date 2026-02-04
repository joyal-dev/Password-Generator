const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const options = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+{}[]<>?"
};

// Secure random number generator
function getRandomChar(charSet) {
  const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % charSet.length;
  return charSet[randomIndex];
}

function generatePassword() {
  let availableChars = "";
  let password = "";

  if (document.getElementById("uppercase").checked)
    availableChars += options.uppercase;

  if (document.getElementById("lowercase").checked)
    availableChars += options.lowercase;

  if (document.getElementById("numbers").checked)
    availableChars += options.numbers;

  if (document.getElementById("symbols").checked)
    availableChars += options.symbols;

  if (!availableChars) {
    alert("Select at least one option");
    return;
  }

  for (let i = 0; i < lengthEl.value; i++) {
    password += getRandomChar(availableChars);
  }

  passwordEl.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordEl.value);
  copyBtn.innerText = "Copied!";
  setTimeout(() => (copyBtn.innerText = "Copy"), 1500);
});

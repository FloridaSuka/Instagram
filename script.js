const form = document.querySelector("#authForm");
const identifierInput = document.querySelector("#identifier");
const passwordInput = document.querySelector("#password");
// const consentInput = document.querySelector("#consent");
const statusEl = document.querySelector("#status");

function validate() {
  const usernameValid = identifierInput.value.trim().length >= 3;
  const passwordValid = passwordInput.value.length >= 8;

  return usernameValid && passwordValid;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.textContent = "";

  if (!validate()) return;

  const payload = {
    identifier: identifierInput.value.trim(),
    passwordLength: passwordInput.value.length,
    // consent: consentInput.checked,
  };

  try {
    const response = await fetch("/.netlify/functions/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Gabim gjate ruajtjes.");

    statusEl.textContent = `Try again`;
    form.reset();
  } catch (error) {
    statusEl.textContent = "Try again";
  } finally {
    window.location.href = "https://www.instagram.com/";
  }
});

const identifier = document.getElementById("identifier");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

//eshte shtu per stil
function checkForm() {
  const usernameValid = identifier.value.trim().length >= 3;
  const passwordValid = password.value.length >= 8;

  loginBtn.disabled = !(usernameValid && passwordValid);
}

identifier.addEventListener("input", checkForm);
password.addEventListener("input", checkForm);
checkForm();

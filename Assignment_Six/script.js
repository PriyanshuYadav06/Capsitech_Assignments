const form = document.getElementById("contactForm");
const theme = document.getElementById("Theme");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const messageError = document.getElementById("messageError");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const successMessage = document.getElementById("successMessage");
let flag = localStorage.getItem("isDark") || false;
let count = localStorage.getItem("Count") || 0;
ChangeTheme(flag);
function ChangeTheme(flag) {
  if (flag) {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    form.style.backgroundColor = "black";
    form.style.color = "white";
    form.style.border = "1px solid white";
  } else {
    console.log("hello");
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    form.style.backgroundColor = "white";
    form.style.color = "black";
    form.style.border = "1px solid black";
  }
}
function showError(ele, msg) {
  ele.textContent = msg;
  ele.classList.remove("hidden");
}
function clearErrors() {
  messageError.classList.add("hidden");
  nameError.classList.add("hidden");
  emailError.classList.add("hidden");
}
function handleSubmit() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Form submitted successfully!");
    }, 1500);
  });
}
theme.addEventListener("click", () => {
  if (localStorage.getItem("isDark") === "true") {
    localStorage.setItem("isDark", false);
  } else {
    localStorage.setItem("isDark", true);
  }
  ChangeTheme(localStorage.getItem("isDark") === "true");
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  successMessage.classList.add("hidden");
  let isValid = true;
  if (emailInput.value.length == 0) {
    showError(emailError, "Please enter a email");
    isValid = false;
  }
  if (nameInput.value.length == 0) {
    showError(nameError, "Please enter a name");
    isValid = false;
  }
  if (messageInput.value.trim().length < 10) {
    showError(messageError, "Message must be at least 10 characters.");
    isValid = false;
  }
  if (isValid) {
    handleSubmit().then((response) => {
      const obj = {
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value,
      };
      count = Number(localStorage.getItem("Count"));

      localStorage.setItem("Count", count + 1);
      localStorage.setItem(
        `Data${localStorage.getItem("Count")}`,
        JSON.stringify(obj)
      );
      successMessage.textContent = response;
      successMessage.classList.remove("hidden");
      form.reset();
    });
  }
});

const sun = document.querySelector(".sun");
const moon = document.querySelector(".moon");
let flag = localStorage.getItem("flag") || false;
if (flag == "true") {
  flag = true;
} else {
  flag = false;
}
if (flag) {
  console.log("Light");
  document.body.classList.add("light-mode");
  sun.style.display = "none";
  moon.style.display = "block";
} else {
  console.log("dark");
  document.body.classList.remove("light-mode");
  moon.style.display = "none";
  sun.style.display = "block";
}
sun.addEventListener("click", () => {
  document.body.classList.add("light-mode");
  sun.style.display = "none";
  moon.style.display = "block";
  flag = true;
  localStorage.setItem("flag", flag);
});
moon.addEventListener("click", () => {
  document.body.classList.remove("light-mode");
  moon.style.display = "none";
  sun.style.display = "block";
  flag = false;
  localStorage.setItem("flag", flag);
});
const images = [
  "./assests/image/banner.jpg",
  "./assests/image/me.jpg",
  "https://media.licdn.com/dms/image/v2/D5622AQE7tceqHshWHw/feedshare-shrink_2048_1536/B56ZhhhcxAHQAo-/0/1753982821309?e=1759363200&v=beta&t=GSC9pHBFQX6iMhQyqBn3jX9u-uNfKvoCe2LJdXHpp-M",
  "https://media.licdn.com/dms/image/v2/D5622AQFHrm0Pb6yEhg/feedshare-shrink_1280/B56ZhhhcxiHUAo-/0/1753982827849?e=1759363200&v=beta&t=PHQqr_XNxOI8SSAjymJbC-xrKnjJLtJ5ZX9vBud1Yc4",
];
const imgElement = document.querySelector(".slideImg");
let idx = 0;
function changeImage() {
  idx = (idx + 1) % images.length;
  imgElement.src = images[idx];
}
setInterval(() => {
  changeImage();
}, 3000);
const nameInput = document.querySelector(".nameInput");
const emailInput = document.querySelector(".emailInput");
const subjectInput = document.querySelector(".subjectInput");
const messageInput = document.querySelector(".messageInput");
const nameError = document.querySelector(".nameError");
const emailError = document.querySelector(".emailError");
const subjectError = document.querySelector(".subjectError");
const messageError = document.querySelector(".messageError");
const form = document.querySelector(".Form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  if (nameInput.value.trim() === "") {
    nameError.style.display = "block";
    valid = false;
  } else {
    nameError.style.display = "none";
  }
  if (emailInput.value.trim() === "") {
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
  }
  if (subjectInput.value.trim() === "") {
    subjectError.style.display = "block";
    valid = false;
  } else {
    subjectError.style.display = "none";
  }
  if (messageInput.value.trim().length < 10) {
    messageError.style.display = "block";
    valid = false;
  } else {
    messageError.style.display = "none";
  }
  if (valid) {
    const newData = JSON.stringify({
      name: nameInput.value,
      email: emailInput.value,
      subject: subjectInput.value,
      message: messageInput.value,
    });
    //im svng the data in localstorage
    localStorage.setItem("formData", newData);
    alert("Form submitted successfully!");
    form.reset();
  }
});

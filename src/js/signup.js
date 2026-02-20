import DATA from "../constants/data.js";

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupForm = document.getElementById("signupButton"); // the <form>, not the button

const signupButtonHandler = (e) => {
  e.preventDefault();

  if (!signupName.value.trim() || !signupEmail.value.trim() || !signupPassword.value.trim()) {
    return console.error("All fields are required");
  }

  const userData = {
    name: signupName.value.trim(),
    email: signupEmail.value.trim(),
    password: signupPassword.value.trim(),
  };

  sessionStorage.setItem("userData", JSON.stringify(userData));
  signupEmail.value = "";
  signupPassword.value = "";

  window.location.href = "login.html";

  return DATA;
};

signupForm?.addEventListener("submit", signupButtonHandler);

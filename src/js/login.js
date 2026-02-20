import DATA from "../constants/data.js";

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginForm = document.getElementById("loginButton");

const loginButtonHandler = (e) => {
  e.preventDefault();

  const raw = sessionStorage.getItem("userData");
  const retrieveData = raw ? JSON.parse(raw) : null;

  if (retrieveData.email !== loginEmail.value.trim()) {
    return console.error("Incorrect email or password");
  }

  if (retrieveData.password !== loginPassword.value.trim()) {
    return console.error("Incorrect email or password");
  }

  window.location.href = "../../index.html";

  return DATA;
};

loginForm?.addEventListener("submit", loginButtonHandler);

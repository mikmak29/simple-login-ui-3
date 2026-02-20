const basePath = window.location.pathname.replace(/\/index\.html$/i, "").replace(/\/?$/, "") || "";
const signupUrl = (basePath ? basePath + "/" : "") + "src/pages/signup.html";

const retrieveData = sessionStorage.getItem("userData");
const user = retrieveData ? JSON.parse(retrieveData) : null;

if (!user || !user.name) {
  window.location.replace(signupUrl);
} else {
  const fillWelcomeMessage = (container) => {
    if (!container) return;
    container.appendChild(document.createTextNode("Welcome, "));
    const nameSpan = document.createElement("span");
    nameSpan.className = "greet-user-name";
    nameSpan.textContent = user.name;
    container.appendChild(nameSpan);
  };

  fillWelcomeMessage(document.getElementById("greetUser"));
  fillWelcomeMessage(document.getElementById("displayMessage"));
}

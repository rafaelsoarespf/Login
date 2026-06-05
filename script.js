document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("loginForm");
  const messageBox = document.getElementById("message");

  const USER = "admin";
  const PASS = "1234";

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === USER && password === PASS) {
      window.location.href = "home.html";
    } else {
      messageBox.hidden = false;
      messageBox.textContent = "Usuário ou senha inválidos";
    }
  });

});
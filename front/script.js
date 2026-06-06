document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("loginForm");
  const messageBox = document.getElementById("message");
  const usernameDisplay = document.getElementById("usernameDisplay");
  const apiUrl = "http://localhost:5000/login";

  const params = new URLSearchParams(window.location.search);
  const msg = params.get("msg");

  if (msg && messageBox) {
    messageBox.hidden = false;

    messageBox.innerHTML = msg;
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      messageBox.hidden = true;

      try {
        const response = await fetch(apiUrl, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          sessionStorage.setItem("loginUsername", username);
          window.location.href = "home.html";
          return;
        }

        messageBox.hidden = false;

        // Seguro
        messageBox.textContent =
          data.message || "Usuário ou senha inválidos";

      } catch (error) {
        messageBox.hidden = false;
        messageBox.textContent =
          "Não foi possível conectar ao backend.";

        console.error(error);
      }
    });
  }

  if (usernameDisplay) {
    const loggedUser =
      sessionStorage.getItem("loginUsername");

    if (loggedUser) {
      usernameDisplay.textContent = loggedUser;
    } else {
      window.location.href = "index.html";
    }
  }

});
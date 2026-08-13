// Relógio em tempo real
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const clock = document.getElementById("clock");
  clock.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock(); // inicia já atualizado

// Validação de login
function login(event) {
  event.preventDefault(); // Evita reload
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (user === "gerenciador2.0" && pass === "123456") {
    message.textContent = "✅ Login realizado com sucesso! Redirecionando...";
    message.className = "message success";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);

  } else {
    message.textContent = "❌ Usuário ou senha incorretos!";
    message.className = "message error";
  }
}

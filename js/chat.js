const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const messages = document.getElementById("chat-messages");

function addMessage(sender, text, type = "bot") {
  const div = document.createElement("div");
  div.classList.add("message", type);
  div.innerHTML = `<strong>${sender}:</strong> ${text}`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  addMessage("Você", message, "user");
  input.value = "";

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    addMessage("Atendente", data.reply, "bot");
  } catch (err) {
    addMessage("Sistema", "Erro de conexão com o servidor.", "bot");
  }
});

function addMessage(sender, text, type = "bot") {
  const div = document.createElement("div");
  div.classList.add("message", type);
  div.innerHTML = `<strong>${sender}:</strong> ${text}`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

// Quando o usuário envia
addMessage("Você", message, "user");

// Quando o bot responde
addMessage("Atendente", data.reply, "bot");

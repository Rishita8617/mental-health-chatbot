async function sendMessage() {

  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const userText = input.value;

  if (userText.trim() === "") return;

  // User message
  const userMessage = document.createElement("div");
  userMessage.classList.add("user-message");
  userMessage.innerText = userText;

  chatBox.appendChild(userMessage);

  input.value = "";

  // Send to backend
  const response = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: userText
    })
  });

  const data = await response.json();

  // Bot reply
  const botMessage = document.createElement("div");
  botMessage.classList.add("bot-message");
  botMessage.innerText = data.reply;

  chatBox.appendChild(botMessage);

  chatBox.scrollTop = chatBox.scrollHeight;
}
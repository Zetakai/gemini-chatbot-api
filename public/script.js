const API_BASE = "http://localhost:3000";
const conversation = [];

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = userInput.value.trim();
    if (!message) return;

    appendMessage("user", message);
    userInput.value = "";

    conversation.push({ role: "user", content: message });
    appendMessage("bot", "Thinking...", true);

    try {
        const response = await fetch(`${API_BASE}/api/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversation }),
        });

        const data = await response.json();

        removeLastMessage();

        if (data.result) {
            appendMessage("bot", data.result);
            conversation.push({ role: "model", content: data.result });
        } else {
            appendMessage("bot", "Sorry, no response received.");
        }
    } catch (error) {
        removeLastMessage();
        appendMessage("bot", "Failed to get response from server.");
    }
});

function appendMessage(sender, text, isLoading = false) {
    const msg = document.createElement("div");
    msg.className = `message ${sender}${isLoading ? " loading" : ""}`;

    if (sender === "bot" && !isLoading) {
        msg.innerHTML = marked.parse(text);
    } else {
        msg.textContent = text;
    }

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeLastMessage() {
    const lastMsg = chatBox.lastElementChild;
    if (lastMsg && lastMsg.classList.contains("loading")) {
        lastMsg.remove();
    }
}

const socket = io();

let currentNickname = null;
let currentRoom = null;

const nicknameInput = document.getElementById("nicknameInput");
const setNicknameBtn = document.getElementById("setNicknameBtn");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messagesContainer = document.getElementById("messagesContainer");
const customRoomInput = document.getElementById("customRoomInput");
const joinCustomRoomBtn = document.getElementById("joinCustomRoomBtn");
const roomButtons = document.querySelectorAll(".room-btn");
const currentNicknameSpan = document.getElementById("currentNickname");
const currentRoomSpan = document.getElementById("currentRoom");
const connectionStatusSpan = document.getElementById("connectionStatus");

setNicknameBtn.addEventListener("click", () => {
  const nickname = nicknameInput.value.trim();
  if (nickname) {
    currentNickname = nickname;
    socket.emit("set_nickname", nickname);
    currentNicknameSpan.textContent = nickname;
    messageInput.disabled = currentRoom ? false : true;
    sendBtn.disabled = currentRoom ? false : true;
    nicknameInput.value = "";
    addSystemMessage(`You set your nickname to "${nickname}"`);
  }
});

roomButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const room = button.getAttribute("data-room");
    joinRoom(room);

    roomButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

joinCustomRoomBtn.addEventListener("click", () => {
  const room = customRoomInput.value.trim();
  if (room) {
    joinRoom(room);
    roomButtons.forEach((btn) => btn.classList.remove("active"));
    customRoomInput.value = "";
  }
});

function joinRoom(room) {
  if (!currentNickname) {
    addSystemMessage("Please set a nickname first!");
    return;
  }

  currentRoom = room;
  socket.emit("join_room", room);
  currentRoomSpan.textContent = room;
  messagesContainer.innerHTML = "";
  addSystemMessage(`You joined room: ${room}`);

  messageInput.disabled = false;
  sendBtn.disabled = false;
  messageInput.focus();
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (text && currentRoom && currentNickname) {
    socket.emit("chat_message", { text });
    messageInput.value = "";
    messageInput.focus();
  }
}

socket.on("message", (data) => {
  addMessage(data.sender, data.text, data.timestamp);
});

function addMessage(sender, text, timestamp) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");

  if (sender === "System") {
    messageDiv.classList.add("system-message");
  }

  const time = new Date(timestamp).toLocaleTimeString();

  messageDiv.innerHTML = `
        <strong>${sender}:</strong> ${text}
        <div class="message-time">${time}</div>
    `;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addSystemMessage(text) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", "system-message");
  messageDiv.innerHTML = `
        <strong>System:</strong> ${text}
        <div class="message-time">${new Date().toLocaleTimeString()}</div>
    `;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

socket.on("connect", () => {
  connectionStatusSpan.textContent = "Connected";
  connectionStatusSpan.style.color = "#4caf50";
});

socket.on("disconnect", () => {
  connectionStatusSpan.textContent = "Disconnected";
  connectionStatusSpan.style.color = "#f44336";
  messageInput.disabled = true;
  sendBtn.disabled = true;
});

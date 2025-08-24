
const socket = io();
let username = "";
let currentRoom = "";

const roomCodeInput = document.getElementById('roomCode');
const createBtn = document.getElementById('createBtn');
const joinBtn = document.getElementById('joinBtn');
const chat = document.getElementById('chat');
const messages = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

function appendMessage(msg) {
  const msgEl = document.createElement('div');
  msgEl.textContent = msg;
  messages.appendChild(msgEl);
  messages.scrollTop = messages.scrollHeight;
}

function promptUsername() {
  username = prompt("Enter your username:") || "Anonymous";
}

createBtn.onclick = () => {
  const roomCode = roomCodeInput.value.trim();
  if (roomCode.length === 3) {
    promptUsername();
    socket.emit('create', { room: roomCode, username });
    currentRoom = roomCode;
    chat.classList.remove('hidden');
  }
};

joinBtn.onclick = () => {
  const roomCode = roomCodeInput.value.trim();
  if (roomCode.length === 3) {
    promptUsername();
    socket.emit('join', { room: roomCode, username });
    currentRoom = roomCode;
    chat.classList.remove('hidden');
  }
};

sendBtn.onclick = () => {
  const message = messageInput.value.trim();
  if (message && currentRoom) {
    socket.emit('message', { room: currentRoom, message, username });
    messageInput.value = '';
  }
};

socket.on('system', msg => {
  appendMessage(`[System]: ${msg}`);
});

socket.on('message', data => {
  appendMessage(`[${data.username}]: ${data.message}`);
});

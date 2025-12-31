let socket = io();

let username;

const welcomePage = document.getElementById("welcome-section");
const chatPage = document.getElementById("chat-section");

const usernameForm = document.getElementById("username-form");
const usernameInput = document.getElementById("username-input");

usernameForm.addEventListener("submit", (e) => {
  e.preventDefault();

  username = usernameInput.value ?? "";

  if (!username || username == "") {
    console.error("Error!");
    console.log("You have to enter username to use during chat");
  } else {
    usernameInput.value = "";
    welcomePage.classList.add("hidden");
    chatPage.classList.remove("hidden");
  }
});

let message;

const getCurrentTime = () => {
  const now = new Date();

  return `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;
};

const messagesDiv = document.getElementById("messages-div");
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");

messageForm.addEventListener("submit", (e) => {
  e.preventDefault();

  message = messageInput.value ?? "";

  if (!message || message == "") {
    console.error("Error!");
    console.log("You have to enter message to send");
  } else {
    messageInput.value = "";

    const data = {
      username: username,
      message: message,
      time: getCurrentTime(),
    };

    socket.emit("message", data);

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", "me");

    const messageText = document.createElement("p");
    messageText.innerText = data.message;

    const messageTime = document.createElement("span");
    messageTime.classList.add("time");
    messageTime.innerText = data.time;

    messageDiv.appendChild(messageText);
    messageDiv.appendChild(messageTime);

    messagesDiv.appendChild(messageDiv);

    window.scrollTo(0, document.body.scrollHeight);
  }
});

socket.on("new_message", (data) => {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", "other");

  const messageUsername = document.createElement("p");
  messageUsername.classList.add("username");
  messageUsername.innerText = `~${data.username}`;

  const messageText = document.createElement("p");
  messageText.innerText = data.message;

  const messageTime = document.createElement("span");
  messageTime.classList.add("time");
  messageTime.innerText = data.time;

  messageDiv.appendChild(messageUsername);
  messageDiv.appendChild(messageText);
  messageDiv.appendChild(messageTime);

  messagesDiv.appendChild(messageDiv);

  window.scrollTo(0, document.body.scrollHeight);
});

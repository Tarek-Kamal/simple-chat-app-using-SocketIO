const express = require("express");
const http = require("http");
const socket = require("socket.io");

const app = express();
const server = http.createServer(app);
const sio = socket(server);

app.use(express.static("frontend"));

sio.on("connection", (socket) => {
  socket.on("message", (data) => {
    socket.broadcast.emit("new_message", data);
  });
});

server.listen(5050);

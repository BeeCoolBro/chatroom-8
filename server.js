
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  socket.on('create', ({ room, username }) => {
    socket.join(room);
    socket.username = username;
    socket.room = room;
    io.to(room).emit('system', `${username} has created the chatroom.`);
  });

  socket.on('join', ({ room, username }) => {
    socket.join(room);
    socket.username = username;
    socket.room = room;
    io.to(room).emit('system', `${username} has joined the chatroom.`);
  });

  socket.on('message', ({ room, message, username }) => {
    io.to(room).emit('message', { username, message });
  });

  socket.on('disconnect', () => {
    if (socket.room && socket.username) {
      io.to(socket.room).emit('system', `${socket.username} has left the chatroom.`);
    }
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

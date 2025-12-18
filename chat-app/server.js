const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("set_nickname", (nickname) => {
    socket.nickname = nickname;
    console.log(`User ${socket.id} set nickname: ${nickname}`);
  });

  socket.on("join_room", (room) => {
    if (socket.currentRoom) {
      socket.leave(socket.currentRoom);
    }
    socket.join(room);
    socket.currentRoom = room;
    console.log(`User ${socket.nickname || socket.id} joined room: ${room}`);

    io.to(room).emit("message", {
      sender: "System",
      text: `${socket.nickname || "Anonymous"} joined the room`,
      timestamp: new Date(),
    });
  });

  socket.on("chat_message", (data) => {
    if (socket.currentRoom) {
      io.to(socket.currentRoom).emit("message", {
        sender: socket.nickname || "Anonymous",
        text: data.text,
        timestamp: new Date(),
      });
    }
  });

  socket.on("disconnect", () => {
    if (socket.currentRoom && socket.nickname) {
      io.to(socket.currentRoom).emit("message", {
        sender: "System",
        text: `${socket.nickname} left the room`,
        timestamp: new Date(),
      });
    }
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Chat server running on http://localhost:${PORT}`);
});

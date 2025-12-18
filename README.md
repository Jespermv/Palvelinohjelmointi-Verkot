Start:

```bash
cd chat-app
npm install
npm start
```

Access at http://localhost:3000

Features:

- User nicknames
- Multiple chat rooms
- Custom room creation
- Real-time messaging with timestamps
- System notifications (join/leave)

Rooms vs Namespaces:

- Rooms: Lightweight channels within one namespace. Users share one connection, fast switching.
- Namespaces: Complete separation with isolated connection and event handlers. Heavier overhead.

Using Namespaces in This App:

```javascript
io.of('/chat').on('connection', (socket) => {
  socket.on('chat_message', (data) => {...});
});

io.of('/notifications').on('connection', (socket) => {
  socket.on('notify', (data) => {...});
});

io.of('/admin').on('connection', (socket) => {
  socket.on('ban_user', (userId) => {...});
});
```

Screenshots:
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

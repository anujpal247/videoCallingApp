import cors from 'cors';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { PORT } from './config/server.config.js';
import roomHandler from './handlers/roomHandler.js';

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    methods: ['GET', 'POST'],
    origin: '*',
  }
});

io.on('connection', (socket) => {
  console.log(`New User connected: ${socket.id}`);

  roomHandler(socket);  // pass socket connection to room handler to create and join room
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

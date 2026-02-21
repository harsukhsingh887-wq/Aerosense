import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import dotenv from 'dotenv';
import { setupSocket } from './sockets';

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

setupSocket(io);

// Expose io to the app for use in routes
app.set('io', io);

server.listen(PORT, () => {
  console.log(`[Aerosense] Server running on port ${PORT}`);
});

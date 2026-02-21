import { Server, Socket } from 'socket.io';

export const setupSocket = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log(`[Aerosense WebSocket] Client connected: ${socket.id}`);

    // Allow clients to subscribe to specific industry updates
    socket.on('subscribe_industry', (industryId: string) => {
      socket.join(`industry_${industryId}`);
      console.log(`Client ${socket.id} subscribed to industry_${industryId}`);
    });

    socket.on('disconnect', () => {
      console.log(`[Aerosense WebSocket] Client disconnected: ${socket.id}`);
    });
  });
};

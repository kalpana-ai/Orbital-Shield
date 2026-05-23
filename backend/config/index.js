/**
 * Central configuration for the Orbital Shield backend.
 */

const clientOrigins = (
  process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173'
).split(',');

export const config = {
  port: Number(process.env.PORT) || 5001,

  /** Allowed frontend origins (Express + Socket.io) */
  clientOrigins,

  cors: {
    origin: clientOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },

  socketCors: {
    origin: clientOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
};

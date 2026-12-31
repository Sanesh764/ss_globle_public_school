import 'dotenv/config';
import mongoose from 'mongoose';
import app from './src/app.js';
import connectDB from './src/config/db.js';

// Validate required security & database environment variables on startup (never log secret values)
const jwtSecret = process.env.JWT_SECRET;
const placeholderSecrets = ['replace_with_a_secure_random_jwt_secret_key_2026', 'your_jwt_secret', 'secret'];
if (!jwtSecret || jwtSecret.trim() === '' || placeholderSecrets.includes(jwtSecret.trim())) {
  console.error('[SECURITY ERROR] Insecure or missing JWT_SECRET environment variable.');
  console.error('[SECURITY ERROR] Please provide a valid, secure JWT_SECRET in your environment configuration.');
  process.exit(1);
}

const mongoUri = process.env.MONGO_URI;
if (!mongoUri || !/^mongodb(\+srv)?:\/\//i.test(mongoUri.trim())) {
  console.error('[CONFIG ERROR] Missing or invalid MONGO_URI environment variable.');
  console.error('[CONFIG ERROR] Please provide a valid MongoDB connection string in your environment configuration.');
  process.exit(1);
}

// Railway dynamic PORT configuration with fallback to 5000 (matches Dockerfile EXPOSE 5000)
const rawPort = process.env.PORT;
const parsedPort = rawPort !== undefined && rawPort.trim() !== '' ? Number(rawPort) : 5000;
if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
  console.error(`[CONFIG ERROR] Invalid PORT environment variable: "${rawPort}". Must be an integer between 1 and 65535.`);
  process.exit(1);
}
const PORT = parsedPort;
const HOST = '0.0.0.0';

let server;

// Connect to Database and start HTTP server (NO automatic production seeding)
connectDB().then(() => {
  server = app.listen(PORT, HOST, () => {
    console.log(` [STARTUP] S.S. Global Public School Server Running on http://${HOST}:${PORT}`);
  });
}).catch((err) => {
  console.error('[DATABASE ERROR] Failed to initialize server:', err.message);
  process.exit(1);
});

// Graceful Shutdown Handler for Railway & Container Lifecycles
const gracefulShutdown = (signal) => {
  console.log(`[SHUTDOWN] ${signal} signal received. Starting graceful shutdown...`);

  if (server) {
    server.close(async () => {
      console.log('[SHUTDOWN] HTTP server closed cleanly.');
      try {
        await mongoose.connection.close();
        console.log('[DATABASE] MongoDB connection closed cleanly.');
        process.exit(0);
      } catch (err) {
        console.error('[SHUTDOWN ERROR] Failed to close MongoDB connection:', err.message);
        process.exit(1);
      }
    });

    // Fallback timeout to force exit if shutdown hangs over 10 seconds
    setTimeout(() => {
      console.error('[SHUTDOWN ERROR] Forced shutdown due to 10s timeout.');
      process.exit(1);
    }, 10000);
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

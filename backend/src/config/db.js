import mongoose from 'mongoose';

export const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

/**
 * Returns the current Mongoose connection state as a human-readable string.
 */
export function getDbStatus() {
  return DB_STATES[mongoose.connection.readyState] ?? 'disconnected';
}

/**
 * Connects Mongoose to MongoDB using the provided connection URI.
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  return mongoose.connection;
}

/**
 * Closes the active Mongoose connection if it is not already disconnected.
 */
export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

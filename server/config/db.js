import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/loom_and_luxe';
  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB Warning] Could not connect to MongoDB at ${mongoURI}. Running with memory fallback if offline.`);
    console.warn(`[MongoDB Error Details]: ${error.message}`);
    return false;
  }
};

export const getDBStatus = () => {
  return {
    connected: isConnected || mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host || 'Disconnected / Local Fallback',
    dbName: mongoose.connection.name || 'loom_and_luxe',
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/loom_and_luxe'
  };
};

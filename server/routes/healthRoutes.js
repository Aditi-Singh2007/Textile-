import express from 'express';
import { getDBStatus } from '../config/db.js';

const router = express.Router();

router.get('/', (req, res) => {
  const dbStatus = getDBStatus();
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development',
    database: {
      connected: dbStatus.connected,
      readyState: dbStatus.readyState,
      host: dbStatus.host,
      dbName: dbStatus.dbName,
      mongodb_url: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/loom_and_luxe'
    }
  });
});

export default router;

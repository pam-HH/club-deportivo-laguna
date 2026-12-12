import { getDbStatus } from '../config/db.js';

/**
 * Reports API and MongoDB connection health status.
 */
export function getHealth(req, res) {
  const db = getDbStatus();
  const isConnected = db === 'connected';

  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? 'ok' : 'degraded',
    db,
  });
}

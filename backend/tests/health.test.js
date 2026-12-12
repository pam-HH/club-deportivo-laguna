import { after, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

const TEST_MONGODB_URI =
  process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/club_deportivo_test';

describe('Health endpoint & DB connection (BE-01, BE-02)', () => {
  after(async () => {
    await disconnectDB();
  });

  it('GET /api/health returns 503 degraded when MongoDB is disconnected', async () => {
    await disconnectDB();

    const res = await request(app).get('/api/health');

    assert.equal(res.status, 503);
    assert.match(res.headers['content-type'], /application\/json/);
    assert.deepEqual(res.body, {
      status: 'degraded',
      db: 'disconnected',
    });
  });

  it('connectDB throws a clear error when MONGODB_URI is missing', async () => {
    await assert.rejects(() => connectDB(''), {
      message: 'MONGODB_URI no está definida en las variables de entorno',
    });
  });

  it('GET /api/health returns 200 ok when connected to MongoDB', async () => {
    await connectDB(TEST_MONGODB_URI);

    const res = await request(app).get('/api/health');

    assert.equal(res.status, 200);
    assert.match(res.headers['content-type'], /application\/json/);
    assert.deepEqual(res.body, {
      status: 'ok',
      db: 'connected',
    });
  });
});

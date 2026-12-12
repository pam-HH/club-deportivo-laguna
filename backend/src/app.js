import express from 'express';
import healthRoutes from './routes/health.routes.js';

const app = express();

// OPS-06 (Pamela): configurar middleware CORS con CORS_ORIGIN aquí
app.use(express.json());

app.use('/api/health', healthRoutes);

export default app;

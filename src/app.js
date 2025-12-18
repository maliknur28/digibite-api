import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoute.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();

const limiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: 'draft-7',
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: 'Terlalu banyak permintaan dari IP ini, silakan coba lagi nanti.',
})

// Middleware
app.use(
  express.json(),
  express.urlencoded({ extended: true }),
  cors(),
  helmet(),
);

// Routes
app.use('/api/auth', authRoutes);

// Cek REST API
app.get('/', (req, res) => {
  res.json({ message: 'REST API is running' });
});

export default app;
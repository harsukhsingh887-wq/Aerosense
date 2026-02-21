import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import industryRoutes from './routes/industry';
import droneRoutes from './routes/drone';
import actionRoutes from './routes/actions';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/industries', industryRoutes);
app.use('/api/drone', droneRoutes);
app.use('/api/actions', actionRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'Aerosense API is healthy' });
});

export default app;

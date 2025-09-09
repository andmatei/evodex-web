import express from 'express';
import cors from 'cors';
import mainRouter from './v1/routes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main API Router
app.use('/api', mainRouter);
app.use('/', (req, res) => {
  res.send('Evodex Backend is running. Access the API at /api/v1');
});

export default app;
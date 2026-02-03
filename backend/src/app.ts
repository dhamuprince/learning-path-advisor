import express from 'express';
import learningRoutes from './routes/learningRoutes';
import aiRoutes from './routes/aiRoutes';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  }));


app.use(express.json());


app.use('/api', learningRoutes);
app.use('/api', aiRoutes);

// app.get('/health', (_req, res) => {
//   res.json({ status: 'OK' });
// });

export default app;

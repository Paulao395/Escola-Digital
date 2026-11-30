import express from 'express';
import authRoutes from './routes/authRoutes.js';
import cursoRoutes from './routes/cursoRoutes.js';
import aulaRoutes from './routes/aulaRoutes.js';
import { errorHandler } from './middlewares/errorMiddleware.js';

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/cursos', cursoRoutes);
app.use('/aulas', aulaRoutes);

app.use(errorHandler);

export default app;

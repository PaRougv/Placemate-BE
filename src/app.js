import express from 'express';
import "dotenv/config";
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import questionRoutes from './routes/problems.routes.js'
import cors from 'cors'

const app = express();
const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({
  origin: frontendOrigin,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.use("/api/auth", authRoutes);
app.use("/api/problems" , questionRoutes)

export default app;
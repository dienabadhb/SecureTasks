import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false, 
  })
);

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true, 
  })
);

app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString(),
  });
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`SecureTask API running at http://localhost:${PORT}`);
});
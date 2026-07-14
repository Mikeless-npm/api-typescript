import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint Tes
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: "Selamat datang di api-typescript",
    status: "Online",
    belajar: "TypeScript + Express + Postman"
  });
});

app.listen(PORT, () => {
  console.log(`Server api-typescript berjalan di: http://localhost:${PORT}`);
});
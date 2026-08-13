import "dotenv/config";
import express, { Request, Response } from "express";
import router from './routes/auth.routes';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/teste', (req: Request, res: Response) => {

    res.json({ status: 'ok' });
});

app.use("/auth", router);

app.listen(PORT, () => {
    console.log(`Servidor Online ${PORT}`);
});
import express , { Request, Response } from "express";
import dotenv from "dotenv";
import authRoutes from './routes/auth.routes';


dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/teste', (req: Request, res: Response)=>{

    res.json({status: 'ok'});
});

app.use("/auth", authRoutes);

app.listen(PORT, ()=>{
    console.log(`Servidor Online ${PORT}`);
});
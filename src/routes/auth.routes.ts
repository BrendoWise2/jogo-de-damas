import {Router, Request, Response} from 'express';
import argon2 from "argon2"



interface RegisterBody{
    email?: string;
    password?: string;
}

const router = Router();

 router.post("/register", async (req: Request<{}, {}, RegisterBody>, res: Response) =>{
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({error: "Email e senha são obrigatórios"});
    }

    const normalizedEmail = email.trim().toLowerCase();

    const passwordHash = await argon2.hash(password);

    res.json({
        message: 'Usuário registrado com sucesso!', 
        email: normalizedEmail,
        passwordHash
    });
});

export default router;
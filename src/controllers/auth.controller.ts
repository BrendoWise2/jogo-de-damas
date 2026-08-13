import { Request, Response } from "express";
import { authPlayer, registerPlayer } from "../services/auth.service";
import { EmailAlreadyExistsError } from "../errors/player.errors";
import { prisma } from "../utils/prisma";


interface PlayerBody {
    name: string;
    email?: string;
    password?: string;
}

export async function register(req: Request<{}, {}, PlayerBody>, res: Response) {
    const { name, email, password } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ error: "Todos os dados são obrigatórios" });
    }

    try {
        const player = await registerPlayer({ name, email, password });

        res.status(201).json({
            message: `${player.name} registrado com sucesso!`,
            id: player.id,
            name: player.name,
            email: player.email,
        });
    } catch (error) {

        if (error instanceof EmailAlreadyExistsError) {
            return res.status(400).json({ error: error.message });
        }

        console.log(error);
        res.status(500).json({ error: "Erro ao cadastrar jogador!" });
    }
}

export async function login(req: Request, res: Response ) {
    const { name, email, password } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ error: "Todos os dados são obrigatórios" });
    }

    try {

        const player = await authPlayer()

    } catch (error) {

    }
}
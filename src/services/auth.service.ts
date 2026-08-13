import argon2 from "argon2";
import FirstLetterCase from "../utils/format";
import { createPlayer, findById } from "../repositories/player.repository";
import { findPlayer } from "../repositories/player.repository";
import { EmailAlreadyExistsError } from "../errors/player.errors";


interface PlayerInput {
    name: string;
    email: string;
    password: string;
}


export async function registerPlayer({ name, email, password }: PlayerInput) {
    const normalizedName = FirstLetterCase(name);
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await argon2.hash(password);

    const existPlayer = await findPlayer(normalizedEmail);

    if (existPlayer) {
      throw new EmailAlreadyExistsError("Jogador já cadastrado!")
    }

    return createPlayer({
        name: normalizedName,
        email: normalizedEmail,
        passwordHash,
    });
}

export async function authPlayer({id, name, email, password}: playerInput) {
    
    return findById(id);

}

export async function findByEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();

    return findPlayer(normalizedEmail);
}
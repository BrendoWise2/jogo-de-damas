import { prisma } from "../utils/prisma";

interface CreatePlayerData {
    name: string;
    email: string;
    passwordHash: string;
}

export function createPlayer(data: CreatePlayerData) {
    return prisma.player.create({ data });
}

export function findPlayer(email: string) {
    return prisma.player.findUnique({ where: { email: email } });
}

export function findById(id: string){
    return prisma.player.findUnique({where:{id:id}});
}

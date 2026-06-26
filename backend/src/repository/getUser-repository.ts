import { prisma } from "../lib/prisma";

export async function getUserRepository(usuarioId: string) {
    const user = await prisma.usuario.findUnique({
        where: {
            id: usuarioId
        },
        select: {
            nome: true
        }
    })

    return user
}
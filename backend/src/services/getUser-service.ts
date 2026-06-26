import { getUserRepository } from "../repository/getUser-repository";

export async function getUserService(usuarioId: string) {
    return getUserRepository(usuarioId)
}
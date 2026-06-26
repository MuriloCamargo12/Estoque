import { getMovementsRepository } from "../repository/movements-repository";

export async function getMovementsService(
    usuarioId: string,
    page: number,
    limit: number
) {
    const movement = await getMovementsRepository(usuarioId, page, limit)

    return movement
}
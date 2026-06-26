import { Response } from "express";
import { AuthRequest } from "../middleware/auth-middleware";
import { getMovementsService } from "../services/movements-service";

export async function getMovementsController(
    req: AuthRequest,
    res: Response
) {
    try {
        const usuarioId = req.user?.id;

        if (!usuarioId) {
            return res.status(401).json({
                message: "Usuário não autenticado"
            });
        }

        const page = Number(req.query.page) || 1;

        const movimentos = await getMovementsService(
            usuarioId,
            page,
            10
        );

        return res.status(200).json(movimentos);

    } catch (error) {
        return res.status(500).json({
            message: (error as Error).message
        });
    }
}
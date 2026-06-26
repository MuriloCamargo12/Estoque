import { Response } from "express";
import { AuthRequest } from "../middleware/auth-middleware";
import { getDashboardSummaryService } from "../services/getDashboardSummary-Service";

export async function getDashboardSummaryController(req: AuthRequest, res: Response) {
    try {
        const usuarioId = req.user?.id;

        const produtos = await getDashboardSummaryService(usuarioId!)

        return res.status(200).json(produtos)
    } catch (error) {
        return res.status(500).json({
            message: (error as Error).message || 'Erro ao obter os produtos'
        });
    }
}
import { Response } from "express";
import { AuthRequest } from "../middleware/auth-middleware";
import { getUserService } from "../services/getUser-service";

export async function getUser(req: AuthRequest, res: Response) {
    try {
        const usuarioId = req.user?.id;

        const usuario = await getUserService(usuarioId!)

        return res.status(200).json(usuario)
    }catch (error) {
        return res.status(500).json({
            message: "Erro ao encontrar usuário"
        })
    }
}
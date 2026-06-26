import { Request, Response } from 'express';
import { loginService, registerService } from '../services/auth-service';

export async function loginController(req: Request, res: Response) {
    try {
        const { email, senha } = req.body;

        if(!email || !senha) {
            return res.status(400).json({message: 'Email e senha são obrigatórios'});
        }

        const token = await loginService({
            email,
            senha
        })

        return res.status(200).json({
            token
        });

    } catch (error) {
        return res.status(400).json({
            message: (error as Error).message
        });
    }
 }

export async function registerController(req: Request, res: Response) {
    try {
        const {nome, email, senha, confirmarSenha} = req.body;

        if(!nome || !email || !senha || !confirmarSenha) {
            return res.status(400).json({message: 'Todos os campos são obrigatórios'});
        }

        if(senha !== confirmarSenha) {
            return res.status(400).json({message: 'As senhas não coincidem'});
        }

        await registerService({
            nome,
            email,
            senha
        })

        return res.status(201).json({
            message: 'Usuário cadastrado com sucesso'
        });

    } catch (error) {
        return res.status(400).json({
            message: (error as Error).message
        });
    }
}
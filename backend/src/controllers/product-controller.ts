import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth-middleware';
import { getProductsService, createProductService, deleteProductService, updateProductService } from '../services/product-service';

export async function getProductsController(req: AuthRequest, res: Response) {
    try {
        const usuarioId = req.user?.id;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const produtos = await getProductsService(usuarioId!, page, limit);

        return res.status(200).json(produtos)
    } catch (error) {
        return res.status(500).json({
            message: (error as Error).message || 'Erro ao obter os produtos'
        });
    }
}

export async function createProductsController(req: AuthRequest, res: Response) {
    try {

        const usuarioId = req.user?.id;

        const { nome, preco, quantidade } = req.body;

        if(!nome || !preco || !quantidade || !usuarioId) {
            return res.status(400).json({
                message: 'Nome, preço e quantidade são obrigatórios'
            });
        }

        const produto = await createProductService({
            nome,
            preco,
            quantidade,
            usuarioId
        });

        return res.status(201).json(produto);
    } catch (error) {
        return res.status(500).json({
            message: (error as Error).message || 'Erro ao criar o produto'
        });
    }
}

export async function updateProductsController(req: AuthRequest, res: Response) {
    try {

        const usuarioId = req.user?.id;

        const { id } = req.params;

        const produto = await updateProductService(id as string, req.body, usuarioId!);

        return res.status(200).json(produto);
    } catch (error) {
        return res.status(400).json({
            message: (error as Error).message || 'Erro ao atualizar o produto'
        });
    }
}

export async function deleteProductsController(req: AuthRequest, res: Response) {
    try {

        const usuarioId = req.user?.id;

        const { id } = req.params;

        await deleteProductService(id as string, usuarioId!);

        return res.status(200).json({
            message: 'Produto deletado com sucesso'
        });
    } catch (error) {
        return res.status(500).json({
            message: (error as Error).message || 'Erro ao deletar o produto'
        });
    }
}
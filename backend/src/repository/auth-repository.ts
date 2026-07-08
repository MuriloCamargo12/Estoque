import { prisma } from "../lib/prisma";


interface CreateUserData {
    nome: string;
    email: string;
    senha: string;
}


export async function findUserByEmailRepository(email: string) {

    return prisma.usuario.findUnique({
        where: {
            email
        }
    });

}


export async function createUserRepository(data: CreateUserData) {

    return prisma.usuario.create({
        data: {
            nome: data.nome,
            email: data.email,
            senha: data.senha
        }
    });

}
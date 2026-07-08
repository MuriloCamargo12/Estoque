import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUserRepository, findUserByEmailRepository } from '../repository/auth-repository';


interface LoginData {
    email: string;
    senha: string;
}


interface RegisterData {
    nome: string;
    email: string;
    senha: string;
}



export async function loginService(data: LoginData) {

    const usuario = await findUserByEmailRepository(data.email);


    if(!usuario) {
        throw new Error('Usuário não encontrado');
    }


    const senhaCorreta = await bcrypt.compare(
        data.senha,
        usuario.senha
    );


    if(!senhaCorreta) {
        throw new Error('Senha incorreta');
    }


    const token = jwt.sign(
        { id: usuario.id },
        process.env.ACCESS_TOKEN_SECRET as string,
        {
            expiresIn: '7d'
        }
    );


    return token;
}



export async function registerService(data: RegisterData) {

    const usuarioExiste = await findUserByEmailRepository(data.email);


    if(usuarioExiste) {
        throw new Error('Usuário já existe');
    }


    const senhaHash = await bcrypt.hash(
        data.senha,
        10
    );


    const usuario = await createUserRepository({
        nome: data.nome,
        email: data.email,
        senha: senhaHash
    });


    return usuario;
}
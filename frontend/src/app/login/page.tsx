"use client"
import { IconEye, IconEyeOff, IconLoader2, IconLock, IconMail, IconPackageImport, IconUser } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";


export default function Login() {
    const [cadastro, setCadastro] = useState(false)
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            router.replace("/");
        }
    }, [router]);

    async function handleLogin() {
        try {
            setLoading(true);

            if (cadastro) {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nome,
                        email,
                        senha,
                        confirmarSenha
                    })
                })
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(toast.error(data.message || "Erro ao cadastrar"));
                }

                toast.success("Cadastro realizado com sucesso!");
                setCadastro(false);
            } else {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        senha
                    })
                });
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(toast.error(data.message || "Erro ao fazer login"));
                }

                localStorage.setItem("token", data.token);

                toast.success("Login realizado com sucesso!");
                router.push("/");
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="min-h-screen w-full bg-gray-200 flex justify-center items-center px-4">
            <div className="bg-white p-5 rounded-2xl shadow-md w-full max-w-md">
                <div className="flex gap-5 flex-col items-center">

                    <div className="flex flex-col items-center gap-1 text-center">
                        <span>
                            <IconPackageImport size={80} className="text-blue-600" />
                        </span>
                        <h1 className="font-semibold text-2xl">
                            Controle de Estoque
                        </h1>
                        <p className="text-sm text-gray-800">
                            Faça login para acessar sua conta
                        </p>
                    </div>

                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${cadastro
                            ? "max-h-96 opacity-100 translate-y-0"
                            : "max-h-0 opacity-0 -translate-y-2"
                            } w-full`}
                    >
                        <div className="flex flex-col gap-1 w-full">
                            <label htmlFor="nome" className="font-semibold">
                                Nome
                            </label>

                            <div className="flex items-center gap-1 border p-1 rounded-md w-full">
                                <IconUser />

                                <input
                                    type="text"
                                    id="nome"
                                    placeholder="Seu nome"
                                    className="px-2 outline-none w-full"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="email" className="font-semibold">
                            E-mail
                        </label>

                        <div className="flex items-center gap-1 border p-1 rounded-md w-full">
                            <IconMail />

                            <input
                                type="email"
                                id="email"
                                placeholder="Seu@gmail.com"
                                className="px-2 outline-none w-full"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="senha" className="font-semibold">
                            Senha
                        </label>

                        <div className="flex items-center gap-1 border p-1 rounded-md w-full">
                            <IconLock />

                            <input
                                type={`${showPassword ? 'text' : 'password'}`}
                                id="senha"
                                placeholder="Senha"
                                className="px-2 outline-none w-full"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                            />

                            <button onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <IconEye /> : <IconEyeOff/>}
                            </button>
                            
                        </div>
                    </div>

                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${cadastro
                            ? "max-h-40 opacity-100 translate-y-0"
                            : "max-h-0 opacity-0 -translate-y-2"
                            } w-full`}
                    >
                        <div className="flex flex-col gap-1 w-full">
                            <label
                                htmlFor="confirmar-senha"
                                className="font-semibold"
                            >
                                Confirmar senha
                            </label>

                            <div className="flex items-center gap-1 border p-1 rounded-md w-full">
                                <IconLock />

                                <input
                                    type={`${showPassword ? 'text' : 'password'}`}
                                    id="confirmar-senha"
                                    placeholder="Confirme sua senha"
                                    className="px-2 outline-none w-full"
                                    value={confirmarSenha}
                                    onChange={(e) =>
                                        setConfirmarSenha(e.target.value)
                                    }
                                />

                                <IconEye />
                            </div>
                        </div>
                    </div>

                    <div className="w-full">
                        <button
                            className="bg-blue-600 w-full flex justify-center p-3 rounded-md text-white cursor-pointer transition-all duration-300"
                            onClick={handleLogin}
                        >
                            {loading ? <IconLoader2 className="animate-spin" size={30} /> : cadastro ? "Cadastrar" : "Entrar"}
                        </button>
                    </div>

                    <div className="flex items-center gap-4 w-full">
                        <div className="h-px flex-1 bg-zinc-300"></div>

                        <span className="text-zinc-500 text-sm font-medium">
                            ou
                        </span>

                        <div className="h-px flex-1 bg-zinc-300"></div>
                    </div>

                    <div className="flex gap-1 items-center justify-center flex-wrap text-center">
                        <span>
                            {cadastro
                                ? "Possui uma conta?"
                                : "Não tem uma conta?"}
                        </span>

                        <button
                            className="text-blue-600 cursor-pointer font-semibold"
                            onClick={() => setCadastro(!cadastro)}
                        >
                            {cadastro ? "Entrar" : "Cadastre-se"}
                            
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}
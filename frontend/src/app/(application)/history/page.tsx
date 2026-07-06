"use client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import toast from "react-hot-toast";

interface Movimento {
    id: string;
    tipo: "ENTRADA" | "SAIDA";
    quantidade: number;
    createdAt: string;

    produto: {
        nome: string;
    };
}

export default function History() {

    const [movimentos, setMovimentos] = useState<Movimento[]>([])
    const [pagina, setPagina] = useState(1);
    const [totalPagina, setTotalPagina] = useState(1)
    const [loadingHistorico, setLoadingHistorico] = useState(false)
    const [loadingUsuario, setLoadingUsuario] = useState(false)
    const router = useRouter()
    const [usuario, setUsuario] = useState({
        nome: ""
    })

    async function carregarHistorico() {
        try {
            setLoadingHistorico(true)
            const token = localStorage.getItem("token");

            if (!token) {
                router.replace("/login");
                return;
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/history/movements?page=${pagina}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.status === 401) {
                localStorage.removeItem("token");
                router.replace("/login");
                return;
            }

            const data = await response.json();

            setMovimentos(data.movimentos);
            setTotalPagina(data.totalPages)

        } catch (error) {
            console.log(error);
        } finally {
            setLoadingHistorico(false)
        }
    }
    async function carregarUsuario() {
        try {
            setLoadingUsuario(true)
            const token = localStorage.getItem("token")

            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(toast.error("Erro ao encontrar usuário"))
            }

            setUsuario(data)

        } catch (error) {
            console.log("Erro ao encontrar usuário")
        } finally {
            setLoadingUsuario(false)
        }
    }

    useEffect(() => {
        async function carregar() {
            setLoadingHistorico(true)
            setLoadingUsuario(true)
            await Promise.all([
                carregarHistorico(),
                carregarUsuario()

            ])

            setLoadingHistorico(false)
            setLoadingUsuario(false)
        }
        carregar()
    }, [pagina])

    return (
        <main className="w-full flex flex-col gap-5 md:px-8 p-3 bg-gray-200">

            <div className="pt-5" data-aos="fade-up">
                {loadingUsuario ? (
                    <>
                        <div className="h-7 w-56 bg-gray-400 rounded animate-pulse"></div>
                        <div className="h-4 w-48 bg-gray-400 rounded animate-pulse mt-2"></div>
                    </>
                ) : (
                    <>
                        <h2 className="font-semibold text-lg">
                            Olá, {usuario.nome}!
                        </h2>

                        <p className="text-sm">
                            Aqui está o resumo do seu estoque.
                        </p>
                    </>
                )}
            </div>

            <div className="bg-white rounded-md" data-aos="fade-up">

                <table className="w-full">

                    <thead className="border-b-2 border-zinc-200 hidden md:table-header-group">
                        <tr>
                            <th className="text-center py-4 px-4">Produto</th>
                            <th className="text-center py-4 px-4">Ações</th>
                            <th className="text-center py-4 px-4">Quantidade</th>
                            <th className="text-center py-4 px-4">Data</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loadingHistorico ?
                            Array.from({ length: 10 }).map((_, index) => (
                            <tr key={index} className="border-b-2 border-zinc-400 bg-gray-400 rounded animate-pulse transition-all flex flex-col md:table-row">
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                            </tr>
                            )): (
                            movimentos.map((movimento) => (

                                <tr className="border-b-2 border-zinc-300 hover:bg-zinc-50 transition-all flex flex-col md:table-row" key={movimento.id}>

                                    <td className="md:py-4 py-1 px-4 font-semibold text-center">
                                        {movimento.produto.nome}
                                    </td>

                                    <td className="md:py-4 px-4 text-center font-semibold">
                                        <span className={`${movimento.tipo === "SAIDA" ? 'text-red-600' : 'text-green-600'}`}>
                                            {movimento.tipo === "SAIDA"
                                                ? `SAÍDA`
                                                : `${movimento.tipo}`}
                                        </span>
                                    </td>

                                    <td className="md:py-4 px-4 font-semibold text-center">
                                        <span className={`${movimento.tipo === "SAIDA" ? 'text-red-600' : 'text-green-600'}`}>
                                            {movimento.tipo === "ENTRADA"
                                                ? `+${movimento.quantidade}`
                                                : `-${movimento.quantidade}`}
                                        </span>
                                    </td>

                                    <td className="md:py-4 px-4 text-blue-600 hidden md:block text-center">
                                        {new Date(movimento.createdAt).toLocaleString("pt-BR")}
                                    </td>

                                </tr>

                            ))
                        )}
                    </tbody>

                </table>

                <div className="flex justify-center gap-4 p-4">

                    <button
                        disabled={pagina === 1}
                        onClick={() => setPagina(pagina - 1)}
                        className="px-4 py-2 bg-zinc-200 rounded disabled:opacity-50 cursor-pointer"
                    >
                        Anterior
                    </button>

                    <span>
                        Página {pagina} de {totalPagina}
                    </span>

                    <button
                        disabled={pagina === totalPagina}
                        onClick={() => setPagina(pagina + 1)}
                        className="px-4 py-2 bg-zinc-200 rounded disabled:opacity-50 cursor-pointer"
                    >
                        Próxima
                    </button>

                </div>

            </div>
        </main>
    )
}
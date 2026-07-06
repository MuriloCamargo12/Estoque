"use client"
import { IconPlus } from "@tabler/icons-react";
import CardStatus from "./CardStatus";
import { useEffect, useState } from "react";
import ProductModal from "./ProductModal";
import toast from "react-hot-toast";
import ConfirmAction from "./ConfirmAction";

export interface Produto {
    id: string;
    nome: string;
    preco: number;
    quantidade: number;
}

export interface ProdutoFormData {
    nome?: string
    preco?: number
    quantidade?: number
}

export default function Dashboard() {
    const [isOpen, setIsOpen] = useState(false);
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [produtoEditado, setProdutoEditando] = useState<Produto | null>(null);
    const [pagina, setPagina] = useState(1);
    const [totalPagina, setTotalPagina] = useState(1)
    const [confirmAction, setConfirmAction] = useState(false);
    const [produtoExcluir, setProdutoExcluir] = useState<Produto | null>(null);
    const [loadingProdutos, setLoadingProduto] = useState(false);
    const [loadingUsuario, setLoadingUsuario] = useState(false);
    const [usuario, setUsuario] = useState({
        nome: ""
    })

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

    async function carregarProdutos() {
        try {
            setLoadingProduto(true)

            const token = localStorage.getItem("token")

            if (!token) {
                throw new Error("Token não encontrado!")
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/data?page=${pagina}&limit=5`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(toast.error("Erro ao buscar os produtos"))
            }

            setProdutos(data.produtos)
            setTotalPagina(data.totalPages)

        } catch (error) {
            console.log("Erro ao buscar dados", error)
        } finally {
            setLoadingProduto(false)
        }
    }

    async function criarProduto(data: ProdutoFormData) {
        try {
            const token = localStorage.getItem("token")

            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(data)
            })

            if (!response.ok) {
                throw new Error(toast.error("Erro ao criar produto"))
            }

            await carregarProdutos()
            await carregarResumo()

            setIsOpen(false)

            toast.success('Produto criado com sucesso')

        } catch (error) {
            console.log("Erro ao criar produto", error)
        }
    }

    async function atualizarProduto(id: string, data: ProdutoFormData) {
        try {
            const token = localStorage.getItem("token")

            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/update/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(data)
            })

            if (!response.ok) {
                throw new Error(toast.error("Erro ao atualizar produto"))
            }

            await carregarProdutos()
            await carregarResumo()

            setIsOpen(false)

            toast.success("Produto atualizado com sucesso")

        } catch (error) {
            console.log("Erro ao atualizar produto", error)
        }
    }

    async function deletarProduto(id: string) {
        try {
            const token = localStorage.getItem("token")

            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/delete/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error(toast.error("Erro ao deletar o produto"))
            }

            await carregarProdutos()
            await carregarResumo()

            setIsOpen(false)

            toast.success("Produto deletado com sucesso")

        } catch (error) {
            console.log("Erro ao deletar o produto", error)
        }
    }

    const [resumo, setResumo] = useState({
        totalProdutos: 0,
        totalItens: 0,
        valorEstoque: 0
    });

    async function carregarResumo() {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/products/dashboard/summary`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        setResumo(data);
    }

    useEffect(() => {
        async function buscar() {
            setLoadingProduto(true)
            setLoadingUsuario(true)
            
            await Promise.all([
                carregarProdutos(),
                carregarResumo(),
                carregarUsuario()
            ])

            setLoadingProduto(false)
            setLoadingUsuario(false)
        }
        buscar()
    }, [pagina])

    return (
        <main className="w-full flex flex-col gap-5 md:px-8 p-3">
            {isOpen ? <ProductModal produto={produtoEditado} setIsOpen={setIsOpen} atualizarProduto={atualizarProduto} criarProduto={criarProduto} /> : ""}

            {confirmAction && produtoExcluir && (
                <ConfirmAction
                    setIsOpen={setConfirmAction}
                    action={() => deletarProduto(produtoExcluir.id)}
                />
            )}

            <div className="pt-5" data-aos="fade-up">
                {loadingUsuario? (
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

            <div data-aos="fade-up">
                <CardStatus resumo={resumo} />
            </div>

            <div className="flex flex-col rounded-md shadow-md bg-white" data-aos="fade-up">
                <div className="flex p-3 items-center justify-between border-b-2 border-zinc-300">
                    <div>
                        <span className="font-semibold">Produtos</span>
                    </div>
                    <div>
                        <button onClick={() => {
                            setIsOpen(true)
                            setProdutoEditando(null)
                        }} className="flex-row items-center bg-blue-600 gap-1 rounded-md p-1 md:p-2 text-white hidden md:flex cursor-pointer hover:bg-blue-700 transition-all duration-300">
                            <span><IconPlus size={30} /></span>
                            <span>Novo produto</span>
                        </button>
                        <button onClick={() => setIsOpen(true)} className="flex items-center bg-blue-600 gap-1 rounded-md p-1 md:p-2 text-white md:hidden cursor-pointer hover:bg-blue-700 transition-all duration-300">
                            <span><IconPlus size={30} /></span>
                        </button>
                    </div>
                </div>
                <table className="w-full">

                    <thead className="border-b-2 border-zinc-300 hidden md:table-header-group">
                        <tr>
                            <th className="text-left py-4 px-4">Produto</th>
                            <th className="text-left py-4 px-4">Preço</th>
                            <th className="text-left py-4 px-4">Quantidade</th>
                            <th className="text-left py-4 px-4">Valor total</th>
                            <th className="text-center py-4 px-4">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loadingProdutos ?
                            Array.from({ length: 5 }).map((_, index) => (
                            <tr key={index} className="border-b-2 border-zinc-400 bg-gray-400 rounded animate-pulse transition-all flex flex-col md:table-row">
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                                <td className="bg-gray-400 animate-pulse md:py-4 py-1 px-4 font-semibold text-color-400 h-16"></td>
                            </tr>
                            ))
                             : (
                            produtos.map((produto) => (
    
                                <tr className="border-b-2 border-zinc-300 hover:bg-zinc-50 transition-all flex flex-col md:table-row" key={produto.id}>
    
                                    <td className="md:py-4 py-1 px-4 font-semibold">
                                        {produto.nome}
                                    </td>
    
                                    <td className="md:py-4 px-4 text-blue-600 md:hidden">
                                        {produto.quantidade} unid.
                                    </td>
    
                                    <td className="md:py-4 px-4 font-semibold">
                                        R$ {produto.preco.toFixed(2)}
                                    </td>
    
                                    <td className="md:py-4 px-4 text-blue-600 hidden md:block">
                                        {produto.quantidade}
                                    </td>
    
                                    <td className="md:py-4 px-4 text-green-600 font-semibold text-right md:text-left">
                                        R$ {(produto.preco * produto.quantidade).toFixed(2)}
                                    </td>
    
                                    <td className="py-4 px-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="cursor-pointer bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-all" onClick={() => {
                                                setProdutoEditando(produto)
                                                setIsOpen(!isOpen)
                                            }}>
                                                Editar
                                            </button>
    
                                            <button className="cursor-pointer bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-all" onClick={() => {
                                                setProdutoExcluir(produto);
                                                setConfirmAction(true);
                                            }}>
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
    
                                </tr>
    
                            )
                        )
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
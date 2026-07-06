import { IconBuildingStore, IconCircleNumber0, IconLoader2, IconReceipt2, IconX } from "@tabler/icons-react";
import { Produto, ProdutoFormData } from "./Dashboard";
import { useEffect, useState } from "react";

interface ModalProduct {
    criarProduto: (data: ProdutoFormData) => void
    atualizarProduto: (value: string, data: ProdutoFormData) => void
    produto: Produto | null
    setIsOpen: (value: boolean) => void
}

export default function ProductModal({ atualizarProduto, criarProduto, setIsOpen, produto }: ModalProduct) {
    const [nome, setNome] = useState("")
    const [preco, setPreco] = useState(0)
    const [quantidade, setQuantidade] = useState(0)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        function carregar() {
            if (produto) {
                setNome(produto.nome)
                setPreco(produto.preco)
                setQuantidade(produto.quantidade)
            } else {
                setNome("")
                setPreco(0)
                setQuantidade(0)
            }
        }
        carregar()
    }, [produto])

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white p-5 rounded-2xl shadow-md" data-aos="fade-up">
                <div className="flex gap-5 flex-col items-center">

                    <div className="w-full flex justify-end">
                        <button className="text-zinc-500 transition-all cursor-pointer duration-300 hover:text-red-600" onClick={() => setIsOpen(false)}>
                            <IconX size={30} />
                        </button>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="nome" className="font-semibold">Nome</label>
                        <div className="flex items-center gap-1 border p-1 rounded-md">
                            <IconBuildingStore />
                            <input type="text" id="nome" placeholder="Nome do produto" className="px-2 outline-none lg:w-85" onChange={(e) => setNome(e.target.value)} value={nome} />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="preco" className="font-semibold">Preço</label>
                        <div className="flex items-center gap-1 border p-1 rounded-md">
                            <IconReceipt2 />
                            <input type="number" id="preco" placeholder="R$ 0,00" className="px-2 outline-none lg:w-85" onChange={(e) => setPreco((+e.target.value))} value={preco} min={0} />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="quantidade" className="font-semibold">Quantidade</label>
                        <div className="flex items-center gap-1 border p-1 rounded-md">
                            <IconCircleNumber0 />
                            <input type="number" id="quantidade" placeholder="0" className="px-2 outline-none lg:w-85" onChange={(e) => setQuantidade((+e.target.value))} value={quantidade} min={0} />
                        </div>
                    </div>

                    <div className="w-full">
                        <button className="bg-blue-600 w-full p-2 rounded-md text-white cursor-pointer" onClick={async () => {
                            if (loading) return

                            setLoading(true)

                            const data = {
                                nome,
                                preco,
                                quantidade
                            }

                            try {
                                if (produto) {
                                    await atualizarProduto(produto.id, data)
                                } else {
                                    await criarProduto(data)
                                }
                            } catch (error) {
                                console.error('Erro ao criar/atualizar produto:', error)
                            } finally {
                                setLoading(false)
                            }
                        }}>
                            {loading ? <div className="flex items-center justify-center"> <IconLoader2 className="animate-spin" size={30} /> </div> : produto ? 'Salvar' : 'Adicionar' }
                            
                            
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}  
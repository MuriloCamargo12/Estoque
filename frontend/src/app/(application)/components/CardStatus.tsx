"use client"
import { IconArchive, IconCoin, IconPackageImport } from "@tabler/icons-react";

interface CardStatusProps {
    resumo: {
        totalProdutos: number
        totalItens: number
        valorEstoque: number
    }
}

export default function CardStatus({resumo}: CardStatusProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white flex rounded-md p-5 gap-5 items-center shadow-md">
                <div className="bg-blue-100 p-2 rounded-md">
                    <IconPackageImport size={50} className="text-blue-600" />
                </div>
                <div className="flex flex-col gap-3 text-neutral-700">
                    <span>Total de produtos</span>
                    <span className="text-3xl font-semibold text-black">
                        {resumo.totalProdutos ? resumo.totalProdutos : 0}
                    </span>
                    <span>Produtos cadastrados</span>
                </div>
            </div>
            <div className="bg-white flex rounded-md p-5 gap-5 items-center shadow-md">
                <div className="bg-green-100 p-2 rounded-md">
                    <IconArchive size={50} className="text-green-600" />
                </div>
                <div className="flex flex-col gap-3 text-neutral-700">
                    <span>Itens em estoque</span>
                    <span className="text-3xl font-semibold text-black">
                        {resumo.totalItens ? resumo.totalItens : 0}
                    </span>
                    <span>Unidades disponíveis</span>
                </div>
            </div>
            <div className="bg-white flex rounded-md p-5 gap-5 items-center shadow-md">
                <div className="bg-yellow-100 p-2 rounded-md">
                    <IconCoin size={50} className="text-yellow-600" />
                </div>
                <div className="flex flex-col gap-3 text-neutral-700">
                    <span>Valor total do estoque</span>
                    <span className="text-3xl font-semibold text-black">
                        {resumo.valorEstoque ? `R$ ${resumo.valorEstoque}` : "R$ 0,00"}
                    </span>
                    <span>Valor total em produtos</span>
                </div>
            </div>
        </div>
    )
}
import { prisma } from "../lib/prisma";

export async function getDashboardSummaryRepository(
  usuarioId: string
) {
  const produtos = await prisma.produto.findMany({
    where: {
      usuarioId,
      ativo: true,
    },
    select: {
      quantidade: true,
      preco: true,
    },
  });

  const totalItens = produtos.reduce(
    (acc, produto) => acc + produto.quantidade,
    0
  );

  const valorEstoque = produtos.reduce(
    (acc, produto) =>
      acc + produto.quantidade * produto.preco,
    0
  );

  return {
    totalProdutos: produtos.length,
    totalItens,
    valorEstoque,
  };
}
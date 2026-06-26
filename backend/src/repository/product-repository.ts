import { prisma } from "../lib/prisma";
import { CreateProductData, UpdateProductData } from "../types/interfaces-products";

export async function getProductsRepository(
  usuarioId: string,
  page: number,
  limit: number,
) {
  const skip = (page - 1) * limit; //Revisar

  const [produtos, total] = await Promise.all([
    prisma.produto.findMany({
      where: {
        usuarioId,
        ativo: true
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.produto.count({
      where: {
        usuarioId,
        ativo: true
      },
    }),
  ]);

  return {
    produtos,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  };
}

export async function findProductByIdRepository(
  id: string,
  usuarioId: string,
) {
  return prisma.produto.findFirst({
    where: {
      id,
      usuarioId,
      ativo: true
    },
  });
}

export async function createProductRepository(
  data: CreateProductData,
) {
  return prisma.produto.create({
    data: {
      nome: data.nome,
      preco: data.preco,
      quantidade: data.quantidade,
      usuarioId: data.usuarioId,
    },
  });
}

export async function updateProductRepository(
  id: string,
  data: UpdateProductData,
) {
  return prisma.produto.update({
    where: {
      id,
    },
    data,
  });
}

export async function deleteProductRepository(id: string) {
  return prisma.produto.update({
    where: {
      id,
    },
    data: {
      ativo: false
    }
  });
}

export async function createMovementRepository(data: {
  tipo: "ENTRADA" | "SAIDA";
  quantidade: number;
  usuarioId: string;
  produtoId: string;
}) {
  return prisma.movimento.create({
    data,
  });
}
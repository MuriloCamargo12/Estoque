import {
  createMovementRepository,
  createProductRepository,
  deleteProductRepository,
  findProductByIdRepository,
  getProductsRepository,
  updateProductRepository,
} from "../repository/product-repository";

import {
  CreateProductData,
  UpdateProductData,
} from "../types/interfaces-products";

export async function getProductsService(
  usuarioId: string,
  page: number,
  limit: number,
) {
  return await getProductsRepository(
    usuarioId,
    page,
    limit,
  );
}

export async function createProductService(
  data: CreateProductData,
) {
  const produto = await createProductRepository(data);

  await createMovementRepository({
    tipo: "ENTRADA",
    quantidade: data.quantidade,
    usuarioId: data.usuarioId,
    produtoId: produto.id,
  });

  return produto;
}

export async function updateProductService(
  id: string,
  data: UpdateProductData,
  usuarioId: string,
) {
  const produtoExiste =
    await findProductByIdRepository(
      id,
      usuarioId,
    );

  if (!produtoExiste) {
    throw new Error("Produto não encontrado");
  }

  if (
    data.quantidade !== undefined &&
    data.quantidade !== produtoExiste.quantidade
  ) {
    const diferenca = Math.abs(
      data.quantidade -
        produtoExiste.quantidade,
    );

    await createMovementRepository({
      tipo:
        data.quantidade >
        produtoExiste.quantidade
          ? "ENTRADA"
          : "SAIDA",
      quantidade: diferenca,
      usuarioId,
      produtoId: id,
    });
  }

  return await updateProductRepository(
    id,
    data,
  );
}

export async function deleteProductService(
  id: string,
  usuarioId: string,
) {
  const produtoExiste =
    await findProductByIdRepository(
      id,
      usuarioId,
    );

  if (!produtoExiste) {
    throw new Error("Produto não encontrado");
  }

  await createMovementRepository({
    tipo: "SAIDA",
    quantidade: produtoExiste.quantidade,
    usuarioId,
    produtoId: id,
  });

  await deleteProductRepository(id);
}
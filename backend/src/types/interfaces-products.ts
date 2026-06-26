export interface CreateProductData {
  nome: string;
  preco: number;
  quantidade: number;
  usuarioId: string;
}

export interface UpdateProductData {
  nome?: string;
  preco?: number;
  quantidade?: number;
}
import { prisma } from "../lib/prisma";

export async function getMovementsRepository(
  usuarioId: string,
  page: number,
  limit: number,
) {
  const skip = (page - 1) * limit;

  const [movimentos, total] = await Promise.all([
    prisma.movimento.findMany({
      where: {
        usuarioId,
      },
      include: {
        produto: {
          select: {
            nome: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.movimento.count({
      where: {
        usuarioId,
      },
    }),
  ]);

  return {
    movimentos,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  };
}

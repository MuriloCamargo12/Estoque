import { getDashboardSummaryRepository } from "../repository/dashBoardSummary-repository";

export async function getDashboardSummaryService(
  usuarioId: string
) {
  return getDashboardSummaryRepository(
    usuarioId
  );
}
import { Router } from "express";
import { createProductsController, deleteProductsController, getProductsController, updateProductsController } from "../controllers/product-controller";
import { authMiddleware } from "../middleware/auth-middleware";
import { getDashboardSummaryController } from "../controllers/dashboardSummary-controller";

const router = Router();

router.get("/data", authMiddleware, getProductsController);
router.get("/dashboard/summary", authMiddleware, getDashboardSummaryController);
router.post("/create", authMiddleware, createProductsController);
router.put("/update/:id", authMiddleware, updateProductsController);
router.delete("/delete/:id", authMiddleware, deleteProductsController);

export default router;
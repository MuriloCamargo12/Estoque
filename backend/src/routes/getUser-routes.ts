import { Router } from "express";
import { authMiddleware } from "../middleware/auth-middleware";
import { getUser } from "../controllers/user-controller";

const router = Router();

router.get('/', authMiddleware, getUser)

export default router
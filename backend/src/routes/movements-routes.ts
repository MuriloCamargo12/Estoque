import {Router} from 'express';
import { authMiddleware } from '../middleware/auth-middleware';
import { getMovementsController } from '../controllers/movements';


const router = Router();

router.get('/movements', authMiddleware, getMovementsController)

export default router;
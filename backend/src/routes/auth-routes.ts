import {Router} from 'express';
import { loginController, registerController } from '../controllers/auth-controller';
import { authMiddleware } from '../middleware/auth-middleware';
import { getProductsController } from '../controllers/product-controller';
import { getUser } from '../controllers/user-controller';

const router = Router();

router.get('/', authMiddleware, getProductsController)
router.get('/user', authMiddleware, getUser)
router.post('/login', loginController);
router.post('/register', registerController);

export default router;
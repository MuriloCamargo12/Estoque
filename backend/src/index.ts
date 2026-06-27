import express from 'express';
import authRoutes from './routes/auth-routes';
import cors from 'cors';
import productRoutes from './routes/product-routes';
import historyRoutes from './routes/movements-routes'
import userRoutes from './routes/getUser-routes'

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://estoque-orpin.vercel.app'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/auth', authRoutes);

app.use('/user', userRoutes);

app.use('/products', productRoutes);

app.use('/history', historyRoutes)

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
import express from 'express';
import connectDB from './config/db.js';
import userRoutes from './routes/user.routes.js';
import productRoutes from './routes/product.routes.js';
import errorHandler from './middleware/error.middleware.js';

const app=express();


app.use(express.json());


app.use('/api/users',userRoutes);
app.use('/api/products',productRoutes);

// app.use(errorHandler);
connectDB();
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
import express from 'express';
import productRoutes from './productRoutes.js';
import customerRoutes from './customerRoutes.js';
import saleRoutes from './saleRoutes.js';         
import supplierRoutes from './supplierRoutes.js'; 

const router = express.Router();

router.use('/products', productRoutes);
router.use('/customers', customerRoutes);
router.use('/sales', saleRoutes);
router.use('/suppliers', supplierRoutes);

export default router;
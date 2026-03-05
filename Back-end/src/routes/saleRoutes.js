import express from 'express';
import {getSale, getSaleById, createSale, deleteSale } from '../controllers/saleControllers.js';
import { processCoffeeExcel } from '../service/importService.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Ruta de Importación Masiva
router.post('/import', upload.single('file'), async (req, res) => {
    const result = await processCoffeeExcel(req.file.buffer);
    res.json(result);
});

// Rutas CRUD
router.get('/', getSale);
router.get('/:id', getSaleById);
router.post('/', createSale);
router.delete('/:id', deleteSale);

export default router;
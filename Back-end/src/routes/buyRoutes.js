import express from 'express';
import { getBuy, getBuyById, createBuy, deleteBuy } from '../controllers/buyControllers.js';
import { processCoffeeExcel } from '../services/importService.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Ruta de Importación Masiva
router.post('/import', upload.single('file'), async (req, res) => {
    const result = await processCoffeeExcel(req.file.buffer);
    res.json(result);
});

// Rutas CRUD
router.get('/', getBuy);
router.get('/:id', getBuyById);
router.post('/', createBuy);
router.delete('/:id', deleteBuy);

export default router;
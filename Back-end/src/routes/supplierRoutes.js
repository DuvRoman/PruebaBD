import express from 'express';
import { getSuppliers, createSuppliers, updateSupplier, deleteSupplier } from '../controllers/supplierControllers.js';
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
router.get('/', getSuppliers);
router.post('/', createSuppliers);
router.put('/:id', updateSupplier);
router.delete('/:id', deleteSupplier);

export default router;
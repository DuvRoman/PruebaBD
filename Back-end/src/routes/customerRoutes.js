import express from 'express';
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from '../controllers/customerControllers.js';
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
router.get('/', getCustomers);
router.post('/', createCustomer);
router.put('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
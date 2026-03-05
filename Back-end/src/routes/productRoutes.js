

import express from 'express';
import multer from 'multer'; // <-- Aquí es donde brilla Multer
import { getProducts, createProduct, updateProduct, deleteProduct } from '../controllers/productControllers.js';
import { processCoffeeExcel } from '../service/importService.js'; // Ojo con 'service' en singular como en tu carpeta

const router = express.Router();

// Configuración de Multer: Guarda el archivo temporalmente en la memoria RAM
const upload = multer({ storage: multer.memoryStorage() });

// Ruta para la importación masiva (Usa el middleware 'upload.single')
router.post('/import', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "Por favor, adjunta un archivo CSV/Excel en el campo 'file'" });
        }
        const result = await processCoffeeExcel(req.file.buffer);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Error en la importación", details: error.message });
    }
});

// Rutas CRUD normales
router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct); // Recuerda que este hace la auditoría en Mongo

export default router;
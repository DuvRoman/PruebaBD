// import express from 'express';
// import dotenv from 'dotenv';
// import fs from 'fs';   // ✅ IMPORTADO
// import path from 'path'; // ✅ IMPORTADO
// import multer from 'multer';
// import { processCoffeeExcel } from './Back-end/src/service/importService.js';
// import { connectSQL, sequelize } from './Back-end/src/config/sql.js';
// import connectNoSQL from './Back-end/src/config/nosql.js';
// import { setupAssociations } from './Back-end/src/models/Associations.js'; 
// import apiRoutes from './Back-end/src/routes/routes.js';

// dotenv.config();
// const app = express();

// // 1. Middlewares globales
// app.use(express.json()); 
// app.use(express.urlencoded({ extended: true })); 

// // 2. Conexiones y Asociaciones
// connectSQL();
// connectNoSQL();
// setupAssociations();

// sequelize.sync({ force: false })
//     .then(() => console.log('✅ Tablas de SQL sincronizadas correctamente'))
//     .catch((error) => console.error('❌ Error sincronizando SQL:', error));

// // 3. Configuración de MULTER (Almacenamiento en disco)
// const storageEngine = multer.diskStorage({
//     destination: (req, file, cb) => {
//         const dir = '../uploads';
//         // Creamos la carpeta si no existe
//         if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//         cb(null, dir);
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + '-' + file.originalname);
//     }
// });

// const upload = multer({ 
//     storage: storageEngine, 
//     limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
//     fileFilter: (req, file, cb) => {
//         const ext = path.extname(file.originalname).toLowerCase();
//         if (ext === '.xlsx' || ext === '.csv') {
//             cb(null, true);
//         } else {
//             cb(new Error('Solo se permiten archivos Excel (.xlsx) o CSV (.csv)'), false);
//         }
//     }
// });

// // 4. RUTAS (Orden corregido)

// // Primero las rutas de la API
// app.use('/api', apiRoutes);

// // Luego la ruta específica de importación (antes del 404)
// app.post('/api/import', upload.single('file'), async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({ error: 'Por favor, sube un archivo Excel.' });
//         }

//         console.log(`📂 Archivo recibido en: ${req.file.path}`);
//         const result = await processCoffeeExcel(req.file.path);

//         // Borrar archivo temporal después de procesar
//         //if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);

//         res.status(200).json({
//             message: '🚀 Migración híbrida completada con éxito',
//             registrosProcesados: result.count
//         });

//     } catch (error) {
//         console.error('❌ Error en el proceso de importación:', error);
//         res.status(500).json({ error: error.message });
//     }
// });

// // AL FINAL: Manejo de rutas no encontradas (404)
// app.use((req, res) => {
//     res.status(404).json({ error: "Ruta no encontrada" });
// });

// // 5. Inicialización
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`🚀 Servidor de Café Especial corriendo en el puerto ${PORT}`);
// });



import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';   
import path from 'path'; 
import multer from 'multer';
import { processCoffeeExcel } from './Back-end/src/service/importService.js';
import { connectSQL, sequelize } from './Back-end/src/config/sql.js';
import connectNoSQL from './Back-end/src/config/nosql.js';
import { setupAssociations } from './Back-end/src/models/Associations.js'; 
import apiRoutes from './Back-end/src/routes/routes.js';

dotenv.config();
const app = express();

// 1. Middlewares globales
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

// 2. Conexiones y Asociaciones
connectSQL();
connectNoSQL();
setupAssociations();

sequelize.sync({ force: false })
    .then(() => console.log('✅ Tablas de SQL sincronizadas correctamente'))
    .catch((error) => console.error('❌ Error sincronizando SQL:', error));

// 3. Configuración de MULTER
const storageEngine = multer.diskStorage({
    destination: (req, file, cb) => {
        // CORRECCIÓN: Usamos './uploads' para que la carpeta viva dentro del proyecto
        const dir = path.resolve('uploads'); 
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        // Evitamos caracteres extraños en el nombre del archivo
        const safeName = file.originalname.replace(/\s+/g, '_');
        cb(null, `${Date.now()}-${safeName}`);
    }
});

const upload = multer({ 
    storage: storageEngine, 
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (ext === '.xlsx' || ext === '.csv') {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos Excel (.xlsx) o CSV (.csv)'), false);
        }
    }
});


app.use('/api', apiRoutes);

// Ruta de importación masiva
app.post('/api/import', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Por favor, sube un archivo Excel.' });
        }

        // path.resolve nos da la ruta absoluta para evitar errores de "file not found"
        const absolutePath = path.resolve(req.file.path);
        console.log(`📂 Procesando archivo en: ${absolutePath}`);

        const result = await processCoffeeExcel(absolutePath);


        res.status(200).json({
            message: '🚀 Migración híbrida completada con éxito',
            registrosProcesados: result.count,
            success: true
        });

    } catch (error) {
        console.error('❌ Error en el proceso de importación:', error);
        res.status(500).json({ 
            error: 'Error en la importación', 
            details: error.message 
        });
    }
});


app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// 6. Inicialización
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor de Café Especial corriendo en el puerto ${PORT}`);
});
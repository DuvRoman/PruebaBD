import Product from '../models/Product.js';
import AuditLog from '../models/AuditLog.js'; // MongoDB

// 1. OBTENER TODOS
export const getProducts = async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
};
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar producto' });
    }
};

// 2. CREAR MANUAL
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (e) { res.status(400).json({ error: e.message }); }
};

// 3. EDITAR / ACTUALIZAR
export const updateProduct = async (req, res) => {
    const { id } = req.params;
    await Product.update(req.body, { where: { product_id: id } });
    res.json({ message: "Producto de café actualizado" });
};

// 4. ELIMINAR CON AUDITORÍA (Fase 4 - Punto Crítico)
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) return res.status(404).json({ message: "No encontrado" });

        // --- SNAPSHOT EN MONGODB ANTES DE BORRAR ---
        await AuditLog.create({
            entity: 'Product',
            data_snapshot: product.toJSON(),
            action: 'DELETE_PERMANENT'
        });

        await product.destroy(); // Borrar de SQL
        res.json({ message: "Producto borrado y auditado en NoSQL" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};
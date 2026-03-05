import AuditLog from '../models/AuditLog.js'; // MongoDB
import Supplier from '../models/Supplier.js';

// 1. OBTENER TODOS
export const getSuppliers = async (req, res) => {
    const suppliers = await Supplier.findAll();
    res.json(suppliers);
};

// 2. CREAR MANUAL
export const createSuppliers = async (req, res) => {
    try {
        const supplier = await Supplier.create(req.body);
        res.status(201).json(supplier);
    } catch (e) { res.status(400).json({ error: e.message }); }
};

// 3. EDITAR / ACTUALIZAR
export const updateSupplier = async (req, res) => {
    const { id } = req.params;
    await Product.update(req.body, { where: { supplier_id: id } });
    res.json({ message: "Producto de café actualizado" });
};

// 4. ELIMINAR CON AUDITORÍA (Fase 4 - Punto Crítico)
export const deleteSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const supplier = await Supplier.findByPk(id);

        if (!supplier) return res.status(404).json({ message: "No encontrado" });

        // --- SNAPSHOT EN MONGODB ANTES DE BORRAR ---
        await AuditLog.create({
            entity: 'Supplier',
            data_snapshot: supplier.toJSON(),
            action: 'DELETE_PERMANENT'
        });

        await supplier.destroy(); // Borrar de SQL
        res.json({ message: "Proveedor borrado y auditado en NoSQL" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};
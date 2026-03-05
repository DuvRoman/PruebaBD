import Sale from '../models/Sale.js';
import Product from '../models/Product.js';

export const createSale = async (req, res) => {
    const { product_id, quantity_sales } = req.body;
    
    // 1. Verificar stock
    const product = await Product.findByPk(product_id);
    if (product.quantity_stock < quantity_sales) {
        return res.status(400).json({ error: "No hay suficiente café en stock" });
    }

    // 2. Crear venta
    const sale = await Sale.create(req.body);

    // 3. Descontar stock (Lógica de negocio)
    await product.decrement('quantity_stock', { by: quantity_sales });

    res.status(201).json(sale);
};

export const getSale = async (req, res) => {
    const sales = await Sale.findAll();
    res.json(sales);
};
export const getSaleById = async (req, res) => {
    try {
        const sale = await Sale.findById(req.params.id);
        if (!sale) return res.status(404).json({ error: 'Venta no encontrada' });
        res.status(200).json(sale);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar venta' });
    }
};

export const deleteSale = async (req, res) => {
    const item = await Sale.findById(req.params.id);
    if (item) {
        // Auditoría NoSQL antes de borrar
        await AuditLog.create({ entity: 'Sale', data_snapshot: item.toJSON() });
        await item.destroy();
        res.json({ message: "Sale eliminada" });
    }
};
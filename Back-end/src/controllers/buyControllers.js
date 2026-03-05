import  Buy  from '../models/Buy.js';
import Product from '../models/Product.js';

export const createBuy = async (req, res) => {
    const { product_id, quantity_buy } = req.body;
    
    // 1. Verificar stock
    const product = await Product.findById(product_id);

    // 2. Crear venta
    const buy = await Buy.create(req.body);

    // 3. Sunmar a stock (Lógica de negocio)
    await product.increment('quantity_stock', { by: quantity_buy });

    res.status(201).json(buy);
};

export const getBuy = async (req, res) => {
    const buys = await Buy.findAll();
    res.json(buys);
};
export const getBuyById = async (req, res) => {
    try {
        const buy = await Buy.findById(req.params.id);
        if (!buy) return res.status(404).json({ error: 'Compra no encontrada' });
        res.status(200).json(sale);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar compra' });
    }
};

export const deleteBuy = async (req, res) => {
    const item = await Buy.findById(req.params.id);
    if (item) {
        // Auditoría NoSQL antes de borrar
        await AuditLog.create({ entity: 'Buy', data_snapshot: item.toJSON() });
        await item.destroy();
        res.json({ message: "Compra eliminada" });
    }
};
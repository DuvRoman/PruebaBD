import Customer from '../models/Customer.js';
import AuditLog from '../models/AuditLog.js';

export const getCustomers = async (req, res) => {
    const data = await Customer.findAll();
    res.json(data);
};

export const createCustomer = async (req, res) => {
    const newItem = await Customer.create(req.body);
    res.status(201).json(newItem);
};

export const updateCustomer = async (req, res) => {
    await Customer.update(req.body, { where: { customer_id: req.params.id } });
    res.json({ message: "Cliente actualizado" });
};

export const deleteCustomer = async (req, res) => {
    const item = await Customer.findByPk(req.params.id);
    if (item) {
        // Auditoría NoSQL antes de borrar
        await AuditLog.create({ entity: 'Customer', data_snapshot: item.toJSON() });
        await item.destroy();
        res.json({ message: "Cliente eliminado y auditado" });
    }
};
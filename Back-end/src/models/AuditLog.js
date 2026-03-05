import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
    action: { type: String, default: 'DELETE' },
    entity: String, // 'Product' o 'Supplier'
    data_snapshot: Object, // Guardamos el objeto completo antes de borrarlo
    timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('AuditLog', auditLogSchema);
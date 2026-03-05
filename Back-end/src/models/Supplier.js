import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sql.js';

const Supplier = sequelize.define('Supplier', {
    supplier_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    supplier_nit: { type: DataTypes.STRING, unique: true, allowNull: false },
    supplier_name: { type: DataTypes.STRING, allowNull: false },
    supplier_city: { type: DataTypes.STRING }

});

export default Supplier;
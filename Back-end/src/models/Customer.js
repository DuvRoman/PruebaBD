import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sql.js';

const Customer = sequelize.define('Customer', {
    customer_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    customer_name: { type: DataTypes.STRING, allowNull: false },
    customer_email: { type: DataTypes.STRING, unique: true },
    customer_phone: { type: DataTypes.STRING },
    customer_address: { type: DataTypes.TEXT }
});

export default Customer;
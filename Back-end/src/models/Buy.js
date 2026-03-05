import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sql.js';

export const Buy = sequelize.define('Buy', {
    buy_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    unit_value_buy: { type: DataTypes.DECIMAL(10, 2) },
    quantity_buy: { type: DataTypes.INTEGER },
    total_value_buy: { type: DataTypes.DECIMAL(10, 2) }
});

export default Buy;
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sql.js'; 

const Sale = sequelize.define('Sale', {
    sale_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    quantity_sales: { type: DataTypes.INTEGER },
    total_sales: { type: DataTypes.DECIMAL(10, 2) }

});

export default Sale;
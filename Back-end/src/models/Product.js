import { DataTypes } from 'sequelize';
import { sequelize } from '../config/sql.js';

const Product = sequelize.define('Product', {
    product_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    product_name: { type: DataTypes.STRING, allowNull: false, unique: true },
    product_category: { type: DataTypes.STRING, defaultValue: 'Café' },
    unit_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    quantity_stock: { type: DataTypes.INTEGER, defaultValue: 0 }
});


export default Product;
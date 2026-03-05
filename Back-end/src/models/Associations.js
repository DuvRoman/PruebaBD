import Product from './Product.js';
import Customer from './Customer.js';
import Supplier from './Supplier.js';
import  Sale from './Sale.js';
import  Buy  from './Buy.js';

export const setupAssociations = () => {
    // Ventas: Un cliente tiene muchas ventas, un producto está en muchas ventas
    Customer.hasMany(Sale, { foreignKey: 'customer_id' });
    Sale.belongsTo(Customer, { foreignKey: 'customer_id' });

    Product.hasMany(Sale, { foreignKey: 'product_id' });
    Sale.belongsTo(Product, { foreignKey: 'product_id' });

    // Compras: Un proveedor surte muchas compras, un producto se compra muchas veces
    Supplier.hasMany(Buy, { foreignKey: 'supplier_id' });
    Buy.belongsTo(Supplier, { foreignKey: 'supplier_id' });

    Product.hasMany(Buy, { foreignKey: 'product_id' });
    Buy.belongsTo(Product, { foreignKey: 'product_id' });
};
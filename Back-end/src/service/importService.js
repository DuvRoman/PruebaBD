import xlsx from 'xlsx';
import Product from '../models/Product.js';
import Supplier from '../models/Supplier.js';
import ProductDetail from '../models/ProductDetail.js';

export const processCoffeeExcel = async (fileBuffer) => {
    const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    for (const row of data) {
        try {
            
        // A. SQL: Guardar Proveedor (Idempotente)
        const [supplier] = await Supplier.findOrCreate({
            where: { supplier_nit: row.supplier_nit },
            defaults: { supplier_name: row.supplier_name, supplier_city: row.supplier_city }
        });


        // B. SQL: Guardar/Actualizar Producto
        // Usamos el nombre como clave para no duplicar cafés
        const [product] = await Product.findOrCreate({
            where: { product_name: row.product_name },
            defaults: {
                unit_price: row.unit_price,
                quantity_stock: row.quantity_stock,
                product_category: 'Grano/Preparado'
            }
        });

        // C. NoSQL: Inicializar Detalles de Cata en MongoDB
        // Esto cumple con la arquitectura híbrida
        await ProductDetail.findOneAndUpdate(
            { product_name: row.product_name },
            { 
                $setOnInsert: { 
                    tasting_notes: ["Origen único", "Cosecha manual"],
                    roast_level: "Medio" 
                } 
            },
            { upsert: true }
        );

      } catch (error) {
            console.error(`❌ Error en cita ${row.appointment_id}:`, error.message);
        }
    }
    return { success: true, message: "Importación de Café finalizada" };
};


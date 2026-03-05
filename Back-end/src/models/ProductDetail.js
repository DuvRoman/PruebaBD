import mongoose from 'mongoose';

const productDetailSchema = new mongoose.Schema({
    product_name: { type: String, required: true, unique: true },
    tasting_notes: { type: [String] }, // Ej: ["Chocolate", "Nuez"]
    altitude: String,
    roast_level: String,
    specifications: { type: Map, of: String } 
});

export default mongoose.model('ProductDetail', productDetailSchema);
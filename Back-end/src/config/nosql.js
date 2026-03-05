import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectNoSQL = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB conectado (Logs & Specs)');
    } catch (error) {
        console.error('❌ Error MongoDB:', error);
    }
};

export default connectNoSQL;
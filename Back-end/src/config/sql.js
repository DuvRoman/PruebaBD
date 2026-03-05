import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    }
);

export const connectSQL = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL conectado (Café Store)');
    } catch (error) {
        console.error('❌ Error MySQL:', error);
    }
};
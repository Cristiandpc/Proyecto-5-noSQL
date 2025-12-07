const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const dbUrl = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/moviesdb';

        const conn = await mongoose.connect(dbUrl);

        console.log(`Conectado a MongoDB: ${conn.connection.name}`);
    } catch (error) {
        console.error('Error conectando a MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

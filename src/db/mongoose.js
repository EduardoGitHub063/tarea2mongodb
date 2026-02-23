const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Base local mongo llamada "red_bicicletas" (punto 7)
        // SIN las opciones obsoletas
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/red_bicicletas');
        console.log(`MongoDB conectado: ${conn.connection.host}`);
    } catch (error) {
        console.error('Error conectando a MongoDB:', error.message);
        process.exit(1);
    }
};

// Eventos de conexión (opcional pero útil)
mongoose.connection.on('connected', () => {
    console.log('Mongoose conectado a la base red_bicicletas');
});

mongoose.connection.on('error', (err) => {
    console.error('Error de conexión Mongoose:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose desconectado');
});

module.exports = connectDB;
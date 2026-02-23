const express = require('express');
const path = require('path');
// const connectDB = require('./db/mongoose');
const bicicletaRoutes = require('./routes/bicicletaRoutes');
const Bicicleta = require('./models/bicicleta');

const app = express();
const PORT = process.env.PORT || 3000;

// connectDB();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rutas de la API
app.use('/api', bicicletaRoutes);

// Ruta principal (mapa)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Función para inicializar datos de ejemplo si la colección está vacía
const inicializarDatos = async () => {
    // Solo ejecutar si NO estamos en entorno de test
    if (process.env.NODE_ENV !== 'test') {
        try {
            const count = await Bicicleta.countDocuments();
            if (count === 0) {
                console.log('Inicializando bicicletas de ejemplo en MongoDB...');
                const bicicletasEjemplo = [
                    { _id: 1, nombre: 'Bicicleta Roja', color: 'rojo', ubicacion: { lat: 40.416775, lng: -3.703790 }, disponible: true },
                    { _id: 2, nombre: 'Bicicleta Azul', color: 'azul', ubicacion: { lat: 40.417775, lng: -3.702790 }, disponible: true },
                    { _id: 3, nombre: 'Bicicleta Verde', color: 'verde', ubicacion: { lat: 40.415775, lng: -3.704790 }, disponible: true },
                    { _id: 4, nombre: 'Bicicleta Amarilla', color: 'amarillo', ubicacion: { lat: 40.418775, lng: -3.701790 }, disponible: true },
                    { _id: 5, nombre: 'Bicicleta Negra', color: 'negro', ubicacion: { lat: 40.414775, lng: -3.705790 }, disponible: true }
                ];
                await Bicicleta.insertMany(bicicletasEjemplo);
                console.log('Datos de ejemplo insertados');
            }
        } catch (error) {
            console.error('Error inicializando datos:', error);
        }
    }
};

// Iniciar servidor
app.listen(PORT, async () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log('Mensaje de bienvenida a Express: Servidor con MongoDB');
    await inicializarDatos();
});

module.exports = app;
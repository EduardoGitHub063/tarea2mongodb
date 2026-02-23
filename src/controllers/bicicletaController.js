const Bicicleta = require('../models/bicicleta');

// GET /api/bicicletas - Obtener todas
const getAllBicicletas = async (req, res) => {
    try {
        const bicicletas = await Bicicleta.find().sort({ _id: 1 });
        res.json(bicicletas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /api/bicicletas/:id - Obtener por ID
const getBicicletaById = async (req, res) => {
    try {
        const bicicleta = await Bicicleta.findById(req.params.id);
        if (!bicicleta) {
            return res.status(404).json({ error: 'Bicicleta no encontrada' });
        }
        res.json(bicicleta);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST /api/bicicletas - Crear nueva
const createBicicleta = async (req, res) => {
    try {
        const { id, nombre, ubicacion, color, disponible } = req.body;
        
        // Verificar si ya existe
        const existe = await Bicicleta.findById(id);
        if (existe) {
            return res.status(400).json({ error: 'Ya existe una bicicleta con ese ID' });
        }

        const nuevaBicicleta = new Bicicleta({
            _id: id,
            nombre,
            ubicacion,
            color,
            disponible
        });

        await nuevaBicicleta.save();
        res.status(201).json(nuevaBicicleta);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// PUT /api/bicicletas/:id - Actualizar
const updateBicicleta = async (req, res) => {
    try {
        const bicicleta = await Bicicleta.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!bicicleta) {
            return res.status(404).json({ error: 'Bicicleta no encontrada' });
        }
        res.json(bicicleta);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE /api/bicicletas/:id - Eliminar
const deleteBicicleta = async (req, res) => {
    try {
        const bicicleta = await Bicicleta.findByIdAndDelete(req.params.id);
        if (!bicicleta) {
            return res.status(404).json({ error: 'Bicicleta no encontrada' });
        }
        res.json({ message: 'Bicicleta eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllBicicletas,
    getBicicletaById,
    createBicicleta,
    updateBicicleta,
    deleteBicicleta
};
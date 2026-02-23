const mongoose = require('mongoose');

// Definir esquema
const bicicletaSchema = new mongoose.Schema({
    _id: {
        type: Number,
        required: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    ubicacion: {
        lat: {
            type: Number,
            required: true
        },
        lng: {
            type: Number,
            required: true
        }
    },
    color: {
        type: String,
        default: 'desconocido'
    },
    disponible: {
        type: Boolean,
        default: true
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    }
}, {
    // Para que _id se use como id en respuestas JSON
    toJSON: {
        transform: function(doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            return ret;
        }
    }
});

// Crear modelo
const Bicicleta = mongoose.model('Bicicleta', bicicletaSchema);

module.exports = Bicicleta;
const mongoose = require('mongoose');
const { expect } = require('chai');
const Bicicleta = require('../../models/bicicleta');

describe('Modelo Bicicleta - Pruebas de persistencia', function() {
    // Conectar a BD antes de los tests
    before(async function() {
        await mongoose.connect('mongodb://127.0.0.1:27017/red_bicicletas_test');
    });

    // Limpiar colección después de cada test
    afterEach(async function() {
        await Bicicleta.deleteMany({});
    });

    // Desconectar después de todos los tests
    after(async function() {
        await mongoose.connection.close();
    });

    it('Debe crear una bicicleta correctamente', async function() {
        const bicicletaData = {
            _id: 999,
            nombre: 'Bicicleta Test',
            color: 'test',
            ubicacion: { lat: 40.416775, lng: -3.703790 },
            disponible: true
        };

        const bicicleta = new Bicicleta(bicicletaData);
        const saved = await bicicleta.save();

        expect(saved._id).to.equal(999);
        expect(saved.nombre).to.equal('Bicicleta Test');
        expect(saved.ubicacion.lat).to.equal(40.416775);
    });

    it('Debe encontrar una bicicleta por ID', async function() {
        const bicicleta = new Bicicleta({
            _id: 1000,
            nombre: 'Bicicleta Buscar',
            color: 'buscar',
            ubicacion: { lat: 40.416775, lng: -3.703790 }
        });
        await bicicleta.save();

        const encontrada = await Bicicleta.findById(1000);
        expect(encontrada).to.not.be.null;
        expect(encontrada.nombre).to.equal('Bicicleta Buscar');
    });

    it('Debe actualizar una bicicleta', async function() {
        const bicicleta = new Bicicleta({
            _id: 1001,
            nombre: 'Original',
            color: 'original',
            ubicacion: { lat: 40.416775, lng: -3.703790 }
        });
        await bicicleta.save();

        await Bicicleta.findByIdAndUpdate(1001, { nombre: 'Actualizada', color: 'nuevo' });
        const actualizada = await Bicicleta.findById(1001);
        
        expect(actualizada.nombre).to.equal('Actualizada');
        expect(actualizada.color).to.equal('nuevo');
    });

    it('Debe eliminar una bicicleta', async function() {
        const bicicleta = new Bicicleta({
            _id: 1002,
            nombre: 'Eliminar',
            color: 'eliminar',
            ubicacion: { lat: 40.416775, lng: -3.703790 }
        });
        await bicicleta.save();

        await Bicicleta.findByIdAndDelete(1002);
        const eliminada = await Bicicleta.findById(1002);
        
        expect(eliminada).to.be.null;
    });
});
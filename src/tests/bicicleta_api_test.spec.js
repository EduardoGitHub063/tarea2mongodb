const request = require('supertest');
const { expect } = require('chai');
const mongoose = require('mongoose');
const app = require('../app');
const Bicicleta = require('../models/bicicleta');

describe('API de Bicicletas - Pruebas de endpoints', function() {
    this.timeout(10000);

    // Antes de TODOS los tests: conectar a BD de test
    before(async function() {
        await mongoose.connect('mongodb://127.0.0.1:27017/red_bicicletas_test');
        await Bicicleta.deleteMany({});
    });

    // Antes de CADA test: limpiar colección
    beforeEach(async function() {
        await Bicicleta.deleteMany({});
    });

    // Después de TODOS los tests: cerrar conexión
    after(async function() {
        await mongoose.connection.close();
    });

    // Test GET /api/bicicletas
    describe('GET /api/bicicletas', function() {
        it('Debe devolver lista vacía si no hay bicicletas', async function() {
            const response = await request(app)
                .get('/api/bicicletas')
                .expect('Content-Type', /json/)
                .expect(200);

            expect(response.body).to.be.an('array');
            expect(response.body.length).to.equal(0);
        });

        it('Debe devolver todas las bicicletas', async function() {
            await Bicicleta.create([
                { _id: 101, nombre: 'Bici 1', color: 'rojo', ubicacion: { lat: 1, lng: 1 } },
                { _id: 102, nombre: 'Bici 2', color: 'azul', ubicacion: { lat: 2, lng: 2 } }
            ]);

            const response = await request(app)
                .get('/api/bicicletas')
                .expect(200);

            expect(response.body.length).to.equal(2);
            expect(response.body[0].id).to.equal(101);
            expect(response.body[1].id).to.equal(102);
        });
    });

    // Test GET /api/bicicletas/:id
    describe('GET /api/bicicletas/:id', function() {
        it('Debe devolver 404 si la bicicleta no existe', async function() {
            await request(app)
                .get('/api/bicicletas/999')
                .expect(404);
        });

        it('Debe devolver la bicicleta si existe', async function() {
            await Bicicleta.create({
                _id: 123,
                nombre: 'Bicicleta Test',
                color: 'test',
                ubicacion: { lat: 40.416, lng: -3.703 }
            });

            const response = await request(app)
                .get('/api/bicicletas/123')
                .expect(200);

            expect(response.body.id).to.equal(123);
            expect(response.body.nombre).to.equal('Bicicleta Test');
        });
    });

    // Test POST /api/bicicletas
    describe('POST /api/bicicletas', function() {
        it('Debe crear una nueva bicicleta', async function() {
            const nuevaBici = {
                id: 500,
                nombre: 'Nueva Bici',
                color: 'morado',
                ubicacion: {
                    lat: 40.418,
                    lng: -3.702
                },
                disponible: true
            };

            const response = await request(app)
                .post('/api/bicicletas')
                .send(nuevaBici)
                .expect('Content-Type', /json/)
                .expect(201);

            expect(response.body.id).to.equal(500);
            expect(response.body.nombre).to.equal('Nueva Bici');

            const enBD = await Bicicleta.findById(500);
            expect(enBD).to.not.be.null;
        });
    });

    // Test PUT /api/bicicletas/:id
    describe('PUT /api/bicicletas/:id', function() {
        it('Debe actualizar una bicicleta existente', async function() {
            await Bicicleta.create({
                _id: 600,
                nombre: 'Original',
                color: 'original',
                ubicacion: { lat: 1, lng: 1 }
            });

            const response = await request(app)
                .put('/api/bicicletas/600')
                .send({
                    nombre: 'Actualizada',
                    color: 'nuevo',
                    disponible: false
                })
                .expect(200);

            expect(response.body.nombre).to.equal('Actualizada');
            expect(response.body.color).to.equal('nuevo');
        });

        it('Debe devolver 404 al actualizar bicicleta inexistente', async function() {
            await request(app)
                .put('/api/bicicletas/999')
                .send({ nombre: 'Test' })
                .expect(404);
        });
    });

    // Test DELETE /api/bicicletas/:id
    describe('DELETE /api/bicicletas/:id', function() {
        it('Debe eliminar una bicicleta existente', async function() {
            await Bicicleta.create({
                _id: 700,
                nombre: 'Bici a eliminar',
                color: 'eliminar',
                ubicacion: { lat: 1, lng: 1 }
            });

            await request(app)
                .delete('/api/bicicletas/700')
                .expect(200);

            const enBD = await Bicicleta.findById(700);
            expect(enBD).to.be.null;
        });

        it('Debe devolver 404 al eliminar bicicleta inexistente', async function() {
            await request(app)
                .delete('/api/bicicletas/999')
                .expect(404);
        });
    });
});
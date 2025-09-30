const request = require('supertest');
const app = require('../src/app');

describe('API Health Check', () => {
    it('should return health status', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'OK' });
    });
});

describe('Property API', () => {
    it('should add a new property', async () => {
        const newProperty = {
            title: 'Beautiful House',
            description: 'A beautiful house with a garden',
            address: '123 Main St, Anytown, USA',
            price: 300000
        };
        const response = await request(app)
            .post('/api/properties')
            .send(newProperty);
        expect(response.status).toBe(201);
        expect(response.body).toMatchObject(newProperty);
        expect(response.body).toHaveProperty('id');
    });

    it('should retrieve all properties', async () => {
        const response = await request(app).get('/api/properties');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.data)).toBe(true);
        expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should retrieve a property by ID', async () => {
        const response = await request(app).get('/api/properties/1');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
    });

    it('should throw 404 for non-existing property on retrieval', async () => {
        const response = await request(app).get('/api/properties/00');
        expect(response.status).toBe(404);
    });


    it('should update a property by ID', async () => {
        const updatedData = {
            title: 'Updated House Title',
            price: 350000
        };
        const response = await request(app)
            .put('/api/properties/1')
            .send(updatedData);
        expect(response.status).toBe(200);
        expect(response.body).toMatchObject(updatedData);
    });

    it('should throw 404 for non-existing property on update', async () => {
        const updatedData = {
            title: 'Updated House Title',
            price: 350000
        };
        const response = await request(app).put('/api/properties/00').send(updatedData);
        expect(response.status).toBe(404);
    });

    it('should delete a property by ID', async () => {
        const response = await request(app).delete('/api/properties/1');
        expect(response.status).toBe(204);
    });

    it('should throw 404 for non-existing property on deletion', async () => {
        const response = await request(app).delete('/api/properties/00');
        expect(response.status).toBe(404);
    });
});
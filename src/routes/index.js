const express = require('express');
const {HealthController, PropertyController} = require('../controllers');

const setRoutes = (app) => {
    const healthController = new HealthController();
    const propertyController = new PropertyController();

    app.get('/health', healthController.getHealth.bind(healthController));


    apiRouter = express.Router();
    // property routes
    apiRouter.post('/properties', propertyController.addProperty.bind(propertyController));
    apiRouter.get('/properties', propertyController.getProperties.bind(propertyController));
    apiRouter.get('/properties/:id', propertyController.getProperty.bind(propertyController));
    apiRouter.put('/properties/:id', propertyController.updateProperty.bind(propertyController));
    apiRouter.delete('/properties/:id', propertyController.deleteProperty.bind(propertyController));

    app.use('/api', apiRouter);
};

module.exports = setRoutes;
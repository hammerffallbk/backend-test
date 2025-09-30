const MemoryStore = require('../stores/memoryStore.js');
const joi = require('joi');

class PropertyController {
  constructor() {
    this.propertyStore = new MemoryStore();
  }

  getProperties(req, res) {
    const { status, limit = 10, offset = 0 } = req.query;
    if (status) {
      const filteredProperties = Array.from(this.propertyStore.values).filter(item => item.status === status);
      return res.status(200).json({
        data: filteredProperties.slice(parseInt(offset), parseInt(offset) + parseInt(limit)),
        pagination: {
          total: filteredProperties.length,
          hasNext: parseInt(offset) + parseInt(limit) < filteredProperties.length
        }
      });
    }
    const properties = Array.from(this.propertyStore.values);
    res.status(200).json({
      data: properties.slice(parseInt(offset), parseInt(offset) + parseInt(limit)),
      pagination: {
        total: properties.length,
        hasNext: parseInt(offset) + parseInt(limit) < properties.length
      }
    });
  }

  getProperty(req, res) {
    const { id } = req.params;
    const property = Array.from(this.propertyStore.values).find(item => item.id === parseInt(id));
    if (property) {
      res.status(200).json(property);
    } else {
      res.status(404).json({ error: 'Property not found' });
    }
  }

  // Store property after validation
  async addProperty(req, res) {
    try {
      const {value: validData} = insertSchema.validate(req.body);
      const property = await this.propertyStore.add(validData);
      res.status(201).json(property);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async updateProperty(req, res) {
    const { id } = req.params;
    const property = Array.from(this.propertyStore.values).find(item => item.id === parseInt(id));
    if (property) {
      try {
        const {value: validData} = updateSchema.validate(req.body);
        const updatedProperty = await this.propertyStore.update(id, validData);
        res.status(200).json(updatedProperty);
      } catch (err) {
        res.status(400).json({ error: err.message });
      }
    } else {
      res.status(404).json({ error: 'Property not found' });
    }
  }

  async deleteProperty(req, res) {
    const { id } = req.params;
    if (this.propertyStore.delete(id)) {
      res.status(204).json();
    } else {
      res.status(404).json({ error: 'Property not found' });
    }
  }
}

const insertSchema = joi.object({
  title: joi.string().required(),
  description: joi.string().required(),
  address: joi.string().required(),
  price: joi.number().positive().required(),
  status: joi.string().valid('available', 'sold').default('available')
});
const updateSchema = joi.object({
  title: joi.string(),
  description: joi.string(),
  address: joi.string(),
  price: joi.number().positive(),
  status: joi.string().valid('available', 'sold'),
}).min(1);

module.exports = PropertyController;
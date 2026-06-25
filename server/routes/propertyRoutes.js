const express = require('express');
const router = express.Router();
const Property = require('../models/Property');

// GET /api/properties - return all properties (summarized)
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find({}, 'name location price bhk area coverImage');
    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /api/properties/:id - return full property document
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;

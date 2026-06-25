const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// POST /api/enquiries - save enquiry
router.post('/', async (req, res) => {
  try {
    const { propertyId, propertyName, name, phone, email, visitDate, message } = req.body;
    
    const newEnquiry = new Enquiry({
      propertyId,
      propertyName,
      name,
      phone,
      email,
      visitDate,
      message
    });

    await newEnquiry.save();

    res.status(201).json({ success: true, message: 'Enquiry submitted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;

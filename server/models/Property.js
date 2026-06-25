const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  name: String,
  location: String,
  price: String,
  bhk: String,
  area: String,
  possession: String,
  description: String,
  reraNumber: String,
  coverImage: String,
  highlights: [{ icon: String, label: String }],
  gallery: [String],
  floorPlans: [{ type: { type: String }, imageUrl: String, pdfUrl: String }],
  panoramaRooms: [{ eyebrow: String, label: String, tags: [String], imageUrl: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);

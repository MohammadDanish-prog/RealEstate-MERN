const mongoose = require('mongoose');
require('dotenv').config();
const Property = require('./models/Property');
const Enquiry = require('./models/Enquiry');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfect-buildwell';

const panoramaRooms = [
  { eyebrow: 'Entrance', label: 'Grand Foyer', tags: ['Spacious', 'Marble Floors'], imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=2400&q=90' },
  { eyebrow: 'Lounge', label: 'Living Pavilion', tags: ['Natural Light', 'Modern'], imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2400&q=90' },
  { eyebrow: 'Bedroom', label: 'Master Retreat', tags: ['Cozy', 'En-suite'], imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=2400&q=90' },
  { eyebrow: 'Kitchen', label: 'Culinary Studio', tags: ['Island', 'Premium Appliances'], imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=2400&q=90' },
  { eyebrow: 'Outdoors', label: 'Sky Garden', tags: ['Panoramic View', 'Relaxing'], imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2400&q=90' }
];

const highlights = [
  { icon: 'fas fa-swimming-pool', label: 'Infinity Pool' },
  { icon: 'fas fa-dumbbell', label: 'State-of-the-art Gym' },
  { icon: 'fas fa-tree', label: 'Landscaped Gardens' },
  { icon: 'fas fa-shield-alt', label: '24/7 Security' },
  { icon: 'fas fa-parking', label: 'Covered Parking' }
];

const gallery = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
  'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1600&q=80',
  'https://images.unsplash.com/photo-1600566753086-00f18efc2295?w=1600&q=80',
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80'
];

const floorPlans = [
  { type: '2BHK', imageUrl: 'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?w=800&q=80', pdfUrl: '#' },
  { type: '3BHK', imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', pdfUrl: '#' }
];

const properties = [
  {
    name: 'The Azure Heights',
    location: 'Bandra West, Mumbai',
    price: '₹ 5.5 Cr Onwards',
    bhk: '2, 3 BHK',
    area: '850 - 1200 Sq.Ft.',
    possession: 'Dec 2026',
    description: 'Experience unparalleled luxury at The Azure Heights. Overlooking the Arabian Sea, these bespoke residences offer a perfect blend of modern architecture and serene living.',
    reraNumber: 'P518000XXXX1',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80',
    highlights,
    gallery,
    floorPlans,
    panoramaRooms
  },
  {
    name: 'Verdant Enclave',
    location: 'Whitefield, Bangalore',
    price: '₹ 2.8 Cr Onwards',
    bhk: '3, 4 BHK',
    area: '1500 - 2400 Sq.Ft.',
    possession: 'Ready to Move',
    description: 'Nestled in the IT hub of Bangalore, Verdant Enclave offers spacious villas surrounded by lush greenery, ensuring a peaceful retreat from the bustling city.',
    reraNumber: 'PRM/KA/RERA/XXXX/XXXX/PR/XXXX2',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    highlights,
    gallery,
    floorPlans,
    panoramaRooms
  },
  {
    name: 'Skyline Skyline',
    location: 'Gurgaon Sector 42, Delhi NCR',
    price: '₹ 4.2 Cr Onwards',
    bhk: '3 BHK',
    area: '1800 - 2100 Sq.Ft.',
    possession: 'March 2025',
    description: 'Skyline Skyline redefines urban living with smart home features, spectacular city views, and amenities that cater to your every lifestyle need.',
    reraNumber: 'HRERA-PKL-XXXX-3',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=80',
    highlights,
    gallery,
    floorPlans,
    panoramaRooms
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Property.deleteMany({});
    await Enquiry.deleteMany({});
    console.log('Cleared existing data.');

    // Insert new data
    await Property.insertMany(properties);
    console.log('Successfully seeded properties.');

    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();

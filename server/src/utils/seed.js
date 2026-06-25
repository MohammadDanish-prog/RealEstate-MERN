import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "../config/db.js";
import Admin from "../models/Admin.js";
import Property from "../models/Property.js";
import slugify from "slugify";

const run = async () => {
  await connectDB();

  // 1. Create first superadmin if none exists
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    const admin = await Admin.create({
      name: "Perfect Buildwell Admin",
      email: "admin@perfectbuildwell.com",
      password: "ChangeMe@123",
      role: "superadmin",
    });
    console.log(`Created superadmin: ${admin.email} / password: ChangeMe@123 (change this immediately)`);
  } else {
    console.log("Admin already exists, skipping admin creation.");
  }

  // 2. Seed one sample property if none exists
  const propCount = await Property.countDocuments();
  if (propCount === 0) {
    const title = "Prestige Heights — 2BHK Flat";
    await Property.create({
      title,
      slug: slugify(title, { lower: true, strict: true }),
      propertyType: "Residential Flat",
      listingType: "Sale",
      status: "Published",
      tag: "Featured",
      verified: true,
      possessionStatus: "Ready to Move",
      locality: "Whitefield",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560066",
      price: 8900000,
      pricePerSqft: 8090,
      negotiable: true,
      maintenancePerMonth: 3500,
      bedrooms: 2,
      bathrooms: 2,
      areaSqft: 1100,
      carpetAreaSqft: 1100,
      parking: 1,
      floorNumber: "12th of 24",
      facing: "East",
      ageOfPropertyYears: 2,
      towerBlock: "Tower B",
      description:
        "A thoughtfully designed 2BHK residential flat located on the 12th floor of Tower B, offering sweeping city views, premium finishes, and a fully loaded amenities complex.",
      highlights: ["2 Bedrooms", "2 Bathrooms", "1,100 sq.ft", "1 Car Parking", "12th Floor", "East Facing"],
      amenities: [
        "Gymnasium",
        "Swimming Pool",
        "24/7 Security",
        "High-Speed WiFi",
        "Landscaped Garden",
        "Clubhouse & Café",
        "Children's Play Area",
        "Power Backup",
      ],
      floorPlans: [
        {
          type: "2BHK",
          areaSqft: 1100,
          totalCarpetAreaSqft: 1100,
          scaleNote: "1cm = 4ft",
          rooms: [
            { label: "Living Room", size: "14' x 18'", areaSqft: 252 },
            { label: "Master Bedroom", size: "12' x 14'", areaSqft: 168 },
            { label: "Bedroom 2", size: "10' x 12'", areaSqft: 120 },
            { label: "Kitchen", size: "8' x 10'", areaSqft: 80 },
            { label: "Bathrooms (x2)", size: "5' x 8'", areaSqft: 80 },
            { label: "Balcony", size: "4' x 12'", areaSqft: 48 },
          ],
        },
      ],
      threeDModel: { enabled: false, status: "Coming Soon" },
      advisor: {
        name: "Rajesh Kumar",
        role: "Senior Property Advisor",
        rating: 4.9,
        reviewCount: 127,
        phone: "+919999999999",
        whatsapp: "+919999999999",
      },
      seo: {
        metaTitle: "Prestige Heights 2BHK Flat for Sale in Whitefield, Bangalore | Perfect Buildwell",
        metaDescription:
          "Ready-to-move 2BHK flat in Whitefield, Bangalore. 1,100 sq.ft, East facing, verified listing. View brochure and floor plan on Perfect Buildwell.",
        keywords: ["2BHK Whitefield", "flats in Bangalore", "Prestige Heights"],
      },
    });
    console.log("Seeded sample property: Prestige Heights — 2BHK Flat");
  } else {
    console.log("Properties already exist, skipping property seed.");
  }

  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    message: { type: String },
    source: { type: String, default: "website" }, // e.g. "property_callback", "homepage_cta", "contact_page"
    property: { type: mongoose.Schema.Types.ObjectId, ref: "Property" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Closed", "Lost"],
      default: "New",
    },
  },
  { timestamps: true }
);

const Lead = mongoose.model("Lead", leadSchema);
export default Lead;

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { propertyApi, uploadApi } from "../api/services.js";

const TYPES = [
  "Residential Flat", "Luxury Apartment", "Villa", "Residential Plot",
  "Agricultural Land", "Commercial", "Industrial", "Investment Opportunity",
];

const emptyForm = {
  title: "", propertyType: TYPES[0], listingType: "Sale", status: "Draft",
  tag: "", verified: false, possessionStatus: "Ready to Move",
  address: "", locality: "", city: "", state: "", pincode: "",
  price: "", priceDisplay: "", pricePerSqft: "", negotiable: false, maintenancePerMonth: "",
  bedrooms: "", bathrooms: "", areaSqft: "", carpetAreaSqft: "", parking: "",
  floorNumber: "", facing: "", ageOfPropertyYears: "", towerBlock: "",
  description: "", highlights: [], amenities: [],
  coverImage: "", images: [], brochureFile: "", brochureFileSizeLabel: "",
  floorPlans: [],
  threeDModel: { enabled: false, status: "Coming Soon", modelUrl: "", previewImage: "" },
  advisor: { name: "", role: "Senior Property Advisor", photo: "", rating: 4.8, reviewCount: 0, phone: "", whatsapp: "" },
  seo: { metaTitle: "", metaDescription: "", keywords: [], canonicalUrl: "", ogImage: "", noindex: false },
};

const TextInput = ({ label, ...props }) => (
  <label className="block text-sm mb-3">
    <span className="block text-gray-600 mb-1">{label}</span>
    <input {...props} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
  </label>
);

const TextArea = ({ label, ...props }) => (
  <label className="block text-sm mb-3">
    <span className="block text-gray-600 mb-1">{label}</span>
    <textarea {...props} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
  </label>
);

const Select = ({ label, children, ...props }) => (
  <label className="block text-sm mb-3">
    <span className="block text-gray-600 mb-1">{label}</span>
    <select {...props} className="w-full border border-gray-300 rounded-lg px-3 py-2">
      {children}
    </select>
  </label>
);

export default function AdminPropertyForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  useEffect(() => {
    if (isEdit) {
      propertyApi.getById(id).then((res) => {
        const data = res.data.data;
        setForm({ ...emptyForm, ...data });
      });
    }
  }, [id, isEdit]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setNested = (parent, key, value) =>
    setForm((f) => ({ ...f, [parent]: { ...f[parent], [key]: value } }));

  const setListField = (key, str) =>
    set(key, str.split(",").map((s) => s.trim()).filter(Boolean));

  const handleCoverUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const { data } = await uploadApi.image(file);
      set("coverImage", data.url);
    } finally {
      setUploadingCover(false);
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploadingGallery(true);
    try {
      const { data } = await uploadApi.images(files);
      set("images", [...form.images, ...data.files.map((f) => f.url)]);
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleDocUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingDoc(true);
    try {
      const { data } = await uploadApi.document(file);
      set("brochureFile", data.url);
      set("brochureFileSizeLabel", data.sizeLabel);
    } finally {
      setUploadingDoc(false);
    }
  };

  // --- Floor plan management ---
  const addFloorPlan = () =>
    set("floorPlans", [...form.floorPlans, { type: "1BHK", areaSqft: 0, totalCarpetAreaSqft: 0, scaleNote: "", planImage: "", rooms: [] }]);

  const updateFloorPlan = (idx, key, value) => {
    const next = [...form.floorPlans];
    next[idx] = { ...next[idx], [key]: value };
    set("floorPlans", next);
  };

  const removeFloorPlan = (idx) => set("floorPlans", form.floorPlans.filter((_, i) => i !== idx));

  const addRoom = (fpIdx) => {
    const next = [...form.floorPlans];
    next[fpIdx].rooms = [...(next[fpIdx].rooms || []), { label: "", size: "", areaSqft: 0 }];
    set("floorPlans", next);
  };

  const updateRoom = (fpIdx, roomIdx, key, value) => {
    const next = [...form.floorPlans];
    next[fpIdx].rooms[roomIdx][key] = value;
    set("floorPlans", next);
  };

  const removeRoom = (fpIdx, roomIdx) => {
    const next = [...form.floorPlans];
    next[fpIdx].rooms = next[fpIdx].rooms.filter((_, i) => i !== roomIdx);
    set("floorPlans", next);
  };

  const handleFloorPlanImage = async (fpIdx, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { data } = await uploadApi.image(file);
    updateFloorPlan(fpIdx, "planImage", data.url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price) || 0,
        pricePerSqft: form.pricePerSqft ? Number(form.pricePerSqft) : undefined,
        maintenancePerMonth: form.maintenancePerMonth ? Number(form.maintenancePerMonth) : undefined,
        bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
        areaSqft: form.areaSqft ? Number(form.areaSqft) : undefined,
        carpetAreaSqft: form.carpetAreaSqft ? Number(form.carpetAreaSqft) : undefined,
        parking: form.parking ? Number(form.parking) : 0,
        ageOfPropertyYears: form.ageOfPropertyYears ? Number(form.ageOfPropertyYears) : undefined,
      };
      delete payload._id;
      delete payload.slug;
      delete payload.createdAt;
      delete payload.updatedAt;
      delete payload.__v;

      if (isEdit) {
        await propertyApi.update(id, payload);
      } else {
        await propertyApi.create(payload);
      }
      navigate("/admin/properties");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save property");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{isEdit ? "Edit Property" : "Add Property"}</h1>
        <button disabled={saving} type="submit" className="btn-primary px-5 py-2">
          {saving ? "Saving..." : "Save Property"}
        </button>
      </div>

      {/* Basics */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Basics</h2>
        <TextInput label="Title" required value={form.title} onChange={(e) => set("title", e.target.value)} />
        <div className="grid grid-cols-2 gap-4">
          <Select label="Property Type" value={form.propertyType} onChange={(e) => set("propertyType", e.target.value)}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </Select>
          <Select label="Listing Type" value={form.listingType} onChange={(e) => set("listingType", e.target.value)}>
            <option>Sale</option><option>Rent</option>
          </Select>
          <Select label="Status" value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option>Draft</option><option>Published</option><option>Archived</option>
          </Select>
          <Select label="Tag" value={form.tag} onChange={(e) => set("tag", e.target.value)}>
            <option value="">None</option><option>Featured</option><option>New Launch</option><option>Hot Deal</option>
          </Select>
          <Select label="Possession Status" value={form.possessionStatus} onChange={(e) => set("possessionStatus", e.target.value)}>
            <option>Ready to Move</option><option>Under Construction</option><option>New Launch</option>
          </Select>
          <label className="flex items-center gap-2 text-sm mt-6">
            <input type="checkbox" checked={form.verified} onChange={(e) => set("verified", e.target.checked)} />
            Verified listing
          </label>
        </div>
      </section>

      {/* Location */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Location</h2>
        <TextInput label="Address" value={form.address} onChange={(e) => set("address", e.target.value)} />
        <div className="grid grid-cols-2 gap-4">
          <TextInput label="Locality" required value={form.locality} onChange={(e) => set("locality", e.target.value)} />
          <TextInput label="City" required value={form.city} onChange={(e) => set("city", e.target.value)} />
          <TextInput label="State" value={form.state} onChange={(e) => set("state", e.target.value)} />
          <TextInput label="Pincode" value={form.pincode} onChange={(e) => set("pincode", e.target.value)} />
        </div>
      </section>

      {/* Pricing */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Pricing</h2>
        <div className="grid grid-cols-2 gap-4">
          <TextInput label="Price (₹, raw number)" type="number" required value={form.price} onChange={(e) => set("price", e.target.value)} />
          <TextInput label="Price Display Override (optional, e.g. ₹89 L)" value={form.priceDisplay} onChange={(e) => set("priceDisplay", e.target.value)} />
          <TextInput label="Price per sq.ft" type="number" value={form.pricePerSqft} onChange={(e) => set("pricePerSqft", e.target.value)} />
          <TextInput label="Maintenance per month (₹)" type="number" value={form.maintenancePerMonth} onChange={(e) => set("maintenancePerMonth", e.target.value)} />
          <label className="flex items-center gap-2 text-sm mt-6">
            <input type="checkbox" checked={form.negotiable} onChange={(e) => set("negotiable", e.target.checked)} />
            Negotiable
          </label>
        </div>
      </section>

      {/* Specs */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Specifications</h2>
        <div className="grid grid-cols-3 gap-4">
          <TextInput label="Bedrooms" type="number" value={form.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} />
          <TextInput label="Bathrooms" type="number" value={form.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} />
          <TextInput label="Area (sq.ft)" type="number" value={form.areaSqft} onChange={(e) => set("areaSqft", e.target.value)} />
          <TextInput label="Carpet Area (sq.ft)" type="number" value={form.carpetAreaSqft} onChange={(e) => set("carpetAreaSqft", e.target.value)} />
          <TextInput label="Parking spots" type="number" value={form.parking} onChange={(e) => set("parking", e.target.value)} />
          <TextInput label="Floor (e.g. 12th of 24)" value={form.floorNumber} onChange={(e) => set("floorNumber", e.target.value)} />
          <TextInput label="Facing" value={form.facing} onChange={(e) => set("facing", e.target.value)} />
          <TextInput label="Age of Property (years)" type="number" value={form.ageOfPropertyYears} onChange={(e) => set("ageOfPropertyYears", e.target.value)} />
          <TextInput label="Tower / Block" value={form.towerBlock} onChange={(e) => set("towerBlock", e.target.value)} />
        </div>
      </section>

      {/* Content */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Content</h2>
        <TextArea label="Description" rows={5} value={form.description} onChange={(e) => set("description", e.target.value)} />
        <TextInput label="Highlights (comma separated)" value={form.highlights.join(", ")} onChange={(e) => setListField("highlights", e.target.value)} />
        <TextInput label="Amenities (comma separated)" value={form.amenities.join(", ")} onChange={(e) => setListField("amenities", e.target.value)} />
      </section>

      {/* Media */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Media</h2>

        <label className="block text-sm mb-4">
          <span className="block text-gray-600 mb-1">Cover Image</span>
          <input type="file" accept="image/*" onChange={handleCoverUpload} />
          {uploadingCover && <p className="text-xs text-gray-500">Uploading...</p>}
          {form.coverImage && <img src={form.coverImage} alt="cover" className="mt-2 h-32 rounded-lg object-cover" />}
        </label>

        <label className="block text-sm mb-4">
          <span className="block text-gray-600 mb-1">Gallery Images</span>
          <input type="file" accept="image/*" multiple onChange={handleGalleryUpload} />
          {uploadingGallery && <p className="text-xs text-gray-500">Uploading...</p>}
          <div className="flex gap-2 mt-2 flex-wrap">
            {form.images.map((img, i) => (
              <div key={i} className="relative">
                <img src={img} alt="" className="h-20 w-20 object-cover rounded-lg" />
                <button type="button" onClick={() => set("images", form.images.filter((_, idx) => idx !== i))} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs">
                  ×
                </button>
              </div>
            ))}
          </div>
        </label>

        <label className="block text-sm">
          <span className="block text-gray-600 mb-1">Brochure PDF</span>
          <input type="file" accept="application/pdf" onChange={handleDocUpload} />
          {uploadingDoc && <p className="text-xs text-gray-500">Uploading...</p>}
          {form.brochureFile && <p className="text-xs text-brand-700 mt-1">Uploaded ({form.brochureFileSizeLabel})</p>}
        </label>
      </section>

      {/* Floor Plans */}
      <section className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Floor Plans</h2>
          <button type="button" onClick={addFloorPlan} className="btn-outline px-3 py-1.5 text-sm">+ Add Configuration</button>
        </div>
        {form.floorPlans.map((fp, idx) => (
          <div key={idx} className="border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex justify-between mb-2">
              <span className="font-medium text-sm">Configuration {idx + 1}</span>
              <button type="button" onClick={() => removeFloorPlan(idx)} className="text-red-600 text-sm">Remove</button>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-2">
              <TextInput label="Type (e.g. 2BHK)" value={fp.type} onChange={(e) => updateFloorPlan(idx, "type", e.target.value)} />
              <TextInput label="Area sq.ft" type="number" value={fp.areaSqft} onChange={(e) => updateFloorPlan(idx, "areaSqft", Number(e.target.value))} />
              <TextInput label="Total Carpet Area sq.ft" type="number" value={fp.totalCarpetAreaSqft} onChange={(e) => updateFloorPlan(idx, "totalCarpetAreaSqft", Number(e.target.value))} />
            </div>
            <TextInput label="Scale note (e.g. 1cm = 4ft)" value={fp.scaleNote} onChange={(e) => updateFloorPlan(idx, "scaleNote", e.target.value)} />
            <label className="block text-sm mb-3">
              <span className="block text-gray-600 mb-1">Floor Plan Image</span>
              <input type="file" accept="image/*" onChange={(e) => handleFloorPlanImage(idx, e)} />
              {fp.planImage && <img src={fp.planImage} alt="" className="mt-2 h-24 rounded-lg" />}
            </label>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Room Dimensions</span>
              <button type="button" onClick={() => addRoom(idx)} className="text-brand-700 text-xs">+ Add Room</button>
            </div>
            {(fp.rooms || []).map((room, rIdx) => (
              <div key={rIdx} className="grid grid-cols-4 gap-2 mb-2">
                <input placeholder="Label" value={room.label} onChange={(e) => updateRoom(idx, rIdx, "label", e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1 text-sm" />
                <input placeholder="Size e.g. 14' x 18'" value={room.size} onChange={(e) => updateRoom(idx, rIdx, "size", e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1 text-sm" />
                <input placeholder="Area sq.ft" type="number" value={room.areaSqft} onChange={(e) => updateRoom(idx, rIdx, "areaSqft", Number(e.target.value))} className="border border-gray-300 rounded-lg px-2 py-1 text-sm" />
                <button type="button" onClick={() => removeRoom(idx, rIdx)} className="text-red-600 text-xs">Remove</button>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* 3D Model */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">3D Model</h2>
        <label className="flex items-center gap-2 text-sm mb-3">
          <input type="checkbox" checked={form.threeDModel.enabled} onChange={(e) => setNested("threeDModel", "enabled", e.target.checked)} />
          Enable 3D model for this property
        </label>
        <Select label="Status" value={form.threeDModel.status} onChange={(e) => setNested("threeDModel", "status", e.target.value)}>
          <option>Coming Soon</option><option>Live</option>
        </Select>
        {form.threeDModel.status === "Live" && (
          <TextInput label="Model URL (glb/gltf or embed link)" value={form.threeDModel.modelUrl} onChange={(e) => setNested("threeDModel", "modelUrl", e.target.value)} />
        )}
      </section>

      {/* Advisor */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">Dedicated Advisor</h2>
        <div className="grid grid-cols-2 gap-4">
          <TextInput label="Name" value={form.advisor.name} onChange={(e) => setNested("advisor", "name", e.target.value)} />
          <TextInput label="Role" value={form.advisor.role} onChange={(e) => setNested("advisor", "role", e.target.value)} />
          <TextInput label="Phone (with country code)" value={form.advisor.phone} onChange={(e) => setNested("advisor", "phone", e.target.value)} />
          <TextInput label="WhatsApp (with country code)" value={form.advisor.whatsapp} onChange={(e) => setNested("advisor", "whatsapp", e.target.value)} />
          <TextInput label="Rating" type="number" step="0.1" value={form.advisor.rating} onChange={(e) => setNested("advisor", "rating", Number(e.target.value))} />
          <TextInput label="Review Count" type="number" value={form.advisor.reviewCount} onChange={(e) => setNested("advisor", "reviewCount", Number(e.target.value))} />
        </div>
      </section>

      {/* SEO */}
      <section className="card p-6 mb-6">
        <h2 className="font-semibold mb-4">SEO Settings</h2>
        <TextInput label="Meta Title" value={form.seo.metaTitle} onChange={(e) => setNested("seo", "metaTitle", e.target.value)} />
        <TextArea label="Meta Description" rows={3} value={form.seo.metaDescription} onChange={(e) => setNested("seo", "metaDescription", e.target.value)} />
        <TextInput label="Keywords (comma separated)" value={(form.seo.keywords || []).join(", ")} onChange={(e) => setNested("seo", "keywords", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
        <TextInput label="Canonical URL Override" value={form.seo.canonicalUrl} onChange={(e) => setNested("seo", "canonicalUrl", e.target.value)} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.seo.noindex} onChange={(e) => setNested("seo", "noindex", e.target.checked)} />
          Hide from search engines (noindex)
        </label>
      </section>

      <button disabled={saving} type="submit" className="btn-primary px-5 py-3 w-full">
        {saving ? "Saving..." : "Save Property"}
      </button>
    </form>
  );
}

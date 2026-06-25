import api from "./axios.js";

export const propertyApi = {
  list: (params) => api.get("/properties", { params }),
  getBySlug: (slug) => api.get(`/properties/${slug}`),
  getById: (id) => api.get(`/properties/id/${id}`),
  create: (data) => api.post("/properties", data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  updateStatus: (id, status) => api.patch(`/properties/${id}/status`, { status }),
  remove: (id) => api.delete(`/properties/${id}`),
  cities: () => api.get("/properties/meta/cities"),
  stats: () => api.get("/properties/admin/stats"),
};

export const leadApi = {
  create: (data) => api.post("/leads", data),
  list: (params) => api.get("/leads", { params }),
  updateStatus: (id, status) => api.patch(`/leads/${id}`, { status }),
  remove: (id) => api.delete(`/leads/${id}`),
};

export const uploadApi = {
  image: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return api.post("/uploads/image", fd, { headers: { "Content-Type": "multipart/form-data" } });
  },
  images: (files) => {
    const fd = new FormData();
    files.forEach((f) => fd.append("files", f));
    return api.post("/uploads/images", fd, { headers: { "Content-Type": "multipart/form-data" } });
  },
  document: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return api.post("/uploads/document", fd, { headers: { "Content-Type": "multipart/form-data" } });
  },
};

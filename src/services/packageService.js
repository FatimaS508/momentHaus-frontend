
import api from "./api";

// Get all packages (Admin)
export const getAllPackages = async () => {
  const response = await api.get("/packages");
  return response.data;
};

// Create package
export const createPackage = async (packageData) => {
  const response = await api.post("/packages", packageData);
  return response.data;
};

// Update package
export const updatePackage = async (id, packageData) => {
  const response = await api.put(`/packages/${id}`, packageData);
  return response.data;
};

// Activate / Deactivate package
export const togglePackageStatus = async (id) => {
  const response = await api.patch(`/packages/${id}/status`);
  return response.data;
};

export const getActivePackages = async () => {
  const response = await api.get("/packages/active");
  return response.data;
};
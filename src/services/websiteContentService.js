
import api from "./api";

// Get website content
export const getWebsiteContent = async () => {
  const response = await api.get("/website-content");
  return response.data;
};

// Update website content
export const updateWebsiteContent = async (contentData) => {
  const response = await api.put("/website-content", contentData);
  return response.data;
};

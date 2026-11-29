
import api from "./api";

// Get all events (including drafts)
export const getAllEvents = async () => {
  const response = await api.get("/public-events");
  return response.data;
};

// Create a new event (draft or published)
export const createEvent = async (eventData) => {
  const response = await api.post("/public-events", eventData);
  return response.data;
};

// Get one event by ID
export const getEventById = async (id) => {
  const response = await api.get(`/public-events/${id}`);
  return response.data;
};

// Update event details
export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/public-events/${id}`, eventData);
  return response.data;
};

// Publish or unpublish an event
export const toggleEventPublish = async (id) => {
  const response = await api.patch(`/public-events/${id}/publish`);
  return response.data;
};

// Delete an event
export const deleteEvent = async (id) => {
  const response = await api.delete(`/public-events/${id}`);
  return response.data;
};


export const uploadEventImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const response = await api.post("/upload", formData);

  return response.data;
};

export const getAdminEventById = async (id) => {
  const response = await api.get(`/public-events/${id}/admin`);
  return response.data;
};
export const getPublicEventById = async (id) => {
  const response = await api.get(`/public-events/${id}`);
  return response.data;
};
export const getPublishedEvents = async () => {
  const response = await api.get("/public-events/published");
  return response.data;
};
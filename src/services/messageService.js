
import api from "./api";

// Get all messages
export const getAllMessages = async () => {
  const response = await api.get("/contact-messages");
  return response.data;
};

// Get one message
export const getMessageById = async (id) => {
  const response = await api.get(`/contact-messages/${id}`);
  return response.data;
};

// Update message status
export const updateMessageStatus = async (id, status) => {
  const response = await api.patch(`/contact-messages/${id}/status`, {
    status,
  });
  return response.data;
};

// Delete message
export const deleteMessage = async (id) => {
  const response = await api.delete(`/contact-messages/${id}`);
  return response.data;
};
export const submitContactMessage = async (messageData) => {
  const response = await api.post("/contact-messages", messageData);
  return response.data;
};

import api from "./api";

export const getBookings = async () => {
  const response = await api.get("/bookings");
  return response.data;
};
// Create a booking request (Public)
export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings", bookingData);
  return response.data;
};
// Get a single booking by ID
export const getBookingById = async (id) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

// Update booking status
export const updateBookingStatus = async (id, status) => {
  const response = await api.patch(`/bookings/${id}/status`, {
    status,
  });
  return response.data;
};

// Save manager-approved booking details
export const updateConfirmedDetails = async (
  id,
  eventDates,
  finalPrice
) => {
  const response = await api.patch(
    `/bookings/${id}/confirmed-details`,
    {
      eventDates,
      finalPrice,
    }
  );

  return response.data;
};

// Add an internal note
export const addInternalNote = async (id, message) => {
  const response = await api.post(`/bookings/${id}/notes`, {
    message,
  });

  return response.data;
};
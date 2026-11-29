
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router";
import {
  getBookings,
  updateBookingStatus,
  updateConfirmedDetails,
} from "../../services/bookingService";
import "./Bookings.css";

const STATUSES = ["Pending", "Confirmed", "Rejected", "Completed"];

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Bahrain",
  });
};

const formatInputDate = (date) => {
  if (!date) return "";

  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}/.test(date)) {
    return date.slice(0, 10);
  }

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toISOString().slice(0, 10);
};

const formatPrice = (amount) => {
  if (typeof amount !== "number") return "Not specified";
  return `BHD ${amount.toFixed(3)}`;
};

const formatDuration = (hours) => {
  const minutes = Math.round(Number(hours || 0) * 60);
  const wholeHours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (!wholeHours) return `${remainingMinutes} min`;
  if (!remainingMinutes) return `${wholeHours} hr`;

  return `${wholeHours} hr ${remainingMinutes} min`;
};

// Calculate end time using the package's included hours + extra hours
const calculateEndTime = (startTime, includedHours, additionalHours) => {
  if (!startTime) return "";

  const [hours, minutes] = startTime.split(":").map(Number);

  const totalMinutes =
    hours * 60 +
    minutes +
    (Number(includedHours || 0) + Number(additionalHours || 0)) * 60;

  const result = Math.round(totalMinutes) % (24 * 60);

  const endHours = Math.floor(result / 60);
  const endMinutes = result % 60;

  return `${String(endHours).padStart(2, "0")}:${String(
    endMinutes
  ).padStart(2, "0")}`;
};

const Bookings = () => {
  const location = useLocation();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState(() => {
    const status = new URLSearchParams(location.search).get("status");
    return STATUSES.includes(status) ? status : "All";
  });

  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [agreedDates, setAgreedDates] = useState([]);
  const [finalPrice, setFinalPrice] = useState("");

  const [detailsSaved, setDetailsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedBooking = bookings.find(
    (booking) => booking._id === selectedBookingId
  );

  // Fetch all bookings
  const loadBookings = async () => {
    const firstResponse = await getBookings({
      page: 1,
      limit: 50,
    });

    let allBookings = firstResponse.bookings || [];
    const totalPages = firstResponse.totalPages || 1;

    for (let page = 2; page <= totalPages; page++) {
      const response = await getBookings({
        page,
        limit: 50,
      });

      allBookings = [
        ...allBookings,
        ...(response.bookings || []),
      ];
    }

    setBookings(allBookings);
    return allBookings;
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");
        await loadBookings();
      } catch (err) {
        console.error("Fetch bookings error:", err);
        setError("Unable to load bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  useEffect(() => {
    const status = new URLSearchParams(location.search).get("status");

    setStatusFilter(STATUSES.includes(status) ? status : "All");
    setSelectedBookingId(null);
  }, [location.search]);

  // Prepare the manager's editable fields when opening a booking
  useEffect(() => {
    if (!selectedBooking) {
      setAgreedDates([]);
      setFinalPrice("");
      setDetailsSaved(false);
      return;
    }

    const requestedDates =
      selectedBooking.requestedDetails?.eventDetails?.eventDates || [];

    const savedDetails = selectedBooking.confirmedDetails;

    const datesToUse =
      savedDetails?.eventDates?.length > 0
        ? savedDetails.eventDates
        : requestedDates;

    setAgreedDates(
      datesToUse.map((date) => ({
        eventDate: formatInputDate(date.eventDate),
        photographyStartTime: date.photographyStartTime || "09:00",
        additionalHours: Number(date.additionalHours || 0),
      }))
    );

    setFinalPrice(
      savedDetails?.finalPrice !== undefined &&
      savedDetails?.finalPrice !== null
        ? String(savedDetails.finalPrice)
        : String(
            selectedBooking.requestedDetails?.estimatedTotal ?? ""
          )
    );

    setDetailsSaved(
      Boolean(
        savedDetails?.eventDates?.length &&
        typeof savedDetails.finalPrice === "number"
      )
    );

    setError("");
    setSuccess("");
  }, [selectedBookingId]);

  // Search and filter
  const filteredBookings = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const customer = booking.requestedDetails?.customerDetails || {};
      const event = booking.requestedDetails?.eventDetails || {};

      const customerName =
        `${customer.firstName || ""} ${customer.lastName || ""}`;

      const searchableFields = [
        booking.bookingNo,
        customerName,
        customer.whatsappNumber,
        customer.phoneNumber,
        customer.email,
        event.eventType,
        event.eventTitle,
        event.venueName,
        booking.packageSnapshot?.name,
      ];

      const matchesSearch =
        !searchValue ||
        searchableFields.some((field) =>
          String(field || "").toLowerCase().includes(searchValue)
        );

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  // Update a date field
  const updateDateField = (index, field, value) => {
    setAgreedDates((previous) =>
      previous.map((date, i) =>
        i === index ? { ...date, [field]: value } : date
      )
    );

    setDetailsSaved(false);
    setSuccess("");
    setError("");
  };

  const addEventDate = () => {
    setAgreedDates((previous) => [
      ...previous,
      {
        eventDate: "",
        photographyStartTime: "09:00",
        additionalHours: 0,
      },
    ]);

    setDetailsSaved(false);
  };

  const removeEventDate = (index) => {
    setAgreedDates((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setDetailsSaved(false);
  };

  // Save agreed schedule and final price
  const handleSaveDetails = async () => {
    if (!selectedBooking) return;

    try {
      setError("");
      setSuccess("");

      if (!agreedDates.length) {
        setError("At least one event date is required.");
        return;
      }

      if (
        agreedDates.some(
          (date) =>
            !date.eventDate ||
            !date.photographyStartTime
        )
      ) {
        setError("Please complete all event dates and start times.");
        return;
      }

      if (
        agreedDates.some(
          (date) =>
            date.additionalHours < 0 ||
            date.additionalHours > 2 ||
            date.additionalHours % 0.5 !== 0
        )
      ) {
        setError("Additional hours must be between 0 and 2 hours in 30-minute increments.");
        return;
      }

      const parsedPrice = Number(finalPrice);

      if (
        finalPrice.trim() === "" ||
        !Number.isFinite(parsedPrice) ||
        parsedPrice < 0 ||
        !/^\d+(\.\d{1,3})?$/.test(finalPrice)
      ) {
        setError("Enter a valid final price with up to 3 decimal places.");
        return;
      }

      const includedHours = Number(
        selectedBooking.packageSnapshot?.includedHours || 0
      );

      // IMPORTANT: Include photographyEndTime because the Mongoose
      // eventDateSchema requires it.
      const dates = agreedDates.map((date) => ({
        eventDate: date.eventDate,
        photographyStartTime: date.photographyStartTime,
        photographyEndTime: calculateEndTime(
          date.photographyStartTime,
          includedHours,
          date.additionalHours
        ),
        additionalHours: Number(date.additionalHours),
      }));

      setSaving(true);

      await updateConfirmedDetails(
        selectedBooking._id,
        dates,
        parsedPrice
      );

      // Refresh data from MongoDB after saving
      await loadBookings();

      setDetailsSaved(true);
      setSuccess("Agreed booking details saved successfully.");
    } catch (err) {
      console.error("Save booking details error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to save agreed booking details."
      );
    } finally {
      setSaving(false);
    }
  };

  // Change booking status
  const handleStatusChange = async (status) => {
    if (!selectedBooking) return;

    try {
      setError("");
      setSuccess("");
      setActionLoading(true);

      await updateBookingStatus(selectedBooking._id, status);

      await loadBookings();

      setSuccess(`Booking ${status.toLowerCase()} successfully.`);
    } catch (err) {
      console.error("Booking status error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to update booking status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const toggleBooking = (booking) => {
    if (selectedBookingId === booking._id) {
      setSelectedBookingId(null);
      return;
    }

    setSelectedBookingId(booking._id);
  };

  return (
    <div className="bookings-page">

      <div className="bookings-heading">
        <div>
          <span className="bookings-eyebrow">MOMENT HAUS</span>
          <h1>All Bookings</h1>
          <p>Manage customer requests, schedules and confirmations.</p>
        </div>
      </div>

      <div className="bookings-toolbar">
        <input
          type="text"
          placeholder="Search by booking number, customer, phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedBookingId(null);
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setSelectedBookingId(null);
          }}
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <section className="booking-list">
        <div className="booking-list-heading">
          <h2>Customer Requests</h2>
          {!loading && (
            <span>{filteredBookings.length} bookings</span>
          )}
        </div>

        {loading ? (
          <p className="no-bookings">Loading bookings...</p>
        ) : error && bookings.length === 0 ? (
          <p className="no-bookings">{error}</p>
        ) : filteredBookings.length === 0 ? (
          <p className="no-bookings">No bookings found.</p>
        ) : (
          filteredBookings.map((booking) => {
            const customer =
              booking.requestedDetails?.customerDetails || {};

            const event =
              booking.requestedDetails?.eventDetails || {};

            const customerName =
              `${customer.firstName || ""} ${customer.lastName || ""}`.trim();

            const isSelected = selectedBookingId === booking._id;

            const includedHours = Number(
              booking.packageSnapshot?.includedHours || 0
            );

            return (
              <article className="booking-item" key={booking._id}>

                <div className="booking-item-header">
                  <div className="booking-info">
                    <span className="booking-number">
                      No.{booking.bookingNo}
                    </span>

                    <h3>{customerName || "Unknown Customer"}</h3>

                    <span
                      className={`booking-status status-${booking.status.toLowerCase()}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="booking-details-btn"
                    onClick={() => toggleBooking(booking)}
                  >
                    {isSelected ? "Close details ↑" : "Manage booking →"}
                  </button>
                </div>

                {isSelected && (
                  <div className="booking-expanded">

                    {/* Customer information */}
                    <section className="booking-info-section">
                      <h3>Customer Information</h3>

                      <div className="booking-detail-grid">
                        <p>
                          <strong>Name</strong>
                          <span>{customerName}</span>
                        </p>

                        <p>
                          <strong>WhatsApp</strong>
                          <span>{customer.whatsappNumber || "Not provided"}</span>
                        </p>

                        <p>
                          <strong>Email</strong>
                          <span>{customer.email || "Not provided"}</span>
                        </p>
                      </div>
                    </section>

                    {/* Event information */}
                    <section className="booking-info-section">
                      <h3>Event Information</h3>

                      <div className="booking-detail-grid">
                        <p>
                          <strong>Event type</strong>
                          <span>{event.eventType || "Not specified"}</span>
                        </p>

                        {event.eventTitle && (
                          <p>
                            <strong>Event title</strong>
                            <span>{event.eventTitle}</span>
                          </p>
                        )}

                        <p>
                          <strong>Venue</strong>
                          <span>{event.venueName || "Not specified"}</span>
                        </p>

                        <p>
                          <strong>Address</strong>
                          <span>{event.venueAddress || "Not specified"}</span>
                        </p>

                        <p>
                          <strong>Package</strong>
                          <span>{booking.packageSnapshot?.name || "Not specified"}</span>
                        </p>
                      </div>
                    </section>

                    {/* Requested dates */}
                    <section className="booking-info-section">
                      <h3>Customer's Requested Dates</h3>

                      <div className="requested-dates">
                        {(event.eventDates || []).map((date, index) => (
                          <div className="requested-date-row" key={index}>
                            <strong>Day {index + 1}</strong>
                            <span>{formatDate(date.eventDate)}</span>
                            <span>
                              {date.photographyStartTime} – {date.photographyEndTime}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="booking-price-line">
                        <strong>Estimated price:</strong>{" "}
                        {formatPrice(booking.requestedDetails?.estimatedTotal)}
                      </p>

                      <p className="booking-price-line">
                        <strong>Current status:</strong>{" "}
                        {booking.status}
                      </p>
                    </section>

                    {/* Pending booking management */}
                    {booking.status === "Pending" && (
                      <section className="booking-management">

                        <div className="management-heading">
                          <span>MANAGER ACTION</span>
                          <h3>Agreed Booking Details</h3>
                          <p>
                            Enter the final schedule and price agreed
                            with the customer.
                          </p>
                        </div>

                        {agreedDates.map((date, index) => {
                          const endTime = calculateEndTime(
                            date.photographyStartTime,
                            includedHours,
                            date.additionalHours
                          );

                          return (
                            <div className="agreed-date-item" key={index}>
                              <div className="agreed-date-heading">
                                <h4>Event Day {index + 1}</h4>

                                {agreedDates.length > 1 && (
                                  <button
                                    type="button"
                                    className="remove-date-btn"
                                    onClick={() => removeEventDate(index)}
                                  >
                                    Remove date
                                  </button>
                                )}
                              </div>

                              <div className="agreed-date-grid">
                                <label>
                                  Event date
                                  <input
                                    type="date"
                                    value={date.eventDate}
                                    onChange={(e) =>
                                      updateDateField(
                                        index,
                                        "eventDate",
                                        e.target.value
                                      )
                                    }
                                  />
                                </label>

                                <label>
                                  Photography start time
                                  <input
                                    type="time"
                                    value={date.photographyStartTime}
                                    onChange={(e) =>
                                      updateDateField(
                                        index,
                                        "photographyStartTime",
                                        e.target.value
                                      )
                                    }
                                  />
                                </label>

                                <label>
                                  Additional hours
                                  <select
                                    value={date.additionalHours}
                                    onChange={(e) =>
                                      updateDateField(
                                        index,
                                        "additionalHours",
                                        Number(e.target.value)
                                      )
                                    }
                                  >
                                    <option value={0}>No extra hours</option>
                                    <option value={0.5}>30 minutes</option>
                                    <option value={1}>1 hour</option>
                                    <option value={1.5}>1 hour 30 minutes</option>
                                    <option value={2}>2 hours</option>
                                  </select>
                                </label>
                              </div>

                              <div className="agreed-time-preview">
                                <span>Estimated photography duration</span>
                                <strong>
                                  {formatDuration(includedHours + date.additionalHours)}
                                </strong>

                                <span>Estimated end time</span>
                                <strong>{endTime || "—"}</strong>
                              </div>
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          className="add-date-btn"
                          onClick={addEventDate}
                        >
                          + Add another event date
                        </button>

                        <div className="final-price-field">
                          <label htmlFor="finalPrice">
                            Final agreed price (BHD)
                          </label>

                          <input
                            id="finalPrice"
                            type="number"
                            min="0"
                            step="0.001"
                            value={finalPrice}
                            onChange={(e) => {
                              setFinalPrice(e.target.value);
                              setDetailsSaved(false);
                              setSuccess("");
                            }}
                            placeholder="Enter final price"
                          />
                        </div>

                        <button
                          type="button"
                          className="save-details-btn"
                          onClick={handleSaveDetails}
                          disabled={saving || actionLoading}
                        >
                          {saving ? "Saving details..." : "Save Agreed Details"}
                        </button>

                        {detailsSaved && (
                          <p className="details-saved-message">
                            <span>✓</span>
                            Agreed details saved. You can now confirm this booking.
                          </p>
                        )}

                        <div className="booking-action-buttons">
                          <button
                            type="button"
                            className="confirm-booking-btn"
                            disabled={!detailsSaved || saving || actionLoading}
                            onClick={() => handleStatusChange("Confirmed")}
                          >
                            {actionLoading ? "Updating..." : "Confirm Booking"}
                          </button>

                          <button
                            type="button"
                            className="reject-booking-btn"
                            disabled={saving || actionLoading}
                            onClick={() => handleStatusChange("Rejected")}
                          >
                            Reject Booking
                          </button>
                        </div>
                      </section>
                    )}

                    {/* Confirmed booking */}
                    {booking.status === "Confirmed" && (
                      <section className="booking-management">
                        <div className="management-heading">
                          <span>BOOKING CONFIRMED</span>
                          <h3>Agreed Booking Details</h3>
                        </div>

                        <p>
                          <strong>Final price:</strong>{" "}
                          {formatPrice(booking.confirmedDetails?.finalPrice)}
                        </p>

                        {(booking.confirmedDetails?.eventDates || []).map(
                          (date, index) => (
                            <div className="confirmed-date-row" key={index}>
                              <strong>Event Day {index + 1}</strong>
                              <span>{formatDate(date.eventDate)}</span>
                              <span>
                                {date.photographyStartTime} – {date.photographyEndTime}
                              </span>
                              <span>
                                Extra time: {formatDuration(date.additionalHours)}
                              </span>
                            </div>
                          )
                        )}

                        <button
                          type="button"
                          className="complete-booking-btn"
                          disabled={actionLoading}
                          onClick={() => handleStatusChange("Completed")}
                        >
                          {actionLoading ? "Updating..." : "Mark as Completed"}
                        </button>
                      </section>
                    )}

                    {(error || success) && (
                      <p
                        className={
                          error
                            ? "booking-action-error"
                            : "booking-action-success"
                        }
                      >
                        {error || success}
                      </p>
                    )}

                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};

export default Bookings;



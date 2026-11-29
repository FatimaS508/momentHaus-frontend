

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";

import {
  uploadEventImage,
  createEvent,
  getAdminEventById,
  updateEvent,
  toggleEventPublish,
} from "../../services/eventService";

import "./AddPublicEvent.css";
import toast from "react-hot-toast";
import { showSuccessToast } from "../../components/BrandToast";

function AddPublicEvent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [errorMessage, setErrorMessage] = useState("");

  const [imagePreview, setImagePreview] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [features, setFeatures] = useState([""]);

  const [formData, setFormData] = useState({
    eventName: "",
    image: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    desc: "",
    locationDesc: "",
    locationLink: "",
    price: "",
    isPublished: false,
  });

  // Fetch existing event when editing
  useEffect(() => {
    if (!isEditMode) return;

    const fetchEvent = async () => {
      try {
        setIsLoading(true);

        const data = await getAdminEventById(id);
        const event = data.event;

        setFormData({
          eventName: event.eventName || "",
          image: event.image || "",

          startDate: event.startDate
            ? new Date(event.startDate).toISOString().slice(0, 10)
            : "",

          endDate: event.endDate
            ? new Date(event.endDate).toISOString().slice(0, 10)
            : "",

          startTime: event.startTime || "",
          endTime: event.endTime || "",
          desc: event.desc || "",
          locationDesc: event.locationDesc || "",
          locationLink: event.locationLink || "",
          price: event.price ?? "",
          isPublished: event.isPublished,
        });

        setImagePreview(event.image || null);

        setFeatures(
          event.features?.length ? event.features : [""]
        );
      } catch (error) {
        console.error("Failed to fetch event:", error);

        setErrorMessage(
          error.response?.data?.message ||
          "Failed to load event information."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvent();
  }, [id, isEditMode]);

  // Handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Handle features
  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...features];
    updatedFeatures[index] = value;
    setFeatures(updatedFeatures);
  };

  const addFeature = () => {
    setFeatures([...features, ""]);
  };

  const removeFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Submit event
  const handleSubmit = async (e, publish) => {
    e.preventDefault();

    if (!e.currentTarget.form.reportValidity()) return;

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      let imageUrl = formData.image;

      // Upload only if a new image was selected
      if (selectedImage) {
        const uploadResult = await uploadEventImage(selectedImage);
        imageUrl = uploadResult.imageUrl;
      }

      const eventData = {
        ...formData,
        image: imageUrl,
        price: Number(formData.price),

        features: features.filter(
          (feature) => feature.trim() !== ""
        ),

        isPublished: publish,
      };

      if (isEditMode) {
        // Update event information
        await updateEvent(id, eventData);

        // Change publish status only if it is different
        if (formData.isPublished !== publish) {
          await toggleEventPublish(id);
        }

        showSuccessToast(
          publish
            ? "Event updated and published successfully!"
            : "Event saved as draft successfully!"
        );

        navigate(`/admin/public-events/${id}`);
      } else {
        // Create a new event
        const response = await createEvent(eventData);

        const newEventId = response.event._id;

        // New events are drafts by default in the backend.
        // Publish only if the Publish Event button was clicked.
        if (publish) {
          await toggleEventPublish(newEventId);
        }

        showSuccessToast(
          publish
            ? "Event published successfully!"
            : "Event saved as draft successfully!"
        );

        navigate(`/admin/public-events/${newEventId}`);
      }
    } catch (error) {
      console.error("Event submission failed:", error);

      toast.error(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="add-event-page">
        <p>Loading event information...</p>
      </div>
    );
  }

  return (
    <div className="add-event-page">

      {/* Page Heading */}
      <div className="add-event-heading">
        <div>
          <h1>
            {isEditMode
              ? "Edit Public Event"
              : "Add New Public Event"}
          </h1>

          <p>
            {isEditMode
              ? "Update your event information."
              : "Create an event for Moment Haus visitors."}
          </p>
        </div>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/admin/public-events")}
        >
          ← Back to Events
        </button>
      </div>

      <form className="event-form">

        {/* Basic Information */}
        <section className="event-form-section">
          <h2>Event Information</h2>

          <div className="form-group">
            <label>Event Name</label>

            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              placeholder="Enter event name"
              required
            />
          </div>

          <div className="form-group">
            <label>Event Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required={!isEditMode && !formData.image}
            />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Event preview"
                className="event-image-preview"
              />
            )}
          </div>

          <div className="form-group">
            <label>Event Description</label>

            <textarea
              name="desc"
              value={formData.desc}
              onChange={handleChange}
              placeholder="Describe the event..."
              rows="5"
              required
            />
          </div>
        </section>

        {/* Date and Time */}
        <section className="event-form-section">
          <h2>Date & Time</h2>

          <div className="form-grid">
            <div className="form-group">
              <label>Start Date</label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>

              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                min={formData.startDate || undefined}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Start Time</label>

              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Time</label>

              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="event-form-section">
          <h2>Location</h2>

          <div className="form-group">
            <label>Location Description</label>

            <input
              type="text"
              name="locationDesc"
              value={formData.locationDesc}
              onChange={handleChange}
              placeholder="e.g. Bahrain Bay"
              required
            />
          </div>

          <div className="form-group">
            <label>Google Maps Link (Optional)</label>

            <input
              type="url"
              name="locationLink"
              value={formData.locationLink}
              onChange={handleChange}
              placeholder="Paste Google Maps link"
            />
          </div>
        </section>

        {/* Pricing and Features */}
        <section className="event-form-section">
          <h2>Pricing & Features</h2>

          <div className="form-group">
            <label>Price (BHD)</label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.001"
              placeholder="0.000"
              required
            />
          </div>

          <div className="form-group">
            <label>Event Features</label>

            {features.map((feature, index) => (
              <div className="feature-input" key={index}>
                <input
                  type="text"
                  value={feature}
                  onChange={(e) =>
                    handleFeatureChange(index, e.target.value)
                  }
                  placeholder="e.g. Instant printed photos"
                />

                {features.length > 1 && (
                  <button
                    type="button"
                    className="remove-feature-btn"
                    onClick={() => removeFeature(index)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              className="add-feature-btn"
              onClick={addFeature}
            >
              + Add Feature
            </button>
          </div>

          {errorMessage && (
            <p className="error-message">{errorMessage}</p>
          )}
        </section>

        {/* Actions */}
        <div className="event-form-actions">
          <button
            type="button"
            className="draft-btn"
            onClick={(e) => handleSubmit(e, false)}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
              ? "Save Changes as Draft"
              : "Save as Draft"}
          </button>

          <button
            type="button"
            className="publish-btn"
            onClick={(e) => handleSubmit(e, true)}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
              ? "Save & Publish"
              : "Publish Event"}
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddPublicEvent;

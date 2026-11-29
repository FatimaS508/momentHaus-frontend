
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { showSuccessToast } from "../../components/BrandToast";
import {
    getAdminEventById,
    toggleEventPublish,
    deleteEvent,
} from "../../services/eventService";
import "./PublicEventDetails.css";

function PublicEventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch event details
    const fetchEvent = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAdminEventById(id);
            setEvent(data.event);
        } catch (error) {
            console.error("Failed to fetch event:", error);
            setError(
                error.response?.data?.message || "Failed to load event."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvent();
    }, [id]);

    // Format date
    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        });

    // Publish / Unpublish
    const handleTogglePublish = async () => {
  try {
    const response = await toggleEventPublish(id);

    setEvent(response.event);

    showSuccessToast(
      response.event.isPublished
        ? "Event published successfully!"
        : "Event unpublished successfully!"
    );
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to update event status."
    );
  }
};

    // Delete event
    const handleDelete = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmed) return;

  try {
    await deleteEvent(id);

    showSuccessToast("Event deleted successfully!");

    navigate("/admin/public-events");

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to delete event."
    );
  }
};

    if (loading) {
        return <div className="event-details-page">Loading event...</div>;
    }

    if (error || !event) {
        return (
            <div className="event-details-page">
                <p>{error || "Event not found."}</p>
                <button onClick={() => navigate("/admin/public-events")}>
                    Back to Events
                </button>
            </div>
        );
    }

    return (
        <div className="event-details-page">

            <div className="event-details-header">
                <div>
                    <h1>Event Details</h1>
                    <p>View and manage your public event.</p>
                </div>
                

                <button
                    className="back-btn"
                    onClick={() => navigate("/admin/public-events")}
                >
                    ← Back to Events
                </button>
            </div>

            <div className="event-details-card">

                <img
                    src={event.image}
                    alt={event.eventName}
                    className="event-details-image"
                />

                <div className="event-details-content">

                    <div className="event-details-title">
                        <h2>{event.eventName}</h2>

                        <span
                            className={
                                event.isPublished
                                    ? "event-status published"
                                    : "event-status unpublished"
                            }
                        >
                            {event.isPublished ? "Published" : "Draft"}
                        </span>
                    </div>

                    <section>
                        <h3>Event Information</h3>
                        <p>{event.desc}</p>
                    </section>

                    <section>
                        <h3>Date & Time</h3>
                        <p>
                            {formatDate(event.startDate)}
                            {new Date(event.startDate).toDateString() !==
                                new Date(event.endDate).toDateString() &&
                                ` – ${formatDate(event.endDate)}`}
                        </p>
                        <p>{event.startTime} – {event.endTime}</p>
                    </section>

                    <section>
                        <h3>Location</h3>
                        <p>{event.locationDesc}</p>

                        {event.locationLink && (
                            <a
                                href={event.locationLink}
                                target="_blank"
                                rel="noreferrer"
                            >
                                View on Google Maps
                            </a>
                        )}
                    </section>

                    <section>
                        <h3>Pricing</h3>
                        <p>{Number(event.price).toFixed(3)} BHD</p>
                    </section>

                    {event.features?.length > 0 && (
                        <section>
                            <h3>Features</h3>
                            <ul>
                                {event.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                </div>

                <div className="event-details-actions">

                    <button
                        className="edit-event-btn"
                        onClick={() =>
                            navigate(`/admin/public-events/${id}/edit`)
                        }
                    >
                        Edit Event
                    </button>

                    <button
                        className="toggle-event-btn"
                        onClick={handleTogglePublish}
                    >
                        {event.isPublished ? "Unpublish Event" : "Publish Event"}
                    </button>

                    <button
                        className="delete-event-btn"
                        onClick={handleDelete}
                    >
                        Delete Event
                    </button>

                </div>

            </div>
        </div>
    );
}

export default PublicEventDetails;


import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getAllEvents } from "../../services/eventService";
import "./PublicEvents.css";

function PublicEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllEvents();

        setEvents(data.events || data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
        setError(
          error.response?.data?.message || "Failed to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Filter events by name and publication status
  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.eventName
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesFilter =
      filter === "All" ||
      (filter === "Published" && event.isPublished) ||
      (filter === "Drafts" && !event.isPublished);

    return matchesSearch && matchesFilter;
  });

  // Format dates
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  // Dynamic section title
  const sectionTitle =
    filter === "All"
      ? "All Events"
      : filter === "Published"
      ? "Published Events"
      : "Drafts";

  return (
    <div className="public-events-page">

      {/* Page Header */}
      <div className="public-events-header">
        <div>
          <h1>Public Events</h1>
          <p>Manage where Moment Haus will be next.</p>
        </div>

        <button
          className="add-event-btn"
          onClick={() => navigate("/admin/public-events/new")}
        >
          + Add Event
        </button>
      </div>

      {/* Search and Filter */}
      <div className="events-toolbar">
        <input
          type="text"
          placeholder="Search by event name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Events</option>
          <option value="Published">Published</option>
          <option value="Drafts">Drafts</option>
        </select>
      </div>

      {/* Events List */}
      <section className="events-list">
        <h2>{sectionTitle}</h2>

        {loading ? (
          <p className="no-events">Loading events...</p>
        ) : error ? (
          <p className="no-events">{error}</p>
        ) : filteredEvents.length === 0 ? (
          <p className="no-events">No events found.</p>
        ) : (
          filteredEvents.map((event) => (
            <article className="event-item" key={event._id}>
              <div className="event-info">
                <h3>{event.eventName}</h3>

                <p>
                  {formatDate(event.startDate)}
                  {new Date(event.startDate).toDateString() !==
                    new Date(event.endDate).toDateString() &&
                    ` – ${formatDate(event.endDate)}`}
                </p>

                <p>{event.locationDesc}</p>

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

              <button
                className="view-event-btn"
                onClick={() =>
                  navigate(`/admin/public-events/${event._id}`)
                }
              >
                View Details →
              </button>
            </article>
          ))
        )}
      </section>

    </div>
  );
}

export default PublicEvents;


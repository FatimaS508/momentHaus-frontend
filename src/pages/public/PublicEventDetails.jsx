
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useParams, Link } from "react-router";
import { MapPin, Clock, CalendarDays, ArrowUpRight } from "lucide-react";
import { getPublicEventById } from "../../services/eventService";
import "./PublicEventDetails.css";

function PublicEventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getPublicEventById(id);
        setEvent(data.event || data);
      } catch (error) {
        console.error("Failed to fetch event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "To be announced";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="public-event-loading">
        Loading event details...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="public-event-not-found">
        <h2>Event not found</h2>
        <Link to="/">Back to Homepage</Link>
      </div>
    );
  }

  return (
    <main className="public-event-details">
<button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>
      <div className="public-event-layout">
        

        {/* Event Image */}
        <div className="public-event-image">
          {event.image ? (
            <img src={event.image} alt={event.eventName} />
          ) : (
            <div className="public-event-image-placeholder">
              <span>Moment Haus</span>
            </div>
          )}
        </div>

        {/* Event Information */}
        <div className="public-event-information">

          <div className="public-event-title">
            <span className="event-eyebrow">PUBLIC EVENT</span>

            <h1>{event.eventName}</h1>

            <div className="event-location">
              <MapPin size={15} />
              <span>{event.locationDesc}</span>
            </div>
          </div>

          {/* Schedule */}
          <div className="public-event-schedule">
            <h3>Event Schedule</h3>

            <div className="event-detail-line">
              <CalendarDays size={15} />
              <span>
                Date: {formatDate(event.startDate)}
                {event.endDate &&
                  new Date(event.startDate).toDateString() !==
                  new Date(event.endDate).toDateString() &&
                  ` – ${formatDate(event.endDate)}`}
              </span>
            </div>

            <div className="event-detail-line">
              <Clock size={15} />
              <span>
                Time: {event.startTime} – {event.endTime}
              </span>
            </div>
          </div>

          {/* Location Information */}
          <div className="public-event-location">
            <h3>Where to find us?</h3>

            <p>
              {event.locationDesc ||
                "Follow the event directions to find our team."}
            </p>

            {event.locationLink && (
              <a
                href={event.locationLink}
                target="_blank"
                rel="noreferrer"
                className="event-map-link"
              >
                Open Google Maps
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          {/* Photography Price */}
          <div className="public-event-price">
            <span>Photography prices:</span>
            <strong>BD {event.price}</strong>
            <span>per photo</span>
          </div>

          {/* Features */}
          {event.features?.length > 0 && (
            <div className="public-event-features">
              <h3>Features</h3>

              <ul>
                {event.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>

    </main>
  );
}

export default PublicEventDetails;

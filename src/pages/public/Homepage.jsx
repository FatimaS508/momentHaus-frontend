
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CalendarDays,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { getPublishedEvents } from "../../services/eventService";
import "./Homepage.css";

const Homepage = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Scroll to Find Us section
  useEffect(() => {
    if (location.hash === "#find-us") {
      setTimeout(() => {
        document.getElementById("find-us")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [location]);

  // Fetch public events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getPublishedEvents();
        setEvents(data.events || data || []);
      } catch (error) {
        console.error("Failed to load public events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Format dates according to selected language
  const formatDate = (date) =>
    new Date(date).toLocaleDateString(
      i18n.language === "ar" ? "ar-BH" : "en-GB",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );

  return (
    <div className="homepage">

      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            {t("home.eyebrow")}
          </span>

          <h1>
            {t("home.title")}
            <br />
            <em>{t("home.subtitle")}</em>
          </h1>

          <p>
            {t("home.description")}
          </p>

          <div className="home-hero-actions">
            <Link to="/packages" className="home-primary-btn">
              {t("home.explore")}
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/#find-us" className="home-text-link">
              {t("home.findUs")}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="home-hero-art">
          <div className="hero-arch">
            <div className="hero-arch-inner">
              <Camera size={38} strokeWidth={1} />
              <span>{t("home.photoCaption")}</span>
              <div className="hero-photo-placeholder">
                <span>✧</span>
              </div>
            </div>
          </div>

          <span className="hero-side-note">
            MADE TO REMEMBER · MH
          </span>
          <span className="hero-star">✳</span>
        </div>

        <div className="home-hero-bottom">
          <span>{t("home.heroFooter")}</span>
          <span>01 — MOMENT HAUS</span>
        </div>
      </section>

      {/* Public Events */}
      <section className="home-events" id="find-us">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">
              {t("home.eventsEyebrow")}
            </span>

            <h2>{t("home.eventsTitle")}</h2>

            <p>{t("home.eventsDescription")}</p>
          </div>

          <Link to="/#find-us" className="home-view-all">
            {t("home.allEvents")}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {loading ? (
          <p className="home-events-message">
            {t("home.loadingEvents")}
          </p>
        ) : events.length === 0 ? (
          <div className="home-events-empty">
            <CalendarDays size={27} strokeWidth={1.3} />

            <h3>{t("home.noEvents")}</h3>

            <p>{t("home.noEventsDescription")}</p>
          </div>
        ) : (
          <div className="home-events-grid">
            {events.slice(0, 3).map((event) => (
              <Link
                to={`/public-events/${event._id}`}
                className="home-event-card"
                key={event._id}
              >
                <div className="home-event-image">
                  <img src={event.image} alt={event.eventName} />

                  <span className="home-event-open">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <div className="home-event-info">
                  <span className="home-event-label">
                    {t("home.upcomingEvent")}
                  </span>

                  <h3>{event.eventName}</h3>

                  <div className="home-event-date">
                    <CalendarDays size={14} />

                    <span>
                      {formatDate(event.startDate)}

                      {event.endDate &&
                        new Date(event.startDate).toDateString() !==
                          new Date(event.endDate).toDateString() &&
                        ` – ${formatDate(event.endDate)}`}
                    </span>
                  </div>

                  <span className="home-event-details">
                    {t("home.discoverEvent")}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Closing Statement */}
      <section className="home-closing">
        <span>✧</span>

        <h2>
          {t("home.closingTitle")}
          <br />
          {t("home.closingSubtitle")}
        </h2>

        <p>{t("home.closingDescription")}</p>
      </section>

    </div>
  );
};

export default Homepage;


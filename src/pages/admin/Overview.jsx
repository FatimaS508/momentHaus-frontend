
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { getBookings } from "../../services/bookingService";
import "./Overview.css";

// Get today's date and current time in Bahrain
const getBahrainDateTime = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bahrain",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return {
    dateKey: `${values.year}-${values.month}-${values.day}`,
    minutes: Number(values.hour) * 60 + Number(values.minute),
  };
};

// Convert event date into YYYY-MM-DD
const getDateKey = (date) => {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return null;

  return parsedDate.toISOString().slice(0, 10);
};

// Check whether an event date and time are still upcoming
const isUpcomingDate = (eventDate) => {
  const dateKey = getDateKey(eventDate.eventDate);

  if (!dateKey) return false;

  const now = getBahrainDateTime();

  if (dateKey > now.dateKey) return true;
  if (dateKey < now.dateKey) return false;

  const [hours, minutes] = (eventDate.photographyStartTime || "00:00")
    .split(":")
    .map(Number);

  return hours * 60 + minutes > now.minutes;
};

// Format event date
const formatEventDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Bahrain",
  });
};

const Overview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState({
    newBookings: 0,
    upcomingBookings: 0,
    nearestBooking: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const adminName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Admin";

  useEffect(() => {
    let isMounted = true;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch the first page
        const firstResponse = await getBookings({
          page: 1,
          limit: 50,
        });

        let allBookings = firstResponse.bookings || [];

        // Fetch remaining pages if they exist
        const totalPages = firstResponse.totalPages || 1;

        for (let page = 2; page <= totalPages; page++) {
          const response = await getBookings({
            page,
            limit: 50,
          });

          allBookings = [...allBookings, ...(response.bookings || [])];
        }

        if (!isMounted) return;

        // Count pending bookings
        const pendingBookings = allBookings.filter(
          (booking) => booking.status === "Pending"
        );

        // Find confirmed bookings with upcoming event dates
        const confirmedBookings = allBookings.filter(
          (booking) => booking.status === "Confirmed"
        );

        const upcomingEvents = confirmedBookings
          .flatMap((booking) => {
            const eventDetails = booking.requestedDetails?.eventDetails;
            const eventDates = booking.confirmedDetails?.eventDates || [];

            return eventDates
              .filter(isUpcomingDate)
              .map((eventDate) => ({
                bookingNo: booking.bookingNo,
                customerName: [
                  booking.requestedDetails?.customerDetails?.firstName,
                  booking.requestedDetails?.customerDetails?.lastName,
                ]
                  .filter(Boolean)
                  .join(" "),
                eventType: eventDetails?.eventType || "Event",
                packageName: booking.packageSnapshot?.name || "Package",
                eventDate: eventDate.eventDate,
                startTime: eventDate.photographyStartTime,
              }));
          })
          .sort((a, b) => {
            const dateComparison =
              getDateKey(a.eventDate).localeCompare(getDateKey(b.eventDate));

            if (dateComparison !== 0) return dateComparison;

            return (a.startTime || "").localeCompare(b.startTime || "");
          });

        // Count unique bookings that have at least one upcoming event
        const upcomingBookingNos = new Set(
          upcomingEvents.map((event) => event.bookingNo)
        );

        setDashboardData({
          newBookings: pendingBookings.length,
          upcomingBookings: upcomingBookingNos.size,
          nearestBooking: upcomingEvents[0] || null,
        });
      } catch (err) {
        console.error("Dashboard data error:", err);

        if (isMounted) {
          setError("Unable to load dashboard data. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="overview">

      {/* Welcome */}
      <section className="overview-welcome">
        <h1>Welcome, {adminName}!</h1>
        <p>Here's what's happening with Moment Haus.</p>
      </section>

      {/* Statistics */}
      <section className="overview-stats">

        {/* Pending Bookings */}
        <button
          type="button"
          className="stat-card stat-card--pending"
          onClick={() => navigate("/admin/bookings?status=Pending")}
        >
          <svg
            className="stat-card-art"
            viewBox="0 0 600 250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="stat-card-inner-arch"
              d="M35 250 V105 C35 42 84 10 150 24 C220 38 258 70 300 70 C342 70 380 38 450 24 C516 10 565 42 565 105 V250 Z"
            />
            <path
              className="stat-card-star"
              d="M300 86 L309 105 L328 114 L309 123 L300 142 L291 123 L272 114 L291 105 Z"
            />
          </svg>

          <div className="stat-card-content">
            <span className="stat-card-label">PENDING</span>

            <strong className="stat-card-number">
              {loading ? "—" : String(dashboardData.newBookings).padStart(2, "0")}
            </strong>

            <h3>New Bookings</h3>
            <p>Pending review</p>
          </div>

          <span className="stat-card-arrow" aria-hidden="true">→</span>
        </button>

        {/* Upcoming Bookings */}
        <button
          type="button"
          className="stat-card stat-card--upcoming"
          onClick={() => navigate("/admin/bookings?status=Confirmed")}
        >
          <svg
            className="stat-card-art"
            viewBox="0 0 600 250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="stat-card-inner-arch"
              d="M35 250 V105 C35 42 84 10 150 24 C220 38 258 70 300 70 C342 70 380 38 450 24 C516 10 565 42 565 105 V250 Z"
            />
            <path
              className="stat-card-star"
              d="M300 86 L309 105 L328 114 L309 123 L300 142 L291 123 L272 114 L291 105 Z"
            />
          </svg>

          <div className="stat-card-content">
            <span className="stat-card-label">CONFIRMED</span>

            <strong className="stat-card-number">
              {loading
                ? "—"
                : String(dashboardData.upcomingBookings).padStart(2, "0")}
            </strong>

            <h3>Upcoming Bookings</h3>
            <p>Confirmed bookings</p>
          </div>

          <span className="stat-card-arrow" aria-hidden="true">→</span>
        </button>

      </section>

      {/* Nearest Upcoming Booking */}
      <section className="nearest-booking">
        <h2>Nearest Upcoming Booking</h2>

        <div className="nearest-booking-card">

          {loading ? (
            <div>
              <h3>Loading booking...</h3>
            </div>
          ) : dashboardData.nearestBooking ? (
            <div>
              <h3>{dashboardData.nearestBooking.customerName || "Customer"}</h3>

              <p>{dashboardData.nearestBooking.bookingNo}</p>

              <p>{dashboardData.nearestBooking.eventType}</p>

              <p>{dashboardData.nearestBooking.packageName}</p>

              <p>
                {formatEventDate(dashboardData.nearestBooking.eventDate)}
                {" · "}
                {dashboardData.nearestBooking.startTime}
              </p>
            </div>
          ) : (
            <div>
              <h3>No upcoming bookings</h3>
              <p>There are no confirmed upcoming events at the moment.</p>
            </div>
          )}

          <button
            onClick={() => navigate("/admin/bookings")}
          >
            View Details →
          </button>

        </div>
      </section>

      {/* Error Message */}
      {error && (
        <p className="overview-error">
          {error}
        </p>
      )}

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2>Quick Actions</h2>

        <div className="quick-actions-buttons">
          <button onClick={() => navigate("/admin/public-events")}>
            Add Public Event
          </button>

          <button onClick={() => navigate("/admin/packages")}>
            Add Package
          </button>

          <button onClick={() => navigate("/admin/website-content")}>
            Update Website
          </button>
        </div>
      </section>

    </div>
  );
};

export default Overview;


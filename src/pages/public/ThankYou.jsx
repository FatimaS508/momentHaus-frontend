

import React from "react";
import { Link, useLocation } from "react-router";
import {
  MessageCircle,
  ChevronDown,
  Camera,
  Sparkles,
} from "lucide-react";

import "./ThankYou.css";

function ThankYou() {
  const location = useLocation();

  // Booking information from successful API response
  const booking = location.state?.booking;
  const bookingNo =
    location.state?.bookingNo || booking?.bookingNo;

  const handleToggleReview = (e) => {
    const content = e.currentTarget.nextElementSibling;
    const isHidden = content.hidden;

    content.hidden = !isHidden;

    e.currentTarget
      .querySelector("svg")
      .style.transform = isHidden
        ? "rotate(180deg)"
        : "rotate(0deg)";
  };

  return (
    <div className="thank-you-page">

      <div className="thank-you-container">

        <div className="thank-you-content">

          {/* Decorative sprinkles */}
          <div className="thankyou-sprinkles" aria-hidden="true">
            <span className="ts ts1">✦</span>
            <span className="ts ts2">✿</span>
            <span className="ts ts3">✧</span>
            <span className="ts ts4">♥</span>
            <span className="ts ts5">✦</span>
            <span className="ts ts6">·</span>
            <span className="ts ts7">✧</span>
            <span className="ts ts8">✿</span>
          </div>

          {/* Success illustration */}
          <div className="thankyou-icon">
            <div className="thankyou-icon-circle">
              <Camera size={34} strokeWidth={1.5} />
            </div>
            <span className="thankyou-icon-sparkle">
              <Sparkles size={20} />
            </span>
          </div>

          {/* Brand name */}
          <p className="thankyou-brand">
            MOMENT HAUS
          </p>

          <h2>
            Your booking request has been received ♡
          </h2>

          <p className="thank-you-message">
            Thank you for choosing Moment Haus.
            Our team will review your request and
            contact you as soon as possible to confirm
            the details.
          </p>

          {/* Booking Reference */}
          <div className="thankyou-reference">
            <span>YOUR BOOKING REFERENCE</span>
            <strong>
              {bookingNo || "Booking reference unavailable"}
            </strong>
          </div>

          {/* Contact */}
          <Link to="/contact" className="thank-you-contact">
            <span>Have a question?</span>
            <MessageCircle size={17} />
            <strong>Talk to us</strong>
          </Link>

          {/* Order Review */}

          {/* Booking Summary */}
          <div className="order-review">

            <button
              className="order-review-heading"
              type="button"
              onClick={handleToggleReview}
              aria-expanded="false"
            >
              <span>Booking Summary</span>
              <ChevronDown size={18} />
            </button>

            <div className="order-review-content" hidden>
              {booking ? (
                <div className="thankyou-order-review">

                  <div className="summary-row">
                    <span>Booking reference</span>
                    <strong>{booking.bookingNo || bookingNo}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Booking status</span>
                    <strong>{booking.status || "Pending"}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Selected package</span>
                    <strong>{booking.packageSnapshot?.name || "—"}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Event type</span>
                    <strong>
                      {booking.requestedDetails?.eventDetails?.eventType || "—"}
                    </strong>
                  </div>

                  <div className="summary-total">
                    <span>Estimated total</span>
                    <strong>
                      BHD{" "}
                      {Number(
                        booking.requestedDetails?.estimatedTotal || 0
                      ).toFixed(3)}
                    </strong>
                  </div>

                </div>
              ) : (
                <p className="review-unavailable">
                  Booking information is unavailable.
                </p>
              )}
            </div>
          </div>


          {/* Homepage */}
          <Link to="/" className="thank-you-home">
            Back to Homepage
          </Link>

          <p className="thankyou-footer">
            Made with love, made to remember. ✧
          </p>

        </div>
      </div>
    </div>
  );
}

export default ThankYou;

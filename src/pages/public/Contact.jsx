
import React, { useState } from "react";
import { Link } from "react-router";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { submitContactMessage } from "../../services/messageService";
import { showSuccessToast } from "../../components/BrandToast";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSending(true);

      await submitContactMessage(formData);

      showSuccessToast("Your message has been sent!");

      setFormData({
        name: "",
        email: "",
        phoneNumber: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <span className="contact-eyebrow">LET'S TALK</span>

        <h1>
          We'd love to
          <em> hear from you.</em>
        </h1>

        <span className="contact-hero-sparkle">✳</span>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-content">

        {/* CONTACT INFORMATION */}
        <div className="contact-information">
          <span className="contact-eyebrow">GET IN TOUCH</span>

          

          <div className="contact-methods">

            <a
              href="mailto:momenthaus.bh@gmail.com"
              className="contact-method"
            >
              <span className="contact-method-icon">
                <Mail size={19} />
              </span>

              <span>
                <small>EMAIL US</small>
                <strong>momenthaus.bh@gmail.com</strong>
              </span>

              <ArrowUpRight size={17} />
            </a>

            <a
              href="tel:+97336663069"
              className="contact-method"
            >
              <span className="contact-method-icon">
                <Phone size={19} />
              </span>

              <span>
                <small>CALL US</small>
                <strong>+973 3666 3069</strong>
              </span>

              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://www.instagram.com/momenthaus.bh/"
              target="_blank"
              rel="noreferrer"
              className="contact-method"
            >
              <span className="contact-method-icon">
                <span className="contact-instagram-icon">◎</span>
              </span>

              <span>
                <small>FOLLOW OUR JOURNEY</small>
                <strong>@momenthaus.bh</strong>
              </span>

              <ArrowUpRight size={17} />
            </a>

            <div className="contact-method">
              <span className="contact-method-icon">
                <MapPin size={19} />
              </span>

              <span>
                <small>BASED IN</small>
                <strong>Bahrain</strong>
              </span>
            </div>

          </div>

          <div className="contact-note">
            <Sparkles size={17} />
            <span>Every great memory starts with a conversation.</span>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span className="contact-eyebrow">SEND US A MESSAGE</span>
            <h2>Tell us what's on your mind.</h2>
            <p>Fill in the details below and we'll get back to you.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phoneNumber"
                  placeholder="+973"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject *</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a subject</option>
                  <option value="Private Booking">Private Booking</option>
                  <option value="Event Collaboration">Event Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us a little about what you have in mind..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>

            <p className="contact-form-footnote">
              We'll get back to you as soon as possible.
            </p>

          </form>
        </div>
      </section>

      {/* CLOSING */}
      <section className="contact-closing">
        <span className="contact-eyebrow">MOMENT HAUS · BAHRAIN</span>
        <h2>
          We can't wait to
          <em> hear your story.</em>
        </h2>
        <Link to="/packages">
          Explore our packages
          <ArrowUpRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default Contact;

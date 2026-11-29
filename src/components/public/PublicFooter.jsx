
import { Link } from "react-router";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import "./PublicFooter.css";

const PublicFooter = () => {
  return (
    <footer className="public-footer">

      {/* Brand Statement 
      <section className="footer-statement">
        <span className="footer-eyebrow">
          THE ART OF KEEPING MOMENTS
        </span>

        {/*<h2>
          Every moment deserves
          <br />
          <span>to be remembered.</span>
        </h2>

        <div className="footer-statement-decoration">✧</div>
      </section>*/}

      {/* Main Footer */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-brand-logo"><img src="/images/MH_logo.png" alt="MH" /></div>

          <h3>Moment Haus</h3>

          <p>
            We capture little moments and turn them
            into memories you can hold onto.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">Instagram ↗</a>
            <a href="#" aria-label="TikTok">TikTok ↗</a>
          </div>
        </div>

        {/* Navigation */}
        <div className="footer-column">
          <span className="footer-column-title">EXPLORE</span>

          <Link to="/#">Home</Link>
          <Link to="/#find-us">Find Us</Link>
          <Link to="/packages">Packages</Link>
          {/*<Link to="/booking">Private Bookings</Link>*/}
          <Link to="/about">Our Story</Link>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <span className="footer-column-title">SAY HELLO</span>

          <a href="mailto:momenthaus.bh@gmail.com">
            <Mail size={15} />
            momenthaus.bh@gmail.com
          </a>

          <a href="/#find-us">
            <MapPin size={15} />
            Bahrain
          </a>

          <Link to="/contact" className="footer-contact-link">
            Get in touch
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Decorative Photos */}
        <div className="footer-photo-area">
          <div className="footer-photo photo-one">
            <div className="photo-art photo-art-one">
              <span>✧</span>
            </div>
            <p>A little moment</p>
          </div>

          <div className="footer-photo photo-two">
            <div className="photo-art photo-art-two">
              <span>♡</span>
            </div>
            <p>Forever cherished</p>
          </div>

          <div className="footer-photo photo-three">
            <div className="photo-art photo-art-three">
              <span>✦</span>
            </div>
            <p>Made to remember</p>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Moment Haus. All rights reserved.
        </span>

        <span className="footer-bottom-center">
          MADE WITH LOVE IN BAHRAIN ♡
        </span>

        <span className="footer-bottom-signature">
          Made to remember ✧
        </span>
      </div>

    </footer>
  );
};

export default PublicFooter;



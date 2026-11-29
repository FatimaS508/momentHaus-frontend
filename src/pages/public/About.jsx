
import React from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Heart,
  Image,
  Printer,
  Sparkles,
  MoveRight,
} from "lucide-react";
import "./About.css";

const journey = [
  {
    number: "01",
    title: "Discover",
    description: "Discover the Moment Haus experience.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Capture",
    description: "Capture special moments with friends and family.",
    icon: Camera,
  },
  {
    number: "03",
    title: "Personalize",
    description: "Choose a preferred photo design or frame.",
    icon: Image,
  },
  {
    number: "04",
    title: "Print",
    description: "Receive an instant printed photograph.",
    icon: Printer,
  },
  {
    number: "05",
    title: "Take Home",
    description: "Leave with a personalized memory.",
    icon: Heart,
  },
];

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            GET TO KNOW US
          </span>

          <h1>
            We believe every moment
            deserves to be <em>remembered.</em>
          </h1>

          <p>
            We bring the magic of instant photography
            to celebrations, gatherings and everyday moments.
          </p>

          <Link to="/packages" className="about-hero-link">
            Explore our experience
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-photo-frame">
            <div className="about-photo-placeholder">
              <Camera size={35} />
              <span>Moments, made tangible.</span>
              <Sparkles size={25} />
            </div>
          </div>
          <span className="about-vertical-text">
            MOMENT HAUS · BAHRAIN
          </span>
          <span className="about-hero-sparkle">✳</span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-story-heading">
          <span className="about-eyebrow">OUR STORY</span>
          <h2>
            A little more about
            <em> Moment Haus.</em>
          </h2>
        </div>

        <div className="about-story-content">
          <p>
            Moment Haus is an emerging creative event
            experience brand based in Bahrain, founded
            on the idea of turning ordinary moments
            into lasting memories.
          </p>

          <p>
            We aim to introduce interactive experiences
            that bring people together through creativity,
            personalization and meaningful engagement.
          </p>

          <p>
            Starting with instant photography, our vision
            extends beyond traditional photography into
            a wider world of creative event experiences.
          </p>
        </div>
      </section>

      {/* OUR EXPERIENCE */}
      <section className="about-experience">
        <div className="about-experience-heading">
          <span className="about-eyebrow">THE MOMENT HAUS EXPERIENCE</span>
          <h2>More than just a photograph.</h2>
          <p>
            From the first moment to the final print,
            every part of the experience is designed
            to be simple, personal and memorable.
          </p>
        </div>

        <div className="about-journey">
          {journey.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.number}>
                <div className="about-journey-item">
                  <div className="about-journey-icon">
                    <Icon size={23} strokeWidth={1.4} />
                  </div>

                  <span className="about-journey-number">
                    {step.number}
                  </span>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

                {index !== journey.length - 1 && (
                  <MoveRight
                    className="about-journey-arrow"
                    size={19}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* FLEXIBLE EXPERIENCE */}
      <section className="about-flexible">
        <div className="about-flexible-visual">
          <div className="about-flexible-mark">
            <span>MH</span>
            <Sparkles size={30} />
          </div>
          <span>MADE TO REMEMBER</span>
        </div>

        <div className="about-flexible-content">
          <span className="about-eyebrow">OUR APPROACH</span>
          <h2>
            A flexible experience,
            <em> wherever moments happen.</em>
          </h2>

          <p>
            Moment Haus offers a flexible instant photography
            experience that can adapt to different event
            environments and visitor spaces.
          </p>

          <p>
            Rather than relying on a fixed booth, our concept
            can operate through a mobile setup, allowing
            visitors to engage with the experience naturally
            throughout designated event areas.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="about-closing">
        <span className="about-eyebrow">MOMENT HAUS</span>

        <h2>
          Let's create
          <em> memories together.</em>
        </h2>

        <p>
          Every celebration has a story.
          We'd love to help you keep a piece of yours.
        </p>

        <Link to="/packages" className="about-closing-button">
          Explore our packages
          <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default About;

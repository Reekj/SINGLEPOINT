import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

import "./Hero.css";

const coverages = [
  {
    id: "home",
    label: "Home & family",
    images: {
      day: "/images/home/hero-family-day.webp",
      evening: "/images/home/hero-family.jpg",
    },
    description: "Protect the home you’ve built and the people who make it yours. We’ll help you find cover that fits.",
    linkLabel: "Explore home cover",
    path: "/products/home-property",
  },
  {
    id: "business",
    label: "Business",
    images: {
      day: "/images/home/hero-business-day.webp",
      evening: "/images/home/hero-business.jpg",
    },
    description: "Protect your assets, people and operations with insurance shaped around the way your business works.",
    linkLabel: "Explore business cover",
    path: "/products/business",
  },
  {
    id: "motor",
    label: "Motor",
    images: {
      day: "/images/home/hero-motor-day.webp",
      evening: "/images/home/hero-motor.jpg",
    },
    description: "Find the right motor insurance for the road ahead, with guidance on your cover and support if you need to claim.",
    linkLabel: "Explore motor cover",
    path: "/products/autobase-motor",
  },
];

const slides = ["day", "evening"].flatMap((lighting) =>
  coverages.map((coverage) => ({
    ...coverage,
    image: coverage.images[lighting],
  }))
);

const slideDuration = 7000;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia(reducedMotionQuery).matches
  );
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const reducedMotion = window.matchMedia(reducedMotionQuery);
    const pauseForReducedMotion = (event) => {
      if (event.matches) setIsPlaying(false);
    };

    reducedMotion.addEventListener("change", pauseForReducedMotion);
    return () => reducedMotion.removeEventListener("change", pauseForReducedMotion);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, slideDuration);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section
      className="sp-hero"
      aria-labelledby="sp-hero-title"
      aria-roledescription="carousel"
      onFocusCapture={(event) => {
        if (!event.target.matches(".sp-hero__playback")) setIsPlaying(false);
      }}
    >
      <div className="sp-hero__backdrop" aria-hidden="true">
        {slides.map(({ id, image }, index) => (
          <img
            key={image}
            className="sp-hero__image"
            src={image}
            alt=""
            data-scene={id}
            data-active={index === activeIndex}
            fetchPriority={index === 0 ? "high" : "low"}
          />
        ))}
      </div>

      <div className="sp-hero__frame container-custom">
        <div className="sp-hero__stage">
          <div className="sp-hero__copy">
            <p className="sp-hero__eyebrow">
              <span aria-hidden="true" />
              Insurance &amp; Risk Advisory in Nigeria
            </p>
            <h1 id="sp-hero-title">
              One Point.
              <em>Total Protection.</em>
            </h1>
            <p
              id="sp-hero-description"
              className="sp-hero__description"
              aria-live={isPlaying ? "off" : "polite"}
            >
              <span key={activeSlide.id}>{activeSlide.description}</span>
            </p>
            <div className="sp-hero__actions">
              <Link to={activeSlide.path} className="sp-hero__primary">
                {activeSlide.linkLabel} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/consultation" className="sp-hero__secondary">
                Book a consultation <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="sp-hero__controls">
          <div className="sp-hero__options" role="group" aria-label="Choose a coverage slide">
            {coverages.map(({ id, label }, index) => (
              <button
                type="button"
                key={id}
                aria-pressed={id === activeSlide.id}
                aria-controls="sp-hero-description"
                onClick={() => {
                  setIsPlaying(false);
                  if (id !== activeSlide.id) setActiveIndex(index);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="sp-hero__playback sp-home-playback"
            type="button"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            {isPlaying && (
              <span
                key={activeSlide.image}
                className="sp-home-playback__progress"
                style={{ "--sp-playback-duration": `${slideDuration}ms` }}
                aria-hidden="true"
              />
            )}
            {isPlaying ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <Link className="sp-hero__claims" to="/claims">
            Claims support <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}


import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Play,
  Pause,
  ShieldCheck,
} from "lucide-react";

import Hero from "../../components/Hero/Hero.jsx";
import { homeImages } from "../../data/images.js";

import "./Home.css";

/* ==========================================
   HOMEPAGE CONTENT
   ========================================== */

const products = [
  {
    number: "01",
    title: "Motor Insurance",
    category: "PERSONAL / BUSINESS",
    description:
      "Third-party, comprehensive and Autobase motor insurance.",
    image: homeImages.autobase,
    link: "/products/autobase-motor",
  },
  {
    number: "02",
    title: "Home & Property",
    category: "PROPERTY PROTECTION",
    description:
      "Insurance solutions for homes, buildings and property-related risks.",
    image: homeImages.property,
    link: "/products/home-property",
  },
  {
    number: "03",
    title: "Business Insurance",
    category: "CORPORATE COVERAGE",
    description:
      "Protection options for business assets, liabilities and operations.",
    image: homeImages.corporate,
    link: "/products/business",
  },
];

const additionalProducts = [
  {
    number: "04",
    title: "Health Insurance",
    link: "/products/health",
  },
  {
    number: "05",
    title: "Group Life Insurance",
    link: "/products/group-life",
  },
  {
    number: "06",
    title: "Goods-in-Transit",
    link: "/products/goods-in-transit",
  },
  {
    number: "07",
    title: "Marine Insurance",
    link: "/products/marine",
  },
];

const advantages = [
  {
    number: "01",
    title: "Considered Coverage",
    text:
      "Insurance programmes designed around the risks and exposures that matter.",
  },
  {
    number: "02",
    title: "Claims Advocacy",
    text:
      "Support with preparing, submitting and following up on insurance claims.",
  },
  {
    number: "03",
    title: "Independent Advisory",
    text:
      "Guidance across available insurance options and underwriting partners.",
  },
  {
    number: "04",
    title: "Premium Negotiation",
    text:
      "Working to secure competitive insurance terms and reviewing cover at renewal.",
  },
];

const stages = [
  {
    number: "01",
    title: "Identify",
    label: "UNDERSTAND THE EXPOSURE",
    description:
      "Identify risks affecting assets, people, liabilities and business continuity.",
  },
  {
    number: "02",
    title: "Assess & Evaluate",
    label: "MEASURE THE POTENTIAL IMPACT",
    description:
      "Consider the frequency, severity and financial consequences of each risk.",
  },
  {
    number: "03",
    title: "Control & Transfer",
    label: "DEVELOP THE RESPONSE",
    description:
      "Explore risk controls and place appropriate residual risks with underwriters.",
  },
  {
    number: "04",
    title: "Monitor & Review",
    label: "MAINTAIN THE PROGRAMME",
    description:
      "Review coverage, claims experience and changing circumstances over time.",
  },
];

/*
  SERVICE PRINCIPLES

  These are not client testimonials.

  Once Singlepoint supplies approved client
  testimonials, this data can be replaced
  without rebuilding the carousel.
*/

const experienceSlides = [
  {
    index: "01",
    label: "CLAIMS ADVOCACY",
    heading:
      "Support should not end when a policy begins.",
    body:
      "Singlepoint's advisory approach includes assisting with claims preparation, submission and follow-up.",
    footer: "OUR SERVICE APPROACH",
  },
  {
    index: "02",
    label: "INDEPENDENT ADVISORY",
    heading:
      "The right cover begins with understanding the risk.",
    body:
      "Singlepoint helps clients identify exposures and explore insurance programmes suited to their requirements.",
    footer: "OUR ADVISORY PRINCIPLE",
  },
  {
    index: "03",
    label: "CUSTOMER FOCUS",
    heading:
      "Clarity builds lasting confidence.",
    body:
      "Reliability, transparency and integrity guide how Singlepoint approaches customer relationships.",
    footer: "OUR CORE VALUES",
  },
];

/* ==========================================
   SHARED SECTION INTRO
   ========================================== */

function SectionIntro({
  index,
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="sp-section-intro">
      <div className="sp-section-intro__meta">
        <span>{index} / SINGLEPOINT</span>
        <span>{eyebrow}</span>
      </div>

      <div className="sp-section-intro__body">
        <h2>{title}</h2>

        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

/* ==========================================
   PHOTOGRAPHIC IMAGE COMPONENT
   ========================================== */

function EditorialImage({
  src,
  alt = "",
  className = "",
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return null;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

/* ==========================================
   INSURANCE PORTFOLIO
   ========================================== */

function InsurancePortfolio() {
  return (
    <section
      id="insurance-solutions"
      className="sp-portfolio"
    >
      <div className="container-custom">
        <SectionIntro
          index="02"
          eyebrow="OUR INSURANCE PORTFOLIO"
          title={
            <>
              Protection for
              <br />
              what matters.
            </>
          }
          description="Every individual, asset and business carries different risks. Explore the insurance solutions available through Singlepoint."
        />

        <div className="sp-portfolio__layout">
          {products.map((product, index) => (
            <Link
              to={product.link}
              key={product.number}
              className={`sp-portfolio__feature sp-portfolio__feature--${
                index + 1
              }`}
            >
              <div className="sp-portfolio__image">
                <EditorialImage
                  src={product.image}
                  alt=""
                />
                <div className="sp-portfolio__shade" />
              </div>

              <div className="sp-portfolio__feature-top">
                <span>{product.number} / 07</span>
                <ArrowUpRight size={20} />
              </div>

              <div className="sp-portfolio__feature-bottom">
                <span className="sp-small-label">
                  {product.category}
                </span>

                <h3>{product.title}</h3>

                <p>{product.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="sp-portfolio__list">
          {additionalProducts.map((product) => (
            <Link
              to={product.link}
              key={product.number}
              className="sp-portfolio__list-item"
            >
              <span className="sp-portfolio__list-num">
                {product.number}
              </span>

              <span className="sp-portfolio__list-name">
                {product.title}
              </span>

              <ArrowUpRight size={21} />
            </Link>
          ))}
        </div>

        <div className="sp-section-link">
          <span>
            EXPLORE OUR COMPLETE RANGE OF INSURANCE
          </span>

          <Link to="/products">
            View All Products
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   AUTOBASE FEATURE
   ========================================== */

function AutobaseFeature() {
  return (
    <section className="sp-autobase">
      <div className="sp-autobase__image">
        <EditorialImage
          src={homeImages.autobase}
          alt="Premium vehicle photography representing motor insurance"
        />
      </div>

      <div className="sp-autobase__overlay" />

      <div className="container-custom sp-autobase__inner">
        <div className="sp-autobase__top">
          <span>03 / FEATURED INSURANCE</span>
          <span>AUTOBASE MOTOR</span>
        </div>

        <div className="sp-autobase__content">
          <div className="sp-autobase__line" />

          <p className="sp-autobase__eyebrow">
            SINGLEPOINT MOTOR SOLUTIONS
          </p>

          <h2>
            Confidence
            <br />
            on every journey.
          </h2>

          <p className="sp-autobase__description">
            Discover Autobase Motor Insurance, one of
            Singlepoint's key products. Understand your
            options, ask the right questions and take
            the next step toward getting covered.
          </p>

          <Link
            to="/products/autobase-motor"
            className="sp-autobase__button"
          >
            Explore Autobase
            <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="sp-autobase__bottom">
          <span>UNDERSTAND YOUR COVERAGE</span>
          <span>EXPLORE / ENQUIRE / APPLY</span>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   WHY SINGLEPOINT
   ========================================== */

function WhySinglepoint() {
  return (
    <section className="sp-why">
      <div className="container-custom">
        <SectionIntro
          index="04"
          eyebrow="THE SINGLEPOINT ADVANTAGE"
          title={
            <>
              An advisor,
              <br />
              not just a policy.
            </>
          }
          description="Insurance is more valuable when it is supported by careful risk assessment, effective placement and dependable assistance."
        />

        <div className="sp-why__layout">
          <div className="sp-why__photo">
            <EditorialImage
              src={homeImages.corporate}
              alt="Professional corporate office environment"
            />

            <div className="sp-why__photo-label">
              <span>
                RISK / ADVISORY / PROTECTION
              </span>
              <span>SP—04</span>
            </div>
          </div>

          <div className="sp-why__points">
            {advantages.map((item) => (
              <div
                className="sp-why__point"
                key={item.number}
              >
                <span className="sp-why__number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <ChevronRight
                  size={19}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="sp-why__footer">
          <p>
            Our only policy:
            <strong> Customer Satisfaction.</strong>
          </p>

          <Link to="/about">
            About Singlepoint
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   RISK MANAGEMENT PROCESS
   ========================================== */

function RiskManagement() {
  const [active, setActive] = useState(0);

  const current = stages[active];

  return (
    <section className="sp-risk">
      <div className="container-custom">
        <SectionIntro
          index="05"
          eyebrow="RISK MANAGEMENT"
          title={
            <>
              A structured
              <br />
              approach to risk.
            </>
          }
          description="Our risk management cycle progresses through four interconnected stages."
        />

        <div className="sp-risk__layout">
          <div
            className="sp-risk__steps"
            role="group"
            aria-label="Risk management stages"
          >
            {stages.map((stage, index) => (
              <button
                type="button"
                key={stage.number}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`sp-risk__step ${
                  active === index ? "is-active" : ""
                }`}
              >
                <span>{stage.number}</span>

                <strong>{stage.title}</strong>

                <ArrowUpRight size={19} />
              </button>
            ))}
          </div>

          <div
            className="sp-risk__detail"
            key={current.number}
            aria-live="polite"
          >
            <div className="sp-risk__detail-top">
              <span>CURRENT STAGE</span>
              <span>{current.number} / 04</span>
            </div>

            <div className="sp-risk__detail-center">
              <div className="sp-risk__large-number">
                {current.number}
              </div>

              <p className="sp-small-label">
                {current.label}
              </p>

              <h3>{current.title}</h3>

              <p>{current.description}</p>
            </div>

            <div className="sp-risk__detail-bottom">
              <ShieldCheck
                size={20}
                strokeWidth={1.5}
              />

              <span>
                SINGLEPOINT RISK MANAGEMENT CYCLE
              </span>
            </div>
          </div>
        </div>

        <div className="sp-section-link">
          <span>
            IDENTIFY / ASSESS / CONTROL / REVIEW
          </span>

          <Link to="/risk-management">
            Explore Risk Advisory
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   SERVICE PRINCIPLES CAROUSEL
   ========================================== */

const experienceSlideDuration = 7500;

function ClientExperience() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const total = experienceSlides.length;
  const item = experienceSlides[active];

  function goTo(index) {
    setActive((index + total) % total);
  }

  useEffect(() => {
    if (!playing) return undefined;

    const timer = window.setInterval(() => {
      setActive((previous) => (previous + 1) % total);
    }, experienceSlideDuration);

    return () => window.clearInterval(timer);
  }, [playing, total]);

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    }
  }

  return (
    <section className="sp-experience">
      <div className="container-custom">
        <div className="sp-experience__top">
          <span>
            06 / THE SINGLEPOINT APPROACH
          </span>

          <span>OUR SERVICE PRINCIPLES</span>
        </div>

        <div
          className="sp-experience__stage"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setPlaying(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Singlepoint service principles"
        >
          <div
            key={item.index}
            className="sp-experience__content"
          >
            <p className="sp-experience__label">
              {item.label}
            </p>

            <h2>{item.heading}</h2>

            <p className="sp-experience__description">
              {item.body}
            </p>

            <span className="sp-experience__attribution">
              SINGLEPOINT INSURANCE — {item.footer}
            </span>
          </div>
        </div>

        <div className="sp-experience__controls">
          <div className="sp-experience__pagination">
            <span>
              {String(active + 1).padStart(2, "0")}
            </span>

            <div className="sp-experience__progress">
              <span
                style={{
                  width: `${
                    ((active + 1) / total) * 100
                  }%`,
                }}
              />
            </div>

            <span>
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="sp-experience__buttons">
            <button
              type="button"
              className="sp-home-playback"
              onClick={() =>
                setPlaying((previous) => !previous)
              }
              aria-label={
                playing
                  ? "Pause slideshow"
                  : "Play slideshow"
              }
            >
              {playing && (
                <span
                  key={active}
                  className="sp-home-playback__progress"
                  style={{ "--sp-playback-duration": `${experienceSlideDuration}ms` }}
                  aria-hidden="true"
                />
              )}
              {playing ? (
                <Pause size={18} />
              ) : (
                <Play size={18} />
              )}
            </button>

            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous principle"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next principle"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   CONSULTATION SECTION
   ========================================== */

function ConsultationCTA() {
  return (
    <section className="sp-consultation">
      <div className="container-custom">
        <div className="sp-consultation__top">
          <span>
            07 / START THE CONVERSATION
          </span>

          <span>
            SINGLEPOINT INSURANCE AGENCY
          </span>
        </div>

        <div className="sp-consultation__layout">
          <div>
            <p className="sp-small-label">
              YOUR NEXT STEP
            </p>

            <h2>
              Better protection
              <br />
              begins with clarity.
            </h2>
          </div>

          <div className="sp-consultation__action">
            <p>
              Speak with the Singlepoint team
              to explore insurance solutions
              relevant to your needs.
            </p>

            <Link to="/consultation">
              Book a Free Consultation
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        <div className="sp-consultation__bottom">
          <span>
            ONE POINT. TOTAL PROTECTION.
          </span>

          <a href="mailto:insuranceteam@singlepoint.ng">
            insuranceteam@singlepoint.ng
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   MAIN HOMEPAGE
   ========================================== */

export default function Home() {
  const homeRef = useRef(null);

  useEffect(() => {
    const sections = homeRef.current.querySelectorAll(".sp-home__panel > section");
    const observer = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const height = borderBoxSize?.[0]?.blockSize ?? target.getBoundingClientRect().height;
        target.style.setProperty("--sp-panel-height", `${height}px`);
      }
    });

    sections.forEach((section) => observer.observe(section, { box: "border-box" }));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="sp-home" ref={homeRef}>
      <div className="sp-home__panel">
        <Hero />
      </div>
      <div className="sp-home__panel">
        <InsurancePortfolio />
      </div>
      <div className="sp-home__panel">
        <AutobaseFeature />
      </div>
      <div className="sp-home__panel">
        <WhySinglepoint />
      </div>
      <div className="sp-home__panel">
        <RiskManagement />
      </div>
      <div className="sp-home__panel">
        <ClientExperience />
      </div>
      <div className="sp-home__panel">
        <ConsultationCTA />
      </div>
    </main>
  );
}

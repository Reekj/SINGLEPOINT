
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", path: "/about" },
    { label: "Risk Management", path: "/risk-management" },
    { label: "Claims Support", path: "/claims" },
    { label: "Contact Us", path: "/contact" },
  ],
  insurance: [
    { label: "Autobase Motor", path: "/products/autobase-motor" },
    { label: "Third-Party Insurance", path: "/products/third-party-motor" },
    { label: "Home & Property", path: "/products/home-property" },
    { label: "Business Insurance", path: "/products/business" },
    { label: "All Products", path: "/products" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-section">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Company */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-16 items-center justify-center rounded-lg bg-white p-1">
                <img
                  src="/images/singlepoint-logo.png"
                  alt="Singlepoint Insurance"
                  className="max-h-12 w-full object-contain"
                />
              </div>

              <div>
                <p className="font-bold text-heading">
                  SINGLEPOINT
                </p>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-body">
                  INSURANCE AGENCY
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-xs text-sm leading-7 text-body">
              A dependable point of support for your
              insurance and risk management needs.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-heading">
              <ShieldCheck size={19} className="text-secondary" />
              One Point. Total Protection.
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="mb-6 !text-base font-semibold text-heading">
              Company
            </h3>

            <div className="flex flex-col gap-4">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-body transition hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Insurance Links */}
          <div>
            <h3 className="mb-6 !text-base font-semibold text-heading">
              Insurance
            </h3>

            <div className="flex flex-col gap-4">
              {footerLinks.insurance.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-body transition hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 !text-base font-semibold text-heading">
              Get in Touch
            </h3>

            <div className="flex flex-col gap-5 text-sm text-body">
              <a
                href="mailto:insuranceteam@singlepoint.ng"
                className="flex items-start gap-3 break-all hover:text-primary"
              >
                <Mail size={18} className="shrink-0 text-secondary" />
                insuranceteam@singlepoint.ng
              </a>

              <a
                href="tel:+2347038907330"
                className="flex items-center gap-3 hover:text-primary"
              >
                <Phone size={18} className="text-secondary" />
                +234 703 890 7330
              </a>

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-secondary"
                />
                <span>
                  Lagos • Abuja • Ibadan • Port Harcourt
                </span>
              </div>
            </div>

            <Link
              to="/consultation"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Request a Consultation
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-7 text-xs text-muted md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Singlepoint Insurance Agency.
            All rights reserved.
          </p>

          <p>One Point. Total Protection.</p>
        </div>
      </div>
    </footer>
  );
}

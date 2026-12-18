
import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Mail,
  Phone,
} from "lucide-react";
import { products } from "../../data/products.js";

const pages = {
  about: {
    eyebrow: "Who We Are",
    title: "A single point for every risk.",
    description:
      "Singlepoint Insurance Agency provides insurance solutions, risk management advisory and support for individuals and businesses.",
    details:
      "Our approach focuses on understanding client needs, arranging suitable insurance programmes and supporting customers through the insurance process.",
  },
  "risk-management": {
    eyebrow: "Risk Management Advisory",
    title: "Understand risk. Plan with confidence.",
    description:
      "Singlepoint's risk management process identifies, evaluates, controls and reviews the risks facing individuals and organisations.",
    details:
      "Our services include risk identification, programme design, insurance placement strategy, claims advocacy, policy audits and renewal negotiation.",
  },
  claims: {
    eyebrow: "Claims Support",
    title: "Support when it matters.",
    description:
      "Singlepoint places importance on helping customers through the claims process.",
    details:
      "Contact our team for assistance with claim preparation, submission and follow-up. Requirements depend on your policy and the nature of the claim.",
  },
  contact: {
    eyebrow: "Contact Singlepoint",
    title: "We're here to help.",
    description:
      "Speak with the Singlepoint team about insurance products, policy enquiries and risk management services.",
    details:
      "Email insuranceteam@singlepoint.ng or call +234 703 890 7330.",
  },
  consultation: {
    eyebrow: "Free Consultation",
    title: "Let's talk about your protection.",
    description:
      "Book a conversation with Singlepoint to explore the coverage options relevant to your needs.",
    details:
      "Contact our team to request a consultation. An online appointment booking form will be integrated in a subsequent development phase.",
  },
};

export default function ContentPage({ page }) {
  const { slug } = useParams();

  const product = page === "product"
    ? products.find((item) => item.id === slug)
    : null;

  const content = product
    ? {
        eyebrow: product.category,
        title: product.name,
        description: product.description,
        details:
          "Our team can explain available coverage options, required documents, application steps and applicable policy terms.",
      }
    : page === "product"
      ? null
      : pages[page];

  if (!content) {
    return (
      <main className="container-custom py-28">
        <h1 className="!text-4xl">Page not found</h1>
        <p className="mt-5 text-body">
          This page or insurance product could not be found.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 font-semibold text-primary"
        >
          <ArrowLeft size={18} />
          Browse Insurance Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-page">
      <section className="border-b border-border bg-section py-20 lg:py-28">
        <div className="container-custom">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            {content.eyebrow}
          </p>

          <h1 className="max-w-4xl text-heading">
            {content.title}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-body">
            {content.description}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
              <ShieldCheck size={30} />
            </div>

            <h2 className="!text-3xl">
              How Singlepoint can help
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-body">
              {content.details}
            </p>

            {product && (
              <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
                Specific benefits, eligibility, pricing,
                exclusions and application requirements will
                be displayed once the approved product
                documentation is available.
              </p>
            )}
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-7 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Need Assistance?
            </p>

            <h3 className="mt-4 !text-2xl">
              Speak with our team.
            </h3>

            <p className="mt-4 text-sm leading-7 text-body">
              Contact Singlepoint to discuss your enquiry
              and the next steps.
            </p>

            <Link
              to="/contact"
              className="btn btn-primary mt-7 w-full !rounded-xl"
            >
              Contact Us
              <ArrowRight size={17} />
            </Link>

            <div className="mt-7 space-y-4 border-t border-border pt-6">
              <a
                href="mailto:insuranceteam@singlepoint.ng"
                className="flex items-start gap-3 break-all text-sm text-body hover:text-primary"
              >
                <Mail size={18} className="shrink-0" />
                insuranceteam@singlepoint.ng
              </a>

              <a
                href="tel:+2347038907330"
                className="flex items-center gap-3 text-sm text-body hover:text-primary"
              >
                <Phone size={18} />
                +234 703 890 7330
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

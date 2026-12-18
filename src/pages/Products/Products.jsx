
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  ShieldCheck,
  House,
  BriefcaseBusiness,
  HeartPulse,
  Users,
  Truck,
  Ship,
} from "lucide-react";
import {
  products,
  productCategories,
} from "../../data/products.js";

const icons = {
  car: CarFront,
  "car-front": CarFront,
  "shield-check": ShieldCheck,
  house: House,
  "briefcase-business": BriefcaseBusiness,
  "heart-pulse": HeartPulse,
  users: Users,
  truck: Truck,
  ship: Ship,
};

export default function Products() {
  const [category, setCategory] = useState("All Products");

  const filteredProducts =
    category === "All Products"
      ? products
      : products.filter(
          (product) => product.category === category
        );

  return (
    <main className="min-h-screen bg-page">
      <section className="border-b border-border bg-section py-20 lg:py-28">
        <div className="container-custom">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            Our Insurance Solutions
          </p>

          <h1 className="max-w-4xl text-heading">
            Find protection for what matters.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-body md:text-lg">
            Discover Singlepoint's range of insurance
            products for individuals, families, businesses
            and organisations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter insurance products"
          >
            {productCategories.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                  category === item
                    ? "border-primary bg-primary text-background"
                    : "border-border bg-surface text-body hover:border-secondary"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const Icon = icons[product.icon] || ShieldCheck;

              return (
                <Link
                  to={`/products/${product.id}`}
                  key={product.id}
                  className="group flex min-h-[290px] flex-col rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                      <Icon size={27} strokeWidth={1.6} />
                    </span>

                    {product.featured && (
                      <span className="rounded-full bg-secondary/15 px-3 py-1 text-[11px] font-semibold text-secondary">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-secondary">
                    {product.category}
                  </p>

                  <h2 className="!text-xl !font-semibold text-heading">
                    {product.name}
                  </h2>

                  <p className="mt-4 flex-1 text-sm leading-7 text-body">
                    {product.description}
                  </p>

                  <span className="mt-8 flex items-center gap-2 text-sm font-semibold text-primary">
                    View Details
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-16 rounded-3xl border border-border bg-section p-8 md:p-12">
            <h2 className="!text-2xl text-heading">
              Need help choosing a policy?
            </h2>
            <p className="mt-4 max-w-xl text-body">
              Our team can help you understand the available
              options and the next steps for getting covered.
            </p>

            <Link
              to="/consultation"
              className="btn btn-primary mt-7 !rounded-full"
            >
              Request a Consultation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
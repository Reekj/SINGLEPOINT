
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext.jsx";

import "./Navbar.css";

const mainLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Insurance", path: "/products" },
  { label: "Risk Advisory", path: "/risk-management" },
  { label: "Claims", path: "/claims" },
  { label: "Contact", path: "/contact" },
];

const productLinks = [
  { label: "All Insurance Products", path: "/products" },
  { label: "Autobase Motor", path: "/products/autobase-motor" },
  { label: "Third-Party Motor", path: "/products/third-party-motor" },
  { label: "Comprehensive Motor", path: "/products/comprehensive-motor" },
  { label: "Home & Property", path: "/products/home-property" },
  { label: "Business Insurance", path: "/products/business" },
  { label: "Health Insurance", path: "/products/health" },
  { label: "Group Life", path: "/products/group-life" },
];

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const options = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
    { value: "system", label: "System", Icon: Monitor },
  ];

  const current = options.find(
    (option) => option.value === theme
  ) || options[2];

  const CurrentIcon = current.Icon;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Select color theme"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:bg-page"
      >
        <CurrentIcon size={18} />
      </button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default"
            aria-label="Close theme menu"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 top-12 z-50 w-40 overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-xl">
            {options.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setTheme(value);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  theme === value
                    ? "bg-page font-semibold text-primary"
                    : "text-body hover:bg-page"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Brand({ onClick }) {
  return (
    <Link to="/" aria-label="Singlepoint Insurance home" className="sp-nav-brand" onClick={onClick}>
      <span className="sp-nav-brand__mark" aria-hidden="true" />
      <span className="sp-nav-brand__name">
        <strong>Singlepoint</strong>
        <span>Insurance Agency</span>
      </span>
    </Link>
  );
}

function MenuToggle({ open = false, onClick, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="sp-nav-toggle"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-controls="sp-navigation"
      aria-expanded={open}
      onClick={onClick}
    >
      <span className="sp-nav-toggle__label">{open ? "Close" : "Menu"}</span>
      <span className="sp-nav-toggle__icon" aria-hidden="true">
        <span />
        <span />
      </span>
    </button>
  );
}

export default function Navbar() {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const closerRef = useRef(null);
  const timelineRef = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const context = gsap.context((scope) => {
      const select = scope.selector;
      const backdrop = select(".sp-navigation__backdrop");
      const panels = select(".sp-navigation__strips span");
      const frame = select(".sp-navigation__frame");
      const labels = select(".sp-navigation__link > span");
      const products = select(".sp-navigation__products");

      timelineRef.current = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.inOut" },
        onReverseComplete: () => dialog.close(),
      })
        .fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none" }, 0)
        .fromTo(panels, {
          scaleY: 0,
          transformOrigin: (index) => index % 2 === 0 ? "top center" : "bottom center",
        }, { scaleY: 1, duration: 0.7, stagger: 0.06 }, 0)
        .fromTo(frame, { opacity: 0, scale: 0.96 }, {
          opacity: 1, scale: 1, duration: 0.48, ease: "power2.out",
        }, 0.28)
        .fromTo(labels, { yPercent: 115, rotation: 4, opacity: 0 }, {
          yPercent: 0, rotation: 0, opacity: 1, duration: 0.66, stagger: 0.055, ease: "power4.out",
        }, 0.32)
        .fromTo(products, { y: 18, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.4, ease: "power2.out",
        }, 0.45);
    }, dialog);

    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog.open) {
      timelineRef.current.pause(0);
      dialog.close();
    }
  }, [pathname]);

  function openMenu() {
    const dialog = dialogRef.current;
    if (dialog.open) return;

    openerRef.current.setAttribute("aria-expanded", "true");
    dialog.showModal();
    dialog.scrollTop = 0;
    closerRef.current.focus({ preventScroll: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timelineRef.current.progress(1).pause();
    } else {
      timelineRef.current.play(0);
    }
  }

  function closeMenu() {
    const timeline = timelineRef.current;
    if (timeline.time() === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline.pause(0);
      dialogRef.current.close();
    } else {
      timeline.reverse();
    }
  }

  function closeForLink(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    timelineRef.current.pause(0);
    dialogRef.current.close();
  }

  return (
    <>
      <header className="sp-site-header">
        <div className="sp-nav-bar container-custom">
          <Brand />
          <div className="sp-nav-actions">
            <ThemeSwitcher />
            <Link to="/consultation" className="sp-nav-consultation">
              Get Covered <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <MenuToggle buttonRef={openerRef} onClick={openMenu} />
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="sp-navigation"
        className="sp-navigation"
        aria-label="Site navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => openerRef.current?.setAttribute("aria-expanded", "false")}
      >
        <div className="sp-navigation__backdrop" aria-hidden="true" />
        <div className="sp-navigation__strips" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
        <div className="sp-navigation__frame" aria-hidden="true" />

        <div className="sp-nav-bar container-custom">
          <Brand onClick={closeForLink} />
          <div className="sp-nav-actions">
            <Link to="/consultation" className="sp-navigation__consultation" onClick={closeForLink}>
              <span>Get Covered</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <MenuToggle open buttonRef={closerRef} onClick={closeMenu} />
          </div>
        </div>

        <div className="sp-navigation__inner container-custom">
          <nav className="sp-navigation__primary" aria-label="Main navigation">
            {mainLinks.map(({ label, path }) => (
              <NavLink key={path} to={path} end={path === "/"} className="sp-navigation__link" onClick={closeForLink}>
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <nav className="sp-navigation__products" aria-label="Insurance products">
            <p>Insurance products</p>
            {productLinks.map(({ label, path }) => (
              <NavLink key={path} to={path} end={path === "/products"} onClick={closeForLink}>
                {label}
                <ArrowRight size={15} aria-hidden="true" />
              </NavLink>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}

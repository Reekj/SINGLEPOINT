
import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Home from "./pages/Home/Home.jsx";
import Products from "./pages/Products/Products.jsx";
import ContentPage from "./pages/ContentPage/ContentPage.jsx";

import "./PageTransition.css";

export default function App() {
  const location = useLocation();
  const [shownLocation, setShownLocation] = useState(location);
  const routeLocation = shownLocation.pathname === location.pathname ? location : shownLocation;
  const routeRef = useRef(null);
  const currentPath = useRef(location.pathname);

  useLayoutEffect(() => {
    if (currentPath.current === location.pathname) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let canceled = false;
    const commit = () => {
      if (!canceled) flushSync(() => setShownLocation(location));
    };

    if (!reduceMotion && typeof document.startViewTransition === "function") {
      const transition = document.startViewTransition(commit);
      transition.ready.catch(() => {}); // A newer navigation can skip the snapshot.
      return () => {
        canceled = true;
        transition.skipTransition();
      };
    }

    let reveal;
    const frame = requestAnimationFrame(() => {
      commit();
      if (!reduceMotion) {
        const page = routeRef.current;
        const revealStart = Math.max(0, window.innerHeight - page.getBoundingClientRect().top);
        reveal = page.animate(
          [{ clipPath: `inset(${revealStart}px 0 0)` }, { clipPath: "inset(0)" }],
          { duration: 700, easing: "cubic-bezier(0.38, 0.05, 0.48, 0.92)" }
        );
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      reveal?.cancel();
    };
  }, [location]);

  useLayoutEffect(() => {
    if (currentPath.current !== routeLocation.pathname) {
      currentPath.current = routeLocation.pathname;
      routeRef.current.focus({ preventScroll: true });
    }

    const anchor = routeLocation.hash && document.getElementById(routeLocation.hash.slice(1));
    if (anchor) {
      (anchor.closest(".sp-home__panel") ?? anchor).scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [routeLocation.pathname, routeLocation.hash]);

  return (
    <>
      <Navbar />

      <div className="sp-route" ref={routeRef} tabIndex={-1}>
        <Routes location={routeLocation}>
          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route
            path="/products/:slug"
            element={<ContentPage page="product" />}
          />

          <Route
            path="/about"
            element={<ContentPage page="about" />}
          />

          <Route
            path="/risk-management"
            element={<ContentPage page="risk-management" />}
          />

          <Route
            path="/claims"
            element={<ContentPage page="claims" />}
          />

          <Route
            path="/contact"
            element={<ContentPage page="contact" />}
          />

          <Route
            path="/consultation"
            element={<ContentPage page="consultation" />}
          />

          <Route
            path="*"
            element={<ContentPage page="not-found" />}
          />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

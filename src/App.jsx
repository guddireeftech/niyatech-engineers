import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import { jumpTo, scrollToY } from "./lib/scrollEngine";

const PAGES = {
  "/": Home,
  // "/about": About,
  // "/products": Products,
  // "/gallery": Gallery,
  // "/contact": Contact,
};

const TITLES = {
  "/": "Niyatech Engineers Pvt Ltd | Leading Name in Marking & Coding Industry",
  "/about": "About Us | Niyatech Engineers Pvt Ltd",
  "/products": "Products | Niyatech Engineers Pvt Ltd",
  "/gallery": "Gallery | Niyatech Engineers Pvt Ltd",
  "/contact": "Contact Us | Niyatech Engineers Pvt Ltd",
};

const HEADER_OFFSET = 74;

/* Hash routes:  #/            home
                 #/about       about
                 #/products    all products
                 #/products/cij products page, scrolled to a category
                 #/gallery     gallery
                 #/contact     contact                                   */
function parseHash() {
  const raw = window.location.hash.replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);
  const first = parts[0] ? parts[0].toLowerCase() : "";
  const route = first && PAGES["/" + first] ? "/" + first : "/";
  let section = "";
  if (parts[1]) {
    try {
      section = decodeURIComponent(parts[1]);
    } catch {
      section = parts[1];
    }
  }
  return { route, section };
}

function readLocation() {
  const raw = window.location.hash.replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);
  // unknown hash -> normalise to home
  if (parts[0] && !PAGES["/" + parts[0].toLowerCase()]) {
    window.history.replaceState(null, "", "#/");
    return { route: "/", section: "" };
  }
  // no hash at all -> give the URL a clean '#/' so back/forward behaves
  if (!raw) window.history.replaceState(null, "", "#/");
  return parseHash();
}

export default function App() {
  const [loc, setLoc] = useState(readLocation);
  const prevRouteRef = useRef(null);
  const firstRunRef = useRef(true);
  const progressRef = useRef(null);
  const toTopRef = useRef(null);

  /* ---------------- hash router ---------------- */
  useEffect(() => {
    const onHash = () => setLoc(readLocation());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  /* ---------------- route change: title + scroll position ---------------- */
  useLayoutEffect(() => {
    document.title = TITLES[loc.route] || TITLES["/"];
    const firstRun = firstRunRef.current;
    firstRunRef.current = false;
    const sameRoute = !firstRun && prevRouteRef.current === loc.route;
    prevRouteRef.current = loc.route;

    const target = loc.section ? document.getElementById(loc.section) : null;
    const y = target
      ? Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
        )
      : 0;

    if (firstRun || !sameRoute) {
      // new page: land on the top (or the requested section) instantly
      jumpTo(y);
    } else {
      // same page, different section (category chips / footer links): glide there
      scrollToY(y);
    }
  }, [loc]);

  /* ---------------- scroll progress bar + back-to-top visibility ---------------- */
  useEffect(() => {
    const doc = document.documentElement;
    const onScroll = () => {
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${p})`;
      if (toTopRef.current)
        toTopRef.current.classList.toggle("show", window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [loc]);

  /* ---------------- scroll effects: data-fx -> .is-in ---------------- */
  useEffect(() => {
    const els = document.querySelectorAll("[data-fx]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    els.forEach((el) => {
      const fx = el.getAttribute("data-fx");
      if (!fx || fx === "parallax" || el.classList.contains("is-in")) return;
      const delay = el.getAttribute("data-fx-delay");
      if (delay) el.style.setProperty("--fx-delay", delay);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loc]);

  /* ---------------- parallax (data-fx="parallax" + data-fx-speed) ---------------- */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-fx="parallax"]'));
    if (els.length === 0) return undefined;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 1;
      els.forEach((el) => {
        if (!el.offsetParent) return;
        const parentTop =
          el.offsetParent.getBoundingClientRect().top + window.scrollY;
        const centerY = parentTop + el.offsetTop + el.offsetHeight / 2;
        const mid = centerY - window.scrollY - vh / 2;
        const speed =
          parseFloat(el.getAttribute("data-fx-speed") || "0.3") || 0.3;
        el.style.transform = `translate3d(0, ${(mid * speed).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [loc]);

  const Page = PAGES[loc.route] || Home;

  return (
    <>
      <div
        className="scroll-progress"
        ref={progressRef}
        aria-hidden="true"
      ></div>
      <Header route={loc.route} />
      <main key={loc.route}>
        <Page />
      </main>
      <Footer />
      <button
        type="button"
        className="to-top"
        ref={toTopRef}
        aria-label="Back to top"
        onClick={() => scrollToY(0)}
      >
        &#8593;
      </button>
    </>
  );
}

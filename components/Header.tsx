"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navItems = [
  ["Stay", "stay"],
  ["Retreat", "retreat"],
  ["Yoga", "yoga"],
  ["Sound", "sound"],
  ["Wellness", "wellness"],
  ["Dining", "dining"],
  ["Events", "events"],
  ["Visit", "visit"],
] as const;

export const bookingUrl = "https://udarabali.reserveonline.id/book/670";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", ...navItems.map(([, id]) => id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Udara Bali home" onClick={() => setOpen(false)}>
        <Image src="/images/logo.svg" alt="Udara Bali — Yoga, Detox, Spa" width={180} height={47} priority />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <a className="button header-book" href={bookingUrl} target="_blank" rel="noreferrer">
        Book your stay
      </a>
      <button
        className={`menu-toggle${open ? " is-open" : ""}`}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="button" href={bookingUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          Book your stay
        </a>
      </nav>
    </header>
  );
}

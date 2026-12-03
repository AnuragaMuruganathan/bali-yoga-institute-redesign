"use client";

import { useState } from "react";

const links = [
  ["About", "/#about"],
  ["Courses", "/#courses"],
  ["Student life", "/#student-life"],
  ["Bali guide", "/#bali-guide"],
  ["Resources", "/#resources"],
  ["FAQ", "/#faq"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${open ? " menu-open" : ""}`}>
      <div className="header-inner">
        <a href="/" className="brand-link" aria-label="Bali Yoga Institute home" onClick={() => setOpen(false)}>
          <img src="/images/logo-240.webp" srcSet="/images/logo-240.webp 240w, /images/logo-480.webp 480w" sizes="96px" width="120" height="80" alt="Bali Yoga Institute" className="brand-logo" fetchPriority="high" />
        </a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className={`menu-icon${open ? " is-open" : ""}`}><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Primary navigation">
          {links.map(([label, href]) => <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>{label}</a>)}
          <a href="/book-now" className="button button-small nav-cta" onClick={() => setOpen(false)}>Book now</a>
        </nav>
        <a href="/book-now" className="button button-small desktop-book" onClick={() => setOpen(false)}>Book now</a>
      </div>
    </header>
  );
}

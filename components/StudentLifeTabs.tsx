"use client";

import { useState } from "react";

const items = [
  { id: "accommodation", label: "Accommodation", title: "Settle into your training stay", text: "Room options and inclusions are confirmed before booking.", bullets: ["Ask about private and shared options", "Receive confirmed stay details before payment"] },
  { id: "food", label: "Food", title: "Food that supports your routine", text: "Meal arrangements and dietary needs are discussed before arrival.", bullets: ["Share dietary requirements in advance", "Receive clear meal information with your stay"] },
  { id: "excursions", label: "Excursions", title: "Experience Bali beyond the mat", text: "Free-time suggestions help you explore without losing sight of your training.", bullets: ["Nature and cultural activities", "Suggestions suited to your free time"] },
  { id: "airport", label: "Airport", title: "Plan a smooth arrival", text: "Transfer requirements are confirmed using your arrival details.", bullets: ["Share flight details before arrival", "Receive clear pickup arrangements"] },
  { id: "support", label: "Support", title: "Guidance before and during training", text: "Ask practical questions as you prepare for your course and time in Bali.", bullets: ["Pre-arrival guidance", "Support throughout your learning journey"] },
];

export default function StudentLifeTabs() {
  const [active, setActive] = useState(items[0].id);
  const current = items.find((item) => item.id === active) ?? items[0];

  return (
    <div className="life-tabs">
      <div className="tab-list" role="tablist" aria-label="Student life topics">
        {items.map((item) => <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-selected={active === item.id} aria-controls={`panel-${item.id}`} className={active === item.id ? "tab-button active" : "tab-button"} onClick={() => setActive(item.id)}>{item.label}</button>)}
      </div>
      <div className="tab-panel" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
        <p className="tab-title">{current.title}</p>
        <p>{current.text}</p>
        <ul className="check-list">{current.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        <a className="text-link" href="/contact-us">Ask about student life <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}

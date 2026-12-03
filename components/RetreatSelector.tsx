"use client";

import { KeyboardEvent, useState } from "react";
import { bookingUrl } from "./Header";

const programs = [
  {
    name: "Yoga Retreat",
    title: "A stay shaped around you",
    description: "Choose your arrival day and length of stay, with wellness included throughout.",
    inclusions: ["Daily yoga classes", "Sound healing ceremonies", "Full-board meals", "Spa treatments & facilities"],
  },
  {
    name: "Rejuvenating",
    title: "Five or seven days to reset",
    description: "A guided liquid or raw-vegan cleanse beginning every Saturday.",
    inclusions: ["Wellness coach guidance", "Yoga & meditation", "Balinese spa treatments", "Natural supplements"],
  },
  {
    name: "Vitality Reboot",
    title: "A deeper cleanse from 14 days",
    description: "An extended programme combining nourishment, movement and therapeutic care.",
    inclusions: ["Liquid or raw-vegan fast", "Daily yoga & meditation", "Private healing therapies", "Nutritional guidance"],
  },
];

export default function RetreatSelector() {
  const [selected, setSelected] = useState(0);
  const program = programs[selected];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (selected + direction + programs.length) % programs.length;
    setSelected(next);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']");
    tabs[next]?.focus();
  };

  return (
    <div className="retreat-selector">
      <div className="program-tabs" role="tablist" aria-label="Retreat programmes" onKeyDown={onKeyDown}>
        {programs.map((item, index) => (
          <button
            key={item.name}
            id={`program-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls="program-panel"
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        key={program.name}
        id="program-panel"
        className="program-panel"
        role="tabpanel"
        aria-labelledby={`program-tab-${selected}`}
      >
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <ul className="program-inclusions">
          {program.inclusions.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <a className="button button-cyan" href={bookingUrl} target="_blank" rel="noreferrer">
        Book your stay
      </a>
    </div>
  );
}

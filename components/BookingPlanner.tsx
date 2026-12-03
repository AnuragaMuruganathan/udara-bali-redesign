"use client";

import { useState } from "react";
import { bookingUrl } from "./Header";

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function BookingPlanner() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const dateRange = checkIn && checkOut ? `${formatDate(checkIn)} - ${formatDate(checkOut)}` : "";

  return (
    <form className="booking-planner" action={bookingUrl} method="get" target="_blank">
      <input type="hidden" name="daterange" value={dateRange} />
      <input type="hidden" name="child" value="0" />
      <input type="hidden" name="infant" value="0" />
      <div className="booking-fields">
        <label>
          Check in
          <input
            type="date"
            name="checkin"
            value={checkIn}
            required
            onChange={(event) => {
              setCheckIn(event.target.value);
              if (checkOut && checkOut <= event.target.value) setCheckOut("");
            }}
          />
        </label>
        <label>
          Check out
          <input
            type="date"
            name="checkout"
            value={checkOut}
            min={checkIn || undefined}
            required
            onChange={(event) => setCheckOut(event.target.value)}
          />
        </label>
      </div>
      <div className="booking-fields">
        <label>
          Adults
          <select name="adult" defaultValue="2">
            {Array.from({ length: 15 }, (_, index) => (
              <option key={index + 1} value={index + 1}>{index + 1}</option>
            ))}
          </select>
        </label>
        <label>
          Promo code
          <input type="text" name="promocode" autoComplete="off" placeholder="If you have one" />
        </label>
      </div>
      <button className="button button-dark" type="submit">Check availability</button>
      <p>Continue to Udara’s reservation page to confirm your room and rate.</p>
    </form>
  );
}

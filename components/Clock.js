"use client";
import { useEffect, useState } from "react";

const TZ = "Asia/Manila";
const greet = (h) => (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");

export default function Clock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  let hello = "Hello", time = "--:--:--";
  if (now) {
    const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false, timeZone: TZ }).format(now)) % 24;
    hello = greet(hour);
    time = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: TZ }).format(now);
  }

  return (
    <p className="live">
      <span className="pulse" aria-hidden="true" />
      <span>{hello} from Manila</span>
      <span className="sep" aria-hidden="true" />
      <time>{time}</time>
    </p>
  );
}

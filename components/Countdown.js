"use client";
import { useEffect, useState } from "react";

// Lightweight countdown to the wedding date/time — no extra deps needed.
export default function Countdown({ target }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!timeLeft) return null;

  const Box = ({ value, label }) => (
    <div className="glass rounded-xl px-4 py-3 text-center min-w-[70px]">
      <div className="text-2xl md:text-3xl font-bold text-gold-400">{String(value).padStart(2, "0")}</div>
      <div className="text-xs text-gray-300 uppercase tracking-wide">{label}</div>
    </div>
  );

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      <Box value={timeLeft.days} label="Days" />
      <Box value={timeLeft.hours} label="Hours" />
      <Box value={timeLeft.minutes} label="Mins" />
      <Box value={timeLeft.seconds} label="Secs" />
    </div>
  );
}

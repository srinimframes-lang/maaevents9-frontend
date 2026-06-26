"use client";
import { useEffect, useState } from "react";

// Simulates a gently fluctuating viewer count for social proof.
// Swap with a real websocket/analytics feed if you wire one up later.
export default function LiveViewerCounter({ base = 120 }) {
  const [count, setCount] = useState(base);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => Math.max(base, c + Math.floor(Math.random() * 7) - 3));
    }, 4000);
    return () => clearInterval(id);
  }, [base]);

  return (
    <div className="flex items-center gap-2 text-sm text-gray-200">
      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-live" />
      {count.toLocaleString()} watching now
    </div>
  );
}

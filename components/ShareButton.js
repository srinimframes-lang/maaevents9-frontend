"use client";
import toast from "react-hot-toast";

export default function ShareButton({ title, url }) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {}
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  return (
    <button onClick={handleShare} className="px-5 py-2 rounded-full glass gold-border text-gold-300 hover:bg-white/10 transition text-sm">
      🔗 Share
    </button>
  );
}

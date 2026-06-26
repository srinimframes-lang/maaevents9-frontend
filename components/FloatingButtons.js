"use client";

// Floating WhatsApp + Call Now buttons, fixed bottom-right on every live page.
export default function FloatingButtons({ whatsappNumber, callNumber }) {
  const wa = whatsappNumber?.replace(/[^0-9+]/g, "");
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {callNumber && (
        <a
          href={`tel:${callNumber}`}
          className="w-14 h-14 rounded-full bg-navy-700 border border-gold-500 flex items-center justify-center shadow-lg hover:scale-110 transition"
          title="Call Now"
        >
          📞
        </a>
      )}
      {wa && (
        <a
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition text-2xl"
          title="WhatsApp"
        >
          💬
        </a>
      )}
    </div>
  );
}

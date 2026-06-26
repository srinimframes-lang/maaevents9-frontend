"use client";
import { useState, useEffect } from "react";
import Countdown from "./Countdown";
import LiveViewerCounter from "./LiveViewerCounter";
import Gallery from "./Gallery";
import FloatingButtons from "./FloatingButtons";
import ShareButton from "./ShareButton";
import BlessingsSection from "./BlessingsSection";

// Assembles every requested section (1-21) into one premium wedding live
// page, driven entirely by the Event document — zero hardcoding per couple.
export default function EventLivePage({ event }) {
  const weddingDateTime = new Date(`${event.weddingDate.substring(0, 10)}T${event.weddingTime}`);
  const [isLive, setIsLive] = useState(false);
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    // Auto-detect "live" state: once wedding date/time has arrived (or
    // admin override is set), show LIVE badge instead of countdown.
    if (event.isLiveOverride !== null && event.isLiveOverride !== undefined) {
      setIsLive(event.isLiveOverride);
      return;
    }
    setIsLive(Date.now() >= weddingDateTime.getTime());
    const id = setInterval(() => setIsLive(Date.now() >= weddingDateTime.getTime()), 30000);
    return () => clearInterval(id);
  }, [weddingDateTime, event.isLiveOverride]);

  return (
    <main className="bg-navy-900 min-h-screen overflow-x-hidden">
      {/* 1. Full Screen Hero Banner */}
      <section
        className="relative h-screen flex flex-col items-center justify-center text-center px-6"
        style={{
          backgroundImage: `linear-gradient(rgba(10,17,40,0.55),rgba(10,17,40,0.85)), url(${event.coverPhoto?.url || ""})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* 8. Wedding Logo Animation */}
        <div className="animate-float mb-4 text-5xl">💍</div>

        {/* 2. Bride & Groom Names */}
        <h1 className="font-luxury text-4xl md:text-6xl font-bold gold-gradient-text mb-3">
          {event.groomName} & {event.brideName}
        </h1>
        {event.eventTitle && <p className="text-gray-200 text-lg mb-4">{event.eventTitle}</p>}

        {/* 3. Wedding Date & Time */}
        <p className="text-gold-300 mb-6">
          {weddingDateTime.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          {"  •  "}
          {event.weddingTime}
        </p>

        {/* 6. LIVE Badge */}
        {isLive && (
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-600 text-white text-sm font-semibold mb-4 animate-pulse-live">
            ● LIVE NOW
          </span>
        )}

        {/* 7. Countdown Timer before live starts */}
        {!isLive && (
          <div className="mb-6">
            <p className="text-gray-300 mb-3 text-sm uppercase tracking-widest">Live stream starts in</p>
            <Countdown target={weddingDateTime} />
          </div>
        )}

        <div className="flex gap-3 flex-wrap justify-center">
          <ShareButton title={`${event.groomName} & ${event.brideName} Wedding`} url={pageUrl} />
          {event.invitationPdf?.url && (
            // 11. Download Invitation Button
            <a href={event.invitationPdf.url} download className="px-5 py-2 rounded-full bg-gold-500 text-navy-900 font-semibold text-sm hover:bg-gold-400">
              ⬇ Download Invitation
            </a>
          )}
        </div>

        {/* 9. Professional Photography Logo / branding */}
        <p className="absolute bottom-6 text-xs text-gray-400 tracking-widest uppercase">
          Streamed by MaaEvents9 Broadcasting Services
        </p>
      </section>

      {/* 4 & 5. Live YouTube Embedded Player + viewer counter */}
      <section className="px-4 md:px-10 py-12 max-w-5xl mx-auto" id="live">
        <div className="glass rounded-2xl p-3 md:p-5">
          <div className="flex justify-between items-center mb-3 px-2">
            <h2 className="font-luxury text-xl text-gold-400">
              {isLive ? "Live Wedding Stream" : "Stream Will Appear Here"}
            </h2>
            <LiveViewerCounter base={event.viewerCountBase || 120} />
          </div>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden">
            {event.youtubeVideoId ? (
              <iframe
                src={`https://www.youtube.com/embed/${event.youtubeVideoId}?autoplay=0&rel=0&modestbranding=1`}
                title="Wedding Live Stream"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                Stream link not configured
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bride & Groom photo intro */}
      <section className="px-6 py-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-center">
        {event.bridePhoto?.url && (
          <div>
            <img src={event.bridePhoto.url} alt={event.brideName} className="w-48 h-48 object-cover rounded-full mx-auto gold-border" />
            <h3 className="font-luxury text-2xl text-gold-300 mt-4">{event.brideName}</h3>
            <p className="text-gray-400 text-sm">Bride</p>
          </div>
        )}
        {event.groomPhoto?.url && (
          <div>
            <img src={event.groomPhoto.url} alt={event.groomName} className="w-48 h-48 object-cover rounded-full mx-auto gold-border" />
            <h3 className="font-luxury text-2xl text-gold-300 mt-4">{event.groomName}</h3>
            <p className="text-gray-400 text-sm">Groom</p>
          </div>
        )}
      </section>

      {/* 18. Couple Story */}
      {event.coupleStory && (
        <section className="px-6 py-12 max-w-3xl mx-auto text-center" id="story">
          <h2 className="font-luxury text-3xl gold-gradient-text font-bold mb-4">Our Story</h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">{event.coupleStory}</p>
        </section>
      )}

      {/* 19. Event Schedule */}
      {event.schedule?.length > 0 && (
        <section className="px-6 py-12 max-w-3xl mx-auto" id="schedule">
          <h2 className="font-luxury text-3xl gold-gradient-text font-bold text-center mb-8">Event Schedule</h2>
          <div className="space-y-4">
            {event.schedule.map((item, i) => (
              <div key={i} className="glass rounded-xl p-4 flex gap-4 items-start">
                <span className="text-gold-400 font-semibold whitespace-nowrap">{item.time}</span>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  {item.description && <p className="text-gray-400 text-sm">{item.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 16. Family Members Section */}
      {event.familyMembers?.length > 0 && (
        <section className="px-6 py-12 max-w-5xl mx-auto" id="family">
          <h2 className="font-luxury text-3xl gold-gradient-text font-bold text-center mb-8">Family Members</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {event.familyMembers.map((m, i) => (
              <div key={i} className="text-center">
                {m.photo && <img src={m.photo} alt={m.name} className="w-24 h-24 rounded-full object-cover mx-auto gold-border mb-2" />}
                <p className="text-white font-semibold">{m.name}</p>
                <p className="text-gray-400 text-xs">{m.relation}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. Photo Gallery with Lightbox (Zoom/Slideshow/Autoplay) */}
      <Gallery photos={event.galleryPhotos} />

      {/* 12. Google Maps Venue */}
      <section className="px-6 py-12 max-w-4xl mx-auto" id="venue">
        <h2 className="font-luxury text-3xl gold-gradient-text font-bold text-center mb-6">Venue</h2>
        <p className="text-center text-gray-300 mb-4">{event.venue}</p>
        {event.venueMapLink && (
          <div className="rounded-xl overflow-hidden gold-border aspect-video">
            <iframe
              src={event.venueMapLink}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Venue Map"
            />
          </div>
        )}
      </section>

      {/* 17. Blessings Section */}
      <BlessingsSection slug={event.slug} initialBlessings={event.blessings} />

      {/* 20. Gift / QR Code Section */}
      {(event.giftQrCode?.url || event.upiId) && (
        <section className="px-6 py-12 max-w-md mx-auto text-center" id="gift">
          <h2 className="font-luxury text-3xl gold-gradient-text font-bold mb-4">Wedding Gift</h2>
          <p className="text-gray-400 text-sm mb-4">
            Your presence is the greatest gift — but if you'd like to bless the couple further:
          </p>
          {event.giftQrCode?.url && (
            <img src={event.giftQrCode.url} alt="Gift QR Code" className="w-48 mx-auto rounded-xl gold-border mb-3" />
          )}
          {event.upiId && <p className="text-gold-300 font-mono">{event.upiId}</p>}
        </section>
      )}

      {/* 21. Footer */}
      <footer className="px-6 py-10 text-center border-t border-gold-500/20">
        <p className="font-luxury text-xl gold-gradient-text font-bold mb-2">MaaEvents9 Broadcasting Services</p>
        <p className="text-gray-500 text-sm">Premium Wedding Live Streaming • © {new Date().getFullYear()}</p>
      </footer>

      {/* 13/14/15. Floating WhatsApp + Call buttons (Share is up in hero) */}
      <FloatingButtons whatsappNumber={event.whatsappNumber} callNumber={event.callNumber} />

      {/* Background music, muted by default per browser autoplay policy */}
      {event.backgroundMusic?.url && (
        <audio src={event.backgroundMusic.url} loop autoPlay muted className="hidden" />
      )}
    </main>
  );
}

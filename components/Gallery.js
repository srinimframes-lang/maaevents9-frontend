"use client";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

// Photo gallery with zoom, slideshow/autoplay, and fullscreen — supports
// unlimited photos since they're just rendered from the event's array.
export default function Gallery({ photos = [] }) {
  const [index, setIndex] = useState(-1);

  if (!photos.length) return null;

  return (
    <section className="px-6 py-16 max-w-6xl mx-auto" id="gallery">
      <h2 className="font-luxury text-3xl gold-gradient-text font-bold text-center mb-8">
        Photo Gallery
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {photos.map((photo, i) => (
          <button
            key={photo.publicId || i}
            onClick={() => setIndex(i)}
            className="relative overflow-hidden rounded-xl aspect-square gold-border hover:scale-105 transition-transform"
          >
            <img src={photo.url} alt={photo.caption || "Wedding photo"} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({ src: p.url }))}
        plugins={[Zoom, Slideshow, Fullscreen]}
        slideshow={{ autoplay: false, delay: 3000 }}
      />
    </section>
  );
}

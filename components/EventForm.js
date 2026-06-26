"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/api";

// Single shared form used for both "Create New Event" and "Edit Event".
// Handles every field requested: names, date/time, venue, YouTube link,
// cover/bride/groom photos, gallery (multi), background music, WhatsApp.
export default function EventForm({ initialData = null, eventId = null }) {
  const router = useRouter();
  const isEdit = Boolean(eventId);
  const [loading, setLoading] = useState(false);

  const [fields, setFields] = useState({
    brideName: initialData?.brideName || "",
    groomName: initialData?.groomName || "",
    eventTitle: initialData?.eventTitle || "",
    weddingDate: initialData?.weddingDate ? initialData.weddingDate.substring(0, 10) : "",
    weddingTime: initialData?.weddingTime || "",
    venue: initialData?.venue || "",
    venueMapLink: initialData?.venueMapLink || "",
    youtubeLink: initialData?.youtubeLink || "",
    whatsappNumber: initialData?.whatsappNumber || "",
    callNumber: initialData?.callNumber || "",
    coupleStory: initialData?.coupleStory || "",
    upiId: initialData?.upiId || "",
    status: initialData?.status || "published",
  });

  const [files, setFiles] = useState({
    coverPhoto: null,
    bridePhoto: null,
    groomPhoto: null,
    galleryPhotos: [],
    backgroundMusic: null,
  });

  const handleChange = (e) => setFields({ ...fields, [e.target.name]: e.target.value });

  const handleFile = (e) => {
    const { name, files: selected } = e.target;
    if (name === "galleryPhotos") {
      setFiles({ ...files, galleryPhotos: Array.from(selected) });
    } else {
      setFiles({ ...files, [name]: selected[0] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(fields).forEach(([k, v]) => formData.append(k, v));
      if (files.coverPhoto) formData.append("coverPhoto", files.coverPhoto);
      if (files.bridePhoto) formData.append("bridePhoto", files.bridePhoto);
      if (files.groomPhoto) formData.append("groomPhoto", files.groomPhoto);
      if (files.backgroundMusic) formData.append("backgroundMusic", files.backgroundMusic);
      files.galleryPhotos.forEach((f) => formData.append("galleryPhotos", f));

      if (isEdit) {
        await api.put(`/events/${eventId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Event updated!");
      } else {
        const { data } = await api.post("/events", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success(`Published! Live URL: ${data.liveUrl}`);
      }
      router.push("/admin/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full mt-1 px-4 py-2 rounded-lg bg-white/10 border border-gold-500/30 text-white focus:outline-none focus:border-gold-400";
  const labelClass = "text-sm text-gray-300";

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 max-w-3xl mx-auto space-y-5">
      <h1 className="font-luxury text-2xl gold-gradient-text font-bold mb-2">
        {isEdit ? "Edit Event" : "Create New Event"}
      </h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Bride Name *</label>
          <input name="brideName" required className={inputClass} value={fields.brideName} onChange={handleChange} />
        </div>
        <div>
          <label className={labelClass}>Groom Name *</label>
          <input name="groomName" required className={inputClass} value={fields.groomName} onChange={handleChange} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Event Title</label>
        <input name="eventTitle" placeholder="e.g. Srinivas & Mounika Wedding" className={inputClass} value={fields.eventTitle} onChange={handleChange} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Wedding Date *</label>
          <input type="date" name="weddingDate" required className={inputClass} value={fields.weddingDate} onChange={handleChange} />
        </div>
        <div>
          <label className={labelClass}>Wedding Time *</label>
          <input type="time" name="weddingTime" required className={inputClass} value={fields.weddingTime} onChange={handleChange} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Venue *</label>
        <input name="venue" required className={inputClass} value={fields.venue} onChange={handleChange} />
      </div>

      <div>
        <label className={labelClass}>Google Maps Link</label>
        <input name="venueMapLink" placeholder="https://maps.google.com/..." className={inputClass} value={fields.venueMapLink} onChange={handleChange} />
      </div>

      <div>
        <label className={labelClass}>YouTube Live Embed Link *</label>
        <input name="youtubeLink" required placeholder="https://youtube.com/watch?v=..." className={inputClass} value={fields.youtubeLink} onChange={handleChange} />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Cover Photo</label>
          <input type="file" name="coverPhoto" accept="image/*" onChange={handleFile} className="mt-1 text-sm text-gray-300" />
        </div>
        <div>
          <label className={labelClass}>Bride Photo</label>
          <input type="file" name="bridePhoto" accept="image/*" onChange={handleFile} className="mt-1 text-sm text-gray-300" />
        </div>
        <div>
          <label className={labelClass}>Groom Photo</label>
          <input type="file" name="groomPhoto" accept="image/*" onChange={handleFile} className="mt-1 text-sm text-gray-300" />
        </div>
      </div>

      <div>
        <label className={labelClass}>Gallery Photos (multiple)</label>
        <input type="file" name="galleryPhotos" accept="image/*" multiple onChange={handleFile} className="mt-1 text-sm text-gray-300" />
      </div>

      <div>
        <label className={labelClass}>Background Music</label>
        <input type="file" name="backgroundMusic" accept="audio/*" onChange={handleFile} className="mt-1 text-sm text-gray-300" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>WhatsApp Number *</label>
          <input name="whatsappNumber" required placeholder="+91XXXXXXXXXX" className={inputClass} value={fields.whatsappNumber} onChange={handleChange} />
        </div>
        <div>
          <label className={labelClass}>Call Number</label>
          <input name="callNumber" placeholder="+91XXXXXXXXXX" className={inputClass} value={fields.callNumber} onChange={handleChange} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Couple Story</label>
        <textarea name="coupleStory" rows={3} className={inputClass} value={fields.coupleStory} onChange={handleChange} />
      </div>

      <div>
        <label className={labelClass}>UPI ID (for Gift QR section)</label>
        <input name="upiId" placeholder="name@bank" className={inputClass} value={fields.upiId} onChange={handleChange} />
      </div>

      <div>
        <label className={labelClass}>Status</label>
        <select name="status" className={inputClass} value={fields.status} onChange={handleChange}>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <button disabled={loading} className="w-full py-3 rounded-lg bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400 transition disabled:opacity-50">
        {loading ? "Saving..." : isEdit ? "Save Changes" : "Publish"}
      </button>
    </form>
  );
}

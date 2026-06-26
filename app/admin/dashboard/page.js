"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import api from "@/lib/api";
import AdminGuard from "@/components/AdminGuard";

function DashboardInner() {
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/events");
      setEvents(data.events);
    } catch (err) {
      toast.error("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this event permanently? This cannot be undone.")) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success("Event deleted");
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const logout = () => {
    Cookies.remove("maaevents9_token");
    router.push("/admin/login");
  };

  return (
    <main className="min-h-screen bg-navy-900 px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-luxury text-3xl gold-gradient-text font-bold">Dashboard</h1>
        <div className="flex gap-3">
          <Link href="/admin/events/new" className="px-5 py-2 rounded-full bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400">
            + Create New Event
          </Link>
          <button onClick={logout} className="px-5 py-2 rounded-full border border-gold-500 text-gold-400 hover:bg-white/5">
            Logout
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-gray-400">No events yet. Create your first wedding live page!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((ev) => (
            <div key={ev._id} className="glass rounded-xl overflow-hidden">
              <img
                src={ev.coverPhoto?.url || "/placeholder.jpg"}
                alt={ev.eventTitle}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="font-luxury text-xl text-gold-400">
                  {ev.groomName} & {ev.brideName}
                </h2>
                <p className="text-gray-400 text-sm mb-2">
                  {new Date(ev.weddingDate).toLocaleDateString()} • {ev.weddingTime}
                </p>
                <p className="text-xs text-gray-500 mb-3">/live/{ev.slug}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${ev.status === "published" ? "bg-green-600/30 text-green-300" : "bg-yellow-600/30 text-yellow-300"}`}>
                  {ev.status}
                </span>
                <div className="flex gap-2 mt-4">
                  <a href={`/live/${ev.slug}`} target="_blank" rel="noreferrer" className="flex-1 text-center py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm">
                    View
                  </a>
                  <Link href={`/admin/events/${ev._id}/edit`} className="flex-1 text-center py-2 rounded-lg bg-gold-500/80 text-navy-900 hover:bg-gold-400 text-sm">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(ev._id)} className="flex-1 text-center py-2 rounded-lg bg-red-600/80 hover:bg-red-500 text-sm">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return (
    <AdminGuard>
      <DashboardInner />
    </AdminGuard>
  );
}

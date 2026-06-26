"use client";
import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import EventForm from "@/components/EventForm";
import api from "@/lib/api";

export default function EditEventPage({ params }) {
  const [event, setEvent] = useState(null);

  useEffect(() => {
    api.get(`/events/${params.id}`).then(({ data }) => setEvent(data.event));
  }, [params.id]);

  return (
    <AdminGuard>
      <main className="min-h-screen bg-navy-900 px-6 py-10">
        {event ? (
          <EventForm initialData={event} eventId={params.id} />
        ) : (
          <p className="text-gray-400 text-center">Loading event...</p>
        )}
      </main>
    </AdminGuard>
  );
}

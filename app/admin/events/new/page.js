import AdminGuard from "@/components/AdminGuard";
import EventForm from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <AdminGuard>
      <main className="min-h-screen bg-navy-900 px-6 py-10">
        <EventForm />
      </main>
    </AdminGuard>
  );
}

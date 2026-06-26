"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function BlessingsSection({ slug, initialBlessings = [] }) {
  const [blessings, setBlessings] = useState(initialBlessings);
  const [form, setForm] = useState({ name: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/events/public/${slug}/blessings`, form);
      setBlessings(data.blessings);
      setForm({ name: "", message: "" });
      toast.success("Blessing sent! 💛");
    } catch {
      toast.error("Could not send blessing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-16 max-w-3xl mx-auto" id="blessings">
      <h2 className="font-luxury text-3xl gold-gradient-text font-bold text-center mb-8">
        Blessings for the Couple
      </h2>

      <form onSubmit={submit} className="glass rounded-xl p-6 mb-8 space-y-3">
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-gold-500/30 text-white"
        />
        <textarea
          placeholder="Send your blessings to the couple..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 rounded-lg bg-white/10 border border-gold-500/30 text-white"
        />
        <button disabled={loading} className="px-6 py-2 rounded-full bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400">
          {loading ? "Sending..." : "Send Blessing"}
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        {blessings.slice().reverse().map((b, i) => (
          <div key={i} className="glass rounded-xl p-4">
            <p className="text-gold-300 font-semibold">{b.name}</p>
            <p className="text-gray-300 text-sm mt-1">{b.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

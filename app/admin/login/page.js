"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      Cookies.set("maaevents9_token", data.token, { expires: 7 });
      toast.success("Welcome back!");
      router.push("/admin/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 w-full max-w-md">
        <h1 className="font-luxury text-2xl gold-gradient-text font-bold mb-1 text-center">
          MaaEvents9 Admin
        </h1>
        <p className="text-gray-400 text-sm text-center mb-6">Sign in to manage live events</p>

        <label className="text-sm text-gray-300">Email</label>
        <input
          type="email"
          required
          className="w-full mb-4 mt-1 px-4 py-2 rounded-lg bg-white/10 border border-gold-500/30 text-white focus:outline-none focus:border-gold-400"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label className="text-sm text-gray-300">Password</label>
        <input
          type="password"
          required
          className="w-full mb-6 mt-1 px-4 py-2 rounded-lg bg-white/10 border border-gold-500/30 text-white focus:outline-none focus:border-gold-400"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          disabled={loading}
          className="w-full py-3 rounded-lg bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400 transition disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}

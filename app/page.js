import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-navy-900 flex flex-col items-center justify-center text-center px-6">
      <h1 className="font-luxury text-4xl md:text-6xl gold-gradient-text font-bold mb-4">
        MaaEvents9 Broadcasting Services
      </h1>
      <p className="text-gray-300 max-w-xl mb-8">
        Premium wedding live streaming — bringing your special moments to loved ones,
        anywhere in the world, in stunning quality.
      </p>
      <div className="flex gap-4">
        <Link href="/admin/login" className="px-6 py-3 rounded-full bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400 transition">
          Admin Login
        </Link>
        <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-gold-500 text-gold-400 font-semibold hover:bg-white/5 transition">
          Contact Us
        </a>
      </div>
      <p className="text-gray-500 text-sm mt-12">
        Each wedding gets its own live page at maaevents9.com/live/your-slug
      </p>
    </main>
  );
}

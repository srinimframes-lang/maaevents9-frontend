import EventLivePage from "@/components/EventLivePage";

// Server-side data fetch so each wedding page is SEO friendly (real meta
// tags per couple) and loads fast with no client-side waterfall.
async function getEvent(slug) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/public/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.event;
}

export async function generateMetadata({ params }) {
  const event = await getEvent(params.slug);
  if (!event) return { title: "Wedding Live Stream | MaaEvents9" };
  return {
    title: `${event.groomName} & ${event.brideName} - Live Wedding Stream | MaaEvents9`,
    description: `Watch the wedding of ${event.groomName} & ${event.brideName} live, streamed by MaaEvents9 Broadcasting Services.`,
    openGraph: {
      title: `${event.groomName} & ${event.brideName} Wedding Live`,
      images: event.coverPhoto?.url ? [event.coverPhoto.url] : [],
    },
  };
}

export default async function LivePage({ params }) {
  const event = await getEvent(params.slug);

  if (!event) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-navy-900 text-gray-300">
        This wedding live page could not be found.
      </main>
    );
  }

  return <EventLivePage event={event} />;
}

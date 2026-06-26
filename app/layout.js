import "./globals.css";

export const metadata = {
  title: "MaaEvents9 Broadcasting Services | Premium Wedding Live Streaming",
  description:
    "MaaEvents9 Broadcasting Services offers premium, professional wedding live streaming so your loved ones never miss a moment, anywhere in the world.",
  keywords: ["wedding live streaming", "telugu wedding live", "MaaEvents9", "broadcasting services"],
  openGraph: {
    title: "MaaEvents9 Broadcasting Services",
    description: "Premium Wedding Live Streaming Services",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

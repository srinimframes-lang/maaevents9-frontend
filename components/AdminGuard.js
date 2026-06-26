"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

// Wrap any admin page in <AdminGuard> to redirect to login if no JWT cookie
// is present. Real authorization is still enforced server-side by the
// /api middleware — this is just for UX.
export default function AdminGuard({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = Cookies.get("maaevents9_token");
    if (!token) {
      router.replace("/admin/login");
    } else {
      setReady(true);
    }
  }, [router]);

  if (!ready) return null;
  return children;
}

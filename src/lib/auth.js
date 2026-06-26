"use client";

export const saveSession = (token, admin) => {
  localStorage.setItem("maaevents9_token", token);
  localStorage.setItem("maaevents9_admin", JSON.stringify(admin));
};

export const getSession = () => {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("maaevents9_token");
  const admin = localStorage.getItem("maaevents9_admin");
  if (!token) return null;
  return { token, admin: admin ? JSON.parse(admin) : null };
};

export const clearSession = () => {
  localStorage.removeItem("maaevents9_token");
  localStorage.removeItem("maaevents9_admin");
};

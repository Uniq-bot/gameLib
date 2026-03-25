"use client";

import { Toaster } from "react-hot-toast";

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#020617",
          color: "#e5e7eb",
          border: "1px solid rgba(168,85,247,0.5)",
        },
        success: {
          iconTheme: {
            primary: "#22c55e",
            secondary: "#020617",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#020617",
          },
        },
      }}
    />
  );
}

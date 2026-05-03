import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RxRemind – Smart Prescription Refill Reminders",
  description: "Never run out of medication again. RxRemind tracks your prescriptions and reminds you before you run out, with pharmacy auto-refill integration."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f1878354-b1bb-4590-9a71-effd093628b1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

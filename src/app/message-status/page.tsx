import { Suspense } from "react";
import MessageStatusLookup from "@/components/message-status-lookup";

export const metadata = {
  title: "Track Your Message | AHSecomX",
  description: "Securely check the status and reply to your AHSecomX website message.",
};

export default function MessageStatusPage() {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <Suspense fallback={<div className="service-card">Loading message tracker…</div>}><MessageStatusLookup /></Suspense>
      </div>
    </main>
  );
}

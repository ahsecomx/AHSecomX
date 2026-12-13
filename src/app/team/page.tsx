import type { Metadata } from "next";
import { TeamSection } from "@/components/team-section";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the leadership team behind AHSecomX and our e-commerce growth approach.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Leadership</span>
          <h1>People focused on your growth.</h1>
          <p>Meet the AHSecomX leadership team and learn who is guiding our work across e-commerce marketplaces.</p>
        </div>
      </section>
      <TeamSection page />
    </>
  );
}

import { PageHero } from "@/components/page-hero";
import type { Metadata } from "next";
import { TeamSection } from "@/components/team-section";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the leadership team behind AHSecomX and our e-commerce growth approach.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Leadership" title="People focused on your growth." description="Meet the AHSecomX leadership team and learn who is guiding our work across e-commerce marketplaces." image="https://images.pexels.com/photos/7163395/pexels-photo-7163395.jpeg?auto=compress&cs=tinysrgb&w=1920" imageAlt="Professional team collaborating in a contemporary office" creditUrl="https://www.pexels.com/photo/business-people-working-in-the-office-7163395/" creditLabel="AI25.Studio · Pexels" />
      <TeamSection page />
    </>
  );
}

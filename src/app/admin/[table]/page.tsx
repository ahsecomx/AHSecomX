import Link from "next/link";
import AdminTableWorkspace from "@/components/admin-table-workspace";

const allowed = [
  "team_members",
  "services",
  "service_features",
  "service_faqs",
  "case_studies",
  "case_study_metrics",
  "testimonials",
  "leads",
  "website_messages",
  "lead_notes",
  "blog_posts",
  "faqs",
  "media_assets",
  "site_settings",
  "user_roles",
  "blog_categories",
  "blog_tags",
  "activity_logs",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return allowed.map((table) => ({ table }));
}

export default async function AdminTablePage({ params }: { params: Promise<{ table: string }> }) {
  const { table } = await params;

  if (!allowed.includes(table)) {
    return (
      <section className="section">
        <div className="container">
          <h1>Unknown workspace module</h1>
          <Link href="/admin">Return to Admin</Link>
        </div>
      </section>
    );
  }

  return <AdminTableWorkspace table={table} />;
}

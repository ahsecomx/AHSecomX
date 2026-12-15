"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe2,
  HelpCircle,
  Images,
  ListChecks,
  LogOut,
  MessageSquare,
  MessageSquareText,
  Newspaper,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  StickyNote,
  Tags,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { AdminGate } from "@/components/admin-gate";
import { createClient } from "@/lib/supabase/client";

type AdminApp = {
  table: string;
  label: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  countable?: boolean;
  workspaceLabel?: string;
};

const appGroups: { title: string; description: string; apps: AdminApp[] }[] = [
  {
    title: "Content & Services",
    description: "Manage the content and services visitors see on AHSecomX.",
    apps: [
      { table: "team_members", label: "Team Members", description: "Manage leadership profiles, bios and team photos.", icon: Users, accent: "#2563eb", countable: true },
      { table: "services", label: "Services", description: "Update service pages, descriptions and features.", icon: Briefcase, accent: "#0d9488", countable: true },
      { table: "service_features", label: "Service Features", description: "Control the feature lists shown on service pages.", icon: ListChecks, accent: "#7c3aed", countable: true },
      { table: "service_faqs", label: "Service FAQs", description: "Manage questions and answers for each service.", icon: MessageSquare, accent: "#0891b2", countable: true },
      { table: "case_studies", label: "Case Studies", description: "Publish client stories, strategies and results.", icon: BarChart3, accent: "#2563eb", countable: true },
      { table: "case_study_metrics", label: "Case Study Metrics", description: "Edit the performance figures shown in case studies.", icon: TrendingUp, accent: "#059669", countable: true },
      { table: "testimonials", label: "Testimonials", description: "Manage client feedback and trust-building reviews.", icon: Star, accent: "#d97706", countable: true },
      { table: "faqs", label: "FAQs", description: "Manage the general questions on the public website.", icon: HelpCircle, accent: "#8b5cf6", countable: true },
    ],
  },
  {
    title: "Publishing",
    description: "Create articles and keep your blog organised.",
    apps: [
      { table: "blog_posts", label: "Blog Posts", description: "Write, edit and publish website articles.", icon: Newspaper, accent: "#2563eb", countable: true },
      { table: "blog_categories", label: "Blog Categories", description: "Organise posts into clear topics.", icon: FolderOpen, accent: "#0d9488", countable: true },
      { table: "blog_tags", label: "Blog Tags", description: "Add searchable labels to blog content.", icon: Tags, accent: "#7c3aed", countable: true },
    ],
  },
  {
    title: "Social & Branding",
    description: "Control the social profiles and links shown on the public website.",
    apps: [
      { table: "social-links", label: "Social Links", description: "Add, edit, disable, reorder or remove footer social profiles.", icon: Share2, accent: "#0d9488", workspaceLabel: "Manage profiles" },
    ],
  },
  {
    title: "Leads & Relationships",
    description: "Keep track of incoming enquiries and follow-up notes.",
    apps: [
      { table: "leads", label: "Leads", description: "Review and update incoming business enquiries.", icon: UserCheck, accent: "#0d9488", countable: true },
      { table: "website_messages", label: "Messages Inbox", description: "Read and manage messages sent from the public website.", icon: MessageSquareText, accent: "#2563eb", countable: true },
      { table: "lead_notes", label: "Lead Notes", description: "Save internal notes against individual leads.", icon: StickyNote, accent: "#d97706", countable: true },
    ],
  },
  {
    title: "Media Studio",
    description: "Prepare, upload and organise images for the website.",
    apps: [
      { table: "image-studio", label: "Image Studio", description: "Open the creative workspace for website visuals.", icon: Sparkles, accent: "#8b5cf6", workspaceLabel: "Creative workspace" },
      { table: "media_assets", label: "Media Library", description: "Browse and manage uploaded website images.", icon: Images, accent: "#0891b2", countable: true },
    ],
  },
  {
    title: "Settings & Security",
    description: "Configure website data and control admin access.",
    apps: [
      { table: "site_settings", label: "Site Settings", description: "Manage shared website settings and values.", icon: SlidersHorizontal, accent: "#2563eb", countable: true },
      { table: "user_roles", label: "User Access", description: "Manage administrator and editor roles.", icon: ShieldCheck, accent: "#0d9488", countable: true },
      { table: "activity_logs", label: "Activity Logs", description: "Review recorded changes made in the admin workspace.", icon: Activity, accent: "#64748b", countable: true },
    ],
  },
];

const allApps = appGroups.flatMap((group) => group.apps);

function Dashboard() {
  const [counts, setCounts] = useState<Record<string, number | null>>({});
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (active) setEmail(user?.email ?? "");

      const results = await Promise.all(
        allApps.filter((app) => app.countable).map(async (app) => {
          const { count } = await supabase.from(app.table).select("*", { count: "exact", head: true });
          return [app.table, count ?? 0] as const;
        }),
      );

      if (active) setCounts(Object.fromEntries(results));
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const query = search.trim().toLowerCase();
  const visibleGroups = appGroups
    .map((group) => ({
      ...group,
      apps: group.apps.filter((app) =>
        !query
        || app.label.toLowerCase().includes(query)
        || app.description.toLowerCase().includes(query)
        || group.title.toLowerCase().includes(query),
      ),
    }))
    .filter((group) => group.apps.length > 0);

  const totalApps = allApps.length;

  return (
    <section className="admin-shell">
      <div className="container admin-overview">
        <div className="admin-header">
          <div className="admin-heading">
            <span className="eyebrow">AHSecomX workspace</span>
            <h1 className="admin-title">Your workspace, in one place.</h1>
            <p className="admin-description">
              Open a tool just like an app. Each workspace has its own records and controls.
            </p>
            <p className="admin-account">
              Signed in as <strong>{email || "Administrator"}</strong>
              <span className="admin-secure-label"><ShieldCheck size={14} /> Secure admin access</span>
            </p>
          </div>

          <div className="admin-header-actions">
            <Link className="admin-public-button" href="/" target="_blank" rel="noopener noreferrer">
              <Globe2 size={18} />
              <span>Open Public Website</span>
              <ExternalLink size={15} />
            </Link>
            <button className="admin-signout-button" type="button" onClick={signOut}>
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>

        <div className="admin-launcher-toolbar">
          <div>
            <span className="admin-launcher-label">APP LAUNCHER</span>
            <h2>Admin apps <span>{totalApps}</span></h2>
          </div>
          <label className="admin-app-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find an app…"
              aria-label="Find an admin app"
            />
          </label>
        </div>

        <div className="admin-app-groups">
          {visibleGroups.map((group) => (
            <section className="admin-app-group" key={group.title}>
              <div className="admin-group-heading">
                <div>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
                <span>{group.apps.length} {group.apps.length === 1 ? "app" : "apps"}</span>
              </div>
              <div className="admin-app-grid">
                {group.apps.map((app) => {
                  const AppIcon = app.icon;
                  const style = { "--app-accent": app.accent } as CSSProperties;
                  return (
                    <Link className="admin-app-card" href={"/admin/" + app.table} key={app.table} style={style}>
                      <div className="admin-app-card-top">
                        <span className="admin-app-icon"><AppIcon size={23} strokeWidth={1.9} /></span>
                        <ArrowUpRight className="admin-app-open-icon" size={18} />
                      </div>
                      <h3>{app.label}</h3>
                      <p>{app.description}</p>
                      <div className="admin-app-card-footer">
                        <span>{app.countable ? (counts[app.table] === undefined ? "Loading…" : `${counts[app.table]} records`) : app.workspaceLabel}</span>
                        <span className="admin-app-open-label">Open app</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
          {visibleGroups.length === 0 && (
            <div className="admin-no-apps">
              <Search size={24} />
              <h3>No matching apps</h3>
              <p>Try another app name or keyword.</p>
            </div>
          )}
        </div>


        <div className="admin-footer-note">
          <FileText size={14} />
          <span>Website pages are no longer listed as an admin app. Use the Public Website shortcut to view the live site.</span>
        </div>
      </div>
    </section>
  );
}

export default function Admin() {
  return <AdminGate><Dashboard /></AdminGate>;
}

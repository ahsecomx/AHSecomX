import { createClient } from "@/lib/supabase/server";

type TeamMember = {
  id: string;
  name: string;
  designation: string;
  bio: string | null;
  image_url: string | null;
  display_order: number;
};

function initials(name: string) {
  return name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase();
}

export async function TeamSection({ page = false }: { page?: boolean }) {
  const db = await createClient();
  const { data } = await db
    .from("team_members")
    .select("id,name,designation,bio,image_url,display_order")
    .eq("is_published", true)
    .order("display_order", { ascending: true });
  const members = (data ?? []) as TeamMember[];

  return (
    <section className={`team-section ${page ? "team-section-page" : ""}`} id="leadership">
      <div className="container">
        <div className="section-head team-heading">
          <span className="eyebrow">The people behind the work</span>
          <h2>Meet the AHSecomX leadership team.</h2>
          <p>Get to know the people guiding our approach to e-commerce growth and marketplace operations.</p>
        </div>
        {members.length ? (
          <div className="team-grid">
            {members.map((member) => (
              <article className="team-card" key={member.id}>
                <div
                  className={`team-photo ${member.image_url ? "has-photo" : ""}`}
                  style={member.image_url ? { backgroundImage: `url("${member.image_url}")` } : undefined}
                  role="img"
                  aria-label={member.image_url ? `Portrait of ${member.name}` : `Portrait placeholder for ${member.name}`}
                >
                  {!member.image_url && <span className="team-initials">{initials(member.name)}</span>}
                </div>
                <div className="team-card-body">
                  <h3>{member.name}</h3>
                  <p className="team-designation">{member.designation}</p>
                  <p className="team-bio">{member.bio || "Biography will be updated with verified information."}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-note">Leadership profiles are being prepared. Please check back soon.</p>
        )}
      </div>
    </section>
  );
}

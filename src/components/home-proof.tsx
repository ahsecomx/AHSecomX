"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type CaseStudy = {
  id: string;
  title: string;
  slug: string;
  marketplace: string | null;
  industry: string | null;
  challenge: string | null;
};

type Testimonial = {
  id: string;
  client_name: string;
  company: string | null;
  role: string | null;
  quote: string;
};

export function HomeProof() {
  const [stories, setStories] = useState<CaseStudy[]>([]);
  const [quotes, setQuotes] = useState<Testimonial[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = createClient();
      const [caseStudies, testimonials] = await Promise.all([
        supabase
          .from("case_studies")
          .select("id,title,slug,marketplace,industry,challenge")
          .eq("is_published", true)
          .order("published_at", { ascending: false })
          .limit(3),
        supabase
          .from("testimonials")
          .select("id,client_name,company,role,quote")
          .eq("is_published", true)
          .order("display_order")
          .limit(3),
      ]);

      if (!active) return;
      setStories((caseStudies.data ?? []) as CaseStudy[]);
      setQuotes((testimonials.data ?? []) as Testimonial[]);
      setLoaded(true);
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  if (!loaded || (!stories.length && !quotes.length)) return null;

  return (
    <>
      {stories.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Selected work</span>
              <h2>Real work. Verified outcomes.</h2>
              <p>Explore approved project stories and the thinking behind each engagement.</p>
            </div>
            <div className="card-grid">
              {stories.map((story) => (
                <article className="service-card" key={story.id}>
                  <span className="eyebrow">{story.marketplace || story.industry || "Case study"}</span>
                  <h3>{story.title}</h3>
                  {story.challenge && <p>{story.challenge}</p>}
                  <Link className="text-link" href={"/case-studies/" + story.slug}>Read case study ↗</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Client perspective</span>
              <h2>What clients say.</h2>
              <p>Feedback shared with client approval.</p>
            </div>
            <div className="card-grid">
              {quotes.map((quote) => (
                <article className="service-card" key={quote.id}>
                  <p>“{quote.quote}”</p>
                  <h3>{quote.client_name}</h3>
                  {(quote.role || quote.company) && (
                    <p>{[quote.role, quote.company].filter(Boolean).join(" · ")}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

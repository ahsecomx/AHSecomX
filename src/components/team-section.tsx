"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
type TeamMember={id:string;name:string;designation:string;bio:string|null;image_url:string|null;display_order:number};
const portraits:Record<string,string>={
 "ali raza":"Ali%20Raza.jpeg",
 "sadaqat abbas":"Sadaqat%20Abbas.jpeg",
 "ali hassan":"Ali%20Hassan.jpeg",
 "malik atif":"Malik%20Atif.jpeg",
};
function initials(name:string){return name.trim().split(/\s+/).slice(0,2).map(part=>part[0]??"").join("").toUpperCase();}
export function TeamSection({page=false}:{page?:boolean}){
 const [members,setMembers]=useState<TeamMember[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;async function load(){try{const db=createClient();const {data}=await db.from("team_members").select("id,name,designation,bio,image_url,display_order").eq("is_published",true).order("display_order");if(active)setMembers((data??[]) as TeamMember[]);}catch{if(active)setMembers([]);}finally{if(active)setLoading(false);}}void load();return()=>{active=false;};},[]);
 return <section className={`team-section ${page?"team-section-page":""}`} id="leadership"><div className="container"><div className="section-head team-heading"><span className="eyebrow">The people behind the work</span><h2>Meet the AHSecomX leadership team.</h2><p>Get to know the people guiding our approach to e-commerce growth and marketplace operations.</p></div>{members.length?<div className="team-grid">{members.map(member=>{const localPortrait=portraits[member.name.trim().toLowerCase()];const photo=localPortrait?`/AHSecomX/images/${localPortrait}`:member.image_url;return <article className="team-card" key={member.id}><div className={`team-photo ${photo?"has-photo":""}`} role="img" aria-label={photo?`Portrait of ${member.name}`:`Portrait placeholder for ${member.name}`}>{photo?<><img src={photo} data-fallback={localPortrait?`https://raw.githubusercontent.com/ahsecomx/AHSecomX/main/public/images/${localPortrait}`:undefined} alt={`Portrait of ${member.name}`} loading="eager" decoding="async" onLoad={event=>{const image=event.currentTarget;image.hidden=false;image.parentElement?.classList.add("has-photo");}} onError={event=>{const image=event.currentTarget;const fallback=image.dataset.fallback;if(fallback&&!image.dataset.fallbackAttempted){image.dataset.fallbackAttempted="true";image.src=fallback;return;}image.parentElement?.classList.remove("has-photo");image.hidden=true;}}/><span className="team-initials team-initials-fallback">{initials(member.name)}</span></>:<span className="team-initials">{initials(member.name)}</span>}</div><div className="team-card-body"><h3>{member.name}</h3><p className="team-designation">{member.designation}</p><p className="team-bio">{member.bio||"Biography will be updated with verified information."}</p></div></article>})}</div>:<p className="empty-note">{loading?"Loading leadership profiles…":"Leadership profiles are being prepared. Please check back soon."}</p>}</div></section>;
}
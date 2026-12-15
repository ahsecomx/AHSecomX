"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {AdminGate} from "@/components/admin-gate";
import {AdminTable} from "@/components/admin-table";
import {createClient} from "@/lib/supabase/client";
type AdminRow=Record<string,unknown>&{id?:string;key?:string};
const labels:Record<string,string>={website_messages:"Messages Inbox",service_features:"Service features",service_faqs:"Service FAQs",case_study_metrics:"Case study metrics",lead_notes:"Lead notes",activity_logs:"Activity logs",team_members:"Team members",services:"Services",case_studies:"Case studies",testimonials:"Testimonials",leads:"Leads",blog_posts:"Blog posts",faqs:"FAQs",media_assets:"Media library",site_settings:"Site settings",user_roles:"User roles",blog_categories:"Blog categories",blog_tags:"Blog tags"};
function Workspace({table}:{table:string}){const [rows,setRows]=useState<AdminRow[]>([]);const [error,setError]=useState("");const [loaded,setLoaded]=useState(false);useEffect(()=>{let active=true;async function load(){const s=createClient();const {data,error}=await s.from(table).select("*").limit(500);if(!active)return;if(error)setError(error.message);else setRows((data??[]) as AdminRow[]);setLoaded(true);}void load();return()=>{active=false;};},[table]);return <section className="section"><div className="container"><Link className="text-link" href="/admin">← Admin overview</Link><h1 style={{fontSize:42}}>{labels[table]}</h1>{!loaded?<p className="form-note">Loading records…</p>:error?<p className="error">Could not load records: {error}</p>:<AdminTable table={table} initialRows={rows}/>}</div></section>;}
export default function AdminTableWorkspace({table}:{table:string}){return <AdminGate><Workspace table={table}/></AdminGate>;}

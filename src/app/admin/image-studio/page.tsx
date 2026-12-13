"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {AdminGate} from "@/components/admin-gate";
import {ImageStudio} from "@/components/image-studio";
import {createClient} from "@/lib/supabase/client";
type Media={id:string;name:string;path:string;mime_type?:string|null;alt_text?:string|null;created_at?:string};
function Workspace(){const [images,setImages]=useState<Media[]>([]);const [error,setError]=useState("");const [loaded,setLoaded]=useState(false);useEffect(()=>{let active=true;async function load(){const s=createClient();const {data,error}=await s.from("media_assets").select("*").order("created_at",{ascending:false}).limit(60);if(!active)return;if(error)setError(error.message);else setImages(data??[]);setLoaded(true);}void load();return()=>{active=false;};},[]);return <section className="section"><div className="container"><Link className="text-link" href="/admin">← Admin overview</Link><span className="eyebrow">AHSecomX media workspace</span><h1 style={{fontSize:42}}>Image Studio</h1><p className="form-note">Upload, preview and copy image URLs for team profiles, website sections and other media.</p>{loaded?<ImageStudio initialImages={images} initialError={error}/>:<p className="form-note">Loading media library…</p>}</div></section>;}
export default function AdminImageStudioPage(){return <AdminGate><Workspace/></AdminGate>;}
"use client";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {createClient} from "@/lib/supabase/client";
export function AdminGate({children}:{children:React.ReactNode}){
 const router=useRouter();const [allowed,setAllowed]=useState(false);const [checking,setChecking]=useState(true);
 useEffect(()=>{let active=true;async function verify(){try{const s=createClient();const {data:{user}}=await s.auth.getUser();if(!user){router.replace("/admin/login");return;}const {data:roles,error}=await s.from("user_roles").select("role").eq("user_id",user.id);if(error||!roles?.some(r=>["owner","admin","editor"].includes(r.role))){router.replace("/admin/login");return;}if(active)setAllowed(true);}catch{router.replace("/admin/login");}finally{if(active)setChecking(false);}}void verify();return()=>{active=false;};},[router]);
 if(checking||!allowed)return <section className="section"><div className="container"><p className="form-note">Verifying secure workspace access…</p></div></section>;
 return <>{children}</>;
}

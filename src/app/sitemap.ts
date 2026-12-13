import type {MetadataRoute} from "next";
export const dynamic="force-static";
import {services} from "@/lib/data";
import {createBuildClient} from "@/lib/supabase/build";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const base=process.env.NEXT_PUBLIC_SITE_URL||"https://ahsecomx.github.io/AHSecomX";
 const pages=["","about","services","marketplaces","case-studies","blog","faqs","contact","team","privacy","terms"];
 let posts:string[]=[];let stories:string[]=[];
 const db=createBuildClient();
 if(db){const [p,c]=await Promise.all([db.from("blog_posts").select("slug").eq("status","published").not("published_at","is",null).lte("published_at",new Date().toISOString()),db.from("case_studies").select("slug").eq("is_published",true)]);posts=(p.data??[]).map(x=>x.slug);stories=(c.data??[]).map(x=>x.slug);}
 return [...pages.map(p=>({url:p?base+"/"+p+"/":base+"/",changeFrequency:"weekly" as const,priority:p===""?1:.7})),...services.map(s=>({url:base+"/services/"+s.slug+"/",changeFrequency:"monthly" as const,priority:.65})),...posts.map(slug=>({url:base+"/blog/"+slug+"/",changeFrequency:"monthly" as const,priority:.55})),...stories.map(slug=>({url:base+"/case-studies/"+slug+"/",changeFrequency:"monthly" as const,priority:.55}))];
}

import {createClient as createSupabaseClient, type SupabaseClient} from "@supabase/supabase-js";

export function createBuildClient():SupabaseClient|null {
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key||url.includes("example.supabase.co")||key.includes("placeholder"))return null;
 return createSupabaseClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
}

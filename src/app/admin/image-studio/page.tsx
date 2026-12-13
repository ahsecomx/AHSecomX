import {redirect} from 'next/navigation';
import Link from 'next/link';
import {createClient} from '@/lib/supabase/server';
import {ImageStudio} from '@/components/image-studio';

export default async function AdminImageStudioPage(){
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect('/admin/login');
  const {data:roles}=await supabase.from('user_roles').select('role').eq('user_id',user.id);
  if(!roles?.some(r=>['owner','admin','editor'].includes(r.role))) redirect('/admin/login');
  const {data:images,error}=await supabase.from('media_assets').select('*').order('created_at',{ascending:false}).limit(60);
  return <section className="section"><div className="container">
    <Link className="text-link" href="/admin">← Admin overview</Link>
    <span className="eyebrow">AHSecomX media workspace</span>
    <h1 style={{fontSize:42}}>Image Studio</h1>
    <p className="form-note">Upload, preview and copy image URLs for team profiles, website sections and other media. Images are saved to the private-admin-managed site-media library.</p>
    <ImageStudio initialImages={images??[]} initialError={error?.message??''}/>
  </div></section>;
}

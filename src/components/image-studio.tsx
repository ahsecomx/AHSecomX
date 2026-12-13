"use client";

import {useEffect,useState} from 'react';
import {createClient} from '@/lib/supabase/client';

type Media={id:string;name:string;path:string;mime_type?:string|null;alt_text?:string|null;created_at?:string};
export function ImageStudio({initialImages,initialError}:{initialImages:Media[];initialError:string}){
  const [images,setImages]=useState(initialImages);\n  useEffect(()=>setImages(initialImages),[initialImages]);\n  useEffect(()=>setMessage(initialError),[initialError]);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState(initialError);\n  useEffect(()=>setImages(initialImages),[initialImages]);\n  useEffect(()=>setMessage(initialError),[initialError]);
  const [selected,setSelected]=useState('');
  const [alt,setAlt]=useState('');
  async function upload(e:React.ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0]; if(!file)return;
    if(!file.type.startsWith('image/')){setMessage('Please select an image file.');e.target.value='';return;}
    if(file.size>10*1024*1024){setMessage('Image must be 10 MB or smaller.');e.target.value='';return;}
    setBusy(true);setMessage('');
    try{
      const supabase=createClient();
      const {data:{user}}=await supabase.auth.getUser();
      const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'-');
      const storagePath=Date.now()+'-'+safeName;
      const {error:uploadError}=await supabase.storage.from('site-media').upload(storagePath,file,{contentType:file.type,upsert:false});
      if(uploadError)throw uploadError;
      const {data:publicData}=supabase.storage.from('site-media').getPublicUrl(storagePath);
      const {data,error}=await supabase.from('media_assets').insert({name:file.name,path:publicData.publicUrl,mime_type:file.type,size_bytes:file.size,alt_text:alt||file.name,uploaded_by:user?.id??null}).select('*').single();
      if(error){await supabase.storage.from('site-media').remove([storagePath]);throw error;}
      setImages(old=>[data,...old]);setSelected(data.id);setMessage('Image uploaded successfully and added to the media library.');
      setAlt('');
    }catch(err){setMessage(err instanceof Error?err.message:'Image upload failed. Please try again.');}
    finally{setBusy(false);e.target.value='';}
  }
  async function copyUrl(url:string){try{await navigator.clipboard.writeText(url);setMessage('Image URL copied.');}catch{setMessage('Copy was blocked by the browser. Select and copy the URL manually.');}}
  return <div>
    <div className="service-card" style={{margin:'24px 0'}}>
      <h2>Upload a new image</h2>
      <p className="form-note">JPG, PNG, WebP, AVIF or SVG · Maximum 10 MB per file.</p>
      <div className="field"><label htmlFor="image-alt">Image description (optional)</label><input id="image-alt" value={alt} onChange={e=>setAlt(e.target.value)} placeholder="Example: Malik Atif — Technical Lead"/></div>
      <div className="field" style={{marginTop:14}}><label htmlFor="image-file">Choose image</label><input id="image-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml" disabled={busy} onChange={upload}/></div>
      {busy&&<p className="form-note" role="status">Uploading image…</p>}
      {message&&<p className="form-note" role="status">{message}</p>}
    </div>
    <h2 style={{fontSize:26}}>Media library ({images.length})</h2>
    {images.length===0?<p className="form-note">No images uploaded yet. Choose an image above to get started.</p>:<div className="card-grid">{images.map(image=><article className="service-card" key={image.id} style={{minWidth:0}}>
      <div style={{aspectRatio:'4 / 3',background:'#eaf1f6',borderRadius:12,overflow:'hidden',marginBottom:14}}><img src={image.path} alt={image.alt_text||image.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
      <h3 style={{overflowWrap:'anywhere'}}>{image.name}</h3>
      <p className="form-note">{image.mime_type||'Image'}{image.created_at?' · '+new Date(image.created_at).toLocaleDateString():''}</p>
      <button className="button-secondary" type="button" onClick={()=>copyUrl(image.path)}>Copy image URL</button>
    </article>)}</div>}
    {selected&&<p className="form-note">The latest uploaded image is selected in the library. Copy its URL to use it in a team profile or content record.</p>}
  </div>;
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links=[["Home","/"],["About","/about"],["Services","/services"],["Case Studies","/case-studies"],["Insights","/blog"],["Our Team","/team"],["FAQs","/faqs"]];
export function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header">
  <div className="header-top"><div className="nav-wrap">
   <Link href="/" className="brand" aria-label="AHSecomX home"><span className="brand-mark">AH</span><span className="brand-wordmark">AHSecom<span>X</span><small>GROWTH PARTNERS</small></span></Link>
   <div className="header-actions"><Link className="header-portal" href="/admin/login">Admin Login <ArrowUpRight size={15}/></Link><Link className="nav-cta" href="/contact">Let’s talk <ArrowUpRight size={16}/></Link><button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div></div>
  <div className="header-nav-row"><nav className="desktop-nav" aria-label="Main navigation">{links.map(([name,href])=><Link className={href==="/ "?"nav-home":href==="/ "?"nav-home":href==="/"?"nav-home":""} key={href} href={href}>{name}</Link>)}</nav></div>
  {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([name,href])=><Link onClick={()=>setOpen(false)} key={href} href={href}>{name}</Link>)}<Link onClick={()=>setOpen(false)} href="/admin/login">Admin Login</Link><Link onClick={()=>setOpen(false)} href="/contact">Let’s talk ↗</Link></nav>}
 </header>;
}
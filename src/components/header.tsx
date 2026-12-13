"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links=[["About","/about"],["Services","/services"],["Case Studies","/case-studies"],["Insights","/blog"],["FAQs","/faqs"],["Our Team","/team"]];
export function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="nav-wrap"><Link href="/" className="brand"><span className="brand-mark">A</span><span>AHSECOM<span className="brand-accent">X</span><small>GROWTH PARTNERS</small></span></Link><nav className="desktop-nav">{links.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</nav><Link className="nav-cta" href="/contact">Let’s talk <ArrowUpRight size={16}/></Link><button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav">{links.map(([n,h])=><Link onClick={()=>setOpen(false)} key={h} href={h}>{n}</Link>)}<Link onClick={()=>setOpen(false)} href="/contact">Let’s talk ↗</Link></nav>}</header>
}
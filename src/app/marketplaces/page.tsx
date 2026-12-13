import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PlatformMark } from "@/components/platform-mark";
export const metadata={title:"E-commerce Marketplaces"};
const platforms=[
 {name:"Amazon",slug:"amazon",color:"#111827",desc:"Marketplace account management, catalog optimization, advertising and operational support.",url:"https://www.amazon.com/"},
 {name:"Walmart Marketplace",slug:"walmart",color:"#0071ce",desc:"Seller operations, product content, marketplace growth and performance support.",url:"https://marketplace.walmart.com/"},
 {name:"Etsy",slug:"etsy",color:"#f1641e",desc:"Shop optimization, listing quality and thoughtful growth support for creative brands.",url:"https://www.etsy.com/"},
 {name:"eBay",slug:"ebay",color:"#3665f3",desc:"Listing management, store merchandising and marketplace operations.",url:"https://www.ebay.com/"},
 {name:"Shopify",slug:"shopify",color:"#7ab55c",desc:"Direct-to-consumer storefront strategy, store experience and ongoing optimization.",url:"https://www.shopify.com/"},
 {name:"TikTok Shop",slug:"tiktok",color:"#111827",desc:"Social commerce operations connecting product discovery, content and shopping.",url:"https://seller.tiktok.com/"},
 {name:"Temu",slug:"temu",color:"#fb6500",desc:"Marketplace readiness, product catalog support and seller operations.",url:"https://www.temu.com/"},
];
export default function Marketplaces(){return <>
<section className="page-hero"><div className="container"><span className="eyebrow">Platforms we support</span><h1>One growth partner.<br/><span className="gradient-text">Multiple marketplaces.</span></h1><p>Explore the commerce platforms AHSecomX supports with marketplace strategy, store operations and ongoing optimization.</p><div className="button-row"><Link className="button-primary" href="/contact">Discuss your marketplace goals <ArrowUpRight size={17}/></Link></div></div></section>
<section className="section"><div className="container"><div className="section-head"><span className="eyebrow">Marketplace ecosystem</span><h2>Work across the channels your customers use.</h2><p>Choose a platform to learn more about its official marketplace website. Platform logos are trademarks of their respective owners; AHSecomX is an independent service provider.</p></div><div className="marketplace-logo-grid">{platforms.map((p)=><article className="marketplace-logo-card" key={p.slug}><div className="marketplace-logo-frame"><PlatformMark slug={p.slug} name={p.name}/></div><h3>{p.name}</h3><p>{p.desc}</p><ul><li><CheckCircle2 size={15}/> Strategy &amp; planning</li><li><CheckCircle2 size={15}/> Catalog &amp; store optimization</li><li><CheckCircle2 size={15}/> Marketplace operations</li></ul><a className="text-link" href={p.url} target="_blank" rel="noreferrer">Official platform website <ArrowUpRight size={15}/></a></article>)}</div></div></section>
<section className="cta-band"><div className="container"><div className="cta-panel"><div><span className="eyebrow" style={{color:"#a9c8ff"}}>Not sure where to start?</span><h2>Let’s find the right marketplace mix for your brand.</h2><p>Tell us about your products, goals and current channels.</p></div><Link className="button-primary" href="/contact">Talk to our team <ArrowUpRight size={17}/></Link></div></div></section>
</>}
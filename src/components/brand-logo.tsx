export function BrandLogo({footer=false}:{footer?:boolean}){
 return <span className={`brand-lockup ${footer?"brand-lockup-footer":""}`}>
  <svg className="brand-symbol" viewBox="0 0 52 52" role="img" aria-label="AHS rising growth mark">
   <defs><linearGradient id="ahs-brand-gradient" x1="4" y1="48" x2="47" y2="4" gradientUnits="userSpaceOnUse"><stop stopColor="#0877B9"/><stop offset="1" stopColor="#13B86A"/></linearGradient></defs>
   <rect x="1.5" y="1.5" width="49" height="49" rx="15" fill="#071B2D"/>
   <path d="M10 36.5 21.4 13.5h6.1l11.4 23h-7.2l-2.2-4.9H19.1l-2.2 4.9H10Zm11.5-10.2h5.5l-2.7-6.2-2.8 6.2Z" fill="url(#ahs-brand-gradient)"/>
   <path d="m31.5 15.5 8.8-5.2v7.1" fill="none" stroke="#42D6A0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
   <path d="M40.3 10.3 34 25" fill="none" stroke="#42D6A0" strokeWidth="2.8" strokeLinecap="round"/>
  </svg>
  <span className="brand-type"><span className="brand-name"><b>AHS</b><span>ecom</span><i>X</i></span><small>ECOMMERCE GROWTH PARTNERS</small></span>
 </span>;
}
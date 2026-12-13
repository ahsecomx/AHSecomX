import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const metadata: Metadata = { metadataBase:new URL("https://ahsecomx.com"), title:{default:"AHSecomX | E-Commerce Growth & Marketplace Management",template:"%s | AHSecomX"}, description:"Grow your e-commerce brand with strategic marketplace management, store optimization and hands-on operational support.", openGraph:{type:"website",siteName:"AHSecomX",title:"AHSecomX | E-Commerce Growth Partners",description:"A smarter way to grow across marketplaces."}, robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
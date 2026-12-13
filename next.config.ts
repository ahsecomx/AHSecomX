import type {NextConfig} from "next";
const isGitHubPages=process.env.GITHUB_PAGES==="true";
const nextConfig:NextConfig={
 output:"export",
 trailingSlash:true,
 images:{unoptimized:true,remotePatterns:[{protocol:"https",hostname:"**.supabase.co"}]},
 ...(isGitHubPages?{basePath:"/AHSecomX"}:{}),
};
export default nextConfig;

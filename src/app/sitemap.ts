import type { MetadataRoute } from "next";
import { services } from "@/data/site";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";const routes=["","/services",...services.map(s=>`/services/${s.slug}`),"/solutions","/industries","/portfolio","/technologies","/about","/blog","/contact"];return routes.map(route=>({url:new URL(route,base).toString()}))}

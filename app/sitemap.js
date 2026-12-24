import { siteUrl } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap() {
  return [{ url: siteUrl, priority: 1 }];
}

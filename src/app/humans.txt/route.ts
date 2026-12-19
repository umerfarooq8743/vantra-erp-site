import { buildHumansTxt } from "@/data/author";
import { siteConfig } from "@/data/site-config";

// Prerendered at build time: the handler reads no request or runtime data.
export function GET() {
  const body = buildHumansTxt({ site: siteConfig.name, stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"] });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

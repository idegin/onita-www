import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  const body = [
    "/* TEAM */",
    `Developer: ${siteConfig.developer.legalName}`,
    `Site: ${siteConfig.developer.url}`,
    `Contact: ${siteConfig.developer.email}`,
    `X: ${siteConfig.developer.twitterHandle}`,
    `Location: ${siteConfig.address.full}`,
    "",
    `Founder: ${siteConfig.founder.name}`,
    `X: ${siteConfig.founder.twitterHandle}`,
    `LinkedIn: ${siteConfig.founder.socials.linkedin}`,
    "",
    "/* SITE */",
    `Product: ${siteConfig.name} (${siteConfig.url})`,
    `App: ${siteConfig.appUrl}`,
    "Language: English",
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=86400" },
  });
}

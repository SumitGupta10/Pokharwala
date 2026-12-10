import { catalog } from "@/lib/catalog";
import { policies } from "@/lib/policies";
import { site } from "@/lib/site";

export default function sitemap() {
  const pages = ["", "/shop", "/wholesale", "/process", "/about", "/contact", "/track"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...catalog.map((p) => ({ url: `${site.url}/product/${p.slug}` })),
    ...Object.keys(policies).map((k) => ({ url: `${site.url}/policies/${k}` })),
  ];
}

import type { MetadataRoute } from "next"

import { getGuides, getPosts } from "@/lib/content"
import { site } from "@/lib/site"

const staticRoutes = [
  { path: "", lastModified: "2026-11-30" },
  { path: "/ergotherapie", lastModified: "2026-11-30" },
  { path: "/logopaedie", lastModified: "2026-11-30" },
  { path: "/physiotherapie", lastModified: "2026-11-30" },
  { path: "/podologie", lastModified: "2026-11-30" },
  { path: "/e-rechnung", lastModified: "2026-11-30" },
  { path: "/barrierefreiheit", lastModified: "2026-11-26" },
  { path: "/ratgeber", lastModified: "2026-11-26" },
  { path: "/blog", lastModified: "2026-11-26" },
  { path: "/pakete", lastModified: "2026-11-30" },
  { path: "/verlosung", lastModified: "2026-12-08" },
  { path: "/faq", lastModified: "2026-11-27" },
  { path: "/kontakt", lastModified: "2026-11-30" },
  { path: "/barrierefreiheitserklaerung", lastModified: "2026-11-26" },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, guides] = await Promise.all([getPosts(), getGuides()])
  return [
    ...staticRoutes.map(({ path, lastModified }) => ({
      url: `${site.url}${path}`,
      lastModified,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.lastModified,
    })),
    ...guides.map((guide) => ({
      url: `${site.url}/ratgeber/${guide.slug}`,
      lastModified: guide.lastModified,
    })),
  ]
}

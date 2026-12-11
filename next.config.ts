import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // One canonical host: the apex domain and the stable Vercel alias both
      // served the site with a 200, splitting ranking signals three ways.
      // (Per-deployment preview URLs are untouched — Vercel already noindexes
      // those.)
      ...["cpxi-asia.com", "cpxi-website.vercel.app"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.cpxi-asia.com/:path*",
        permanent: true,
      })),
      // The four anonymous legacy case studies (old CodeIgniter /read/<id>/
      // URLs, then republished under /case-studies/) were replaced by the
      // named, client-verified set in December 2026: send both to the index.
      ...["1", "2", "3", "4"].map((id) => ({
        source: `/read/${id}/:rest*`,
        destination: "/case-studies",
        permanent: true,
      })),
      ...[
        "fmcg-retailer-ecommerce-growth",
        "luxury-retailer-ecommerce-roas",
        "tertiary-institution-student-recruitment",
        "property-developer-overseas-leads",
      ].map((slug) => ({
        source: `/case-studies/${slug}`,
        destination: "/case-studies",
        permanent: true,
      })),
      { source: "/page/privacy", destination: "/privacy", permanent: true },
      // Other legacy URLs still in Google's index (/page/career, other /read/
      // posts) have no equivalents yet, so send them home instead of 404ing.
      { source: "/page/:path*", destination: "/", permanent: true },
      { source: "/read/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

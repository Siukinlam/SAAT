import type { NextConfig } from "next";

const CACHE_PUBLIC_PAGE =
  "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const CACHE_ARCHETYPE_ASSET =
  "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/archetypes/:path*",
        headers: [{ key: "Cache-Control", value: CACHE_ARCHETYPE_ASSET }],
      },
      {
        source: "/",
        headers: [{ key: "Cache-Control", value: CACHE_PUBLIC_PAGE }],
      },
      {
        source: "/types",
        headers: [{ key: "Cache-Control", value: CACHE_PUBLIC_PAGE }],
      },
      {
        source: "/methodology",
        headers: [{ key: "Cache-Control", value: CACHE_PUBLIC_PAGE }],
      },
      {
        source: "/test",
        headers: [{ key: "Cache-Control", value: CACHE_PUBLIC_PAGE }],
      },
      {
        source: "/result/:type([SD]-[RC]-[TP]-[IE])",
        missing: [
          { type: "query", key: "d1" },
          { type: "query", key: "d2" },
          { type: "query", key: "d3" },
          { type: "query", key: "d4" },
          { type: "query", key: "stage" },
          { type: "query", key: "lang" },
        ],
        headers: [{ key: "Cache-Control", value: CACHE_PUBLIC_PAGE }],
      },
    ];
  },
};

export default nextConfig;

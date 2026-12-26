import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  // The bare domain opens the home market. This is fixed on purpose: the
  // visitor's browser language is only ever used to suggest another version.
  redirects: async () => [{ source: "/", destination: "/de-ch/", permanent: false }],
  headers: async () => [
    {
      source: "/render/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    },
  ],
};

export default config;

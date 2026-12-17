import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a plain static site into `out/` that any web host can serve
  // (cPanel, Apache, Nginx, shared hosting). The site needs no server code:
  // the audit form posts straight to FormSubmit from the browser.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

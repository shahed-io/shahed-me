import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const backendOrigin =
  process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:5000";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  ...(isStaticExport ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  },
  ...(!isStaticExport
    ? {
        async redirects() {
          return [
            { source: "/md-shahed", destination: "/", statusCode: 301 },
            { source: "/md-shahed-web-developer", destination: "/about", statusCode: 301 },
            { source: "/timeline", destination: "/about", statusCode: 301 },
            { source: "/bangladesh-web-development", destination: "/services", statusCode: 301 },
            { source: "/shahed-business", destination: "/services", statusCode: 301 },
            { source: "/digital-consulting", destination: "/services", statusCode: 301 },
            { source: "/skills", destination: "/services", statusCode: 301 },
          ];
        },
        async rewrites() {
          return [
            {
              source: "/api/:path*",
              destination: `${backendOrigin}/api/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;

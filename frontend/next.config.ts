import type { NextConfig } from "next";
import path from "path";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const backendOrigin =
  process.env.BACKEND_INTERNAL_URL || "http://127.0.0.1:5000";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(process.cwd(), ".."),
  ...(isStaticExport ? { output: "export", trailingSlash: true } : {}),
  images: {
    unoptimized: true,
  },
  ...(!isStaticExport
    ? {
        async redirects() {
          return [
            { source: "/md-shahed", destination: "/about", permanent: true },
            { source: "/md-shahed-web-developer", destination: "/about", permanent: true },
            { source: "/timeline", destination: "/about", permanent: true },
            { source: "/bangladesh-web-development", destination: "/services", permanent: true },
            { source: "/shahed-business", destination: "/services", permanent: true },
            { source: "/digital-consulting", destination: "/services", permanent: true },
            { source: "/skills", destination: "/services", permanent: true },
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

import type { NextConfig } from "next";
import { PRODUCT_SLUGS } from "./src/lib/products";

const nextConfig: NextConfig = {
    output: "standalone",
    reactStrictMode: true,
    poweredByHeader: false,
    async redirects() {
        return [
          { source: '/fa', destination: '/', permanent: true },
          { source: '/fa/:path*', destination: '/:path*', permanent: true },
          ...['', '/en'].flatMap((prefix) => ['/platform', '/product'].flatMap((legacy) => {
            const source = `${prefix}${legacy}`;
            return [
              { source, destination: `${prefix}/products`, permanent: true },
              ...PRODUCT_SLUGS.map((slug) => ({
                source: `${source}/${slug}`,
                destination: `${prefix}/products/${slug}`,
                permanent: true,
              })),
            ];
          })),
        ];
    },
};

export default nextConfig;

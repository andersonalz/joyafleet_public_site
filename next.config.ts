import type { NextConfig } from "next";
import { PRODUCT_SLUGS } from "./src/lib/products";

const nextConfig: NextConfig = {
    output: "standalone",
    reactStrictMode: true,
    poweredByHeader: false,
    async redirects() {
        return ['/platform', '/product'].flatMap((source) => [
            { source, destination: '/products', permanent: true },
            ...PRODUCT_SLUGS.map((slug) => ({
                source: `${source}/${slug}`,
                destination: `/products/${slug}`,
                permanent: true,
            })),
        ]);
    },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "standalone",
    reactStrictMode: true,
    poweredByHeader: false,
    async redirects() {
        return [
            { source: '/platform', destination: '/products', permanent: true },
            { source: '/platform/:slug', destination: '/products/:slug', permanent: true },
            { source: '/product', destination: '/products', permanent: true },
            { source: '/product/:slug', destination: '/products/:slug', permanent: true },
        ];
    },
};

export default nextConfig;

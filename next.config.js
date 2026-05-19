/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  basePath: isGithubActions ? "/ronaldo" : "",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Allow external image domains used across the project
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "framerusercontent.com" },
    ],
    // Reduce memory pressure from image cache in development
    minimumCacheTTL: 60,
    // Cap device sizes to avoid generating excessive image variants
    deviceSizes: [640, 768, 1024, 1280, 1920],
    imageSizes: [16, 32, 64, 128, 256],
  },
  experimental: {
    scrollRestoration: true,
    // Optimise package imports (reduces parse time for large packages)
    optimizePackageImports: ["framer-motion", "three", "@react-three/fiber", "@react-three/drei"],
  },
  // Exclude heavy directories from the Next.js file watcher
  // Prevents unnecessary HMR rebuilds when browsing unrelated files
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          "**/node_modules/**",
          "**/temp_preloader/**",
          "**/unused_archive/**",
          "**/vendor/**",
          "**/audit-report/**",
          "**/.git/**",
        ],
      };
    }
    
    // Add support for GLSL shaders
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      type: "asset/source",
    });

    return config;
  },
};

module.exports = nextConfig;

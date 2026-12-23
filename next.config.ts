import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    imageSizes: [200],
    deviceSizes: [400, 800, 1200, 1600],
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Mengizinkan semua domain gambar online agar tidak terjadi error unconfigured host
    unoptimized: true, 
  },
};

export default nextConfig;

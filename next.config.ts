import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images : {
    remotePatterns:[
      {
        hostname: "media.istockphoto.com"
      },
      {
        hostname: "example.com"
      }
    ]
  }
};

export default nextConfig;

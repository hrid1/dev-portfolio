import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  headers() {
    return [
      {
        source: "/Hridoy_Shil-Resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Hridoy_Shil-Resume.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

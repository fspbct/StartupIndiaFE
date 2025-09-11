// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   images: {
//     domains: ['images.unsplash.com'], // ✅ allow remote images from Unsplash
//   },
//    experimental: {
//     esmExternals: true,
//   },
//   webpack: (config) => {
//     config.resolve.fallback = {
//       ...config.resolve.fallback,
//       fs: false, // for server-side compatibility
//     };
//     return config;
//   },
//    poweredByHeader: false,
// };

// export default nextConfig;



// /////////////================
// const isDev = process.env.NODE_ENV === 'development';

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   poweredByHeader: false,
//   reactStrictMode: true,
//   images: {
//     domains: ['images.unsplash.com'],
//   },
//   experimental: {
//     esmExternals: true,
//   },
//   webpack: (config) => {
//     config.resolve.fallback = {
//       ...config.resolve.fallback,
//       fs: false,
//     };
//     return config;
//   },
//   async headers() {
//   const isDev = process.env.NODE_ENV === 'development';

//   return [
//     {
//       source: '/(.*)',
//       headers: [
//         {
//           key: 'X-Frame-Options',
//           value: 'DENY',
//         },
//         {
//           key: 'Referrer-Policy',
//           value: 'no-referrer',
//         },
//         {
//           key: 'X-Content-Type-Options',
//           value: 'nosniff',
//         },
//         {
//           key: 'X-DNS-Prefetch-Control',
//           value: 'off',
//         },
        
//       ],
//     },
//   ];
// }
// };

// export default nextConfig;




///////////////////===============new hide version===========///////
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,

  swcMinify: true, // ✅ let SWC handle minification (removes comments by default)
  images: {
    domains: ["images.unsplash.com"],
  },
  experimental: {
    esmExternals: true,
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
  async redirects() {
    // 🔒 Block access to package.json and lock files
    return [
      { source: "/package.json", destination: "/404", permanent: false },
      { source: "/package-lock.json", destination: "/404", permanent: false },
      { source: "/yarn.lock", destination: "/404", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-DNS-Prefetch-Control", value: "off" },
        ],
      },
    ];
  },
};

export default nextConfig;

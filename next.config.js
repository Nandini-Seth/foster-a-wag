/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emits a self-contained server bundle with only the modules actually reached,
  // which is what the Docker runtime stage copies.
  output: 'standalone',

  // next/image is only used for local assets (the logo). Uploaded pet and foster
  // photos render through plain <img>, so no remote host needs to be allowed —
  // a wildcard here would turn /_next/image into an open image proxy.
  images: {
    remotePatterns: [],
  },

  // fosterawag.ca is the only public address. The other hosts reach this same
  // service, so they are redirected here, path and query string intact. Matching
  // is by exact host, which leaves localhost and the Cloud Run URL alone.
  async redirects() {
    return ['www.fosterawag.ca', 'fosterawag.com', 'www.fosterawag.com'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host.replace(/\./g, '\\.') }],
      destination: 'https://fosterawag.ca/:path*',
      statusCode: 301,
    }));
  },

  // bcryptjs is pure JS but ships a lazy require that the bundler mishandles.
  experimental: {
    serverComponentsExternalPackages: ['bcryptjs', 'pg', '@google-cloud/storage'],
    // Pet pages are rendered per visitor (owner, foster or guest). Without this the
    // browser can reuse a copy from before someone signed in or edited a post.
    staleTimes: { dynamic: 0 },
  },
};

module.exports = nextConfig;

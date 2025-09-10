/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
      // domains: ['cdn.discordapp.com','i.scdn.co','raw.githubusercontent.com'], // Add 'cdn.discordapp.com' to the list of allowed domains
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'cdn.discordapp.com',
          port: '',
        },
        {
          protocol: 'https',
          hostname: 'i.scdn.co',
          port: '',
        },
        {
          protocol: 'https',
          hostname: 'raw.githubusercontent.com',
          port: '',
        }
      ]
    },
    
};

export default nextConfig;
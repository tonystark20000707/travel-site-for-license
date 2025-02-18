import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin();
 
/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        domains:['qaratour.uz'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 't3.ftcdn.net',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol:'https',
                hostname:"cdn.odysseytraveller.com"
            },
            {
                protocol:"https",
                hostname:"cdn2.wanderlust.co.uk"
            },
            {
                protocol:"https",
                hostname:"minzifatravel.com"
            }
          ]
    }
};
 
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default withNextIntl(nextConfig as any);
/** @type {import('next').NextConfig} */

const NextConfig = {
	reactStrictMode: true,
	turbopack: {
		root: __dirname
	},
	env: {
NEXT_PUBLIC_GOOGLE_ID: process.env.NEXT_PUBLIC_GOOGLE_ID,
		NEXT_PUBLIC_HCAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY,
SANITY_URL: process.env.SANITY_URL,
		NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
		NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET
	},
	async redirects() {
		return [
			{
				source: '/plans',
				destination: '/services',
				permanent: true
			},
			{
				source: '/services/seo',
				destination: '/services/reputation-management',
				permanent: true
			}
		];
	},
	images: {
		qualities: [75, 100],
		formats: ['image/avif', 'image/webp'],
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
				port: '',
				pathname: '/images/**'
			}
		]
	}
};

module.exports = NextConfig;

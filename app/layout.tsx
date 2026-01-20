import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { getSiteUrl, siteConfig } from "@/lib/site";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(getSiteUrl()),
	title: {
		default: siteConfig.legalName,
		template: `%s · ${siteConfig.name}`,
	},
	description: siteConfig.description,
	applicationName: siteConfig.name,
	keywords: [
		"Ramyo Labs",
		"blockchain consulting",
		"smart contracts",
		"Solana",
		"Dubai",
		"UAE",
		"web3",
		"Rust",
	],
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: siteConfig.legalName,
		description: siteConfig.description,
		url: "/",
		siteName: siteConfig.name,
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "/opengraph-image",
				width: 1200,
				height: 630,
				alt: "Ramyo Labs L.L.C-FZ — Dubai-based blockchain consulting & smart contract development on Solana.",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: siteConfig.legalName,
		description: siteConfig.description,
		images: [
			{
				url: "/twitter-image",
				width: 1200,
				height: 630,
				alt: "Ramyo Labs L.L.C-FZ — Dubai-based blockchain consulting & smart contract development on Solana.",
			},
		],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: siteConfig.legalName,
		alternateName: siteConfig.name,
		url: getSiteUrl(),
		description: siteConfig.description,
		email: siteConfig.email,
		telephone: siteConfig.phoneE164,
		address: {
			"@type": "PostalAddress",
			streetAddress: siteConfig.address.streetAddress,
			addressLocality: siteConfig.address.addressLocality,
			addressCountry: siteConfig.address.addressCountry,
		},
		areaServed: ["AE", "US"],
		knowsAbout: [
			"Blockchain consulting",
			"Smart contracts",
			"Solana",
			"Web3 engineering",
		],
	} as const;

	return (
		<html lang="en" className="dark">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
				{children}
				<Analytics />
			</body>
		</html>
	);
}

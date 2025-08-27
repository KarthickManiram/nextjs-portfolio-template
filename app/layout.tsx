import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/pages/theme-provider";

// Initialize font
const inter = Inter({ subsets: ["latin"], display: "swap" });

// Define metadata
export const metadata: Metadata = {
	title: "John Doe | Full Stack Developer & Data Engineer",
	description:
		"Portfolio of John Doe - Full Stack Developer and Data Engineer specializing in Python, React, AWS, and data-driven applications.",
	keywords: [
		"Full Stack Developer",
		"Data Engineer",
		"Python",
		"React",
		"AWS",
		"Portfolio",
		"John Doe",
	],
	authors: [{ name: "Karthick Maniram" }],
	openGraph: {
		title: "Karthick | Full Stack Developer & Data Engineer",
		description:
			"Explore Karthick's portfolio showcasing projects in full stack development, data engineering, and cloud computing.",
		url: "https://karthick-portfolio-kappa.vercel.app/",
		images: [
			{
				url: "https://karthick-portfolio-kappa.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.efae4a1f.png&w=2048&q=75",
			},
		],
	},
};

// Viewport settings
export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#000000" },
	],
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
};

// JSON-LD structured data
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth" suppressHydrationWarning >
			<head />
			<body className={inter.className}>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem
					disableTransitionOnChange
				>
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}

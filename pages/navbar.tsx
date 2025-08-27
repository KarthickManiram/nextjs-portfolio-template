"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import logoLight from "@/public/logo/logo.png";
import { useTheme } from "next-themes";

import { navLinks } from "@/constants/site-config";
import Link from "next/link";

export default function Navbar() {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	useEffect(() => {
		setMounted(true);
		setTheme("dark");
	}, [setTheme]);

	// Close mobile menu when screen size changes to desktop
	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 768) {
				setMobileMenuOpen(false);
			}
		};

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	if (!mounted) return null;

	const toggleMobileMenu = () => {
		setMobileMenuOpen(!mobileMenuOpen);
	};

	return (
		<nav
			id="navbar"
			className={`sticky top-0 md:top-6 flex items-center justify-between max-w-4xl px-6 rounded-0 z-50 transition-all duration-300 w-full md:rounded-xl md:left-1/2 md:-translate-x-1/2 md:w-[90%]
        ${theme == "light" ? "bg-black/60 text-white backdrop-blur-md shadow-lg dark:bg-background-light/90" : "bg-white text-black dark:bg-background"}`}
		>
			<div className="font-bold text-lg">
				<Image
					src={logoLight || "/placeholder.svg"}
					className="block dark:hidden w-20 h-20"
					alt="Light Logo"
				/>
			</div>

			<div className="hidden md:flex gap-10">
				{navLinks.map((link, index) => (
					<Link
						key={index}
						href={link.path}
						className="hover:text-primary transition-colors"
					>
						{link.title}
					</Link>
				))}
			</div>
			<div>
			</div>
			<div>
				<button
					className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-background-light"
					onClick={toggleMobileMenu}
					aria-label="Toggle mobile menu"
				>
					{mobileMenuOpen ? (
						<X className="w-6 h-6" />
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							className="w-6 h-6"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M4 6h16M4 12h16M4 18h16"
							/>
						</svg>
					)}
				</button>
			</div>

			{/* Mobile Menu */}
			<div
				className={`absolute top-full left-0 w-full mt-2 overflow-hidden transition-all duration-300 md:hidden
          ${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}
          ${theme == "light" ? "bg-black/80 text-white backdrop-blur-md shadow-lg" : "bg-white text-black dark:bg-background shadow-lg"}`}
			>
				<div className="flex flex-col ">
					{navLinks.map((link, index) => (
						<Link
							key={index}
							href={link.path}
							className="py-3 px-4 hover:bg-gray-100/10 dark:hover:bg-dark-light/10 rounded-lg transition-colors"
							onClick={() => setMobileMenuOpen(false)}
						>
							{link.title}
						</Link>
					))}
				</div>
			</div>
		</nav>
	);
}

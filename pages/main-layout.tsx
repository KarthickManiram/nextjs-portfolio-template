"use client";

import Home from "@/pages/home";
import About from "@/pages/about";
import Stack from "@/pages/stack";
import Experience from "@/pages/experience";
import Contact from "@/pages/contact";
import Projects from "@/pages/projects";
import ScrollIndicator from "@/pages/scrollIndicator";
import { SocialLinks } from "@/pages/social-link";

export default function MainLayout() {
	return (
		<main className="relative min-h-screen">
			{/* Desktop Social Icons */}
			<div className="fixed left-4 bottom-0 hidden flex-col items-center space-y-4 after:h-24 after:w-px after:bg-foreground-muted/30 md:flex">
				<SocialLinks className="vertical" />
			</div>

			{/* Main Content */}
			<div className="px-6 lg:px-8">
				<Home />
				<About />
				<Stack />
				<Experience />
				<Projects />
				<Contact />
			</div>

			<ScrollIndicator />

			{/* Mobile Social Icons */}
			<div className="flex flex-row justify-center space-x-6 py-8 md:hidden">
				<SocialLinks className="horizontal" />
			</div>
		</main>
	);
}

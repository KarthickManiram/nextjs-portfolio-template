"use client";

import { motion } from "framer-motion";
import { heroSection } from "@/constants/sections";

export default function Home() {
	const { greeting, name, tagline, description, ctaText, resumeTxt } =
		heroSection;

	const handleDownload = () => {
		const link = document.createElement("a");
		link.href = "/CV_Karthick_Maniram.pdf";
		link.download = "CV_Karthick_Maniram.pdf";
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return (
		<section className="section-container pt-32 md:pt-40" id="home">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="mb-6"
			>
				<h1 className="text-lg font-medium pt-40 section-heading">
					{greeting}
				</h1>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
			>
				<h2 className="text-5xl font-bold sm:text-7xl">{name}</h2>
				<h3 className="mt-4 text-lg font-medium text-foreground-muted sm:text-xl">
					{tagline}
				</h3>
				<p className="mt-4 text-base text-foreground-muted max-w-2xl">
					{description}
				</p>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2 }}
				className="mt-6"
			>
				<a href="#contact" className="primary-button inline-block">
					{ctaText}
				</a>

				<a
					href="javascript:void(0)"
					className="primary-button inline-flex items-center ml-2"
					onClick={handleDownload}
				>
					<svg
						className="fill-current w-4 h-4 mr-2"
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
					>
						<path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
					</svg>
					{resumeTxt}
				</a>
			</motion.div>

			<motion.div
				className="mt-15 flex justify-center"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, delay: 0.3 }}
			>
				<motion.a
					href="#about"
					className="p-2 border border-foreground-muted/30 rounded-full cursor-pointer"
					animate={{ y: [0, 10, 0] }}
					transition={{
						repeat: Number.POSITIVE_INFINITY,
						duration: 1.5,
						ease: "easeInOut",
					}}
					aria-label="Scroll down"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						strokeWidth={1.5}
						stroke="currentColor"
						className="w-6 h-6 text-foreground-muted"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
						/>
					</svg>
				</motion.a>
			</motion.div>
		</section>
	);
}

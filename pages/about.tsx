"use client";

import { motion } from "framer-motion";
import { aboutSection } from "@/constants/sections";

export default function About() {
	const { title, subtitle, paragraphs, skills } = aboutSection;

	return (
		<section id="about" className="section-container">
			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="mb-8"
			>
				<h1 className="section-heading">{title}</h1>
				<h2 className="py-4 section-title ">{subtitle}</h2>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
				viewport={{ once: true }}
				className="space-y-4 text-foreground-muted"
			>
				{paragraphs.map((paragraph: string, index: number) => (
					<p key={index}>{paragraph}</p>
				))}

				<div className="pt-2">
					<h6 className="font-semibold text-secondary mb-2">
						Passionate about:
					</h6>
					<ul className="grid grid-cols-2 gap-2 mt-4">
						{skills.map((skill: string, index: number) => (
							<li key={index} className="flex items-center">
								<span className="text-primary mr-2">▹</span>
								{skill}
							</li>
						))}
					</ul>
				</div>
			</motion.div>
		</section>
	);
}

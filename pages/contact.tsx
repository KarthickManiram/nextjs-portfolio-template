"use client";

import { motion } from "framer-motion";
import { contactSection } from "@/constants/sections";

export default function Contact() {
	const { title, description, ctaText } = contactSection;

	return (
		<section id="contact" className="section-container">
			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="mb-6"
			>
				<h1 className="section-heading">{title}</h1>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
				viewport={{ once: true }}
				className="max-w-2xl"
			>
				<p className="py-4 text-foreground-muted">{description}</p>

				<motion.a
					href="mailto:example@example.com?subject=Hello&body=I'd like to say hello!"
					className="primary-button inline-block mt-4"
					whileHover={{ scale: 1.02 }}
					transition={{ duration: 0.2 }}
				>
					{ctaText}
				</motion.a>
			</motion.div>
		</section>
	);
}

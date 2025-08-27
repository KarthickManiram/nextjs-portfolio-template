"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { experienceSection } from "@/constants/sections";

const Experience = () => {
	const { title, experience } = experienceSection;
	const [selectedTab, setSelectedTab] = useState(1);

	return (
		<section id="experience" className="section-container">
			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="mb-8"
			>
				<h1 className="section-heading">{title}</h1>
			</motion.div>

			<div className="flex flex-col md:flex-row gap-8 mt-8">
				{/* Tabs List */}
				<div className="flex md:flex-col overflow-x-auto md:overflow-visible md:border-r border-foreground-muted/20 md:w-1/3">
					{experience.map((exp) => (
						<button
							key={exp.id}
							onClick={() => setSelectedTab(exp.id)}
							className={`px-4 py-3 text-base md:text-lg font-medium text-left whitespace-nowrap transition-colors
                ${
									selectedTab === exp.id
										? "border-b-2 md:border-b-0 md:border-l-2 border-primary text-primary"
										: "text-foreground-muted hover:text-primary"
								}`}
						>
							{exp.title}
						</button>
					))}
				</div>

				{/* Tab Content */}
				<div className="md:w-2/3 text-foreground-muted">
					{experience.map((exp) =>
						selectedTab === exp.id ? (
							<motion.div
								key={exp.id}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3 }}
								className="space-y-4"
							>
								<h2 className="text-xl font-semibold text-secondary">
									{exp.role}
								</h2>
								<p className="text-foreground-muted">{exp.range}</p>
								<a
									href={exp.link}
									target="_blank"
									rel="noopener noreferrer"
									className="text-primary hover:underline inline-block"
								>
									{exp.link}
								</a>
								<ul className="mt-4 space-y-3 list-disc list-inside">
									{exp.description.map((desc, index) => (
										<li key={index} className="pl-2">
											{desc}
										</li>
									))}
								</ul>
							</motion.div>
						) : null,
					)}
				</div>
			</div>
		</section>
	);
};

export default Experience;

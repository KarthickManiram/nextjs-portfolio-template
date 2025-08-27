"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Code } from "lucide-react";

import { projectsSection } from "@/constants/sections";

const Projects = () => {
	const { title, projects } = projectsSection;
	return (
		<section className="section-container" id="selected-projects">
			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="mb-10"
			>
				<h1 className="section-heading">{title}</h1>
			</motion.div>

			<div className="flex flex-col gap-10">
				{projects.map((project, index) => (
					<motion.div
						key={project.id}
						className="group relative flex flex-col border-b border-foreground-muted/20 py-5 first:pt-0 last:pb-0 last:border-none"
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
						viewport={{ once: true, margin: "-100px" }}
					>
						<Link href={project.href} className="flex gap-5 items-center group">
							<motion.div className="font-bold text-foreground-muted">
								{String(index + 1).padStart(2, "0")}.
							</motion.div>
							<motion.h4
								className="text-3xl xs:text-5xl font-bold transition-all duration-700 
                           bg-gradient-to-r from-primary to-secondary bg-[length:200%] 
                           bg-right bg-clip-text  group-hover:bg-left"
								whileHover={{ scale: 1.02 }}
							>
								{project.title}
							</motion.h4>
						</Link>
						<div className="mt-3 flex flex-wrap gap-4 text-xs">
							<ul className="flex flex-wrap items-center gap-4">
								{project.technologies.map((tech, techIndex) => (
									<li key={techIndex} className="flex items-center">
										{techIndex < project.technologies.length && (
											<Code className="w-4 h-4 text-muted-foreground mr-1.5" />
										)}
										<span className="text-foreground ml-2">{tech}</span>
									</li>
								))}
							</ul>
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
};

export default Projects;

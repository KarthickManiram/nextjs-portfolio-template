"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { stackSection } from "@/constants/sections";

const Stack = () => {
	const { title, stacks } = stackSection;
	return (
		<section id="stack" className="section-container">
			<motion.div
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				viewport={{ once: true }}
				className="mb-8"
			>
				<h1 className="section-heading">{title}</h1>
			</motion.div>

			<div className="flex flex-col gap-12 mt-8">
				{stacks.map((category, index) => (
					<div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-6 flex items-center justify-center">
						<motion.div
							className="sm:col-span-4"
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							viewport={{ once: true }}
						>
							<p className="text-xl font-bold text-secondary uppercase">
								{category.category}
							</p>
						</motion.div>

						<div className="sm:col-span-8 flex flex-wrap gap-6">
							{category.skills.map((item, idx) => (
								<motion.div
									key={idx}
									className="flex items-center gap-3"
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3, delay: idx * 0.05 }}
									viewport={{ once: true }}
								>
									<div className="relative w-[90px] h-[90px] sm:w-[90px] sm:h-[90px] flex items-center justify-center">
										<Image
											alt={item.alt}
											loading="lazy"
											decoding="async"
											fill
											sizes="(max-width: 640px) 50vw, 200px"
											className="max-h-10 object-contain"
											src={item.src || "/placeholder.svg"}
										/>
                                        <span className="pt-3 text-foreground-muted text-sm">{item.label}</span>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default Stack;

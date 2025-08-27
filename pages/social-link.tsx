import React from "react";
import Link from "next/link";
import { socialItems } from "@/constants/sections";

interface SocialLinksProps {
	className?: string;
	iconSize?: number;
}

export default function SocialLinks({ className, iconSize = 20 }: SocialLinksProps) {
	const { socialLinks } = socialItems;

	return (
		<>
			{socialLinks.map((item) => (
				<Link
					key={item.name}
					href={item.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={item.ariaLabel}
					className={`text-foreground-muted transition-colors hover:text-foreground ${className}`}
				>
					<item.icon size={iconSize} />
				</Link>
			))}
		</>
	);
}

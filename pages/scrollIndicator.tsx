"use client";
import { useEffect, useState } from "react";

const ScrollIndicator = () => {
	const [scrollPercentage, setScrollPercentage] = useState(0);

	useEffect(() => {
		const updateScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight =
				document.documentElement.scrollHeight - window.innerHeight;
			setScrollPercentage((scrollTop / docHeight) * 100);
		};

		window.addEventListener("scroll", updateScroll);
		updateScroll(); // Initialize on mount

		return () => window.removeEventListener("scroll", updateScroll);
	}, []);

	return (
		<>
			<div className="fixed top-1/2 right-2 transform -translate-y-1/2 w-1.5 h-[100px] rounded-full bg-[#dfdcdc]">
				<div
					className="w-full bg-[#b9b7b7] rounded-full transition-all duration-200"
					style={{ height: `${scrollPercentage}%` }}
				/>
			</div>
		</>
	);
};

export default ScrollIndicator;

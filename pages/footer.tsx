import { footerText } from "@/constants/sections";

export default function Footer() {
	const { copyright, credits } = footerText;

	return (
		<footer className="container py-4 px-2 mx-auto border-t">
			<div className="flex flex-col md:flex-row justify-between items-center">
				<p className="text-sm text-white-600 dark:text-gray-400">{copyright}</p>
				<p className="text-sm text-white-600 dark:text-gray-400 mt-4 md:mt-0">
					{credits}
				</p>
			</div>
		</footer>
	);
}

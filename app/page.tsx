import Navbar from "@/pages/navbar";
import MainContent from "@/pages/main-layout";
import { Footer } from "@/pages/footer";

export default function Home() {
	return (
		<div className="min-h-screen">
			<Navbar />
			<MainContent />
			<Footer />
		</div>
	);
}

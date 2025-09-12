import { Metadata } from "next";
import PortfolioMasonryGrid from "@/components/portfolio/portfolio-masonry-grid";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Kumpulan proyek dan karya terbaik saya",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <PortfolioMasonryGrid />
    </div>
  );
}
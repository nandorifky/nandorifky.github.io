import PortfolioPage from "@/components/portfolio/portfolio-page"
import { fetchPortfolioData } from "@/utils/csv-parser"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio | Nando Rifky",
  description:
    "Explore my latest SEO projects and case studies. From content optimization to comprehensive digital marketing strategies my work helps businesses improve their online visibility and grow their audience.",
}

export default async function Portfolio() {
  const portfolioData = await fetchPortfolioData()

  return <PortfolioPage initialData={portfolioData} />
}

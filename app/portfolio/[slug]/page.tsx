import { portfolioData } from "@/components/portfolio/portfolio-data";
import { PortfolioItem } from "@/components/portfolio/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const portfolioItem: PortfolioItem | undefined = portfolioData.find(
    (item) => item.slug === params.slug
  );

  if (!portfolioItem) {
    return {
      title: "Portfolio Tidak Ditemukan",
      description: "Portfolio yang Anda cari tidak ditemukan",
    };
  }

  return {
    title: `${portfolioItem.title} - Portfolio`,
    description: portfolioItem.description,
  };
}

export default function PortfolioDetail({ params }: { params: { slug: string } }) {
  // Find the portfolio item by slug
  const portfolioItem: PortfolioItem | undefined = portfolioData.find(
    (item) => item.slug === params.slug
  );

  // If portfolio item not found, render not found
  if (!portfolioItem) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Portfolio Tidak Ditemukan</h1>
          <p className="text-muted-foreground">
            Maaf, portfolio yang Anda cari tidak ditemukan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="mb-8">
        <a href="/portfolio" className="text-primary hover:underline">
          &larr; Kembali ke Portfolio
        </a>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <div className="relative h-96">
              <div className="w-full h-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center">
                <span className="text-gray-500">Portfolio Image</span>
              </div>
            </div>
            <CardHeader>
              <CardTitle>{portfolioItem.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Kategori {portfolioItem.category}
              </p>
              <p className="mb-6">{portfolioItem.detailedDescription}</p>
              
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Detail Proyek</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium">Client</p>
                    <p>{portfolioItem.client}</p>
                  </div>
                  <div>
                    <p className="font-medium">Tahun</p>
                    <p>{portfolioItem.date}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="font-medium">Services</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {portfolioItem.services.map((service, index) => (
                        <span
                          key={index}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Proyek Lainnya</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Lihat proyek lainnya di portfolio kami.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
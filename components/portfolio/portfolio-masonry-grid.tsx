import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { portfolioData } from "@/components/portfolio/portfolio-data";
import { PortfolioItem } from "@/components/portfolio/types";

export default function PortfolioMasonryGrid() {
  // Group projects by category
  const seoProjects = portfolioData.filter(project => project.category === "SEO");
  const contentManagementProjects = portfolioData.filter(project => project.category === "Content Management");
  const contentWriterProjects = portfolioData.filter(project => project.category === "Content Writer");

  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">Portfolio</h1>
        <p className="text-lg text-muted-foreground">
          Kumpulan proyek dan karya terbaik saya
        </p>
      </div>

      {/* SEO Projects */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">SEO Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoProjects.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative h-48">
                <div className="w-full h-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center">
                  <span className="text-gray-500">Portfolio Image</span>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Kategori {item.category}</p>
                <p className="text-sm">{item.description}</p>
              </CardContent>
              <CardFooter>
                <a href={`/portfolio/${item.slug}`} className="text-primary hover:underline">
                  Lihat Detail
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Content Management Projects */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Content Management Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contentManagementProjects.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative h-48">
                <div className="w-full h-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center">
                  <span className="text-gray-500">Portfolio Image</span>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Kategori {item.category}</p>
                <p className="text-sm">{item.description}</p>
              </CardContent>
              <CardFooter>
                <a href={`/portfolio/${item.slug}`} className="text-primary hover:underline">
                  Lihat Detail
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Content Writer Projects */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Content Writer Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contentWriterProjects.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative h-48">
                <div className="w-full h-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center">
                  <span className="text-gray-500">Portfolio Image</span>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">Kategori {item.category}</p>
                <p className="text-sm">{item.description}</p>
              </CardContent>
              <CardFooter>
                <a href={`/portfolio/${item.slug}`} className="text-primary hover:underline">
                  Lihat Detail
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
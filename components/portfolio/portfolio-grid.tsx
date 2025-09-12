import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: "1",
    title: "Qoobah",
    category: "SEO",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "2",
    title: "Indra Jaya Tektona",
    category: "SEO",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "3",
    title: "Roy Proyek",
    category: "SEO",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "4",
    title: "Acaranya ID",
    category: "SEO",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "5",
    title: "Tropical Coco Indonesia",
    category: "SEO",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "6",
    title: "Bincang Kata",
    category: "Content Management",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "7",
    title: "BukaOutlet",
    category: "Content Management",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "8",
    title: "GNFI (GoodNewsFromIndonesia)",
    category: "Content Writer",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
  {
    id: "9",
    title: "Batu Pikiran Rakyat",
    category: "Content Management",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "/portfolio-images/bg-port.jpg"
  },
];

export default function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {portfolioData.map((item) => (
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
            <a href={`/portfolio/${item.id}`} className="text-primary hover:underline">
              Lihat Detail
            </a>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
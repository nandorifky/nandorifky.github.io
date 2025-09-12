"use client";

import { useState, useEffect } from 'react';
import { PortfolioItem } from '@/components/portfolio/types';
import { portfolioData } from '@/components/portfolio/portfolio-data';

export default function Projects() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch portfolio data on component mount
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Use the portfolio data we created
      setProjects(portfolioData.slice(0, 3)); // Show only first 3 projects
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Portfolio Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-muted rounded-lg h-64 animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12">Portfolio Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-card rounded-lg overflow-hidden shadow-lg">
              <div className="h-48 bg-muted relative">
                <div 
                  className="w-full h-full bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center"
                >
                  <span className="text-gray-500">Portfolio Image</span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-sm font-medium text-primary">Kategori {project.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <a 
                  href={`/portfolio/${project.slug}`} 
                  className="text-primary hover:underline font-medium"
                >
                  Lihat Detail
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

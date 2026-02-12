import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { siteContent } from '@/data/siteContent';
import { PortfolioItemDialog } from '@/components/portfolio/PortfolioItemDialog';
import type { PortfolioItem } from '@/data/siteContent';

export function PortfolioSection() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const { portfolio } = siteContent;

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">{portfolio.sectionTitle}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {portfolio.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolio.items.map((item) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-soft"
              onClick={() => setSelectedItem(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-4">
                <Badge
                  variant={item.category === 'photoshoot' ? 'default' : 'secondary'}
                  className="mb-2"
                >
                  {portfolio.categoryLabels[item.category]}
                </Badge>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <PortfolioItemDialog
        item={selectedItem}
        open={!!selectedItem}
        onOpenChange={(open) => !open && setSelectedItem(null)}
      />
    </section>
  );
}

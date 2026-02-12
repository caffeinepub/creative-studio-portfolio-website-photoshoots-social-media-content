import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { siteContent } from '@/data/siteContent';
import type { PortfolioItem } from '@/data/siteContent';

interface PortfolioItemDialogProps {
  item: PortfolioItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PortfolioItemDialog({ item, open, onOpenChange }: PortfolioItemDialogProps) {
  if (!item) return null;

  const { portfolio } = siteContent;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="mb-4">
            <Badge
              variant={item.category === 'photoshoot' ? 'default' : 'secondary'}
              className="mb-3"
            >
              {portfolio.categoryLabels[item.category]}
            </Badge>
            <DialogTitle className="text-3xl font-display">{item.title}</DialogTitle>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="aspect-video w-full overflow-hidden rounded-xl">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <DialogDescription className="text-base leading-relaxed">
            {item.description}
          </DialogDescription>
        </div>
      </DialogContent>
    </Dialog>
  );
}

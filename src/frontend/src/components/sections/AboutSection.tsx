import { Award, Users, Zap } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

const iconMap = {
  users: Users,
  zap: Zap,
  award: Award
};

export function AboutSection() {
  const { about } = siteContent;

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">{about.sectionTitle}</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {about.stats.map((stat, index) => {
              const Icon = iconMap[stat.iconKey];
              return (
                <div
                  key={index}
                  className="bg-card border-2 border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-soft"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <div className="font-display text-3xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

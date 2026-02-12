import { Mail, Heart } from 'lucide-react';
import { SiInstagram, SiLinkedin } from 'react-icons/si';
import { siteContent } from '@/data/siteContent';
import { EditingHelpDialog } from './EditingHelpDialog';

const socialIconMap = {
  instagram: SiInstagram,
  linkedin: SiLinkedin
};

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'creative-studio'
  );
  const { footer } = siteContent;

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/studio-logo.dim_512x512.png"
                alt={footer.logoAlt}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl font-semibold">{footer.brandName}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {footer.brandDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{footer.quickLinksTitle}</h3>
            <ul className="space-y-2 text-sm">
              {footer.quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <EditingHelpDialog />
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">{footer.contactTitle}</h3>
            <a
              href={`mailto:${footer.email}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <Mail size={16} />
              {footer.email}
            </a>
            <div className="flex gap-3 mt-4">
              {footer.socialLinks.map((social, index) => {
                const Icon = socialIconMap[social.platform];
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-accent hover:bg-accent/80 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {footer.copyrightText}</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-primary fill-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

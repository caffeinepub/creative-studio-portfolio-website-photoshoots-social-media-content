import { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { siteContent } from '@/data/siteContent';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { contact } = siteContent;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">{contact.sectionTitle}</h2>
            <p className="text-lg text-muted-foreground">
              {contact.sectionSubtitle}
            </p>
          </div>

          <Card className="border-2">
            <CardHeader className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="text-primary" size={32} />
              </div>
              <CardTitle className="text-2xl">{contact.cardTitle}</CardTitle>
              <CardDescription className="text-base">
                {contact.cardDescription}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  asChild
                  className="rounded-full"
                >
                  <a href={`mailto:${contact.email}`}>
                    <Mail size={18} className="mr-2" />
                    {contact.sendEmailButtonLabel}
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={copyToClipboard}
                  className="rounded-full"
                >
                  {copied ? (
                    <>
                      <Check size={18} className="mr-2" />
                      {contact.copiedLabel}
                    </>
                  ) : (
                    <>
                      <Copy size={18} className="mr-2" />
                      {contact.copyEmailButtonLabel}
                    </>
                  )}
                </Button>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                {contact.email}
              </p>
            </CardContent>
          </Card>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {contact.infoItems.map((item, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FileEdit, Image, Mail, Share2, RefreshCw } from 'lucide-react';

export function EditingHelpDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-sm">
          <FileEdit size={16} className="mr-2" />
          How to edit this site
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">How to Edit This Website</DialogTitle>
          <DialogDescription>
            Follow these steps to customize your website content. All changes require a frontend rebuild and redeploy.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="content">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <FileEdit size={20} />
                  Editing Text & Content
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  All website content is centralized in a single file for easy editing:
                </p>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  frontend/src/data/siteContent.ts
                </div>
                <p>
                  This file contains all editable content including:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li><strong>Hero section:</strong> headline, subheadline, button labels, badge text</li>
                  <li><strong>Services:</strong> titles, descriptions, feature lists</li>
                  <li><strong>Portfolio items:</strong> project titles, descriptions, categories</li>
                  <li><strong>About section:</strong> paragraphs, statistics</li>
                  <li><strong>Contact section:</strong> email address, section copy</li>
                  <li><strong>Header & Footer:</strong> navigation labels, brand name, social links</li>
                </ul>
                <p className="text-muted-foreground text-sm">
                  Simply open the file, find the section you want to edit, and update the text values. Keep the structure intact.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="email">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <Mail size={20} />
                  Changing Contact Email
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  To change the contact email from <code className="bg-muted px-2 py-1 rounded">hello@creativestudio.com</code>:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Open <code className="bg-muted px-2 py-1 rounded text-sm">frontend/src/data/siteContent.ts</code></li>
                  <li>Find the <code className="bg-muted px-2 py-1 rounded text-sm">contact</code> section</li>
                  <li>Update the <code className="bg-muted px-2 py-1 rounded text-sm">email</code> field with your new email address</li>
                  <li>Also update the <code className="bg-muted px-2 py-1 rounded text-sm">footer.email</code> field to match</li>
                </ol>
                <p className="text-muted-foreground text-sm">
                  The email appears in both the Contact section and Footer, so both need to be updated.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="portfolio">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <Image size={20} />
                  Managing Portfolio Items
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  To add, edit, or remove portfolio items:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Open <code className="bg-muted px-2 py-1 rounded text-sm">frontend/src/data/siteContent.ts</code></li>
                  <li>Find the <code className="bg-muted px-2 py-1 rounded text-sm">portfolio.items</code> array</li>
                  <li>Each item has: id, title, category, description, and imageUrl</li>
                  <li>To add: copy an existing item, change the id, and update all fields</li>
                  <li>To edit: modify the fields of an existing item</li>
                  <li>To remove: delete the entire item object from the array</li>
                </ol>
                <p className="text-muted-foreground text-sm">
                  Category must be either 'photoshoot' or 'social-media'. Image URLs should point to files in the assets folder.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="images">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <Image size={20} />
                  Replacing Images
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  Static images are stored in:
                </p>
                <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                  frontend/public/assets/generated/
                </div>
                <p>
                  To replace an image:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Add your new image to the <code className="bg-muted px-2 py-1 rounded text-sm">frontend/public/assets/generated/</code> folder</li>
                  <li>Either keep the same filename or update references in <code className="bg-muted px-2 py-1 rounded text-sm">siteContent.ts</code></li>
                  <li>For portfolio items, update the <code className="bg-muted px-2 py-1 rounded text-sm">imageUrl</code> field</li>
                  <li>For hero banner, the path is referenced in the Hero component</li>
                </ol>
                <p className="text-muted-foreground text-sm">
                  Image paths should start with /assets/generated/ followed by your filename.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="social">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <Share2 size={20} />
                  Updating Social Links
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  To update social media links in the footer:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Open <code className="bg-muted px-2 py-1 rounded text-sm">frontend/src/data/siteContent.ts</code></li>
                  <li>Find the <code className="bg-muted px-2 py-1 rounded text-sm">footer.socialLinks</code> array</li>
                  <li>Update the <code className="bg-muted px-2 py-1 rounded text-sm">url</code> field with your social media profile URLs</li>
                  <li>Currently supports Instagram and LinkedIn</li>
                </ol>
                <p className="text-muted-foreground text-sm">
                  Make sure to use complete URLs including https://
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="deploy">
              <AccordionTrigger className="text-lg font-semibold">
                <div className="flex items-center gap-2">
                  <RefreshCw size={20} />
                  Rebuilding & Deploying
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 text-base">
                <p>
                  After making any changes, you need to rebuild and redeploy:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Save all your changes to the files</li>
                  <li>Rebuild the frontend using your project's build command</li>
                  <li>Deploy the updated frontend to the Internet Computer</li>
                  <li>Your changes will be live once deployment completes</li>
                </ol>
                <p className="text-muted-foreground text-sm">
                  Changes to content files require a full rebuild - they are not hot-reloaded during development.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-6">
            <p className="text-sm">
              <strong>💡 Pro Tip:</strong> For detailed instructions, see the <code className="bg-muted px-2 py-1 rounded text-xs">frontend/EDITING.md</code> file in your repository.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

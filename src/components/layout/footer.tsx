import { BotMessageSquare, Linkedin, Instagram, Dribbble, GitMerge } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { icon: Linkedin, href: '#', name: 'LinkedIn' },
  { icon: Instagram, href: '#', name: 'Instagram' },
  { icon: Dribbble, href: '#', name: 'Dribbble' },
  { icon: GitMerge, href: '#', name: 'Behance' },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <BotMessageSquare className="h-6 w-6 text-primary" />
            <span className="font-semibold">Medicus Studio</span>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Medicus Studio. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link key={link.name} href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <link.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Hexagon } from 'lucide-react';
import { useState, useEffect } from 'react';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="Nazad na početnu">
    <Hexagon className="h-8 w-8 text-primary" />
    <span className="text-xl font-bold tracking-tight text-foreground">
      Medicus Studio
    </span>
  </Link>
);

const NavLinks = ({ className, onItemClick }: { className?: string, onItemClick?: () => void }) => (
  <nav className={className}>
    <Link href="/#portfolio" className="hover:text-primary transition-colors" onClick={onItemClick}>Portfolio</Link>
    <Link href="/case-studies" className="hover:text-primary transition-colors" onClick={onItemClick}>Studije slučaja</Link>
    <Link href="/awards" className="hover:text-primary transition-colors" onClick={onItemClick}>Nagrade</Link>
    <Link href="/team" className="hover:text-primary transition-colors" onClick={onItemClick}>Naš tim</Link>
    <Link href="/personalize" className="hover:text-primary transition-colors" onClick={onItemClick}>Personalizuj</Link>
    <Link href="/#pricing" className="hover:text-primary transition-colors" onClick={onItemClick}>Cene</Link>
  </nav>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="hidden md:flex items-center gap-8">
          <NavLinks className="flex items-center gap-6 text-sm font-medium" />
          <Button asChild>
            <Link href="/personalize">Započnimo</Link>
          </Button>
        </div>
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg pb-6">
          <NavLinks className="flex flex-col items-center gap-6 text-lg font-medium py-4" onItemClick={() => setIsMenuOpen(false)} />
          <div className="flex justify-center">
            <Button asChild>
              <Link href="/personalize" onClick={() => setIsMenuOpen(false)}>Započnimo</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

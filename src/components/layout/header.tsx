'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Hexagon } from 'lucide-react';
import { useState, useEffect } from 'react';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="Nazad na početnu">
    <Hexagon className="h-7 w-7 md:h-8 md:w-8 text-primary" />
    <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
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

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="hidden md:flex items-center gap-8">
          <NavLinks className="flex items-center gap-6 text-sm font-medium" />
          <Button asChild>
            <Link href="/personalize">Započnimo</Link>
          </Button>
        </div>
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      <div className={`fixed top-16 left-0 right-0 bottom-0 z-40 bg-background/95 backdrop-blur-lg transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full items-center justify-center">
          <NavLinks className="flex flex-col items-center gap-8 text-2xl font-medium" onItemClick={() => setIsMenuOpen(false)} />
          <div className="mt-10">
            <Button asChild size="lg">
              <Link href="/personalize" onClick={() => setIsMenuOpen(false)}>Započnimo</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

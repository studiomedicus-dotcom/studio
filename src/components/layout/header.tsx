
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Hexagon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="Nazad na početnu">
    <Hexagon className="h-7 w-7 md:h-8 md:w-8 text-primary" />
    <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
      Medicus Studio
    </span>
  </Link>
);

const navItems = [
    { href: "/#portfolio", label: "Portfolio" },
    { href: "/case-studies", label: "Studije slučaja" },
    { href: "/awards", label: "Nagrade" },
    { href: "/team", label: "Naš tim" },
    { href: "/personalize", label: "Personalizuj" },
    { href: "/#pricing", label: "Cene" },
];

const NavLinks = ({ className, onItemClick }: { className?: string, onItemClick?: () => void }) => (
  <nav className={className}>
    {navItems.map(item => (
        <Link key={item.href} href={item.href} className="hover:text-primary transition-colors" onClick={onItemClick}>{item.label}</Link>
    ))}
  </nav>
);


const AnimatedHamburgerButton = ({ isOpen, onClick }) => (
    <motion.button
      onClick={onClick}
      className="relative h-8 w-8 z-50"
      aria-label="Toggle menu"
      animate={isOpen ? "open" : "closed"}
    >
      <motion.span
        className="absolute h-0.5 w-6 bg-current"
        style={{ left: '50%', x: '-50%', y: '-50%' }}
        variants={{
          open: { top: '50%', rotate: 45 },
          closed: { top: '35%' }
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute h-0.5 w-6 bg-current"
        style={{ left: '50%', top: '50%', x: '-50%', y: '-50%' }}
        variants={{
          open: { opacity: 0 },
          closed: { opacity: 1 }
        }}
        transition={{ duration: 0.1 }}
      />
      <motion.span
        className="absolute h-0.5 w-6 bg-current"
        style={{ left: '50%', x: '-50%', y: '-50%' }}
        variants={{
          open: { top: '50%', rotate: -45 },
          closed: { top: '65%' }
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </motion.button>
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
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMenuOpen]);
  
  const mobileMenuVariants = {
    open: {
      clipPath: `circle(150% at 90% -10%)`,
      transition: {
        type: 'spring',
        stiffness: 20,
        restDelta: 2,
      },
    },
    closed: {
      clipPath: `circle(0% at 90% -10%)`,
      transition: {
        delay: 0.3,
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
  };
  
  const navItemVariants = {
    open: {
      y: 0,
      opacity: 1,
      transition: {
        y: { stiffness: 1000, velocity: -100 },
      },
    },
    closed: {
      y: 50,
      opacity: 0,
      transition: {
        y: { stiffness: 1000 },
      },
    },
  };

  return (
    <header className={cn(`sticky top-0 z-50 transition-all duration-300`, isScrolled || isMenuOpen ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent')}>
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="hidden md:flex items-center gap-8">
          <NavLinks className="flex items-center gap-6 text-sm font-medium" />
          <Button asChild>
            <Link href="/personalize">Započnimo</Link>
          </Button>
        </div>
        <div className="md:hidden">
            <AnimatedHamburgerButton isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
        </div>
      </div>
      
       <AnimatePresence>
        {isMenuOpen && (
           <motion.div 
            className="fixed top-0 left-0 right-0 bottom-0 z-40 bg-background/95 backdrop-blur-xl md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <motion.div 
              className="flex flex-col h-full items-center justify-center"
              variants={{
                open: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
                closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
              }}
            >
              <nav className="flex flex-col items-center gap-8 text-2xl font-medium">
                {navItems.map(item => (
                  <motion.div key={item.href} variants={navItemVariants}>
                      <Link href={item.href} onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">{item.label}</Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div className="mt-10" variants={navItemVariants}>
                <Button asChild size="lg">
                  <Link href="/personalize" onClick={() => setIsMenuOpen(false)}>Započnimo</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

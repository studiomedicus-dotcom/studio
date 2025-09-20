'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState, MouseEvent, useMemo } from 'react';

const TypingEffect = () => {
  const text = "Stvaramo digitalna remek-dela koja ne samo da izgledaju izvanredno, već i besprekorno funkcionišu.";
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i > text.length) {
        clearInterval(intervalId);
      }
    }, 40);
    return () => clearInterval(intervalId);
  }, []);

  return <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">{displayedText}<span className="animate-ping">|</span></p>;
};

const Particles = ({ count = 100 }) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 15 + 15,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 200, 0],
            y: [0, (Math.random() - 0.5) * 200, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};


const GridBackground = () => {
    let mouseX = useMotionValue(0);
    let mouseY = useMotionValue(0);

    function handleMouseMove({
      currentTarget,
      clientX,
      clientY,
    }: MouseEvent) {
      if (!currentTarget) return;
      let { left, top } = currentTarget.getBoundingClientRect();

      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }

  return (
    <div 
        className="absolute inset-0 z-0 bg-background"
        onMouseMove={handleMouseMove}
    >
        <Particles />
        <motion.div
            className="pointer-events-none absolute -inset-px rounded-lg transition duration-300"
            style={{
            background: useMotionTemplate`
                radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(166, 153, 209, 0.1),
                transparent 80%
                )
            `,
            }}
        />
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="relative flex h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] min-h-[600px] md:min-h-[700px] items-center justify-center overflow-hidden">
      <GridBackground />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl">
            Dizajn koji inspiriše.
          </h1>
          <TypingEffect />
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="text-base md:text-lg w-full sm:w-auto">
              <Link href="/#portfolio">Otkrijte naše radove</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base md:text-lg w-full sm:w-auto">
              <Link href="/personalize">Započnite svoju priču</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        <ArrowDown className="h-8 w-8 text-muted-foreground" />
      </motion.div>
    </section>
  );
}

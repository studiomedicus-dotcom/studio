'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';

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

const AuroraBackground = () => (
    <motion.div 
        className="absolute inset-0 z-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
    >
        <div className="absolute inset-0 bg-background" />
        <motion.div
            className="absolute top-[-30%] left-[-20%] h-[60%] w-[60%] rounded-full bg-primary/5 filter blur-[150px] opacity-50"
            animate={{ 
                scale: [1, 1.1, 1, 1.2, 1],
                x: [0, 50, 0, -50, 0],
                y: [0, -50, 50, 0, 0],
            }}
            transition={{
                duration: 60,
                repeat: Infinity,
                ease: 'easeInOut'
            }}
        />
        <motion.div
            className="absolute bottom-[-30%] right-[-20%] h-[70%] w-[70%] rounded-full bg-secondary/10 filter blur-[180px] opacity-50"
            animate={{ 
                scale: [1, 1.2, 1, 1.1, 1],
                x: [0, -70, 0, 70, 0],
                y: [0, 70, -70, 0, 0],
            }}
            transition={{
                duration: 70,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 10
            }}
        />
        <motion.div
            className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 border border-border/5 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div 
            className="absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 border border-border/5 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        />
    </motion.div>
);


export default function HeroSection() {
  return (
    <section className="relative flex h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] min-h-[600px] md:min-h-[700px] items-center justify-center overflow-hidden">
      <AuroraBackground />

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

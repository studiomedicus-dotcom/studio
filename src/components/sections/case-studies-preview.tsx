'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/card';

const AnimatedIllustration = () => (
    <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
            className="relative w-48 h-48"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.8 }}
        >
            <motion.div
                className="absolute w-full h-full rounded-2xl bg-primary/20"
                variants={{
                    initial: { opacity: 0, scale: 0.5, rotate: -30 },
                    animate: { opacity: 1, scale: 1, rotate: -8, transition: { delay: 0.2, duration: 0.8, ease: "backOut" } }
                }}
            />
            <motion.div
                className="absolute w-full h-full rounded-2xl bg-secondary/80 border border-border"
                variants={{
                    initial: { opacity: 0, scale: 0.5, rotate: 20 },
                    animate: { opacity: 1, scale: 1, rotate: 4, transition: { delay: 0.4, duration: 0.8, ease: "backOut" } }
                }}
            />
            <motion.div
                className="absolute w-full h-full rounded-2xl bg-background border-2 border-primary flex items-center justify-center p-4"
                variants={{
                    initial: { opacity: 0, y: 40, scale: 0.8 },
                    animate: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.6, duration: 0.6, ease: "easeOut" } }
                }}
            >
                <div className="w-full h-full border-2 border-dashed border-primary/50 rounded-lg" />
            </motion.div>
        </motion.div>
    </div>
);


export default function CaseStudiesPreview() {
  return (
    <section className="py-20 md:py-32 bg-card/70 overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">
              Više od lepog. Genijalno.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              Naše studije slučaja otkrivaju strategiju, proces i rezultate koji stoje iza naših najuspešnijih partnerstava. Zavirite u proces stvaranja digitalne izvrsnosti.
            </p>
            <Button asChild size="lg" className="mt-8 text-lg">
              <Link href="/case-studies">
                Pogledajte izbliza <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>

          <div className="relative h-80">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <AnimatedIllustration />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

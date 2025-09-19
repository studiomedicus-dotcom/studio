'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowRight, Layers } from 'lucide-react';
import { Card } from '../ui/card';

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
              <Card className="absolute w-64 h-64 bg-primary/10 rounded-2xl top-0 left-10 transform -rotate-12"/>
              <Card className="absolute w-56 h-56 bg-secondary rounded-2xl bottom-0 right-10 transform rotate-12"/>
              <div className="absolute inset-10 flex items-center justify-center">
                <Layers className="w-32 h-32 text-primary/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

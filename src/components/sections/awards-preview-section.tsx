'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, ArrowRight } from 'lucide-react';

const awards = [
  {
    provider: 'Apple',
    name: 'Apple Design Award',
    year: '2024',
    story: 'Priznanje za intuitivnost i eleganciju. Naša aplikacija je nagrađena zbog stvaranja iskustva koje se oseća kao prirodni produžetak korisnikovih misli.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    provider: 'Microsoft',
    name: 'AI for Good Hackathon',
    year: '2023',
    story: 'Pobedili smo koristeći snagu veštačke inteligencije za rešavanje kompleksnih društvenih problema. Naše rešenje je dokazalo da tehnologija može promeniti svet.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const LogoComponent = ({ provider, logoUrl }) => (
    <div className="flex items-center justify-center h-12 w-12 mb-5 bg-white/90 rounded-xl p-1.5 shadow-lg">
        <img src={logoUrl} alt={`${provider} Logo`} className="h-full w-full object-contain" />
    </div>
);

export default function AwardsPreviewSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
            >
                <Award className="mx-auto h-12 w-12 text-primary mb-4" />
                <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Prepoznati od strane najboljih.</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Naša posvećenost izvrsnosti donela nam je priznanja od lidera u industriji.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {awards.map((award, index) => (
                    <motion.div
                        key={award.name}
                        custom={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        variants={cardVariants}
                    >
                        <Card className="h-full bg-card/40 backdrop-blur-lg border-border/30 p-8 flex flex-col text-center items-center hover:border-primary/50 transition-colors duration-300">
                            <LogoComponent provider={award.provider} logoUrl={award.logo} />
                            <h3 className="text-2xl font-bold font-headline">{award.name}</h3>
                            <p className="text-primary font-semibold mt-1">{award.provider} - {award.year}</p>
                            <CardContent className="mt-4 p-0">
                                <p className="text-muted-foreground leading-relaxed">{award.story}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                className="text-center mt-12"
            >
                <Button asChild size="lg">
                    <Link href="/awards">
                        Sve nagrade <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </Button>
            </motion.div>
        </div>
    </section>
  );
}

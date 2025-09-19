'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, BarChart, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

const studies = [
  {
    client: 'Medicare Clinic',
    title: 'Revolucija u digitalnom zdravstvu',
    challenge: 'Zastareli interfejs je stvarao frustraciju umesto poverenja. Angažovanje pacijenata bilo je na istorijskom minimumu.',
    solution: 'U potpunosti smo redizajnirali arhitekturu sajta koristeći Next.js App Router za optimalno rutiranje i performanse. Iskoristili smo snagu React Server Components za brzo iscrtavanje i smanjenje JavaScript-a na klijentu. Korisnički interfejs je izgrađen sa ShadCN komponentama za konzistentnost i dostupnost, dok su fluidne animacije, kreirane pomoću Framer Motion-a, doprinele modernom i intuitivnom iskustvu.',
    result: '40% više zakazanih termina online. 60% manje pritužbi korisnika. Beskrajno više zadovoljnih osmeha.',
    tags: ['Zdravstvo', 'UX/UI Redizajn', 'Next.js'],
    link: 'https://medicareturkey.net',
  },
  {
    client: 'Bushwick Tea',
    title: 'Umetnost e-trgovine',
    challenge: 'Njihov premium čaj zasluživao je više od generičke online prodavnice. Trebalo im je iskustvo koje odražava kvalitet svakog lista.',
    solution: 'Razvili smo potpuno prilagođenu Shopify temu od nule koristeći Liquid, HTML i CSS, što nam je omogućilo potpunu kreativnu kontrolu. Implementirali smo bogate mikro-interakcije koristeći JavaScript kako bismo poboljšali korisničko iskustvo. Optimizovali smo performanse sajta za munjevito učitavanje, što je ključno za e-trgovinu, i integrisali smo različite sisteme plaćanja za globalnu dostupnost.',
    result: '55% veća stopa konverzije. 30% veća vrednost porudžbine. Brend koji se voli.',
    tags: ['E-commerce', 'Shopify', 'Brendiranje'],
    link: 'https://bushwicktea.com',
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background py-24 text-foreground">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background" />
            <motion.div 
                className="absolute -top-1/4 -left-1/4 h-[500px] w-[500px] bg-primary/5 rounded-full filter blur-3xl opacity-50"
                animate={{ scale: [1, 1.3, 1], x: [-150, 150, -150], rotate: [0, 180, 0] }}
                transition={{ duration: 70, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
                className="absolute -bottom-1/4 -right-1/4 h-[600px] w-[600px] bg-secondary/10 rounded-full filter blur-3xl opacity-60"
                animate={{ scale: [1, 1.4, 1], y: [150, -150, 150], rotate: [0, -180, 0] }}
                transition={{ duration: 80, repeat: Infinity, ease: "easeInOut", delay: 7 }}
            />
        </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 md:mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">Od izazova do trijumfa.</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Ovo nisu samo priče o uspehu. Ovo su dokazi da dobar dizajn menja sve.
          </p>
        </motion.div>

        <div className="space-y-16 md:space-y-24 max-w-4xl mx-auto">
          {studies.map((study, index) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
            <Card className="bg-card/40 backdrop-blur-lg border-border/30 overflow-hidden transition-all duration-300 hover:border-primary/50">
                <CardContent className="p-6 md:p-12">
                    <div className="space-y-8">
                        <div>
                        <p className="text-primary font-semibold">{study.client}</p>
                        <h2 className="text-3xl md:text-4xl font-bold font-headline mt-1 md:mt-2">{study.title}</h2>
                        </div>
                        <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit shrink-0"><Target className="w-5 h-5 md:w-6 md:h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Izazov</h3>
                            <p className="text-muted-foreground mt-1 text-sm md:text-base">{study.challenge}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit shrink-0"><Zap className="w-5 h-5 md:w-6 md:h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Naše rešenje</h3>
                            <p className="text-muted-foreground mt-1 text-sm md:text-base">{study.solution}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit shrink-0"><BarChart className="w-5 h-5 md:w-6 md:h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Rezultat</h3>
                            <p className="text-muted-foreground mt-1 text-sm md:text-base">{study.result}</p>
                            </div>
                        </div>
                        </div>
                        <div className="mt-6 md:mt-8">
                           <Button asChild>
                             <a href={study.link} target="_blank" rel="noopener noreferrer">
                               Posetite sajt <ExternalLink className="ml-2 w-4 h-4" />
                             </a>
                           </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mt-16 md:mt-24"
        >
          <h2 className="text-2xl md:text-3xl font-bold">Imate ideju? Pretvorimo je u remek-delo.</h2>
          <Button asChild size="lg" className="mt-6 text-base md:text-lg">
            <Link href="/personalize">Započnite svoju priču <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

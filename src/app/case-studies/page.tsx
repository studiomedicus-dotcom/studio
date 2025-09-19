'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const studies = [
  {
    client: 'Medicare Clinic',
    title: 'Re-imaginacija digitalnog pristupa zdravlju',
    challenge: 'Zastareli korisnički interfejs ometao je angažovanje pacijenata i zakazivanje termina, što je dovelo do odustajanja korisnika.',
    solution: 'Izvršili smo potpunu UX/UI reviziju, implementirajući dizajn usmeren na pacijenta sa pojednostavljenim protokom za zakazivanje koristeći Next.js za performanse i headless CMS za fleksibilnost sadržaja.',
    result: '40% povećanje online zakazivanja i 60% smanjenje prijavljenih problema sa navigacijom od strane korisnika.',
    tags: ['Zdravstvo', 'UX/UI Redizajn', 'Next.js'],
  },
  {
    client: 'Bushwick Tea',
    title: 'Kreiranje premium e-commerce iskustva',
    challenge: 'Brendu je bila potrebna online prodavnica koja odražava njihov premium, zanatski kvalitet, ali njihova postojeća platforma bila je generička i spora.',
    solution: 'Razvijena je prilagođena Shopify tema sa fokusom na impresivne vizuale i pripovedanje. Koristili smo fluidne animacije i pristup "mobile-first" kako bismo stvorili osećaj luksuzne kupovine.',
    result: '55% povećanje stope konverzije i 30% veća prosečna vrednost porudžbine.',
    tags: ['E-commerce', 'Shopify', 'Brendiranje'],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">Od vizije do pobede</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Istražite kako se udružujemo sa klijentima da bismo prevazišli izazove i isporučili opipljive rezultate.
          </p>
        </motion.div>

        <div className="space-y-24">
          {studies.map((study, index) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className={`space-y-8 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                <div>
                  <p className="text-primary font-semibold">{study.client}</p>
                  <h2 className="text-3xl md:text-4xl font-bold font-headline mt-2">{study.title}</h2>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="p-3 bg-card rounded-lg h-fit"><Target className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Izazov</h3>
                      <p className="text-muted-foreground mt-1">{study.challenge}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="p-3 bg-card rounded-lg h-fit"><Zap className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Naše rešenje</h3>
                      <p className="text-muted-foreground mt-1">{study.solution}</p>
                    </div>
                  </div>
                   <div className="flex gap-4">
                    <div className="p-3 bg-card rounded-lg h-fit"><BarChart className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Rezultat</h3>
                      <p className="text-muted-foreground mt-1">{study.result}</p>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div
                className="relative aspect-video bg-card/50 rounded-2xl p-6 border border-border"
                style={{ perspective: '1000px' }}
              >
                  <motion.div
                      className="w-full h-full bg-background rounded-lg shadow-2xl overflow-hidden flex flex-col"
                      initial={{ rotateY: -15, rotateX: 10, scale: 0.9, opacity: 0 }}
                      whileInView={{ rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                      viewport={{ once: true, amount: 0.5 }}
                  >
                      {/* Header */}
                      <div className="flex justify-between items-center p-3 border-b border-border/50 bg-card/30">
                          <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                              <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                              <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                          </div>
                          <div className="text-xs text-muted-foreground">{study.client}</div>
                      </div>
                      {/* Body */}
                      <div className="flex-grow p-4 flex gap-4">
                          <div className="w-1/3 space-y-2">
                              <div className="h-20 rounded bg-primary/20"></div>
                              <div className="h-3 rounded-full bg-muted"></div>
                              <div className="h-3 w-2/3 rounded-full bg-muted"></div>
                          </div>
                          <div className="w-2/3 space-y-2">
                              <div className="h-3 rounded-full bg-muted"></div>
                              <div className="h-3 w-5/6 rounded-full bg-muted"></div>
                              <div className="h-10 rounded bg-primary/20"></div>
                              <div className="h-3 w-4/6 rounded-full bg-muted"></div>
                              <div className="h-3 w-5/6 rounded-full bg-muted"></div>
                          </div>
                      </div>
                  </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mt-24"
        >
          <h2 className="text-3xl font-bold">Spremni da napišete svoju priču o uspehu?</h2>
          <Button asChild size="lg" className="mt-6 text-lg">
            <Link href="/personalize">Počnimo <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

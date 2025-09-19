'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

const studies = [
  {
    client: 'Medicare Clinic',
    title: 'Revolucija u digitalnom zdravstvu',
    challenge: 'Zastareli interfejs je stvarao frustraciju umesto poverenja. Angažovanje pacijenata bilo je na istorijskom minimumu.',
    solution: 'Krenuli smo od nule. Implementirali smo intuitivni, pacijent-centričan dizajn sa munjevito brzim Next.js-om, stvarajući iskustvo koje uliva poverenje.',
    result: '40% više zakazanih termina online. 60% manje pritužbi korisnika. Beskrajno više zadovoljnih osmeha.',
    tags: ['Zdravstvo', 'UX/UI Redizajn', 'Next.js'],
  },
  {
    client: 'Bushwick Tea',
    title: 'Umetnost e-trgovine',
    challenge: 'Njihov premium čaj zasluživao je više od generičke online prodavnice. Trebalo im je iskustvo koje odražava kvalitet svakog lista.',
    solution: 'Dizajnirali smo prilagođeno Shopify iskustvo koje priča priču. Fluidne animacije i impresivni vizuali pretvorili su kupovinu u ritual.',
    result: '55% veća stopa konverzije. 30% veća vrednost porudžbine. Brend koji se voli.',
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
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">Od izazova do trijumfa.</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Ovo nisu samo priče o uspehu. Ovo su dokazi da dobar dizajn menja sve.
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
                    <div className="p-3 bg-card/80 rounded-lg h-fit"><Target className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Izazov</h3>
                      <p className="text-muted-foreground mt-1">{study.challenge}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="p-3 bg-card/80 rounded-lg h-fit"><Zap className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Naše rešenje</h3>
                      <p className="text-muted-foreground mt-1">{study.solution}</p>
                    </div>
                  </div>
                   <div className="flex gap-4">
                    <div className="p-3 bg-card/80 rounded-lg h-fit"><BarChart className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-lg">Rezultat</h3>
                      <p className="text-muted-foreground mt-1">{study.result}</p>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div
                className="relative aspect-video rounded-2xl p-6"
                style={{ perspective: '1000px' }}
              >
                  <Card
                      className="w-full h-full bg-background/50 shadow-2xl overflow-hidden flex flex-col"
                      initial={{ rotateY: -15, rotateX: 10, scale: 0.9, opacity: 0 }}
                      whileInView={{ rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                      viewport={{ once: true, amount: 0.5 }}
                      as={motion.div}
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
                  </Card>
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
          <h2 className="text-3xl font-bold">Imate ideju? Pretvorimo je u remek-delo.</h2>
          <Button asChild size="lg" className="mt-6 text-lg">
            <Link href="/personalize">Započnite svoju priču <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
            <Card className="bg-card/40 backdrop-blur-lg border-border/30 overflow-hidden transition-all duration-300 hover:border-primary/50">
                <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
                    <div className={`space-y-8 p-8 md:p-12 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                        <div>
                        <p className="text-primary font-semibold">{study.client}</p>
                        <h2 className="text-3xl md:text-4xl font-bold font-headline mt-2">{study.title}</h2>
                        </div>
                        <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit"><Target className="w-6 h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Izazov</h3>
                            <p className="text-muted-foreground mt-1">{study.challenge}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit"><Zap className="w-6 h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Naše rešenje</h3>
                            <p className="text-muted-foreground mt-1">{study.solution}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 bg-background/50 rounded-lg h-fit"><BarChart className="w-6 h-6 text-primary" /></div>
                            <div>
                            <h3 className="font-semibold text-lg">Rezultat</h3>
                            <p className="text-muted-foreground mt-1">{study.result}</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <motion.div
                        className="relative aspect-square lg:aspect-auto lg:h-full min-h-[300px] bg-background/30 p-6 flex items-center justify-center"
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <Card
                            className="w-full max-w-md h-full bg-card/70 shadow-2xl overflow-hidden flex flex-col border-border/50"
                        >
                            {/* Header */}
                            <div className="flex justify-between items-center p-3 border-b border-border/50 bg-background/30">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                                    <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                                    <div className="w-3 h-3 rounded-full bg-muted-foreground/30"></div>
                                </div>
                                <div className="text-xs text-muted-foreground">{study.client}.com</div>
                            </div>
                            {/* Body */}
                            <div className="flex-grow p-6 flex gap-4 bg-background/20">
                                <div className="w-1/3 space-y-3">
                                    <div className="h-24 rounded bg-primary/20"></div>
                                    <div className="h-4 rounded-full bg-muted/70"></div>
                                    <div className="h-4 w-2/3 rounded-full bg-muted/70"></div>
                                </div>
                                <div className="w-2/3 space-y-3">
                                    <div className="h-4 rounded-full bg-muted/70"></div>
                                    <div className="h-4 w-5/6 rounded-full bg-muted/70"></div>
                                    <div className="h-12 rounded bg-primary/20"></div>
                                    <div className="h-4 w-4/6 rounded-full bg-muted/70"></div>
                                    <div className="h-4 w-5/6 rounded-full bg-muted/70"></div>
                                    <div className="h-4 w-3/4 rounded-full bg-muted/70"></div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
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

'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Scan, PenTool, Code, Rocket } from 'lucide-react';

const processSteps = [
  {
    icon: Scan,
    title: '1. Otkriće i Strategija',
    description: 'Svaki veliki projekat započinje razumevanjem. Duboko uranjamo u vašu viziju, ciljeve i publiku kako bismo definisali put ka uspehu.',
  },
  {
    icon: PenTool,
    title: '2. Dizajn koji Odiše Svrhom',
    description: 'Ne stvaramo samo lepotu, već i funkcionalnost. Dizajniramo intuitivna iskustva koja pričaju vašu priču i vode korisnike kroz besprekorno putovanje.',
  },
  {
    icon: Code,
    title: '3. Precizna Izrada',
    description: 'Naš kod je poezija. Koristeći najmodernije tehnologije, pretvaramo dizajn u digitalno remek-delo koje je brzo, pouzdano i skalabilno.',
  },
  {
    icon: Rocket,
    title: '4. Lansiranje i Rast',
    description: 'Lansiranje je samo početak. Pružamo vam podršku i alate potrebne za rast, analizu i kontinuirano unapređenje vašeg digitalnog prisustva.',
  },
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0,
  },
  onscreen: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      bounce: 0.4,
      duration: 0.8,
      delay: i * 0.1,
    },
  }),
  hover: {
    y: -10,
    scale: 1.03,
    transition: { type: 'spring', stiffness: 300 },
  }
};

export default function WorkProcessSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Od ideje do ikone. Naš proces.</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Verujemo u proces koji je transparentan, kolaborativan i pre svega, fokusiran na stvaranje izvanrednih rezultata.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="offscreen"
              whileInView="onscreen"
              whileHover="hover"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
            >
              <Card className="h-full p-8 flex flex-col items-start text-left bg-card/30 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors duration-300">
                <div className="p-4 rounded-lg bg-primary/10 mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

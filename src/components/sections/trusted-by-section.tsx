'use client';

import { motion } from 'framer-motion';

const logos = [
  { name: 'InnovateX', path: '/logos/innovatex.svg' },
  { name: 'QuantumLeap', path: '/logos/quantumleap.svg' },
  { name: 'Stellar Solutions', path: '/logos/stellar.svg' },
  { name: 'Apex Dynamics', path: '/logos/apex.svg' },
  { name: 'FusionWorks', path: '/logos/fusionworks.svg' },
  { name: 'Nexus Corp', path: '/logos/nexus.svg' },
];

const PlaceholderLogo = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center h-12 text-muted-foreground/60 font-medium text-lg tracking-wider">
    {name}
  </div>
);

export default function TrustedBySection() {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-sm font-bold uppercase text-muted-foreground tracking-widest mb-12">
          Trusted by forward-thinking companies
        </h3>
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-16"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              ease: 'linear',
              duration: 25,
              repeat: Infinity,
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0" style={{ minWidth: '150px' }}>
                <PlaceholderLogo name={logo.name} />
              </div>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </div>
  );
}

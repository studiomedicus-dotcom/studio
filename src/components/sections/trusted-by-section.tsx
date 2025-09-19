'use client';

import { motion } from 'framer-motion';

const logos = [
  { name: 'QuantumLeap' },
  { name: 'Stellar Solutions' },
  { name: 'Nexus Innovations' },
  { name: 'Apex Dynamics' },
  { name: 'Zenith Corp' },
  { name: 'Momentum' },
];

const LogoContainer = ({ name }: { name: string }) => (
  <div className="flex-shrink-0 w-40 flex items-center justify-center">
    <span className="text-xl font-semibold text-muted-foreground/60 hover:text-foreground transition-colors duration-300">{name}</span>
  </div>
);

export default function TrustedBySection() {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-sm font-bold uppercase text-muted-foreground tracking-widest mb-12">
          POVERENJE NAM UKAZUJU LIDERSKE KOMPANIJE
        </h3>
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-16"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              ease: 'linear',
              duration: 35,
              repeat: Infinity,
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <LogoContainer key={index} name={logo.name} />
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </div>
  );
}

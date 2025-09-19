'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

const awards = [
  {
    provider: 'Apple',
    name: 'Apple Design Award',
    year: '2024',
    story: 'Priznanje za intuitivnost i eleganciju. Naša aplikacija je nagrađena zbog stvaranja iskustva koje se oseća kao prirodni produžetak korisnikovih misli, gde je svaki piksel i svaka animacija sa svrhom.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    provider: 'Microsoft',
    name: 'AI for Good Hackathon',
    year: '2023',
    story: 'Pobedili smo koristeći snagu veštačke inteligencije za rešavanje kompleksnih društvenih problema. Naše rešenje je dokazalo da tehnologija, kada je vođena empatijom, može promeniti svet.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
  },
  {
    provider: 'Google Cloud',
    name: 'Partner of the Year',
    year: '2023',
    story: 'Ova nagrada slavi našu ekspertizu u izgradnji skalabilnih, sigurnih i munjevito brzih rešenja na Google Cloud platformi. Pomerili smo granice mogućeg u cloud-native arhitekturi.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg'
  },
  {
    provider: 'Adobe',
    name: 'Creativity Award',
    year: '2022',
    story: 'Adobe je prepoznao našu sposobnost da spojimo umetnost i tehnologiju. Nagrađeni smo za projekat koji je redefinisao vizuelno pripovedanje u digitalnom prostoru, stvarajući nezaboravno iskustvo.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Adobe_Corporate_logo.svg'
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const LogoComponent = ({ provider, logoUrl }) => (
    <div className="flex items-center justify-center h-16 w-16 mb-6 bg-white/90 rounded-2xl p-2 shadow-lg">
        <img src={logoUrl} alt={`${provider} Logo`} className="h-full w-full object-contain" />
    </div>
);


export default function AwardsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background py-24">
       {/* Background Animation */}
       <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background" />
            <motion.div 
                className="absolute top-0 -left-1/4 h-[500px] w-[500px] bg-primary/5 rounded-full filter blur-3xl"
                animate={{ scale: [1, 1.3, 1], x: [-100, 100, -100], rotate: [0, 180, 0] }}
                transition={{ duration: 50, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
                className="absolute bottom-0 -right-1/4 h-[600px] w-[600px] bg-secondary/10 rounded-full filter blur-3xl"
                animate={{ scale: [1, 1.4, 1], y: [100, -100, 100], rotate: [0, -180, 0] }}
                transition={{ duration: 60, repeat: Infinity, ease: "easeInOut", delay: 5 }}
            />
        </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <Award className="mx-auto h-16 w-16 text-primary mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">Nagrade koje potvrđuju našu izvrsnost.</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Priznanja koja smo dobili od lidera industrije nisu samo trofeji, već dokaz naše posvećenosti inovaciji i kvalitetu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={award.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
            >
              <Card className="h-full bg-card/40 backdrop-blur-lg border-border/30 p-8 flex flex-col text-center items-center hover:border-primary/50 transition-colors duration-300">
                <LogoComponent provider={award.provider} logoUrl={award.logo} />
                <h2 className="text-2xl font-bold font-headline">{award.name}</h2>
                <p className="text-primary font-semibold mt-1">{award.provider} - {award.year}</p>
                <CardContent className="mt-4 p-0">
                  <p className="text-muted-foreground leading-relaxed">{award.story}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

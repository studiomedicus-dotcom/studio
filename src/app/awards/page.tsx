'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

const awards = [
  {
    provider: 'Apple',
    name: 'Apple Design Award',
    year: '2024',
    story: 'Nagrađeni smo za kreiranje serije fluidnih i intuitivnih animacija za web sajt Apple Watch-a, postavljajući nove standarde u interaktivnom prikazu proizvoda.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
  },
  {
    provider: 'Microsoft',
    name: 'AI for Good Hackathon',
    year: '2023',
    story: 'Pobedili smo na "AI for Good" takmičenju razvijanjem inovativnog rešenja koje koristi veštačku inteligenciju za unapređenje bezbednosnih protokola i zaštitu korisničkih podataka.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
  },
  {
    provider: 'Google Cloud',
    name: 'Partner of the Year',
    year: '2023',
    story: 'Ova nagrada slavi našu ekspertizu u izgradnji skalabilnih, sigurnih i munjevito brzih rešenja na Google Cloud platformi. Pomerili smo granice mogućeg u cloud-native arhitekturi.',
    logo: null
  },
  {
    provider: 'Adobe',
    name: 'Creativity Award',
    year: '2022',
    story: 'Adobe je prepoznao našu sposobnost da spojimo umetnost i tehnologiju. Nagrađeni smo za projekat koji je redefinisao vizuelno pripovedanje u digitalnom prostoru, stvarajući nezaboravno iskustvo.',
    logo: null
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9, rotateX: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const AdobeLogo = () => (
    <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full object-contain">
        <path d="M19.332 24H23.5L15 0L6.5 24H10.671L12.112 19.818H17.888L19.332 24ZM15 5.5L16.888 16.909H13.112L15 5.5Z" fill="#FF0000"/>
    </svg>
);

const GoogleCloudLogo = () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full object-contain">
        <path d="M432 192C432 121.6 374.4 64 304 64C244.8 64 195.2 104.8 181.6 160.8C169.6 156 156.8 153.6 143.2 153.6C64.8 153.6 0 218.4 0 296.8C0 375.2 64.8 440 143.2 440H424C472.8 440 512 400.8 512 352C512 304.8 475.2 266.4 429.6 264.8C456.8 243.2 472 211.2 472 176C472 168 471.2 160.8 469.6 153.6C459.2 114.4 424 84.8 384 84.8C360.8 84.8 339.2 96.8 325.6 113.6C312.8 100 296 92.8 277.6 92.8C244 92.8 216 116.8 208 147.2C208 152.8 209.6 159.2 212.8 164.8C236 145.6 268 136 304 136C356 136 398.4 171.2 408.8 220C411.2 218.4 413.6 217.6 416 217.6C420.8 217.6 425.6 219.2 429.6 221.6C428.8 204.8 432 192 432 192Z" fill="#4285F4"/>
    </svg>
);

const LogoComponent = ({ provider, logoUrl }: { provider: string, logoUrl: string | null }) => {
    let logo;
    if (provider === 'Adobe') {
        logo = <AdobeLogo />;
    } else if (provider === 'Google Cloud') {
        logo = <GoogleCloudLogo />;
    } else if (logoUrl) {
        logo = <img src={logoUrl} alt={`${provider} Logo`} className="h-full w-full object-contain" />;
    }

    return (
        <div className="flex items-center justify-center h-16 w-16 mb-6 bg-white/90 rounded-2xl p-3 shadow-lg">
            {logo}
        </div>
    );
};


export default function AwardsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background py-24" style={{ perspective: '2000px' }}>
       {/* Background Animation */}
       <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background" />
            <motion.div 
                className="absolute top-0 -left-1/4 h-[500px] w-[500px] bg-primary/15 rounded-full filter blur-3xl"
                animate={{ scale: [1, 1.5, 1], x: [-150, 150, -150], rotate: [0, 270, 0] }}
                transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
                className="absolute bottom-0 -right-1/4 h-[600px] w-[600px] bg-secondary/20 rounded-full filter blur-3xl"
                animate={{ scale: [1, 1.6, 1], y: [150, -150, 150], rotate: [0, -270, 0] }}
                transition={{ duration: 50, repeat: Infinity, ease: "easeInOut", delay: 5 }}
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

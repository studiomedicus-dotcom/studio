'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

const AdobeLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 429.3" className="h-full w-full object-contain">
        <rect width="512" height="429.3" fill="#fff"/>
        <path fill="#FA0F00" d="M318.5 429.3h193.5V0h-193.5zM193.5 0H0v429.3h193.5zM256 166.4L359.1 0h94.9L320.8 216.5 256 166.4z"></path>
    </svg>
);

const GoogleCloudLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 259.9 184.8" className="h-full w-full object-contain">
        <rect width="259.9" height="184.8" fill="#fff"/>
        <path d="M129.2 121.7c-5.4-3.3-8-9.4-6.4-15.3 1-3.6 3.6-6.6 6.9-8.4l24.4-13.1c3-1.6 6.5-1.5 9.4.4 2.9 1.9 4.6 5.1 4.6 8.5v26.2c0 3.3-1.6 6.4-4.3 8.3l-22.3 15.6c-3.1 2.2-7.2 2.1-10.3-.3-3.1-2.4-4.8-6.1-4.6-9.9l0-11.7z" fill="#4285F4"></path>
        <path d="M103.8 106.8l-23-12.3c-3-1.6-6.5-1.5-9.4.4-2.9 1.9-4.6 5.1-4.6 8.5v26.2c0 3.3 1.6 6.4 4.3 8.3l22.3 15.6c3.1 2.2 7.2 2.1 10.3-.3 3.1-2.4 4.8-6.1 4.6-9.9V131c-1.1-6.1-4.4-11.6-9-15.2l-.5-.4z" fill="#34A853"></path>
        <path d="M108.9 33.1c-1.6-3-5.1-4.7-8.5-4.6-3.4 0-6.6 1.8-8.4 4.7L78.9 62.6c-1.6 3-1.5 6.5.4 9.4 1.9 2.9 5.1 4.6 8.5 4.6h26.2c3.3 0 6.4-1.6 8.3-4.3l15.6-22.3c2.2-3.1 2.1-7.2-.3-10.3-2.4-3.1-6.1-4.8-9.9-4.6l-11.7.1z" fill="#FBBC04"></path>
        <path d="M153.6 83.5l23-12.3c3-1.6 4.7-5.1 4.6-8.5s-1.8-6.6-4.7-8.4l-29.4-16c-3-1.6-6.5-1.5-9.4.4-2.9 1.9-4.6 5.1-4.6 8.5v26.2c0 3.3 1.6 6.4 4.3 8.3l22.3 15.6c3.1 2.2 7.2 2.1 10.3-.3 2-1.5 3.3-3.7 4-6.1z" fill="#EA4335"></path>
        <path d="M185.2 64.3c-2.3 2.1-5.3 3.3-8.4 3.3-3.6 0-7-1.5-9.4-4.2-2-2.3-3.1-5.2-3-8.2s1.4-5.8 3.7-7.9l19.5-17.5c2.4-2.1 5.6-3.4 8.8-3.4 3.6 0 7 1.5 9.4 4.2 2 2.3 3.1 5.2 3 8.2-.1 3-1.4 5.8-3.7 7.9l-19.5 17.5z" fill="#4285F4"></path>
    </svg>
);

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

const LogoComponent = ({ provider, logoUrl }: { provider: string, logoUrl: string | null }) => {
    const renderLogo = () => {
        if (provider === 'Adobe') {
            return <AdobeLogo />;
        }
        if (provider === 'Google Cloud') {
            return <GoogleCloudLogo />;
        }
        if (logoUrl) {
            return <img src={logoUrl} alt={`${provider} Logo`} className="h-full w-full object-contain" />;
        }
        return null;
    };

    return (
        <div className="flex items-center justify-center h-16 w-16 mb-6 bg-white/90 rounded-2xl p-2 shadow-lg">
            {renderLogo()}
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

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Dribbble, Github } from 'lucide-react';
import Link from 'next/link';

const teamMembers = [
  {
    name: 'Đorđe Stojić',
    role: 'Osnivač i glavni developer',
    bio: 'Đorđe je vizionar koji spaja kod i umetnost. Njegova opsesija čistom estetikom i savršenim korisničkim iskustvom je srce Medicus Studija.',
    imageId: 'team-djordje',
    socials: {
      linkedin: '#',
      github: '#'
    },
  },
  {
    name: 'Kalina Rakonjac',
    role: 'Glavni dizajner',
    bio: 'Kalina ne dizajnira samo sajtove, ona oblikuje osećanja. Njena sposobnost da pretvori kompleksnost u jednostavnost je ono što naše proizvode čini posebnim.',
    imageId: 'team-ana',
    socials: {
      dribbble: '#',
      linkedin: '#',
    },
  },
  {
    name: 'Nađa Miletić',
    role: 'Sajbersecurity inženjer',
    bio: 'Nađa je čuvarka našeg digitalnog sveta. Ona gradi neprobojne tvrđave oko podataka, osiguravajući da svaka interakcija bude sigurna i zaštićena.',
    imageId: 'team-marko',
    socials: {
      github: '#',
      linkedin: '#',
    },
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 md:mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">Umetnici. Inovatori. Sanjari.</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Mi smo tim strastvenih profesionalaca posvećenih pomeranju granica digitalnog sveta. Upoznajte ljude koji će oživeti vašu viziju.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {teamMembers.map((member) => {
            const image = PlaceHolderImages.find((img) => img.id === member.imageId);
            return (
              <motion.div key={member.name} variants={itemVariants}>
                <Card className="h-full text-center overflow-hidden group transition-all duration-300 hover:shadow-primary/10 hover:shadow-2xl hover:-translate-y-2">
                  <CardContent className="p-0">
                    {image && (
                      <div className="relative aspect-square">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          data-ai-hint={image.imageHint}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-all duration-500"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h2 className="text-xl md:text-2xl font-bold font-headline">{member.name}</h2>
                      <p className="text-primary mt-1 text-sm md:text-base">{member.role}</p>
                      <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{member.bio}</p>
                      <div className="flex justify-center gap-4 mt-6">
                        {member.socials.linkedin && (
                          <Link href={member.socials.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                            <Linkedin size={20} />
                          </Link>
                        )}
                        {member.socials.dribbble && (
                          <Link href={member.socials.dribbble} className="text-muted-foreground hover:text-primary transition-colors">
                            <Dribbble size={20} />
                          </Link>
                        )}
                        {member.socials.github && (
                          <Link href={member.socials.github} className="text-muted-foreground hover:text-primary transition-colors">
                            <Github size={20} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

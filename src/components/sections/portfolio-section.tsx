'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Medicare Clinic',
    description: 'Digitalno zdravstvo, redefinisano.',
    imageId: 'portfolio-medicare',
    link: 'https://medicareturkey.net',
  },
  {
    title: 'Apollo Pharmacy',
    description: 'Apoteka budućnosti, danas.',
    imageId: 'portfolio-apollo',
    link: 'https://www.apollopharmacy.in/?srsltid=AfmBOopPIpGlT9LKOUdOMG7PpPHUB2jXL0KiWBg5mBSDu12qQ-XkUt_N',
  },
  {
    title: 'Bushwick Tea',
    description: 'Umetnost čaja, pretočena u kod.',
    imageId: 'portfolio-bushwick',
    link: 'https://bushwicktea.com',
  },
  {
    title: 'Corporate Solutions',
    description: 'Strategija susreće eleganciju.',
    imageId: 'portfolio-corporate',
    link: 'https://corporatesolutionsgroupinc.com',
  },
  {
    title: 'The Modern Clinic',
    description: 'Iskustvo zdravstva koje prija.',
    imageId: 'portfolio-modern-clinic',
    link: 'https://www.themodern.clinic',
  },
  {
    title: 'Turkish Towels',
    description: 'Dodir luksuza u svakom pikselu.',
    imageId: 'portfolio-turkish-towels',
    link: 'https://rivieratowel.com',
  },
  {
    title: 'Tech Startups',
    description: 'Gde se rađaju velike ideje.',
    imageId: 'portfolio-tech-startups',
    link: 'https://techstartups.com',
  },
  {
    title: 'Eterna Fragrance',
    description: 'Lansiranje mirisa koje budi čula.',
    imageId: 'portfolio-eterna-fragrance',
    link: 'https://eterna-fragrance-launch.lovable.app/',
  },
  {
    title: 'Luxe Audio',
    description: 'Zvuk koji se vidi i oseća.',
    imageId: 'portfolio-luxe-audio',
    link: 'https://luxe-audio.preview.emergentagent.com/',
  }
];

const PortfolioCard = ({ project }: { project: typeof projects[0] }) => {
  const image = PlaceHolderImages.find(img => img.id === project.imageId);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group"
    >
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-primary/50">
        <CardContent className="p-0 flex flex-col flex-grow">
          {image && (
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )}
          <div className="p-4 md:p-6 flex flex-col flex-grow">
            <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm md:text-base">{project.description}</p>
            <div className="mt-auto pt-4">
              <Button asChild variant="outline" className="w-full">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  Istražite projekat <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Naša digitalna platna.</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Svaki projekat je priča. Svaki piksel je bitan. Ovo su dela koja definišu našu strast prema izvrsnosti.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <PortfolioCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

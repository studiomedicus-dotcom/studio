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
    description: 'Medical Services',
    imageId: 'portfolio-medicare',
    link: 'https://medicareturkey.net',
  },
  {
    title: 'Apollo Pharmacy',
    description: 'Online Pharmacy',
    imageId: 'portfolio-apollo',
    link: 'https://www.apollopharmacy.in/?srsltid=AfmBOopPIpGlT9LKOUdOMG7PpPHUB2jXL0KiWBg5mBSDu12qQ-XkUt_N',
  },
  {
    title: 'Bushwick Tea',
    description: 'Premium E-commerce',
    imageId: 'portfolio-bushwick',
    link: 'https://bushwicktea.com',
  },
  {
    title: 'Corporate Solutions',
    description: 'B2B Services',
    imageId: 'portfolio-corporate',
    link: 'https://corporatesolutionsgroupinc.com',
  },
  {
    title: 'The Modern Clinic',
    description: 'Modern Healthcare',
    imageId: 'portfolio-modern-clinic',
    link: 'https://www.themodern.clinic',
  },
  {
    title: 'Turkish Towels',
    description: 'Luxury Boutique',
    imageId: 'portfolio-turkish-towels',
    link: 'https://rivieratowel.com',
  },
  {
    title: 'Tech Startups',
    description: 'Innovation Hub',
    imageId: 'portfolio-tech-startups',
    link: 'https://techstartups.com',
  },
];

const PortfolioCard = ({ project }: { project: typeof projects[0] }) => {
  const image = PlaceHolderImages.find(img => img.id === project.imageId);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group"
    >
      <Card className="overflow-hidden bg-card h-full flex flex-col">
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
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold">{project.title}</h3>
            <p className="mt-2 text-muted-foreground">{project.description}</p>
            <div className="mt-auto pt-4">
              <Button asChild variant="outline" className="w-full">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Site <ExternalLink className="ml-2 h-4 w-4" />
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
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Our Digital Craftsmanship</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We don’t just build websites. We design digital experiences that captivate and convert.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <PortfolioCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

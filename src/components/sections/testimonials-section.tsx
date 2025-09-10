'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    name: 'Jane Doe',
    company: 'Owner, Lumina Photo Studio',
    quote: "Medicus Studio transformed our online presence. Their design is clean, elegant, and perfectly captures our brand's essence. The team was a dream to work with.",
    stars: 5,
    imageId: 'client-jane-doe',
  },
  {
    id: 2,
    name: 'John Smith',
    company: 'Founder, Urban Oasis Shop',
    quote: 'Our sales have seen a significant boost since launching the new site. The user experience is seamless, and the performance is top-notch. Highly recommended!',
    stars: 5,
    imageId: 'client-john-smith',
  },
  {
    id: 3,
    name: 'Samantha Ray',
    company: 'CEO, HealthForward',
    quote: 'The level of detail and creativity is astonishing. They understood our complex requirements and delivered a product that exceeded all expectations. True professionals.',
    stars: 5,
    imageId: 'client-samantha-ray',
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1 text-primary">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`h-5 w-5 ${i < rating ? 'fill-current' : 'text-muted-foreground/50'}`} />
    ))}
  </div>
);

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Trusted by Innovators</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our clients' success stories are our greatest achievement.
          </p>
        </div>

        <Carousel opts={{ loop: true }} className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find((img) => img.id === testimonial.imageId);
              return (
                <CarouselItem key={testimonial.id}>
                  <div className="p-1">
                    <Card className="bg-background border-border">
                      <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
                        {image && (
                           <Image
                            src={image.imageUrl}
                            alt={image.description}
                            data-ai-hint={image.imageHint}
                            width={80}
                            height={80}
                            className="rounded-full mb-6 border-2 border-primary"
                          />
                        )}
                        <StarRating rating={testimonial.stars} />
                        <blockquote className="mt-6 text-xl md:text-2xl font-medium leading-relaxed">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="mt-8">
                          <p className="font-semibold text-lg">{testimonial.name}</p>
                          <p className="text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-[-50px] hidden md:inline-flex" />
          <CarouselNext className="right-[-50px] hidden md:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
}

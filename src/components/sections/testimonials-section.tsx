'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    name: 'John Smith',
    company: 'Owner, Lumina Photo Studio',
    quote: "Medicus Studio transformed our online portfolio into a work of art. Not only does the site look spectacular, but the number of inquiries for our services has increased by 60%. Their ability to combine aesthetics with functionality is second to none.",
    stars: 5,
  },
  {
    id: 2,
    name: 'Emily White',
    company: 'Founder, Urban Oasis Shop',
    quote: 'Our online sales grew by 40% in the first three months after the redesign. The site is not only more beautiful, but the user experience is so intuitive that conversion rates have increased dramatically. Absolute recommendation!',
    stars: 5,
  },
  {
    id: 3,
    name: 'Michael Chen',
    company: 'CEO, HealthForward',
    quote: 'Their expertise in healthcare was crucial. They created a platform that not only meets strict regulatory requirements, but also provides patients with an experience that inspires confidence. They exceeded all expectations.',
    stars: 5,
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
    <section className="py-20 md:py-32 bg-card/70">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Reči koje nas inspirišu.</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Uspeh naših klijenata je naša najveća nagrada. Ponosni smo na poverenje koje nam ukazuju.
          </p>
        </div>

        <Carousel opts={{ loop: true }} className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id}>
                <div className="p-1">
                  <Card className="bg-background/80 border-border/50">
                    <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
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
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-[-50px] hidden md:inline-flex" />
          <CarouselNext className="right-[-50px] hidden md:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
}

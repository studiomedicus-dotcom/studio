'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    name: 'John Smith',
    company: 'Direktor, Medicare Clinic',
    quote: "Tim iz Medicus Studija je pokazao izuzetno razumevanje za specifičnosti medicinske industrije. Redizajnirani sajt ne samo da izgleda profesionalno i moderno, već je i značajno pojednostavio proces zakazivanja za naše pacijente. Povećanje broja online zakazanih termina od 40% govori samo za sebe. Topla preporuka.",
    stars: 5,
  },
  {
    id: 2,
    name: 'Emily White',
    company: 'Osnivač, Bushwick Tea',
    quote: 'Naša online prodaja je porasla za 40% u prva tri meseca nakon redizajna. Sajt nije samo lepši, već je korisničko iskustvo toliko intuitivno da su se stope konverzije dramatično povećale. Apsolutna preporuka!',
    stars: 5,
  },
  {
    id: 3,
    name: 'Michael Chen',
    company: 'CEO, Luxe Audio',
    quote: 'Medicus Studio je uspeo da pretoči suštinu našeg brenda u digitalno iskustvo. Zvuk nikada nije izgledao ovako dobro. Dizajn sajta je elegantan, moderan i savršeno odražava premium kvalitet naših proizvoda.',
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

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Jana Savić',
    company: 'Vlasnica, Lumina foto studio',
    quote: "Medicus Studio je transformisao naš online portfolio u umetničko delo. Ne samo da sajt izgleda spektakularno, već je i broj upita za naše usluge porastao za 60%. Njihova sposobnost da spoje estetiku sa funkcionalnošću je bez premca.",
    stars: 5,
    imageId: "client-jana-savic",
  },
  {
    id: 2,
    name: 'Petar Petrović',
    company: 'Osnivač, Urban Oasis Shop',
    quote: 'Naša online prodaja je porasla za 40% u prva tri meseca nakon redizajna. Sajt nije samo lepši, već je i korisničko iskustvo toliko intuitivno da su se stope konverzije drastično povećale. Apsolutna preporuka!',
    stars: 5,
    imageId: "client-petar-petrovic",
  },
  {
    id: 3,
    name: 'Ana Kovačević',
    company: 'CEO, HealthForward',
    quote: 'Njihova ekspertiza u zdravstvu je bila ključna. Kreirali su platformu koja ne samo da ispunjava stroge regulatorne zahteve, već i pruža pacijentima iskustvo koje uliva poverenje. Nadmašili su sva očekivanja.',
    stars: 5,
    imageId: "client-ana-kovacevic",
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
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
              return (
                <CarouselItem key={testimonial.id}>
                  <div className="p-1">
                    <Card className="bg-background/80 border-border/50">
                      <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
                        {image && (
                          <Avatar className="w-24 h-24 mb-6 border-4 border-primary/50">
                            <AvatarImage src={image.imageUrl} alt={image.description} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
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

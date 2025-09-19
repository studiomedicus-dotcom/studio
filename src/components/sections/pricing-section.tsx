import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Startup',
    price: '700€',
    description: 'Za nove biznise i lične projekte.',
    features: ['Web sajt od 5 stranica', 'Responzivni dizajn', 'Osnovni SEO', '1 mesec podrške'],
    isHighlighted: false,
    cta: 'Započni',
    link: '/checkout/startup',
  },
  {
    name: 'Profesional',
    price: '1500€',
    description: 'Savršeno za rastuće biznise i e-trgovinu.',
    features: ['Web sajt od 10 stranica', 'Prilagođeni dizajn', 'Napredni SEO', 'E-trgovina', '3 meseca podrške'],
    isHighlighted: true,
    cta: 'Izaberi Profesional',
    link: '/checkout/professional',
  },
  {
    name: 'Enterprise',
    price: '3500€',
    description: 'Za velike aplikacije i prilagođena rešenja.',
    features: ['Neograničen broj stranica', 'Posvećen tim', 'Kompletan brending', 'Stalna podrška i SEO'],
    isHighlighted: false,
    cta: 'Kontaktirajte nas',
    link: '/checkout/enterprise',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Transparentne cene, neuporediva vrednost</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Izaberite plan koji se prilagođava vašim ambicijama. Cene nisu fiksne i mogu se pregovarati.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`flex flex-col ${pkg.isHighlighted ? 'border-primary ring-2 ring-primary bg-background' : 'bg-background'}`}
            >
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">{pkg.name}</CardTitle>
                <CardDescription className="text-4xl font-headline font-bold text-foreground pt-4">{pkg.price}</CardDescription>
                <p className="text-muted-foreground pt-2">{pkg.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={pkg.isHighlighted ? 'default' : 'outline'}>
                  <Link href={pkg.link}>{pkg.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <p className="text-center text-muted-foreground mt-8">Trebate više? Nudimo dodatke kao što su napredni SEO, brendiranje i digitalni marketing.</p>
      </div>
    </section>
  );
}

'use client'

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { ContactForm } from '@/components/contact-form';

const packages = [
  {
    name: 'Startup',
    price: '300€',
    description: 'lansiranje Vaše vizije sa stilom.',
    features: ['Web sajt do 5 stranica', 'Dizajniran za mobilne uređaje', 'Optimizovan za pretraživače', 'Mesec dana podrške'],
    isHighlighted: false,
    cta: 'Krenimo',
  },
  {
    name: 'Profesional',
    price: '500€',
    description: 'Transformacija Vašeg biznisa u lidera.',
    features: ['Web sajt do 10 stranica', 'Unikatan vizuelni identitet', 'Napredna SEO strategija', 'Integracija e-trgovine', '3 meseca prioritetne podrške'],
    isHighlighted: true,
    cta: 'Izaberite Profesional',
  },
  {
    name: 'Enterprise',
    price: '700€',
    description: 'Rešenje bez kompromisa, za one koji teže vrhu.',
    features: ['Neograničene mogućnosti', 'Posvećeni tim eksperata', 'Kompletan razvoj brenda', 'Stalno partnerstvo i podrška'],
    isHighlighted: false,
    cta: 'Zakažite konsultacije',
  },
];

const PricingCard = ({ pkg }) => (
  <Card
    className={`flex flex-col transition-all duration-300 hover:shadow-primary/10 hover:shadow-2xl hover:-translate-y-2 ${pkg.isHighlighted ? 'border-primary ring-2 ring-primary bg-card/80' : 'bg-card/50'}`}
  >
    <CardHeader className="text-center">
      <CardTitle className="text-xl md:text-2xl font-bold">{pkg.name}</CardTitle>
      <CardDescription className="text-4xl font-headline font-bold text-foreground pt-4">{pkg.price}</CardDescription>
      <p className="text-muted-foreground pt-2">{pkg.description}</p>
    </CardHeader>
    <CardContent className="flex-grow">
      <ul className="space-y-4">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <Check className="h-5 w-5 text-primary shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
    <CardFooter className="mt-auto">
      <Dialog>
          <DialogTrigger asChild>
              <Button className="w-full text-base md:text-lg" variant={pkg.isHighlighted ? 'default' : 'outline'}>{pkg.cta}</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
              <DialogTitle>Započnite saradnju za {pkg.name} paket</DialogTitle>
              <DialogDescription>
                  Popunite formu i naš tim će Vas kontaktirati u najkraćem roku.
              </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                  <ContactForm packageName={pkg.name} />
              </div>
          </DialogContent>
      </Dialog>
    </CardFooter>
  </Card>
);


export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Investicija u Vaš uspeh.</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Izaberite paket koji raste sa Vama. Svaki plan je početna tačka za nešto izvanredno.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto items-stretch">
          {packages.map((pkg) => (
            <PricingCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
        <p className="text-center text-muted-foreground mt-8">Imate specifične zahteve? Kreirajmo zajedno prilagođeno rešenje.</p>
      </div>
    </section>
  );
}

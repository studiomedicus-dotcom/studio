import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Startup',
    price: '700€',
    description: 'For new businesses and personal projects.',
    features: ['5-Page Website', 'Responsive Design', 'Basic SEO', '1 Month Support'],
    isHighlighted: false,
    cta: 'Get Started',
    link: '/checkout/startup',
  },
  {
    name: 'Professional',
    price: '1500€',
    description: 'Perfect for growing businesses and e-commerce.',
    features: ['10-Page Website', 'Custom Design', 'Advanced SEO', 'E-commerce', '3 Months Support'],
    isHighlighted: true,
    cta: 'Choose Professional',
    link: '/checkout/professional',
  },
  {
    name: 'Enterprise',
    price: '3500€',
    description: 'For large-scale applications and custom solutions.',
    features: ['Unlimited Pages', 'Dedicated Team', 'Full Branding', 'Ongoing Support & SEO'],
    isHighlighted: false,
    cta: 'Contact Us',
    link: '/checkout/enterprise',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">Transparent Pricing, Unmatched Value</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose a plan that scales with your ambition. Prices are not fixed and can be negotiated.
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
        <p className="text-center text-muted-foreground mt-8">Need more? We offer add-ons like advanced SEO, branding, and digital marketing.</p>
      </div>
    </section>
  );
}

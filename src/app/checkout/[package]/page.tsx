'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { processOrder } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Lock } from 'lucide-react';

const initialState = { errors: {}, message: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg">
      {pending ? 'Obrada...' : 'Plati sada'}
    </Button>
  );
}

export default function CheckoutPage({ params }: { params: { package: string } }) {
  const [state, formAction] = useFormState(processOrder, initialState);
  
  const packageNames = {
    startup: 'Startup',
    professional: 'Professional',
    enterprise: 'Enterprise'
  }
  
  const packageName = packageNames[params.package] || params.package.charAt(0).toUpperCase() + params.package.slice(1);

  return (
    <div className="min-h-screen bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-lg">
        <Card className="bg-card border-border">
          <CardHeader className="text-center">
            <CreditCard className="mx-auto h-12 w-12 text-primary mb-4" />
            <CardTitle className="text-3xl font-bold font-headline">Sigurno plaćanje</CardTitle>
            <CardDescription>Kupujete <span className="font-bold text-primary">{packageName}</span> paket.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <input type="hidden" name="package" value={params.package} />
              
              <div className="space-y-2">
                <Label htmlFor="name">Puno ime i prezime</Label>
                <Input id="name" name="name" placeholder="Petar Petrović" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email adresa</Label>
                <Input id="email" name="email" type="email" placeholder="petar.petrovic@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card-number">Broj kartice</Label>
                <div className="relative">
                  <Input id="card-number" name="card-number" placeholder="•••• •••• •••• ••••" required />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry-date">Datum isteka</Label>
                  <Input id="expiry-date" name="expiry-date" placeholder="MM / GG" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                   <Input id="cvc" name="cvc" placeholder="•••" required />
                </div>
              </div>
              
              {state?.message && <p className="text-sm text-destructive">{state.message}</p>}

              <SubmitButton />

              <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
                <Lock className="h-3 w-3" />
                Plaćanja se sigurno obrađuju (ovo je simulacija).
              </p>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">Prihvata i Apple Pay & Google Pay.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

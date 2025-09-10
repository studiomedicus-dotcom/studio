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
      {pending ? 'Processing...' : 'Pay Now'}
    </Button>
  );
}

export default function CheckoutPage({ params }: { params: { package: string } }) {
  const [state, formAction] = useFormState(processOrder, initialState);
  const packageName = params.package.charAt(0).toUpperCase() + params.package.slice(1);

  return (
    <div className="min-h-screen bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-lg">
        <Card className="bg-card border-border">
          <CardHeader className="text-center">
            <CreditCard className="mx-auto h-12 w-12 text-primary mb-4" />
            <CardTitle className="text-3xl font-bold font-headline">Secure Checkout</CardTitle>
            <CardDescription>You are purchasing the <span className="font-bold text-primary">{packageName}</span> package.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <input type="hidden" name="package" value={params.package} />
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card-number">Card Number</Label>
                <div className="relative">
                  <Input id="card-number" name="card-number" placeholder="•••• •••• •••• ••••" required />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry-date">Expiry Date</Label>
                  <Input id="expiry-date" name="expiry-date" placeholder="MM / YY" required />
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
                Payments are securely processed (this is a simulation).
              </p>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">Also accepts Apple Pay & Google Pay.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

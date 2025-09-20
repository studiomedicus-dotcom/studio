'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { sendEmail, type FormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

const initialState: FormState = {
  errors: undefined,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Slanje...' : 'Pošalji poruku'}
    </Button>
  );
}

export function ContactForm({ fromContact = false, packageName }: { fromContact?: boolean; packageName?: string }) {
  const [state, formAction] = useActionState(sendEmail, initialState);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (state.success && state.redirectUrl) {
      router.push(state.redirectUrl);
      return;
    }
    
    const errorMessages = Object.values(state?.errors || {}).flat().join('\n');
    if (errorMessages) {
      toast({
        title: 'Greška',
        description: errorMessages,
        variant: 'destructive',
      });
    }
  }, [state, toast, router]);

  return (
    <form action={formAction} className="space-y-6">
       <input type="hidden" name="fromContact" value={String(fromContact)} />
       {packageName && <input type="hidden" name="packageName" value={packageName} />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Ime</Label>
          <Input id="name" name="name" placeholder="Vaše ime" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="vas@email.com" required />
        </div>
      </div>
      <div className="space-y-2">
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" name="phone" type="tel" defaultValue="+381" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Poruka</Label>
        <Textarea id="message" name="message" placeholder="Kako vam možemo pomoći?" required rows={5} />
      </div>
      <SubmitButton />
    </form>
  );
}

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function ThankYouPage() {
  const searchParams = useSearchParams();
  const fromContact = searchParams.get('fromContact') === 'true';

  const title = fromContact ? 'Hvala vam!' : 'Vaša porudžbina je potvrđena!';
  const message = fromContact
    ? "Vaša poruka je poslata. Pregledaćemo je i javiti vam se što je pre moguće."
    : "Primili smo vašu porudžbinu i potvrda putem e-pošte je na putu. Naš tim će vas uskoro kontaktirati da započnemo izradu vašeg digitalnog remek-dela.";

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-center max-w-2xl"
      >
        <motion.div
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
        >
          <Check className="h-12 w-12 text-primary" />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter">{title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {message}
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">Vratite se na početnu stranicu</Link>
        </Button>
      </motion.div>
    </div>
  );
}

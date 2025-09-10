'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function ThankYouPage() {
  const searchParams = useSearchParams();
  const isOrder = searchParams.get('order') === 'true';

  const title = isOrder ? 'Your Order is Confirmed!' : 'Thank You!';
  const message = isOrder
    ? "We've received your order and an email confirmation is on its way. Our team will be in touch shortly to begin crafting your digital masterpiece."
    : "Your message has been sent. We'll review it and get back to you as soon as possible.";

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
          <Link href="/">Return to Homepage</Link>
        </Button>
      </motion.div>
    </div>
  );
}

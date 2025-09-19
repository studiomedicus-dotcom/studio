import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ChatWidget from '@/components/chat-widget';
import Preloader from '@/components/preloader';

export const metadata: Metadata = {
  title: 'Medicus Studio - Vrhunski web dizajn',
  description: 'Kreiramo premium, moderne web sajtove za medicinske ustanove, e-trgovinu i šire. Dizajn nalik Apple-u, brutalističke animacije i neuporedivo korisničko iskustvo.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <ChatWidget />
      </body>
    </html>
  );
}

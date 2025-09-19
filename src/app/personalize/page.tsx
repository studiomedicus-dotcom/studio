'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Palette, Building, ShoppingCart, HeartPulse, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { ContactForm } from '@/components/contact-form';

const siteTypes = [
  { id: 'medical', name: 'Zdravstvo', icon: HeartPulse },
  { id: 'ecommerce', name: 'E-trgovina', icon: ShoppingCart },
  { id: 'corporate', name: 'Kompanija', icon: Building },
  { id: 'portfolio', name: 'Lični', icon: Sparkles },
];

const colorPalettes = [
  { id: 'space', name: 'Ponoćna Ljubičasta', bg: 'bg-[#121417]', primary: 'bg-[#A699D1]', text: 'text-white' },
  { id: 'forest', name: 'Smaragdno Zelena', bg: 'bg-[#1a2e28]', primary: 'bg-[#56f2a3]', text: 'text-white' },
  { id: 'sand', name: 'Pustinjsko Crvena', bg: 'bg-[#fdf6e3]', primary: 'bg-[#dc3545]', text: 'text-black' },
  { id: 'mono', name: 'Čisti Monohrom', bg: 'bg-white', primary: 'bg-black', text: 'text-black' },
];

const WebsitePreview = ({ type, palette }) => {
  const selectedType = siteTypes.find(t => t.id === type);
  const selectedPalette = colorPalettes.find(p => p.id === palette);

  return (
    <motion.div 
        className="w-full aspect-video rounded-lg shadow-2xl overflow-hidden flex flex-col"
        style={{ perspective: '1000px' }}
    >
        <motion.div
            className={cn("h-full w-full flex flex-col transition-colors duration-500", selectedPalette?.bg, selectedPalette?.text)}
            initial={{ rotateX: 20, rotateY: -20, scale: 0.8 }}
            animate={{ rotateX: 0, rotateY: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
            {/* Header */}
            <div className="flex justify-between items-center p-2 md:p-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                    {selectedType && <selectedType.icon className="w-3 h-3 md:w-4 md:h-4" />}
                    <span className="font-bold text-xs md:text-sm">Moja {selectedType?.name} priča</span>
                </div>
                <div className="flex gap-1">
                    <div className="w-8 md:w-10 h-1.5 md:h-2 rounded-full bg-white/20"></div>
                    <div className="w-6 md:w-8 h-1.5 md:h-2 rounded-full bg-white/20"></div>
                </div>
            </div>
            {/* Body */}
            <div className="flex-grow p-3 md:p-4 flex gap-3 md:gap-4">
                <div className="w-1/3 space-y-2">
                    <div className={cn("h-12 md:h-16 rounded", selectedPalette?.primary)}></div>
                    <div className="h-3 md:h-4 rounded-full bg-white/20"></div>
                    <div className="h-3 md:h-4 w-2/3 rounded-full bg-white/20"></div>
                </div>
                <div className="w-2/3 space-y-2">
                    <div className="h-3 md:h-4 rounded-full bg-white/20"></div>
                    <div className="h-3 md:h-4 w-5/6 rounded-full bg-white/20"></div>
                    <div className="h-3 md:h-4 w-4/6 rounded-full bg-white/20"></div>
                     <div className="h-3 md:h-4 w-5/6 rounded-full bg-white/20"></div>
                </div>
            </div>
        </motion.div>
    </motion.div>
  );
};


export default function PersonalizePage() {
  const [siteType, setSiteType] = useState('medical');
  const [colorPalette, setColorPalette] = useState('space');

  return (
    <div className="min-h-screen bg-background text-foreground py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-7xl font-bold font-headline tracking-tighter">Kreirajte svoje remek-delo.</h1>
          <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground">
            Svaka velika priča počinje inspiracijom. Definišite osnovu Vašeg digitalnog identiteta i odaberite boje koje govore Vašim jezikom.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Controls */}
          <div className="space-y-10 md:space-y-12">
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3"><Sparkles className="text-primary w-5 h-5 md:w-6 md:h-6"/> 1. Ispričajte svoju priču</h2>
              <div className="grid grid-cols-2 gap-4">
                {siteTypes.map((type) => (
                  <Card
                    key={type.id}
                    onClick={() => setSiteType(type.id)}
                    className={cn(
                      'cursor-pointer bg-card/50 border-gray-800 hover:border-primary transition-all backdrop-blur-sm',
                      siteType === type.id && 'border-primary ring-2 ring-primary'
                    )}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <type.icon className={cn("w-5 h-5 md:w-6 md:h-6", siteType === type.id ? 'text-primary' : 'text-muted-foreground')} />
                        <span className="font-semibold text-sm md:text-base">{type.name}</span>
                      </div>
                      {siteType === type.id && <Check className="w-5 h-5 text-primary" />}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3"><Palette className="text-primary w-5 h-5 md:w-6 md:h-6" /> 2. Obojite svoju viziju</h2>
              <div className="grid grid-cols-2 gap-4">
                {colorPalettes.map((palette) => (
                  <Card
                    key={palette.id}
                    onClick={() => setColorPalette(palette.id)}
                    className={cn(
                      'cursor-pointer bg-card/50 border-gray-800 hover:border-primary transition-all backdrop-blur-sm',
                      colorPalette === palette.id && 'border-primary ring-2 ring-primary'
                    )}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border border-white/20" style={{ backgroundColor: palette.primary.replace('bg-','').replace('[','').replace(']','') }}></div>
                        <span className="font-semibold text-sm md:text-base">{palette.name}</span>
                       </div>
                       {colorPalette === palette.id && <Check className="w-5 h-5 text-primary" />}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" className="w-full text-base md:text-lg">Započnimo saradnju</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                        <DialogTitle>Hajde da gradimo zajedno.</DialogTitle>
                        <DialogDescription>
                            Vaša vizija zaslužuje najbolje. Popunite formu i naš tim će Vas kontaktirati.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                            <ContactForm fromContact={true} />
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
          </div>

          {/* Preview */}
          <div className="sticky top-24 h-fit">
            <WebsitePreview type={siteType} palette={colorPalette} />
          </div>
        </div>
      </div>
    </div>
  );
}

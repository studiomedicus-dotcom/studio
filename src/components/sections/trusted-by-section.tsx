'use client';

import { motion } from 'framer-motion';

const logos = [
    { name: 'Google', component: () => <GoogleLogo /> },
    { name: 'Microsoft', component: () => <MicrosoftLogo /> },
    { name: 'Apple', component: () => <AppleLogo /> },
    { name: 'Figma', component: () => <FigmaLogo /> },
    { name: 'Framer', component: () => <FramerLogo /> },
    { name: 'Notion', component: () => <NotionLogo /> },
];

const LogoContainer = ({ children }) => (
  <div className="flex-shrink-0 w-40 h-12 flex items-center justify-center text-muted-foreground/60 hover:text-foreground transition-colors duration-300">
    {children}
  </div>
);

const GoogleLogo = () => (
    <svg viewBox="0 0 92 30" fill="currentColor" className="w-auto h-7"><path d="M30.13,16.52q0,4.32-2.9,7.09a10.1,10.1,0,0,1-7.1,2.83,10.23,10.23,0,0,1-7.44-2.83,9.6,9.6,0,0,1-2.83-7.09,9.9,9.9,0,0,1,2.83-7.23,10,10,0,0,1,7.44-2.9,9.82,9.82,0,0,1,7.1,2.9A9.45,9.45,0,0,1,30.13,16.52Zm-4.32,0q0-2.83-1.84-4.56a5.53,5.53,0,0,0-4.63-1.77,5.66,5.66,0,0,0-4.7,1.77,5.1,5.1,0,0,0-1.84,4.56,5.29,5.29,0,0,0,1.84,4.63,5.66,5.66,0,0,0,4.7,1.84A5.5,5.5,0,0,0,24,21.15,5.21,5.21,0,0,0,25.81,16.52Z M44.62,16.52q0,4.32-2.9,7.09a10.06,10.06,0,0,1-7.09,2.83,10.23,10.23,0,0,1-7.44-2.83,9.6,9.6,0,0,1-2.83-7.09,9.9,9.9,0,0,1,2.83-7.23,10,10,0,0,1,7.44-2.9,9.82,9.82,0,0,1,7.1,2.9A9.45,9.45,0,0,1,44.62,16.52Zm-4.32,0q0-2.83-1.84-4.56a5.53,5.53,0,0,0-4.63-1.77,5.66,5.66,0,0,0-4.7,1.77,5.1,5.1,0,0,0-1.84,4.56,5.29,5.29,0,0,0,1.84,4.63,5.66,5.66,0,0,0,4.7,1.84A5.5,5.5,0,0,0,38.46,21.15,5.21,5.21,0,0,0,40.3,16.52Z M56.88,8.22h4V26h-4Z M64,16.52q0,3.62,2.2,5.53a5.53,5.53,0,0,0,5.18,1.9,5.72,5.72,0,0,0,4.84-2L74.45,20.2q-1,1.19-2.62,1.19a3.1,3.1,0,0,1-2.55-1.12,3.92,3.92,0,0,1-.9-2.76h7.62q0.07-0.34,0.07-0.71a8.5,8.5,0,0,0-2.62-6.57,9.39,9.39,0,0,0-6.5-2.69,9.54,9.54,0,0,0-6.85,2.62A9,9,0,0,0,64,16.52Zm6.85-2.83a3.52,3.52,0,0,1,2.76-1.19,3.22,3.22,0,0,1,2.55,1.12L68.7,15.35Z M82.88,21.94l-1.59-1.9-4.84,4.84h-0.21l-5.05-4.84-1.59,1.9,6.71,6.57Z M15.1,20.73h-4V8.22h4Z M91.31,26V8.22h4V26Z"/></svg>
);
const MicrosoftLogo = () => (
    <svg viewBox="0 0 21 21" fill="currentColor" className="w-auto h-6"><path d="M10.15 10.15H.5v10.35h9.65V10.15zM20.5 10.15h-9.65v10.35H20.5V10.15zM10.15.5H.5v9.65h9.65V.5zM20.5.5h-9.65v9.65H20.5V.5z"></path></svg>
);
const AppleLogo = () => (
    <svg viewBox="0 0 17 21" fill="currentColor" className="w-auto h-7"><path d="M13.43.14a4.93 4.93 0 0 0-2.92 1.48 4.6 4.6 0 0 0-2 3.73 3.82 3.82 0 0 0 1.29 2.92A5.07 5.07 0 0 0 8.44.14a5.07 5.07 0 0 0-1.33 3.84 5.23 5.23 0 0 0 3.32 4.91 4.75 4.75 0 0 1-2.3 5.54A5.6 5.6 0 0 1 3.51 16a6.18 6.18 0 0 1-2.66-5.83 10.84 10.84 0 0 1 4.6-8.73 11.13 11.13 0 0 1 9.24-1.29 1 1 0 0 0 .14-.15C13.43.14 13.43.14 13.43.14Zm-4.47 18.1a4.84 4.84 0 0 0 3.58-1.74 4.54 4.54 0 0 0 1.5-3.23 1 1 0 0 0-.7-1 4.66 4.66 0 0 0-5.74 2.89 4.47 4.47 0 0 0 1.36 3.08Z"></path></svg>
);
const FigmaLogo = () => (
    <svg viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-auto h-7"><path d="M12 27a9 9 0 0 1-9-9v9h9Z" fill="#0ACF83"></path><path d="M3 18a9 9 0 0 1 9-9h0a9 9 0 0 1 9 9v0a9 9 0 0 1-9 9h0a9 9 0 0 1-9-9Z" fill="#A259FF"></path><path d="M3 9a9 9 0 0 1 9-9h0a9 9 0 0 1 9 9v0a9 9 0 0 1-9 9h-9V9Z" fill="#F24E1E"></path><path d="M12 9a9 9 0 0 1 9 9v9a9 9 0 0 1-9-9V9Z" fill="#FF7262"></path><path d="M12 0a9 9 0 0 1 9 9h-9V0Z" fill="#1ABCFE"></path></svg>
);
const FramerLogo = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-auto h-7"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"></path></svg>
);
const NotionLogo = () => (
    <svg viewBox="0 0 28 28" fill="currentColor" className="w-auto h-7" xmlns="http://www.w3.org/2000/svg"><path d="M25.8619 22.05C24.4219 23.94 22.7019 25.33 20.9819 25.83V5.53L27.6519 3.85V21.42C27.2419 21.42 26.5519 21.63 25.8619 22.05ZM11.4119 2.1L20.2319 0V21.07C19.7619 20.91 19.2919 20.77 18.8219 20.63C16.2019 19.88 13.9119 20.1 12.8119 20.31V2.8L11.4119 2.1Z"></path><path d="M10.1519 20.1C8.96187 20.52 7.77187 21.49 6.86187 22.94C6.10187 24.16 5.89187 25.43 6.27187 26.47C6.65187 27.51 7.63188 28 8.89188 28C9.91188 28 10.8219 27.59 11.4819 26.8C12.1419 26.01 12.5219 24.94 12.5219 23.77V4.06L10.1519 4.73V20.1Z"></path><path d="M0.351875 6.58L6.23188 4.76V21.7C5.78188 21.77 5.34188 21.9 4.90188 22.07C3.06188 22.82 1.50188 22.3 0.881875 21.92C0.261875 21.54 0 20.91 0 20.09V7.15C0.031875 6.94 0.161875 6.74 0.351875 6.58Z"></path></svg>
);

export default function TrustedBySection() {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-sm font-bold uppercase text-muted-foreground tracking-widest mb-12">
          POVERENJE NAM UKAZUJU LIDERSKE KOMPANIJE
        </h3>
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-16"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              ease: 'linear',
              duration: 35,
              repeat: Infinity,
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <LogoContainer key={index}>
                <logo.component />
              </LogoContainer>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </div>
  );
}

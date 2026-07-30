
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/context/theme-context';
import { StudentBackground } from '@/components/layout/student-background';
import { ProgrammerBackground } from '@/components/layout/programmer-background';
import { LoverBackground } from '@/components/layout/lover-background';
import { SparkleOnClick } from '@/components/effects/sparkle-on-click';
import { SoundcloudPlayer } from '@/components/layout/soundcloud-player';
import { FlyingHamburger } from '@/components/effects/flying-hamburger';
import { ScrollToTopButton } from '@/components/layout/scroll-to-top-button';
// GlobalAccordionControl is rendered in page.tsx
import { ScrollToContactButton } from '@/components/layout/blank-test-button'; // Corrected import path


export const metadata: Metadata = {
  title: 'Codex Orso',
  description: "Explore Orso De Vero's interactive AI-powered profile, showcasing skills, projects, and job readiness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Lobster&family=Indie+Flower&family=Press+Start+2P&family=Pacifico&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          {children}
          <StudentBackground />
          <ProgrammerBackground />
          <LoverBackground />
          <SparkleOnClick />
          <SoundcloudPlayer />
          <FlyingHamburger key="food-1" />
          <FlyingHamburger key="food-2" />
          <ScrollToTopButton />
          {/* GlobalAccordionControl is rendered in page.tsx and manages its own state */}
          <ScrollToContactButton />
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}

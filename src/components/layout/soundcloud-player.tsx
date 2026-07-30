
'use client';

import { useTheme } from '@/context/theme-context';
import { useEffect, useState } from 'react';

export function SoundcloudPlayer() {
  const { isArtistModeActive } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isArtistModeActive) {
      const timer = setTimeout(() => setIsVisible(true), 100); 
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isArtistModeActive]);

  if (!isArtistModeActive) {
    return null;
  }

  const soundcloudEmbedUrl = "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/orso-de-vero/tracks&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false";

  return (
    <div 
      className={`fixed bottom-0 left-0 sm:sticky sm:top-16 w-full bg-background shadow-md transition-opacity duration-300 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ zIndex: 30 }} // Below header (z-40) but above most page content, footer, and resume header
    >
      <iframe
        width="100%"
        height="160" 
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={soundcloudEmbedUrl}
        title="Orso De Vero Soundcloud Tracks"
        className="block" 
      ></iframe>
    </div>
  );
}

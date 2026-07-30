
'use client';

import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react'; 
import { cn } from '@/lib/utils';

export function ScrollToContactButton() { 
  const scrollToFooter = () => {
    const footerElement = document.getElementById('app-footer');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn('Footer element with ID "app-footer" not found.');
    }
  };

  return (
    <Button
      variant="secondary"
      size="icon"
      className={cn(
        'fixed bottom-20 right-6 h-12 w-12 rounded-full shadow-lg z-50 flex items-center justify-center no-shake'
      )}
      title="Scroll to contact" 
      aria-label="Scroll to contact form" 
      onClick={scrollToFooter} 
    >
      <Mail className="h-6 w-6" />
    </Button>
  );
}


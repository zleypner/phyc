'use client';

import { useEffect } from 'react';

const WHATSAPP_URL = 'https://wa.me/50687337942?text=Hola!%20Vi%20tu%20perfil%20en%20Instagram%20y%20quiero%20agendar%20una%20cita.';

export default function WhatsAppIGPage() {
  useEffect(() => {
    // Send event to Google Analytics
    if (typeof window !== 'undefined' && 'gtag' in window) {
      const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.('event', 'whatsapp_clicked', {
        source: 'instagram',
        location: 'whatsapp_ig_redirect',
        timestamp: new Date().toISOString(),
      });
    }

    // Redirect to WhatsApp after a brief delay to ensure analytics event is sent
    const timer = setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7F8]">
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E88A8] mx-auto mb-4"></div>
        <p className="text-lg text-gray-600 font-raleway">
          Redirigiendo a WhatsApp...
        </p>
      </div>
    </div>
  );
}

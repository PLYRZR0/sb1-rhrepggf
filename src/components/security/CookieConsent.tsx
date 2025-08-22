import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-sm border-t border-gold-500/10 p-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-300">
          <p>
            Wij gebruiken cookies om je ervaring te verbeteren. Door gebruik te maken van onze website
            ga je akkoord met ons cookiebeleid.
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={handleDecline}
          >
            Weigeren
          </Button>
          <Button onClick={handleAccept}>
            Accepteren
          </Button>
        </div>
      </div>
    </div>
  );
}
import { Share2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { ShareModal } from './ShareModal';
import { useState } from 'react';

interface ShareButtonProps {
  variant?: 'primary' | 'secondary';
  className?: string;
  title?: string;
  description?: string;
}

export function ShareButton({ 
  variant = 'secondary', 
  className = '',
  title,
  description
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant={variant}
        onClick={() => setIsOpen(true)}
        className={className}
        aria-label="Deel deze advertentie"
      >
        <Share2 className="w-5 h-5 mr-2" />
        Delen
      </Button>

      <ShareModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title={title}
        description={description}
      />
    </>
  );
}
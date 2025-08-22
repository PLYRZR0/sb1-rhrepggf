import { Linkedin } from 'lucide-react';
import { Button } from '../ui/Button';
import type { CarListing } from '../../types/cars';

interface LinkedInShareProps {
  car: CarListing;
}

export function LinkedInShare({ car }: LinkedInShareProps) {
  const shareOnLinkedIn = () => {
    const url = window.location.href;
    const title = `${car.brand} ${car.model} ${car.year} beschikbaar voor lease overname`;
    const summary = `Maandprijs: €${car.monthlyPrice} | Looptijd: ${car.remainingMonths} maanden | Bekijk de details op EliteLease`;

    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(summary)}`,
      '_blank'
    );
  };

  return (
    <Button
      variant="secondary"
      onClick={shareOnLinkedIn}
      className="!p-2"
      aria-label="Deel op LinkedIn"
    >
      <Linkedin className="w-4 h-4" />
    </Button>
  );
}